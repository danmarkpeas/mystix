import type { AssetKey, AssetMap } from './assets';
import type { TrafficSimulation } from './trafficSim';

/**
 * Renders all Clock B living world actors strictly from TrafficSimulation's
 * validated, collision-free world-space positions and animation state machines.
 */

const INK = '#3A1D12';
const F = 465;
const HORIZON_Y = 900 * 0.4;
const GROUND_Y = 900 * 0.93;

export interface LivingDrawItem {
  dz: number;
  draw: (ctx: CanvasRenderingContext2D) => void;
}

function clamp(v: number, lo: number, hi: number): number {
  return v < lo ? lo : v > hi ? hi : v;
}

function smoothstep(e0: number, e1: number, x: number): number {
  const t = clamp((x - e0) / (e1 - e0), 0, 1);
  return t * t * (3 - 2 * t);
}

function distAlpha(dz: number): number {
  // Keep visible vehicles & actors 100% opaque until completely past camera (-220)
  // Smooth atmospheric entry only beyond far horizon (1850..2350)
  if (dz <= -220 || dz > 2350) return 0;
  if (dz > 1850) return clamp(1 - smoothstep(1850, 2350, dz), 0, 1);
  return 1;
}

function drawShadow(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  rx: number,
  ry: number,
  alpha: number
): void {
  ctx.save();
  ctx.fillStyle = `rgba(58, 29, 18, ${alpha})`;
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

export function collectLivingActors(
  assets: AssetMap,
  sim: TrafficSimulation,
  centerX: number,
  cameraZ: number,
  storyT: number
): LivingDrawItem[] {
  const items: LivingDrawItem[] = [];

  const pushSprite = (
    assetKey: AssetKey,
    wx: number,
    wz: number,
    worldH: number,
    opts?: {
      flip?: boolean;
      bobPx?: number;
      tiltRad?: number;
      scalePulseY?: number;
      shadowScale?: number;
      fadeOverride?: number;
      overlay?: (ctx: CanvasRenderingContext2D, dw: number, dh: number, sc: number) => void;
    }
  ) => {
    const dz = wz - cameraZ;
    const baseAlpha = distAlpha(dz);
    const alpha = baseAlpha * (opts?.fadeOverride ?? 1);
    if (alpha <= 0.02) return;

    const sc = F / (dz + F);
    const sx = centerX + wx * sc;
    const sy = HORIZON_Y + (GROUND_Y - HORIZON_Y) * sc + (opts?.bobPx ?? 0) * sc;

    const img = assets[assetKey];
    const aspect = img.naturalWidth / Math.max(1, img.naturalHeight);
    const dh = worldH * sc * (opts?.scalePulseY ?? 1);
    const dw = dh * aspect;

    items.push({
      dz,
      draw: (ctx) => {
        ctx.save();
        ctx.globalAlpha = alpha;
        const shRx = Math.max(8, dw * (opts?.shadowScale ?? 0.42));
        drawShadow(ctx, sx, sy, shRx, Math.max(4, 12 * sc), 0.28 * alpha);
        ctx.translate(sx, sy);
        if (opts?.tiltRad) ctx.rotate(opts.tiltRad);
        if (opts?.flip) ctx.scale(-1, 1);
        ctx.drawImage(img, -dw * 0.5, -dh, dw, dh);
        opts?.overlay?.(ctx, dw, dh, sc);
        ctx.restore();
      },
    });
  };

  // 1. Sleeping Street Dog
  pushSprite('dogSprite', sim.dogPos.x, sim.dogPos.z, 48, {
    scalePulseY: 1 + Math.sin(sim.dogPos.breathPhase) * 0.035,
    shadowScale: 0.48,
  });

  // 2. Protected Courtyard Children pulling palm-leaf sled (100% OFF the road on right sidewalk)
  pushSprite('childrenKiteSprite', sim.childrenZone.x, sim.childrenZone.z, 114, {
    bobPx: Math.abs(Math.sin(sim.simTime * 2.4)) * -1.8,
    tiltRad: Math.sin(sim.simTime * 2.4) * 0.015,
    shadowScale: 0.46,
    overlay: (ctx, dw, dh) => {
      for (let i = 0; i < 2; i++) {
        const p = (sim.simTime * 0.65 + i * 0.5) % 1;
        ctx.save();
        ctx.globalAlpha = (1 - p) * 0.32;
        ctx.fillStyle = '#F6E9CF';
        ctx.beginPath();
        ctx.arc(-dw * (0.44 + p * 0.16), -dh * (0.04 + p * 0.05), 2.5 + p * 3.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    },
  });

  // 3. Fruit Vendors standing physically behind each juice cart (handling oranges)
  for (const v of sim.vendors) {
    pushSprite('pedestrianKurta', v.x, v.z, 156, {
      flip: v.side === 1,
      shadowScale: 0.35,
      overlay: (ctx, dw, dh) => {
        if (v.state === 'IDLE') return;
        // Orange attached to vendor's hand during REACH / LIFT_ORANGE / PLACE_ORANGE
        const p = clamp((v.phase - 1.5) / 2.5, 0, 1);
        const ox = (-0.18 + 0.34 * p) * dw;
        const oy = -dh * (0.44 + Math.sin(p * Math.PI) * 0.08);
        ctx.fillStyle = '#F2A516';
        ctx.strokeStyle = INK;
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.arc(ox, oy, Math.max(2.2, dw * 0.065), 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      },
    });
  }

  // 4. Authentic Indian Sidewalk Passersby — each animated according to its real-world behavior
  for (const p of sim.pedestrians) {
    if (p.variant === 'elder') {
      // Resting Elderly Man: seated peacefully on steps (NEVER walks/slides; subtle calm breathing)
      pushSprite('elderSitting', p.x, p.z, 92, {
        flip: p.flip,
        scalePulseY: 1 + Math.sin(sim.simTime * 1.4) * 0.015,
        shadowScale: 0.46,
      });
    } else if (p.variant === 'coconut') {
      // Coconut Seller & Mother with Child: stationary roadside stall interaction (subtle conversational sway)
      pushSprite('coconutStall', p.x, p.z, 152, {
        flip: p.flip,
        scalePulseY: 1 + Math.sin(sim.simTime * 1.8) * 0.01,
        tiltRad: Math.sin(sim.simTime * 1.1) * 0.008,
        shadowScale: 0.45,
      });
    } else if (p.variant === 'potter') {
      // Clay-Pot Seller carrying heavy bamboo yoke: slow balanced gait & gentle shoulder-yoke sway
      pushSprite('potterWalker', p.x, p.z, 168, {
        flip: p.flip,
        bobPx: Math.abs(Math.sin(p.stridePhase)) * -2.6,
        tiltRad: Math.sin(p.stridePhase) * 0.024,
        shadowScale: 0.34,
      });
    } else {
      // Balloon Seller: brisk buoyant stride & gentle breeze bob on the colourful balloons
      pushSprite('balloonSeller', p.x, p.z, 178, {
        flip: p.flip,
        bobPx: Math.abs(Math.sin(p.stridePhase)) * -3.4,
        tiltRad: Math.sin(p.stridePhase) * 0.02 + Math.sin(sim.simTime * 2.2) * 0.014,
        shadowScale: 0.34,
      });
    }
  }

  // 5. Cow removed per user request (keeping only cohesive hand-painted street life)

  // 6. Traffic Vehicles (one-shot right-side passing yellow car at pickup)
  for (const v of sim.vehicles) {
    if (v.oneShot && (!v.triggered || v.completed)) continue;
    if (!v.oneShot && (storyT < v.activeChapterMinT || storyT > v.activeChapterMaxT)) continue;
    const isMoving = v.speed > 1;

    if (v.kind === 'cyclist') {
      // Front-facing Cycle Rickshaw (replaces cyclist) with natural heavy pedaling sway & tire motion
      const pedalPhase = v.wheelAngle * 0.65;
      pushSprite('cycleRickshaw', v.x, v.z, 188, {
        bobPx: isMoving ? Math.abs(Math.sin(pedalPhase)) * -2.6 : 0,
        tiltRad: isMoving ? Math.sin(pedalPhase) * 0.032 : 0,
        shadowScale: 0.44,
        overlay: (ctx, dw, dh) => {
          if (!isMoving) return;
          // Downward-moving tire tread marks on front & side rickshaw wheels synced to wheelAngle
          const tread = (v.wheelAngle / (Math.PI * 2)) % 1;
          ctx.strokeStyle = 'rgba(246, 233, 207, 0.45)';
          ctx.lineWidth = Math.max(1.2, dw * 0.014);
          const yOff = -dh * (0.04 + tread * 0.16);
          ctx.beginPath();
          // Center front wheel
          ctx.moveTo(-dw * 0.02, yOff);
          ctx.lineTo(dw * 0.03, yOff);
          // Left & right rear wheels
          ctx.moveTo(-dw * 0.36, yOff - dh * 0.04);
          ctx.lineTo(-dw * 0.31, yOff - dh * 0.04);
          ctx.moveTo(dw * 0.31, yOff - dh * 0.04);
          ctx.lineTo(dw * 0.36, yOff - dh * 0.04);
          ctx.stroke();
        },
      });
    } else if (v.kind === 'scooter') {
      const scAsset: AssetKey = v.variant === 'scooterCream' ? 'scooterCream' : 'scooterBlue';
      const scH = v.variant === 'scooterCream' ? 154 : 162;
      pushSprite(scAsset, v.x, v.z, scH, {
        bobPx: isMoving ? Math.sin(v.wheelAngle * 1.2) * 0.9 : 0,
        tiltRad: isMoving ? Math.sin(v.wheelAngle * 0.4) * 0.014 : 0,
        shadowScale: 0.36,
        overlay: (ctx, dw, dh) => {
          if (!isMoving) return;
          const tread = (v.wheelAngle / (Math.PI * 2)) % 1;
          ctx.strokeStyle = 'rgba(246, 233, 207, 0.45)';
          ctx.lineWidth = Math.max(1.2, dw * 0.016);
          const yOff = -dh * (0.04 + tread * 0.14);
          ctx.beginPath();
          ctx.moveTo(-dw * 0.03, yOff);
          ctx.lineTo(dw * 0.03, yOff);
          ctx.stroke();
        },
      });
    } else {
      const carAsset: AssetKey =
        v.variant === 'carRed'
          ? 'carRed'
          : v.variant === 'carBlue'
          ? 'carBlue'
          : 'carYellow';
      pushSprite(carAsset, v.x, v.z, 154, {
        bobPx: isMoving ? Math.sin(v.wheelAngle * 0.9) * 0.7 : 0,
        shadowScale: 0.44,
        overlay: (ctx, dw, dh) => {
          if (!isMoving) return;
          const tread = (v.wheelAngle / (Math.PI * 2)) % 1;
          ctx.strokeStyle = 'rgba(246, 233, 207, 0.38)';
          ctx.lineWidth = Math.max(1.2, dw * 0.014);
          const yOff = -dh * (0.04 + tread * 0.12);
          ctx.beginPath();
          ctx.moveTo(-dw * 0.38, yOff);
          ctx.lineTo(-dw * 0.27, yOff);
          ctx.moveTo(dw * 0.27, yOff);
          ctx.lineTo(dw * 0.38, yOff);
          ctx.stroke();
        },
      });
    }
  }

  // 7. Rising Tea Stall Steam
  for (const tz of [1350, -1370, -3410]) {
    const dz = tz - cameraZ;
    const alpha = distAlpha(dz);
    if (alpha <= 0.02) continue;
    const sc = F / (dz + F);
    const sx = centerX - 305 * sc;
    const sy = HORIZON_Y + (GROUND_Y - HORIZON_Y) * sc - 72 * sc;
    items.push({
      dz,
      draw: (ctx) => drawTeaSteam(ctx, sx, sy, sc, alpha, sim.simTime),
    });
  }

  // 8. Gliding Sky Birds
  {
    const birdDz = 120;
    const sx = centerX + Math.sin(sim.simTime * 0.45) * 260;
    const sy = HORIZON_Y - 125 + Math.cos(sim.simTime * 0.8) * 18;
    items.push({
      dz: birdDz,
      draw: (ctx) => drawFlyingBirds(ctx, sx, sy, 1.0, 0.88, sim.simTime),
    });
  }

  return items;
}

function drawTeaSteam(
  ctx: CanvasRenderingContext2D,
  sx: number,
  sy: number,
  sc: number,
  alpha: number,
  time: number
): void {
  ctx.save();
  for (let i = 0; i < 3; i++) {
    const p = (time * 0.45 + i * 0.33) % 1;
    const wy = sy - p * 46 * sc;
    const wx = sx + Math.sin(p * 6 + i) * 7 * sc;
    ctx.globalAlpha = alpha * (1 - p) * 0.45;
    ctx.fillStyle = '#FFF9EC';
    ctx.beginPath();
    ctx.arc(wx, wy, (4 + p * 7) * sc, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

function drawFlyingBirds(
  ctx: CanvasRenderingContext2D,
  sx: number,
  sy: number,
  sc: number,
  alpha: number,
  time: number
): void {
  ctx.save();
  ctx.globalAlpha = alpha;
  for (let i = 0; i < 3; i++) {
    const bx = sx + (i - 1) * 28 * sc;
    const by = sy + Math.sin(time * 2.5 + i) * 12 * sc;
    const flap = Math.sin(time * 9 + i * 1.4) * 6 * sc;
    ctx.strokeStyle = i === 1 ? '#47683B' : '#535A60';
    ctx.lineWidth = Math.max(1.4, 2.2 * sc);
    ctx.beginPath();
    ctx.moveTo(bx - 10 * sc, by + flap);
    ctx.quadraticCurveTo(bx - 4 * sc, by - 6 * sc, bx, by);
    ctx.quadraticCurveTo(bx + 4 * sc, by - 6 * sc, bx + 10 * sc, by + flap);
    ctx.stroke();
  }
  ctx.restore();
}
