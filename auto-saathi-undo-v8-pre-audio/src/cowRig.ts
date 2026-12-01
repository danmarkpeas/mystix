import type { AssetMap } from './assets';
import type { SimCow } from './trafficSim';

/**
 * Perfectly Rigged Side-Profile Hand-Painted Indian Cow (4-Beat Quadruped IK)
 *
 * - True anatomical side-profile geometry (zero cropped-3/4 seam gaps or distortion)
 * - Golden-saffron & cream Indian Gir/Sahiwal coat with painterly shading, hump, dewlap,
 *   curved horns, marigold bead necklace & tassel, golden hoof bands, and tufted tail
 * - Lateral-sequence 4-beat cattle gait: LH (0.00) -> LF (0.25) -> RH (0.50) -> RF (0.75)
 * - World-space hoof locking during stance (dutyFactor = 0.72: 2-3 hooves always planted)
 * - Analytic 2-bone Inverse Kinematics driving seamless rounded hip/shoulder, knee/hock,
 *   fetlock, and cloven hoof articulation
 */

const REF_W = 420;
const REF_H = 300;
const GROUND_Y = 286;
const INK = '#3A1D12';

function clamp(v: number, lo: number, hi: number): number {
  return v < lo ? lo : v > hi ? hi : v;
}

function smoothstep01(t: number): number {
  const c = clamp(t, 0, 1);
  return c * c * (3 - 2 * c);
}

/**
 * Analytic 2-bone Inverse Kinematics solver in 2D cow-local space.
 */
function solveTwoBoneIK(
  hx: number,
  hy: number,
  tx: number,
  ty: number,
  L1: number,
  L2: number,
  bendSign: 1 | -1
): { kx: number; ky: number } {
  const dx = tx - hx;
  const dy = ty - hy;
  const d = clamp(Math.hypot(dx, dy), Math.abs(L1 - L2) + 2, L1 + L2 - 2);
  const cosA = clamp((L1 * L1 + d * d - L2 * L2) / (2 * L1 * d), -1, 1);
  const angleToTarget = Math.atan2(dy, dx);
  const jointAngle = angleToTarget + bendSign * Math.acos(cosA);
  return {
    kx: hx + Math.cos(jointAngle) * L1,
    ky: hy + Math.sin(jointAngle) * L1,
  };
}

/**
 * World-space hoof target with 72% stance foot-locking and 28% swing arc.
 */
function computeHoofTarget(
  restX: number,
  restY: number,
  refDist: number,
  strideRef: number,
  phaseOffset: number,
  walkBlend: number
): { x: number; y: number; swingU: number } {
  if (walkBlend <= 0.005) {
    return { x: restX, y: restY, swingU: 0 };
  }

  const duty = 0.72;
  const u = (((refDist / strideRef + phaseOffset) % 1) + 1) % 1;

  let dx = 0;
  let lift = 0;
  let swingU = 0;

  if (u < duty) {
    // STANCE: hoof stays locked on the ground while body moves forward over it
    const stanceU = u / duty;
    dx = (0.5 - stanceU) * strideRef * duty;
    lift = 0;
  } else {
    // SWING: smooth hoof lift, flexion, forward swing, and placement
    swingU = (u - duty) / (1 - duty);
    const s = smoothstep01(swingU);
    dx = (-0.5 + s) * strideRef * duty;
    lift = Math.sin(swingU * Math.PI) * 28;
  }

  return {
    x: restX + dx * walkBlend,
    y: restY - lift * walkBlend,
    swingU,
  };
}

function drawTaperedSegment(
  ctx: CanvasRenderingContext2D,
  x0: number,
  y0: number,
  x1: number,
  y1: number,
  r0: number,
  r1: number,
  fill: string | CanvasGradient,
  stroke = INK
): void {
  const ang = Math.atan2(y1 - y0, x1 - x0);
  const nx = -Math.sin(ang);
  const ny = Math.cos(ang);

  ctx.beginPath();
  ctx.moveTo(x0 + nx * r0, y0 + ny * r0);
  ctx.lineTo(x1 + nx * r1, y1 + ny * r1);
  ctx.arc(x1, y1, r1, ang + Math.PI * 0.5, ang - Math.PI * 0.5, true);
  ctx.lineTo(x0 - nx * r0, y0 - ny * r0);
  ctx.arc(x0, y0, r0, ang - Math.PI * 0.5, ang + Math.PI * 0.5, true);
  ctx.closePath();

  ctx.fillStyle = fill;
  ctx.fill();
  ctx.strokeStyle = stroke;
  ctx.lineWidth = 2.4;
  ctx.stroke();
}

function drawArticulatedLeg(
  ctx: CanvasRenderingContext2D,
  hx: number,
  hy: number,
  kx: number,
  ky: number,
  fx: number,
  fy: number,
  isHind: boolean,
  isFar: boolean
): void {
  const coatTop = isFar ? '#A85F2C' : '#D5843D';
  const coatMid = isFar ? '#BE7942' : '#E7A561';
  const coatLow = isFar ? '#C99B6B' : '#F3D2A2';
  const inkCol = isFar ? '#4C2819' : INK;

  // Upper thigh/forearm gradient
  const upperGrad = ctx.createLinearGradient(hx, hy, kx, ky);
  upperGrad.addColorStop(0, coatTop);
  upperGrad.addColorStop(1, coatMid);
  drawTaperedSegment(ctx, hx, hy, kx, ky, isHind ? 21 : 17, isHind ? 11.5 : 10, upperGrad, inkCol);

  // Lower cannon bone gradient
  const lowerGrad = ctx.createLinearGradient(kx, ky, fx, fy - 12);
  lowerGrad.addColorStop(0, coatMid);
  lowerGrad.addColorStop(1, coatLow);
  drawTaperedSegment(ctx, kx, ky, fx, fy - 12, isHind ? 10 : 9, 7.5, lowerGrad, inkCol);

  // Seamless knee/hock joint cap (eliminates any crease gap!)
  ctx.fillStyle = coatMid;
  ctx.beginPath();
  ctx.arc(kx, ky, isHind ? 10.5 : 9.5, 0, Math.PI * 2);
  ctx.fill();

  // Decorative golden ankle band (ghungroo/kamarband style)
  ctx.fillStyle = isFar ? '#C98916' : '#F2A516';
  ctx.strokeStyle = inkCol;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(fx - 9.5, fy - 18, 19, 7.5, 3);
  ctx.fill();
  ctx.stroke();

  // Dark cloven hoof
  ctx.fillStyle = isFar ? '#2A221E' : '#322925';
  ctx.beginPath();
  ctx.moveTo(fx - 8.5, fy - 11);
  ctx.lineTo(fx + 9.5, fy - 11);
  ctx.lineTo(fx + 12.5, fy);
  ctx.lineTo(fx - 9.5, fy);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
}

export function drawArticulatedCow(
  ctx: CanvasRenderingContext2D,
  _assets: AssetMap,
  cow: SimCow,
  sx: number,
  sy: number,
  sc: number,
  alpha: number,
  simTime: number
): void {
  const targetH = 118 * sc;
  const rigScale = targetH / REF_H;
  const walkBlend = clamp(cow.currentSpeed / Math.max(1, cow.maxSpeed), 0, 1);

  // 1:1 world-space distance -> cow-local pixels so hooves never slide during stance!
  const refPixelsPerWorldUnit = REF_H / 118;
  const refDist = cow.distanceTravelled * refPixelsPerWorldUnit;
  const strideRef = 96;

  const cycleRad = (refDist / strideRef) * Math.PI * 2;
  const torsoBob = Math.sin(cycleRad * 2) * 3.4 * walkBlend;
  const breathe = Math.sin(simTime * 1.7) * 1.4;
  const headNod = Math.sin(cycleRad) * 0.045 * walkBlend + Math.sin(simTime * 0.9) * 0.025;
  const tailSwing = Math.sin(simTime * 2.5 + cycleRad * 0.5) * 0.16 + Math.sin(simTime * 5.8) * 0.05;
  const earFlick = Math.sin(simTime * 2.9) > 0.88 ? Math.sin(simTime * 18) * 0.14 : 0;

  // 4-beat lateral-sequence gait: LH (0.00) -> LF (0.25) -> RH (0.50) -> RF (0.75)
  const legSpecs = [
    // Far-side legs (drawn BEHIND torso)
    {
      phase: 0.5,
      hx: 112,
      hy: 162 + torsoBob,
      restX: 108,
      restY: GROUND_Y - 5,
      L1: 66,
      L2: 64,
      bend: -1 as const, // hind hock bends backward
      isHind: true,
      isFar: true,
    },
    {
      phase: 0.75,
      hx: 274,
      hy: 164 + torsoBob,
      restX: 280,
      restY: GROUND_Y - 4,
      L1: 64,
      L2: 64,
      bend: 1 as const, // front knee bends forward/back naturally
      isHind: false,
      isFar: true,
    },
    // Near-side legs (drawn IN FRONT of torso)
    {
      phase: 0.0,
      hx: 96,
      hy: 166 + torsoBob,
      restX: 90,
      restY: GROUND_Y,
      L1: 68,
      L2: 66,
      bend: -1 as const,
      isHind: true,
      isFar: false,
    },
    {
      phase: 0.25,
      hx: 262,
      hy: 168 + torsoBob,
      restX: 266,
      restY: GROUND_Y,
      L1: 66,
      L2: 66,
      bend: 1 as const,
      isHind: false,
      isFar: false,
    },
  ];

  const solvedLegs = legSpecs.map((l) => {
    const target = computeHoofTarget(l.restX, l.restY, refDist, strideRef, l.phase, walkBlend);
    const { kx, ky } = solveTwoBoneIK(l.hx, l.hy, target.x, target.y - 12, l.L1, l.L2, l.bend);
    return { ...l, kx, ky, fx: target.x, fy: target.y };
  });

  ctx.save();
  ctx.globalAlpha = alpha;

  // Grounded contact shadow beneath the cow
  ctx.fillStyle = `rgba(58, 29, 18, ${0.3 * alpha})`;
  ctx.beginPath();
  ctx.ellipse(sx, sy + 2 * sc, 68 * sc, 13 * sc, 0, 0, Math.PI * 2);
  ctx.fill();

  // Transform into cow-local coordinate system (420x300, facing RIGHT)
  ctx.translate(sx, sy);
  ctx.scale(rigScale, rigScale);
  ctx.translate(-REF_W * 0.5, -GROUND_Y);

  // 1. Far-side legs (behind torso)
  for (const leg of solvedLegs) {
    if (leg.isFar) {
      drawArticulatedLeg(ctx, leg.hx, leg.hy, leg.kx, leg.ky, leg.fx, leg.fy, leg.isHind, true);
    }
  }

  // 2. Swaying tufted tail (anchored at rump)
  ctx.save();
  ctx.translate(76, 126 + torsoBob);
  ctx.rotate(tailSwing);
  ctx.strokeStyle = '#C97B3A';
  ctx.lineWidth = 8;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.quadraticCurveTo(-24, 34, -14, 88);
  ctx.stroke();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.2;
  ctx.stroke();
  // Dark brown tail tuft
  ctx.fillStyle = '#3A1D12';
  ctx.beginPath();
  ctx.moveTo(-14, 84);
  ctx.quadraticCurveTo(-25, 108, -12, 122);
  ctx.quadraticCurveTo(-2, 108, -10, 84);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  // 3. Hand-painted torso (hump, cream belly, warm saffron-golden coat, udder)
  ctx.save();
  ctx.translate(0, torsoBob + breathe);

  // Soft pink-cream udder under rear belly
  ctx.fillStyle = '#E8A58C';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.ellipse(134, 186, 22, 14, -0.1, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Main barrel torso with Gir-cow hump
  const bodyGrad = ctx.createLinearGradient(180, 74, 180, 198);
  bodyGrad.addColorStop(0, '#CC6E28');
  bodyGrad.addColorStop(0.42, '#E69848');
  bodyGrad.addColorStop(0.78, '#F6D4A0');
  bodyGrad.addColorStop(1, '#FBE9C8');

  ctx.fillStyle = bodyGrad;
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.8;
  ctx.beginPath();
  ctx.moveTo(74, 124); // rump
  ctx.quadraticCurveTo(106, 86, 178, 92); // back
  ctx.quadraticCurveTo(226, 88, 250, 68); // Indian cow hump rise
  ctx.quadraticCurveTo(278, 66, 294, 96); // withers/neck base
  ctx.quadraticCurveTo(318, 128, 304, 176); // chest & dewlap
  ctx.quadraticCurveTo(274, 200, 212, 192); // warm belly
  ctx.quadraticCurveTo(138, 194, 86, 176); // rear flank
  ctx.quadraticCurveTo(64, 158, 74, 124);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Painterly warm coat highlight & dappled markings
  ctx.fillStyle = 'rgba(255, 243, 214, 0.36)';
  ctx.beginPath();
  ctx.ellipse(196, 124, 68, 22, -0.06, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = 'rgba(181, 86, 30, 0.24)';
  ctx.beginPath();
  ctx.ellipse(158, 148, 18, 11, 0.2, 0, Math.PI * 2);
  ctx.ellipse(222, 142, 14, 9, -0.15, 0, Math.PI * 2);
  ctx.fill();

  // Softly hanging dewlap fold
  ctx.fillStyle = '#F3CFA0';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(298, 134);
  ctx.quadraticCurveTo(320, 166, 296, 194);
  ctx.quadraticCurveTo(286, 176, 292, 148);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Decorative marigold bead necklace + golden tassel
  const beads = [
    [282, 108],
    [290, 122],
    [298, 136],
    [304, 150],
    [306, 164],
  ];
  for (const [bx, by] of beads) {
    ctx.fillStyle = '#F2A516';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(bx, by, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }
  // Red center bead & swinging golden tassel
  ctx.fillStyle = '#C4512E';
  ctx.beginPath();
  ctx.arc(306, 172, 6.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#F2A516';
  ctx.beginPath();
  ctx.moveTo(302, 178);
  ctx.lineTo(310, 178);
  ctx.lineTo(314 + Math.sin(cycleRad) * 4, 198);
  ctx.lineTo(298 + Math.sin(cycleRad) * 4, 198);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.restore();

  // 4. Near-side legs (seamless over lower flank/shoulder)
  for (const leg of solvedLegs) {
    if (!leg.isFar) {
      drawArticulatedLeg(ctx, leg.hx, leg.hy, leg.kx, leg.ky, leg.fx, leg.fy, leg.isHind, false);
    }
  }

  // Soft shoulder/hip coat blend caps so near legs merge organically into torso
  ctx.fillStyle = '#E08F42';
  ctx.beginPath();
  ctx.ellipse(98, 154 + torsoBob, 24, 16, 0.25, 0, Math.PI * 2);
  ctx.ellipse(264, 156 + torsoBob, 21, 15, -0.2, 0, Math.PI * 2);
  ctx.fill();

  // 5. Articulated Head, Curved Horns, Swinging Ear & Gentle Expression
  ctx.save();
  ctx.translate(296, 108 + torsoBob + breathe * 0.7);
  ctx.rotate(headNod);

  // Far horn
  ctx.fillStyle = '#B8A68E';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.moveTo(28, -24);
  ctx.quadraticCurveTo(40, -56, 54, -64);
  ctx.quadraticCurveTo(42, -40, 38, -20);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Neck bridge to head
  ctx.fillStyle = '#DD873A';
  ctx.beginPath();
  ctx.ellipse(10, 12, 26, 22, 0.3, 0, Math.PI * 2);
  ctx.fill();

  // Side-profile head shape
  const headGrad = ctx.createLinearGradient(0, -28, 78, 36);
  headGrad.addColorStop(0, '#D47B32');
  headGrad.addColorStop(0.65, '#ECA65E');
  headGrad.addColorStop(1, '#F6D9AF');
  ctx.fillStyle = headGrad;
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.6;
  ctx.beginPath();
  ctx.moveTo(6, -22);
  ctx.quadraticCurveTo(38, -32, 54, -10); // forehead
  ctx.lineTo(82, 16); // bridge of nose
  ctx.quadraticCurveTo(88, 32, 74, 40); // muzzle
  ctx.quadraticCurveTo(48, 44, 24, 30); // jaw
  ctx.quadraticCurveTo(2, 14, 6, -22);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Soft dark muzzle & nostril
  ctx.fillStyle = '#4A433E';
  ctx.beginPath();
  ctx.ellipse(76, 28, 10, 11, 0.3, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#1E1916';
  ctx.beginPath();
  ctx.ellipse(77, 25, 3, 2, -0.3, 0, Math.PI * 2);
  ctx.fill();

  // Expressive gentle eye with white glint
  ctx.fillStyle = '#1E140E';
  ctx.beginPath();
  ctx.ellipse(48, 2, 5.2, 4.4, 0.1, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.arc(49.5, 0.6, 1.8, 0, Math.PI * 2);
  ctx.fill();

  // Decorative silver-white forehead tilak flower
  ctx.fillStyle = '#FFF5DB';
  ctx.strokeStyle = '#C4512E';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.arc(46, -15, 4.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Near curved horn
  ctx.fillStyle = '#D9C7AE';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.3;
  ctx.beginPath();
  ctx.moveTo(20, -24);
  ctx.quadraticCurveTo(16, -58, 36, -68);
  ctx.quadraticCurveTo(28, -44, 32, -20);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Articulated flapping ear
  ctx.save();
  ctx.translate(22, -12);
  ctx.rotate(earFlick);
  ctx.fillStyle = '#DA833A';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.ellipse(-18, 6, 20, 8.5, -0.35, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#F2B89B';
  ctx.beginPath();
  ctx.ellipse(-17, 7, 12, 4.2, -0.35, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  ctx.restore();
  ctx.restore();
}
