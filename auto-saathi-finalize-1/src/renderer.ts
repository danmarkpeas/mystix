import type { AssetMap } from './assets';
import { buildHandPaintedCityCatalog, type BuildingVariant } from './cityPalette';
import type { ActiveDialogueSpec } from './comicBubbles';
import { collectLivingActors } from './livingWorld';
import { computeBlackAutoCorridor, computeHeroCorridor, POS_A } from './physicsWorld';
import type { CityBuilding, StreetWorld, WorldProp } from './streetWorld';
import type { TrafficSimulation } from './trafficSim';
import { buildUniqueTreeCatalog, type UniqueTreeVariant } from './treeCatalog';

const H = 900;
const HORIZON_Y = H * 0.4; // 360 — street-level human eye-height perspective
const GROUND_Y = H * 0.93; // 837
const F = 465;

const INK = '#3A1D12';

function clamp(v: number, lo: number, hi: number): number {
  return v < lo ? lo : v > hi ? hi : v;
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = clamp((x - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}

interface DrawItem {
  dz: number;
  draw: (ctx: CanvasRenderingContext2D) => void;
}

export class StreetRenderer {
  private assets: AssetMap;
  private catalog: BuildingVariant[];
  private treeVariants: UniqueTreeVariant[];
  private mistSprites: HTMLCanvasElement[];
  private buildings: CityBuilding[];
  private props: WorldProp[];
  private leftLampsZ: number[];
  private rightLampsZ: number[];

  constructor(assets: AssetMap, world: StreetWorld) {
    this.assets = assets;
    this.catalog = buildHandPaintedCityCatalog(assets);
    this.treeVariants = buildUniqueTreeCatalog(assets);
    this.mistSprites = this.buildMistSprites();
    this.buildings = world.buildings;
    this.props = world.props;
    this.leftLampsZ = world.leftLampsZ;
    this.rightLampsZ = world.rightLampsZ;
  }

  /**
   * Pre-bakes 3 organic, edge-free wispy white mist/smoke sprites (192x192 each)
   * using layered asymmetric radial gradients so runtime rendering is ultra-light on phones.
   */
  private buildMistSprites(): HTMLCanvasElement[] {
    const sprites: HTMLCanvasElement[] = [];
    for (let variant = 0; variant < 3; variant++) {
      const size = 192;
      const c = document.createElement('canvas');
      c.width = size;
      c.height = size;
      const g = c.getContext('2d')!;
      let seed = 4127 + variant * 1973;
      const rand = () => {
        seed = (seed * 1664525 + 1013904223) >>> 0;
        return seed / 0xffffffff;
      };

      // Layer 18 soft overlapping asymmetric puffs well inside bounds (creamy core, zero hard edges!)
      for (let i = 0; i < 18; i++) {
        const ang = rand() * Math.PI * 2;
        const dist = (0.05 + rand() * 0.23) * size;
        const px = size * 0.5 + Math.cos(ang) * dist;
        const py = size * 0.5 + Math.sin(ang) * dist * 0.72;
        const r = (0.15 + rand() * 0.22) * size;
        const peak = i < 5 ? 0.44 : 0.22 + rand() * 0.14;

        const grad = g.createRadialGradient(px, py, 0, px, py, r);
        grad.addColorStop(0, `rgba(255, 255, 255, ${peak.toFixed(3)})`);
        grad.addColorStop(0.45, `rgba(255, 255, 255, ${(peak * 0.48).toFixed(3)})`);
        grad.addColorStop(1, 'rgba(255, 255, 255, 0)');
        g.fillStyle = grad;
        g.beginPath();
        g.arc(px, py, r, 0, Math.PI * 2);
        g.fill();
      }
      sprites.push(c);
    }
    return sprites;
  }

  public render(
    ctx: CanvasRenderingContext2D,
    vw: number,
    vh: number,
    dpr: number,
    t: number,
    elapsedSec: number,
    reducedMotion: boolean,
    sim: TrafficSimulation,
    debugMode = false
  ): void {
    const aspect = vw / Math.max(1, vh);
    const logicalW = Math.max(620, H * aspect);
    const centerX = logicalW * 0.5;
    const viewScale = vh / H;
    const offsetX = (vw - logicalW * viewScale) * 0.5;

    ctx.save();
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, vw, vh);

    // Map logical (logicalW x H) into viewport (vw x vh)
    ctx.translate(offsetX, 0);
    ctx.scale(viewScale, viewScale);

    // Compute cameraZ from t (V8 Problem–Solution pacing: city journey t = 5.20..7.35):
    const driveProgress = smoothstep(5.20, 7.35, t);
    const cameraZ = -4400 * driveProgress;

    // 1. Ghibli-Indian daytime blue sky, towering cumulus clouds, hilltop fort & waving Tiranga
    this.drawSky(ctx, logicalW, driveProgress, elapsedSec, reducedMotion);

    // 2. Ground plane, lush grassy verges, sun-baked weathered Indian macadam road & dashes
    this.drawRoadAndSidewalks(ctx, logicalW, centerX, cameraZ);

    // 3. Collect all 3D-extruded connected city buildings + props + hero characters
    const drawList: DrawItem[] = [];

    for (const b of this.buildings) {
      const dzFront = b.z - cameraZ;
      if (dzFront <= -240 || dzFront > 2600) continue;

      const variant = this.catalog[b.variantIndex % this.catalog.length];
      const scFront = F / (dzFront + F);

      const aspect = variant.width / Math.max(1, variant.height);
      const dhFront = b.worldH * scFront;
      const dwFront = dhFront * aspect;

      // Anchor inner street-facing buildings by their INNER edge (|x| >= 313, cleanly outside the ±255 road & grass verge)
      // so wide houses can NEVER protrude onto the road or collide with passing vehicles!
      const frontCenterX = b.isOuter
        ? centerX + b.x * scFront
        : centerX + b.side * ((Math.abs(b.x) - 165) * scFront + dwFront * 0.5);
      const syFront = HORIZON_Y + (GROUND_Y - HORIZON_Y) * scFront;

      // Sort outer buildings behind inner buildings at the same depth
      const sortDz = dzFront + (b.isOuter ? 240 : 0);

      drawList.push({
        dz: sortDz,
        draw: (c) => {
          c.save();
          // 100% opaque hand-painted front facade (ZERO flat solid-colored side-wall bars & ZERO building transparency!)
          c.drawImage(
            variant.source,
            frontCenterX - dwFront * 0.5,
            syFront - dhFront,
            dwFront,
            dhFront
          );

          // Soft atmospheric color blending for far distant architecture only (no transparency)
          if (dzFront > 1400) {
            const hazeMix = smoothstep(1400, 2500, dzFront) * 0.34;
            c.fillStyle = `rgba(246, 224, 184, ${hazeMix})`;
            c.fillRect(frontCenterX - dwFront * 0.5, syFront - dhFront, dwFront, dhFront);
          }

          // Animated balcony clothes fluttering & swaying balcony flowers on nearby inner buildings
          if (!b.isOuter && dzFront > 60 && dzFront < 1350) {
            const detailFade = 1 - smoothstep(850, 1350, dzFront);
            const breeze = reducedMotion ? 0 : elapsedSec;
            const bLeft = frontCenterX - dwFront * 0.5;
            const bTop = syFront - dhFront;
            const balcY = bTop + dhFront * 0.36;
            const seed = Math.abs(Math.round(b.z * 0.03 + b.variantIndex * 7));

            c.save();
            c.globalAlpha = 0.92 * detailFade;

            // Gentle fluttering balcony clothesline (2 garments)
            const lineX1 = bLeft + dwFront * 0.22;
            const lineX2 = bLeft + dwFront * 0.78;
            c.strokeStyle = 'rgba(58, 29, 18, 0.55)';
            c.lineWidth = Math.max(1, 1.4 * scFront);
            c.beginPath();
            c.moveTo(lineX1, balcY);
            c.quadraticCurveTo((lineX1 + lineX2) * 0.5, balcY + 5 * scFront, lineX2, balcY);
            c.stroke();

            const clothColors = ['#E0589A', '#F2A516', '#2A9D8F', '#E76F51', '#457B9D', '#F4A261'];
            for (let g = 0; g < 2; g++) {
              const gx = lineX1 + (lineX2 - lineX1) * (g === 0 ? 0.28 : 0.72);
              const gw = dwFront * (g === 0 ? 0.11 : 0.13);
              const gh = dhFront * (g === 0 ? 0.095 : 0.085);
              const sway = Math.sin(breeze * 2.4 + seed + g * 1.9) * (5.5 * scFront);
              const flutter = Math.cos(breeze * 3.8 + seed + g) * (2.2 * scFront);
              c.fillStyle = clothColors[(seed + g * 2) % clothColors.length];
              c.strokeStyle = 'rgba(58, 29, 18, 0.55)';
              c.lineWidth = Math.max(0.8, 1.1 * scFront);
              c.beginPath();
              c.moveTo(gx - gw * 0.45, balcY + 2 * scFront);
              c.lineTo(gx + gw * 0.45, balcY + 2 * scFront);
              c.quadraticCurveTo(gx + gw * 0.5 + sway, balcY + gh * 0.55, gx + gw * 0.42 + sway + flutter, balcY + gh);
              c.quadraticCurveTo(gx + sway * 0.6, balcY + gh + 2 * scFront, gx - gw * 0.42 + sway, balcY + gh);
              c.closePath();
              c.fill();
              c.stroke();
            }

            // Swaying balcony marigold flowers & hanging vines
            const flowerY = bTop + dhFront * 0.455;
            for (let f = 0; f < 4; f++) {
              const fx = bLeft + dwFront * (0.2 + f * 0.2);
              const fSway = Math.sin(breeze * 2.1 + seed + f * 1.3) * (3.2 * scFront);
              const r = Math.max(1.8, 4.4 * scFront);
              // Leaf stem
              c.strokeStyle = '#2E7D32';
              c.lineWidth = Math.max(1, 1.4 * scFront);
              c.beginPath();
              c.moveTo(fx, flowerY - 4 * scFront);
              c.quadraticCurveTo(fx + fSway * 0.5, flowerY + 2 * scFront, fx + fSway, flowerY + 7 * scFront);
              c.stroke();
              // Marigold / hibiscus bloom
              c.fillStyle = f % 2 === 0 ? '#F2A516' : '#E0589A';
              c.beginPath();
              c.arc(fx + fSway, flowerY + 7 * scFront, r, 0, Math.PI * 2);
              c.fill();
            }

            // Rising curling chai teapot steam ONLY on the left-side Raju Tea Stall (where the kettle is visible)
            const isLeftTeaStall =
              b.side === -1 &&
              (variant.id.includes('tea') ||
                variant.shopName.includes('राजू') ||
                variant.shopName.includes('चाय') ||
                variant.shopName.includes('চাহ'));
            if (isLeftTeaStall && !reducedMotion) {
              const kettleX = bLeft + dwFront * 0.43;
              const kettleY = bTop + dhFront * 0.72;
              for (let s = 0; s < 4; s++) {
                const phase = (elapsedSec * 0.45 + s * 0.25 + seed * 0.1) % 1;
                const sy = kettleY - phase * dhFront * 0.16;
                const sx = kettleX + Math.sin(phase * Math.PI * 2.5 + s * 1.4) * (7 * scFront);
                const radius = (3.5 + phase * 8.5) * scFront;
                const steamAlpha = Math.sin(phase * Math.PI) * 0.42 * detailFade;
                c.fillStyle = `rgba(255, 252, 245, ${steamAlpha.toFixed(3)})`;
                c.beginPath();
                c.arc(sx, sy, Math.max(1.2, radius), 0, Math.PI * 2);
                c.fill();
              }
            }
            c.restore();
          }

          c.restore();
        },
      });
    }

    for (const prop of this.props) {
      const dz = prop.z - cameraZ;
      let alpha = this.distanceAlpha(dz);

      if (prop.kind === 'gate') {
        // Fixed in world space at Gandhi Chowk (z = -3960):
        // Visible in front of the approaching auto (dz = 8..310 < autoDz),
        // then the auto passes right UNDER the arch (~t=3.22) and stops at destination (dz = 440).
        if (dz <= -45 || dz > 2350) continue;
        alpha = smoothstep(-45, 8, dz) * this.distanceAlpha(dz);
      } else {
        if (dz <= -F + 40 || dz > 2350) continue;
      }
      if (alpha <= 0.01) continue;

      const scale = F / (dz + F);
      const sx = centerX + prop.x * scale;
      const sy = HORIZON_Y + (GROUND_Y - HORIZON_Y) * scale;

      const img = this.assets[prop.asset];
      const treeVar =
        prop.kind === 'tree'
          ? this.treeVariants[(prop.treeVariant ?? 0) % this.treeVariants.length]
          : null;
      const srcW = treeVar ? treeVar.canvas.width : img.naturalWidth;
      const srcH = treeVar ? treeVar.canvas.height : img.naturalHeight;
      const imgAspect = srcW / Math.max(1, srcH);
      const dh = prop.worldH * scale;
      const dw = dh * imgAspect;

      drawList.push({
        dz,
        draw: (c) => {
          c.save();
          c.globalAlpha = alpha;
          if (
            prop.kind === 'cart' ||
            prop.kind === 'tree' ||
            prop.kind === 'postbox' ||
            prop.kind === 'grazingCow'
          ) {
            this.drawGroundShadow(c, sx, sy, dw * 0.42, Math.max(4, 14 * scale), 0.28 * alpha);
          }
          c.translate(sx, sy);
          if (prop.kind === 'grazingCow' && !reducedMotion) {
            const breath = 1 + Math.sin(elapsedSec * 1.6 + prop.z) * 0.014;
            c.scale(1, breath);
          }
          if (prop.kind === 'tree' && !reducedMotion) {
            // Living wind sway anchored at tree trunk base
            const windShear = Math.sin(elapsedSec * 1.45 + prop.z * 0.013) * 0.026;
            c.transform(1, 0, windShear, 1, 0, 0);
          }
          if (prop.flip) c.scale(-1, 1);
          c.drawImage(treeVar ? treeVar.canvas : img, -dw * 0.5, -dh, dw, dh);
          // Lush grass blades overlapping hooves of the grazing cow so it blends organically into the verge
          if (prop.kind === 'grazingCow') {
            c.fillStyle = '#538627';
            for (let g = -3; g <= 3; g++) {
              const gx = g * dw * 0.13;
              const gh = Math.max(4, (11 + (Math.abs(g * 3) % 5)) * scale);
              c.beginPath();
              c.moveTo(gx - 3 * scale, 2 * scale);
              c.lineTo(gx, -gh);
              c.lineTo(gx + 3 * scale, 2 * scale);
              c.closePath();
              c.fill();
            }
          }

          // Gently drifting sunlit leaves matching THIS specific tree's leaf color
          if (prop.kind === 'tree' && treeVar && !reducedMotion && dz < 1400) {
            const leafAlpha = alpha * (1 - smoothstep(900, 1400, dz)) * 0.85;
            c.globalAlpha = leafAlpha;
            for (let li = 0; li < 5; li++) {
              const p = (elapsedSec * 0.28 + li * 0.2 + Math.abs(prop.z) * 0.001) % 1;
              const lx = (-0.32 + li * 0.16) * dw + Math.sin(p * Math.PI * 3 + li) * 14 * scale;
              const ly = -dh * (0.82 - p * 0.48);
              const rot = p * 5 + li;
              c.save();
              c.translate(lx, ly);
              c.rotate(rot);
              c.fillStyle = li % 2 === 0 ? treeVar.leafColorA : treeVar.leafColorB;
              c.beginPath();
              c.ellipse(0, 0, Math.max(1.8, 4.5 * scale), Math.max(1, 2.2 * scale), 0, 0, Math.PI * 2);
              c.fill();
              c.restore();
            }
          }
          c.restore();
        },
      });
    }

    // 4. Hero state computations across V8 Scenes 1–9 (t = 0..8)
    const hero = this.computeHeroState(t, cameraZ, elapsedSec, reducedMotion);

    // Priya sprite (always preserves exact original face & pink saree)
    if (hero.priyaAlpha > 0.01) {
      const dz = hero.priyaZ - cameraZ;
      const scale = F / (dz + F);
      const sx = centerX + hero.priyaX * scale;
      const sy = HORIZON_Y + (GROUND_Y - HORIZON_Y) * scale + hero.priyaBob * scale;
      const img = hero.priyaWaving ? this.assets.priyaWave : this.assets.priyaPhone;
      const imgAspect = img.naturalWidth / Math.max(1, img.naturalHeight);
      const dh = 235 * scale;
      const dw = dh * imgAspect;

      drawList.push({
        dz,
        draw: (c) => {
          c.save();
          c.globalAlpha = hero.priyaAlpha;
          if (hero.sparkleAlpha > 0.02) {
            this.drawCharacterGlow(c, sx, sy - dh * 0.52, dw * 0.9, dh * 0.58, hero.sparkleAlpha);
          }
          this.drawGroundShadow(c, sx, sy, dw * 0.58, 12 * scale, 0.3 * hero.priyaAlpha);
          c.translate(sx, sy);
          if (hero.priyaTilt !== 0) {
            c.rotate(hero.priyaTilt);
          }
          if (hero.priyaScaleY !== 1) {
            c.scale(1, hero.priyaScaleY);
          }
          c.drawImage(img, -dw * 0.5, -dh, dw, dh);
          if (hero.phoneGlow > 0.02) {
            this.drawPhoneGlow(c, dw * 0.03, -dh * 0.62, 22 * scale, hero.phoneGlow);
          }
          c.restore();
        },
      });
    }

    // First fictional black-and-yellow auto-rickshaw (WAITING at POS_A -> POS_B -> DEPARTING along POS_C)
    if (hero.blackAutoVisible) {
      const dz = hero.blackAutoZ - cameraZ;
      if (dz > -F + 40 && dz < 2350) {
        const scale = F / (dz + F);
        const sx = centerX + hero.blackAutoX * scale;
        const sy = HORIZON_Y + (GROUND_Y - HORIZON_Y) * scale + hero.blackAutoBounce * scale;
        const imgBlack = this.assets.autoBlack;
        const imgAspect = imgBlack.naturalWidth / Math.max(1, imgBlack.naturalHeight);
        const dh = 266 * scale;
        const dw = dh * imgAspect;
        // 100% opaque while visible — never fades out prematurely during departure!
        const alpha = this.distanceAlpha(dz);

        drawList.push({
          dz,
          draw: (c) => {
            c.save();
            c.globalAlpha = alpha;
            this.drawGroundShadow(c, sx, sy, dw * 0.44, 18 * scale, 0.35 * alpha);
            c.translate(sx, sy);
            c.rotate(hero.blackAutoSway);
            c.drawImage(imgBlack, -dw * 0.5, -dh, dw, dh);

            // Animated wheel tread rotation on central front wheel ONLY when moving (stopped when stationary)
            if (hero.blackAutoMoving && !reducedMotion) {
              const wheelW = dw * 0.105;
              const wheelH = dh * 0.165;
              const wheelTop = -wheelH - dh * 0.012;
              c.strokeStyle = 'rgba(215, 222, 230, 0.34)';
              c.lineWidth = Math.max(1, 2.2 * scale);
              for (let k = 0; k < 3; k++) {
                const phase = ((hero.blackAutoWheelPhase + k / 3) % 1 + 1) % 1;
                const ty = wheelTop + phase * wheelH;
                c.beginPath();
                c.moveTo(-wheelW * 0.42, ty);
                c.lineTo(wheelW * 0.42, ty);
                c.stroke();
              }
            }
            c.restore();
          },
        });
      }
    }

    // Hero Green-and-Yellow Auto Saathi sprite (ENTERING distant road -> POS_A -> POS_B -> JOURNEY -> ARRIVED)
    if (hero.autoVisible) {
      const dz = hero.autoZ - cameraZ;
      if (dz > -F + 40 && dz < 2380) {
        const scale = F / (dz + F);
        const sx = centerX + hero.autoX * scale;
        const sy = HORIZON_Y + (GROUND_Y - HORIZON_Y) * scale + hero.autoBounce * scale;
        const imgEmpty = this.assets.autoEmpty;
        const imgSeated = this.assets.autoSeated;
        const imgAspect = imgEmpty.naturalWidth / Math.max(1, imgEmpty.naturalHeight);
        const dh = 268 * scale;
        const dw = dh * imgAspect;
        // Natural distant-horizon emergence (never pops in suddenly)
        const alpha = this.distanceAlpha(dz);

        drawList.push({
          dz,
          draw: (c) => {
            c.save();
            if (hero.sparkleAlpha > 0.02) {
              this.drawCharacterGlow(c, sx, sy - dh * 0.5, dw * 0.72, dh * 0.56, hero.sparkleAlpha);
            }
            this.drawGroundShadow(c, sx, sy, dw * 0.44, 18 * scale, 0.34 * alpha);
            c.translate(sx, sy);
            c.rotate(hero.autoSway);

            if (hero.seatedMix < 0.99) {
              c.globalAlpha = (1 - hero.seatedMix) * alpha;
              c.drawImage(imgEmpty, -dw * 0.5, -dh, dw, dh);
            }
            if (hero.seatedMix > 0.01) {
              c.globalAlpha = hero.seatedMix * alpha;
              c.drawImage(imgSeated, -dw * 0.5, -dh, dw, dh);
            }
            c.restore();
          },
        });
      }
    }

    // Painter's algorithm: merge static props, hero, and continuous Clock B simulated actors
    const livingItems = collectLivingActors(this.assets, sim, centerX, cameraZ, t);
    for (const li of livingItems) {
      drawList.push(li);
    }

    drawList.sort((a, b) => b.dz - a.dz);
    for (const item of drawList) {
      item.draw(ctx);
    }

    // 5. Overhead electric wires in 3D perspective
    this.drawOverheadWires(ctx, centerX, cameraZ);

    // 6. Request / Acceptance dotted line between Priya's phone and Auto (Chapters 1 & 2)
    this.drawBookingSignal(ctx, centerX, cameraZ, t, hero);

    // 7. Overhanging sunlit neem/blossom canopy framing the upper street
    this.drawOverhangingCanopy(ctx, logicalW, driveProgress, elapsedSec, reducedMotion);

    // 8. Marigold petals & golden sparkles in Scene 9 Gandhi Chowk farewell (after payment & rating, t > 10.24)
    if (t > 10.24) {
      const ch5Mix = smoothstep(10.24, 10.46, t);
      this.drawMarigoldPetals(ctx, logicalW, ch5Mix, t, elapsedSec, reducedMotion);
      this.drawSparkles(ctx, centerX, cameraZ, hero, ch5Mix, elapsedSec);
    }

    // 9. Optional development-only collision debug overlay (?debug=1)
    if (debugMode) {
      this.drawDebugOverlay(ctx, centerX, cameraZ, sim);
    }

    ctx.restore();
  }

  /**
   * Projects active V8 character dialogues from world-space speaker heads/mouths
   * into exact CSS viewport pixels for the responsive SVG comic speech bubble layer.
   */
  public getActiveDialogues(
    vw: number,
    vh: number,
    t: number,
    elapsedSec: number,
    reducedMotion: boolean
  ): ActiveDialogueSpec[] {
    const aspect = vw / Math.max(1, vh);
    const logicalW = Math.max(620, H * aspect);
    const centerX = logicalW * 0.5;
    const viewScale = vh / H;
    const offsetX = (vw - logicalW * viewScale) * 0.5;

    const driveProgress = smoothstep(5.20, 7.35, t);
    const cameraZ = -4400 * driveProgress;
    const hero = this.computeHeroState(t, cameraZ, elapsedSec, reducedMotion);

    const projectToViewport = (wx: number, wz: number, headHeight: number) => {
      const dz = wz - cameraZ;
      const sc = F / (dz + F);
      const lx = centerX + wx * sc;
      const ly = HORIZON_Y + (GROUND_Y - HORIZON_Y) * sc - headHeight * sc;
      return {
        x: offsetX + lx * viewScale,
        y: ly * viewScale,
      };
    };

    const list: ActiveDialogueSpec[] = [];

    // 1. Scene 1 (0.00..0.58): Deepa books first app
    if (t < 0.58) {
      const p = projectToViewport(hero.priyaX, hero.priyaZ, 232);
      list.push({
        id: 'scene1-deepa',
        text: 'Gandhi Chowk… ₹80, theek hai.',
        anchorX: p.x,
        anchorY: p.y,
        preferredTail: 'bottom-left',
      });
    }

    // 2. Scene 3a (1.50..1.94): First auto driver asks extra fare
    if (t >= 1.50 && t < 1.94) {
      const p = projectToViewport(hero.blackAutoX, hero.blackAutoZ, 238);
      list.push({
        id: 'scene3a-driver',
        text: 'Madam, 40 rupaye extra lagenge.',
        anchorX: p.x,
        anchorY: p.y,
        preferredTail: 'bottom-left',
      });
    }

    // 3. Scene 3b (1.96..2.34): Deepa surprised
    if (t >= 1.96 && t < 2.34) {
      const p = projectToViewport(hero.priyaX, hero.priyaZ, 232);
      list.push({
        id: 'scene3b-deepa',
        text: 'Extra? Bhaiya, app pe toh 80 rupaye dikha raha hai!',
        anchorX: p.x,
        anchorY: p.y,
        preferredTail: 'bottom-left',
      });
    }

    // 4. Scene 4 (2.36..2.80): Deepa rejects the ride
    if (t >= 2.36 && t < 2.80) {
      const p = projectToViewport(hero.priyaX, hero.priyaZ, 232);
      list.push({
        id: 'scene4-deepa',
        text: 'Achha, rehne dijiye bhaiya.',
        anchorX: p.x,
        anchorY: p.y,
        preferredTail: 'bottom-left',
      });
    }

    // 5. Scene 6a (3.92..4.36): Raju Bhaiya acceptance / approaching
    if (t >= 3.92 && t < 4.36) {
      const p = projectToViewport(hero.autoX, hero.autoZ, 248);
      list.push({
        id: 'scene6a-raju',
        text: 'Ji madam, aa raha hoon.',
        anchorX: p.x,
        anchorY: p.y,
        preferredTail: hero.autoX > 0 ? 'bottom-right' : 'bottom-left',
      });
    }

    // 6. Scene 6b (4.40..4.66): Deepa confirms fare
    if (t >= 4.40 && t < 4.66) {
      const p = projectToViewport(hero.priyaX, hero.priyaZ, 232);
      list.push({
        id: 'scene6b-deepa',
        text: 'Bhaiya, extra toh nahi lenge na?',
        anchorX: p.x,
        anchorY: p.y,
        preferredTail: 'bottom-left',
      });
    }

    // 7. Scene 6c (4.68..4.95): Raju Bhaiya reassurance
    if (t >= 4.68 && t < 4.95) {
      const p = projectToViewport(hero.autoX, hero.autoZ, 248);
      list.push({
        id: 'scene6c-raju',
        text: 'Arey nahi madam, app wala kiraya hi lagega.',
        anchorX: p.x,
        anchorY: p.y,
        preferredTail: 'bottom-left',
      });
    }

    // 8. Scene 7a (4.97..5.18): Raju Bhaiya boarding
    if (t >= 4.97 && t < 5.18) {
      const p = projectToViewport(hero.autoX, hero.autoZ, 248);
      list.push({
        id: 'scene7a-raju',
        text: 'Aaiye madam, baithiye.',
        anchorX: p.x,
        anchorY: p.y,
        preferredTail: 'bottom-left',
      });
    }

    // 9. Scene 7b (5.20..5.45): Deepa happy response
    if (t >= 5.20 && t < 5.45) {
      const p = projectToViewport(hero.autoX + 18, hero.autoZ, 248);
      list.push({
        id: 'scene7b-deepa',
        text: 'Achha, chaliye phir!',
        anchorX: p.x,
        anchorY: p.y,
        preferredTail: 'bottom-left',
      });
    }

    // 10 & 11. Scene 9 FAREWELL (t >= 10.28, after payment & rating complete): Gandhi Chowk thank you & farewell
    if (t >= 10.28) {
      const pp = projectToViewport(hero.priyaX, hero.priyaZ, 232);
      const ap = projectToViewport(hero.autoX, hero.autoZ, 248);
      list.push({
        id: 'scene9a-deepa',
        text: 'Thank you, bhaiya!',
        anchorX: pp.x,
        anchorY: pp.y,
        preferredTail: 'bottom-right',
      });
      list.push({
        id: 'scene9b-raju',
        text: 'Ji madam, phir milenge!',
        anchorX: ap.x,
        anchorY: ap.y,
        preferredTail: 'bottom-left',
        liftY: 18,
      });
    }

    return list;
  }

  private drawDebugOverlay(
    ctx: CanvasRenderingContext2D,
    centerX: number,
    cameraZ: number,
    sim: TrafficSimulation
  ): void {
    const projectPt = (wx: number, wz: number) => {
      const dz = wz - cameraZ;
      if (dz <= -F + 40) return null;
      const sc = F / (dz + F);
      return {
        x: centerX + wx * sc,
        y: HORIZON_Y + (GROUND_Y - HORIZON_Y) * sc,
      };
    };

    const drawBox = (x: number, z: number, hw: number, hl: number, color: string) => {
      const p1 = projectPt(x - hw, z - hl);
      const p2 = projectPt(x + hw, z - hl);
      const p3 = projectPt(x + hw, z + hl);
      const p4 = projectPt(x - hw, z + hl);
      if (!p1 || !p2 || !p3 || !p4) return;
      ctx.strokeStyle = color;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(p1.x, p1.y);
      ctx.lineTo(p2.x, p2.y);
      ctx.lineTo(p3.x, p3.y);
      ctx.lineTo(p4.x, p4.y);
      ctx.closePath();
      ctx.stroke();
    };

    ctx.save();
    for (const b of sim.physics.staticBodies) {
      const dz = b.z - cameraZ;
      if (dz < -40 || dz > 1600) continue;
      const color =
        b.category === 'STATIC_TREE'
          ? '#47D16C'
          : b.category === 'STATIC_CART'
          ? '#F2A516'
          : 'rgba(220, 70, 50, 0.7)';
      drawBox(b.x, b.z, b.halfW, b.halfL, color);
    }
    for (const b of sim.physics.dynamicBodies) {
      const color =
        b.category === 'HERO_AUTO'
          ? '#00FF88'
          : b.category === 'ANIMAL_COW'
          ? '#FFD700'
          : b.category === 'CHILD'
          ? '#FF66B2'
          : '#38BDF8';
      drawBox(b.x, b.z, b.halfW, b.halfL, color);
    }

    // Cow crossing reservation corridor highlight
    if (sim.cow.crossingReserved) {
      drawBox(0, sim.cow.z, 205, 45, '#FFD700');
    }

    // Compact debug HUD
    ctx.fillStyle = 'rgba(20, 10, 5, 0.82)';
    ctx.fillRect(16, 78, 280, 56);
    ctx.fillStyle = sim.violationCount === 0 ? '#4ADE80' : '#F87171';
    ctx.font = '700 13px monospace';
    ctx.textAlign = 'left';
    ctx.fillText(
      `DEBUG | Violations: ${sim.violationCount} | MaxPen: ${sim.maxPenetration.toFixed(2)}`,
      24,
      98
    );
    ctx.fillStyle = '#F6E9CF';
    ctx.fillText(
      `Cow: ${sim.cow.state} | Vehicles: ${sim.vehicles.length}`,
      24,
      120
    );
    ctx.restore();
  }

  private distanceAlpha(dz: number): number {
    // Keep nearby props 100% opaque until culled off-screen; gentle far-horizon blend only
    if (dz > 1850) {
      return clamp(1 - smoothstep(1850, 2400, dz), 0, 1);
    }
    return 1;
  }

  private drawSky(
    ctx: CanvasRenderingContext2D,
    logicalW: number,
    driveProgress: number,
    elapsedSec: number,
    reducedMotion: boolean
  ): void {
    const centerX = logicalW * 0.5;
    const skyImg = this.assets.v7SkyHills;

    // 1. Hand-painted V7 Ghibli-Indian daytime cobalt sky & industrial skyline
    // Anchor the industrial skyline band (~82% down the sky image) cleanly at HORIZON_Y + 8
    // so the factories, silos, water tower & green hills are clearly visible on desktop & mobile!
    const targetH = HORIZON_Y + 42;
    const aspect = skyImg.naturalWidth / Math.max(1, skyImg.naturalHeight);
    const drawW = Math.max(logicalW, targetH * aspect);
    const drawH = Math.max(targetH, drawW / aspect);
    const drawX = (logicalW - drawW) * 0.5;
    const drawY = Math.min(0, HORIZON_Y + 8 - drawH * 0.82) - driveProgress * 8;
    ctx.drawImage(skyImg, drawX, drawY, drawW, drawH);

    // 1b. Dreamy multi-layered wispy white mist/smoke drifting right-to-left with gentle upward curl
    this.drawSkyMist(ctx, logicalW, elapsedSec, reducedMotion);

    // 2. Respectful 3:2 waving Indian National Flag (Tiranga) on right horizon mast
    ctx.save();
    const fx = Math.min(logicalW - 125, centerX + 495);
    const fy = 112;
    ctx.strokeStyle = '#50565E';
    ctx.lineWidth = 3.4;
    ctx.beginPath();
    ctx.moveTo(fx, fy - 10);
    ctx.lineTo(fx, HORIZON_Y - 4);
    ctx.stroke();

    ctx.fillStyle = '#E5B43B';
    ctx.beginPath();
    ctx.arc(fx, fy - 12, 4.5, 0, Math.PI * 2);
    ctx.fill();

    const fw = 84;
    const fh = 56;
    const bandH = fh / 3;
    const wave = reducedMotion ? 0 : Math.sin(elapsedSec * 3.8) * 5;
    const wave2 = reducedMotion ? 0 : Math.cos(elapsedSec * 3.8) * 3;
    const stripes = ['#FF7722', '#FFFFFF', '#138808'];
    for (let s = 0; s < 3; s++) {
      const y0 = fy + s * bandH;
      const y1 = y0 + bandH;
      ctx.fillStyle = stripes[s];
      ctx.beginPath();
      ctx.moveTo(fx + 2, y0);
      ctx.bezierCurveTo(fx + fw * 0.35, y0 + wave, fx + fw * 0.7, y0 - wave2, fx + fw, y0 + wave * 0.5);
      ctx.lineTo(fx + fw, y1 + wave * 0.5);
      ctx.bezierCurveTo(fx + fw * 0.7, y1 - wave2, fx + fw * 0.35, y1 + wave, fx + 2, y1);
      ctx.closePath();
      ctx.fill();
    }
    const cx = fx + fw * 0.5;
    const cy = fy + fh * 0.5 + wave * 0.35;
    const r = bandH * 0.42;
    ctx.strokeStyle = '#0A2E8A';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.stroke();
    ctx.lineWidth = 0.8;
    for (let k = 0; k < 24; k++) {
      const a = (k / 24) * Math.PI * 2;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r);
      ctx.stroke();
    }
    ctx.restore();
  }

  /**
   * 3-depth-layer wispy white mist/smoke drifting calmly from right to left
   * with gentle upward curl, organic stretching/folding/dissolving, zero hard edges,
   * and a serene still frame when prefers-reduced-motion is active.
   */
  private drawSkyMist(
    ctx: CanvasRenderingContext2D,
    logicalW: number,
    elapsedSec: number,
    reducedMotion: boolean
  ): void {
    if (this.mistSprites.length === 0) return;
    const t = reducedMotion ? 14.2 : elapsedSec;
    const span = logicalW + 520;

    // 3 depth layers: back (large, slow, faint) -> mid (medium, swirling) -> front (smaller, brighter, faster)
    const layers = [
      { count: 7, speed: 18.0, baseScale: 2.35, baseAlpha: 0.38, yMin: 48, yMax: 230, curlAmp: 20, rotAmp: 0.38 },
      { count: 8, speed: 29.0, baseScale: 1.55, baseAlpha: 0.50, yMin: 38, yMax: 250, curlAmp: 26, rotAmp: 0.56 },
      { count: 9, speed: 42.0, baseScale: 1.02, baseAlpha: 0.60, yMin: 32, yMax: 265, curlAmp: 32, rotAmp: 0.72 },
    ];

    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 0, logicalW, HORIZON_Y + 24);
    ctx.clip();

    layers.forEach((layer, li) => {
      for (let i = 0; i < layer.count; i++) {
        // Golden-ratio spacing so no repeating pattern ever emerges
        const seed = (i * 0.6180339887 + li * 0.317) % 1;
        const speedJitter = 0.84 + ((i * 37 + li * 19) % 10) * 0.032;
        const progress = ((seed + (t * layer.speed * speedJitter) / span) % 1 + 1) % 1;

        // Right-to-left calm drift with gentle upward curl
        const x = logicalW + 260 - progress * span;
        const baseY = layer.yMin + ((seed * 1.73 + i * 0.29) % 1) * (layer.yMax - layer.yMin);
        const upwardCurl = -progress * layer.curlAmp * 1.6 + Math.sin(t * 0.26 + i * 2.1 + li) * (layer.curlAmp * 0.55);
        const y = baseY + upwardCurl;

        // Continuous organic stretching, folding & dissolving
        const stretchX = layer.baseScale * (1.18 + Math.sin(t * 0.21 + i * 1.7 + li) * 0.26);
        const stretchY = layer.baseScale * (0.76 + Math.cos(t * 0.18 + i * 2.3 + li) * 0.20);
        const rot = Math.sin(t * 0.14 + i * 1.9 + li * 0.7) * layer.rotAmp + (i % 2 === 0 ? -0.18 : 0.14);

        // Smooth edge fade + natural creamy-to-translucent breathing
        const edgeFade = Math.sin(progress * Math.PI);
        const breath = 0.58 + 0.42 * Math.sin(t * 0.31 + i * 2.7 + li * 1.3);
        const alpha = layer.baseAlpha * edgeFade * breath;
        if (alpha <= 0.01) continue;

        const sprite = this.mistSprites[(i + li) % this.mistSprites.length];
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.translate(x, y);
        ctx.rotate(rot);
        ctx.scale(stretchX, stretchY);
        ctx.drawImage(sprite, -96, -96, 192, 192);
        ctx.restore();
      }
    });

    ctx.restore();
  }

  private drawRoadAndSidewalks(
    ctx: CanvasRenderingContext2D,
    logicalW: number,
    centerX: number,
    cameraZ: number
  ): void {
    // 1. Warm sunlit Indian earth & lush countryside ground base (no empty flat slabs)
    const groundGrad = ctx.createLinearGradient(0, HORIZON_Y, 0, H);
    groundGrad.addColorStop(0, '#558438');
    groundGrad.addColorStop(0.24, '#7A8E4E');
    groundGrad.addColorStop(0.58, '#A9926A');
    groundGrad.addColorStop(1, '#B89D73');
    ctx.fillStyle = groundGrad;
    ctx.fillRect(0, HORIZON_Y, logicalW, H - HORIZON_Y);

    // 2. True 3D perspective scanline weathered Indian macadam road + sandy shoulders + wild grass verges
    const roadImg = this.assets.v7RoadStrip;
    const imgW = roadImg.naturalWidth;
    const imgH = roadImg.naturalHeight;
    const worldStripHalfW = 440; // covers weathered asphalt (255) + sandy shoulders & wild grass verges (185)
    const zTile = 780;
    const yStart = Math.ceil(HORIZON_Y + 3);
    const sliceH = 2;

    for (let y = yStart; y < H; y += sliceH) {
      const sc = (y - HORIZON_Y) / (GROUND_Y - HORIZON_Y);
      if (sc <= 0.015) continue;
      const dz = F / sc - F;
      const worldZ = dz + cameraZ;
      const halfPx = worldStripHalfW * sc;
      const vNorm = ((worldZ / zTile) % 1 + 1) % 1;
      // Seamless mirror-tiling so weathered cracks & foliage shadows never show a hard seam
      const triV = vNorm < 0.5 ? vNorm * 2 : (1 - vNorm) * 2;
      const srcY = Math.min(imgH - 2, Math.floor(triV * (imgH - 2)));
      ctx.drawImage(
        roadImg,
        0,
        srcY,
        imgW,
        2,
        centerX - halfPx,
        y,
        halfPx * 2,
        sliceH + 0.6
      );
    }

    // Soft atmospheric blend where the distant road meets the hillside town
    const distHaze = ctx.createLinearGradient(0, HORIZON_Y - 6, 0, HORIZON_Y + 56);
    distHaze.addColorStop(0, 'rgba(148, 198, 166, 0.45)');
    distHaze.addColorStop(0.5, 'rgba(208, 222, 206, 0.22)');
    distHaze.addColorStop(1, 'rgba(208, 222, 206, 0)');
    ctx.fillStyle = distHaze;
    ctx.fillRect(0, HORIZON_Y - 6, logicalW, 62);

    // Perspective road dashes ONLY in the wider Bazaar road (-3500 <= z <= -250),
    // never inside the quiet stone-paved residential lane (z > -250) or Gandhi Chowk square
    const spacing = 160;
    const dashLen = 75;
    const firstZ = Math.floor((cameraZ - 260) / spacing) * spacing;
    const lastZ = cameraZ + 2200;

    for (let z = firstZ; z <= lastZ; z += spacing) {
      if (z > -250 || z < -3500) continue;
      const dz1 = z - cameraZ;
      const dz2 = z + dashLen - cameraZ;
      if (dz2 <= -F + 45 || dz1 > 2100) continue;

      const clampedDz1 = Math.max(-F + 45, dz1);
      const sc1 = F / (clampedDz1 + F);
      const sc2 = F / (dz2 + F);
      const y1 = HORIZON_Y + (GROUND_Y - HORIZON_Y) * sc1;
      const y2 = HORIZON_Y + (GROUND_Y - HORIZON_Y) * sc2;
      const hw1 = 6.5 * sc1;
      const hw2 = 6.5 * sc2;

      const alpha = 1 - smoothstep(1400, 2100, dz1);
      ctx.fillStyle = `rgba(246, 233, 207, ${0.86 * alpha})`;
      ctx.beginPath();
      ctx.moveTo(centerX - hw1, y1);
      ctx.lineTo(centerX + hw1, y1);
      ctx.lineTo(centerX + hw2, y2);
      ctx.lineTo(centerX - hw2, y2);
      ctx.closePath();
      ctx.fill();
    }

    // Exact matching dark leaf-silhouette shadows cast onto the road directly from each tree's trunk base!
    ctx.save();
    for (const prop of this.props) {
      if (prop.kind !== 'tree') continue;
      const dz = prop.z - cameraZ;
      if (dz <= 20 || dz > 1800) continue;
      const sc = F / (dz + F);
      const sx = centerX + prop.x * sc;
      const sy = HORIZON_Y + (GROUND_Y - HORIZON_Y) * sc;
      const distFade = 1 - smoothstep(1050, 1800, dz);
      if (distFade <= 0.01) continue;

      const treeVar = this.treeVariants[(prop.treeVariant ?? 0) % this.treeVariants.length];
      const aspect = treeVar.shadowCanvas.width / Math.max(1, treeVar.shadowCanvas.height);
      const dh = prop.worldH * sc;
      const dw = dh * aspect;
      // Lean shadow consistently from the tree's side across the road edge (rich dark leafy silhouette!)
      const leanDir = prop.x < 0 ? 1 : -1;

      ctx.save();
      ctx.globalAlpha = 0.52 * distFade;
      ctx.translate(sx, sy);
      // Flatten exact leaf/frond silhouette onto the ground plane & cast cleanly across the road
      ctx.transform(1, 0, leanDir * 1.05, -0.28, 0, 0);
      if (prop.flip) ctx.scale(-1, 1);
      ctx.drawImage(treeVar.shadowCanvas, -dw * 0.5, -dh, dw, dh);
      ctx.restore();
    }
    ctx.restore();

    // Scattered marigold blooms & white blossoms along the road edges
    const flowerStep = 170;
    const firstFlowerZ = Math.floor((cameraZ - 200) / flowerStep) * flowerStep;
    for (let z = firstFlowerZ; z <= cameraZ + 1650; z += flowerStep) {
      const dz = z - cameraZ;
      if (dz <= 40) continue;
      const sc = F / (dz + F);
      const sy = HORIZON_Y + (GROUND_Y - HORIZON_Y) * sc;
      const distFade = 1 - smoothstep(900, 1650, dz);
      if (distFade <= 0.02) continue;

      const idx = Math.abs(Math.round(z / flowerStep));
      const side = idx % 2 === 0 ? -1 : 1;
      const fx = centerX + side * (162 + (idx % 3) * 18) * sc;

      ctx.save();
      ctx.globalAlpha = 0.85 * distFade;
      // Marigold bloom
      ctx.fillStyle = idx % 3 === 0 ? '#E87A14' : '#F2A516';
      ctx.strokeStyle = INK;
      ctx.lineWidth = Math.max(0.8, 1.3 * sc);
      ctx.beginPath();
      ctx.arc(fx, sy, Math.max(1.5, 5.2 * sc), 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Tiny white blossom & green leaf nearby
      ctx.fillStyle = '#FFF8E6';
      ctx.beginPath();
      ctx.arc(fx - side * 18 * sc, sy + 3 * sc, Math.max(1, 3.2 * sc), 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#538D38';
      ctx.beginPath();
      ctx.ellipse(fx + side * 14 * sc, sy - 2 * sc, Math.max(1.2, 5 * sc), Math.max(0.8, 2.2 * sc), 0.4, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  private drawOverheadWires(
    ctx: CanvasRenderingContext2D,
    centerX: number,
    cameraZ: number
  ): void {
    const drawSpan = (z1: number, x1: number, z2: number, x2: number, sag: number) => {
      const dz1 = z1 - cameraZ;
      const dz2 = z2 - cameraZ;
      if (dz1 <= -F + 60 || dz2 <= -F + 60 || (dz1 > 2100 && dz2 > 2100)) return;
      const s1 = F / (dz1 + F);
      const s2 = F / (dz2 + F);
      const sx1 = centerX + x1 * s1;
      const sy1 = HORIZON_Y + (GROUND_Y - HORIZON_Y) * s1 - 245 * s1;
      const sx2 = centerX + x2 * s2;
      const sy2 = HORIZON_Y + (GROUND_Y - HORIZON_Y) * s2 - 245 * s2;
      const alpha = 0.32 * Math.min(this.distanceAlpha(dz1), this.distanceAlpha(dz2));
      if (alpha <= 0.02) return;

      ctx.save();
      ctx.strokeStyle = `rgba(58, 29, 18, ${alpha})`;
      ctx.lineWidth = Math.max(1, 1.8 * ((s1 + s2) * 0.5));
      ctx.beginPath();
      ctx.moveTo(sx1, sy1);
      ctx.quadraticCurveTo(
        (sx1 + sx2) * 0.5,
        (sy1 + sy2) * 0.5 + sag * ((s1 + s2) * 0.5),
        sx2,
        sy2
      );
      ctx.stroke();
      ctx.restore();
    };

    for (let i = 0; i < this.leftLampsZ.length - 1; i++) {
      drawSpan(this.leftLampsZ[i], -292, this.leftLampsZ[i + 1], -292, 22);
      drawSpan(this.leftLampsZ[i], -292, this.leftLampsZ[i + 1], -292, 34);
    }
    for (let i = 0; i < this.rightLampsZ.length - 1; i++) {
      drawSpan(this.rightLampsZ[i], 292, this.rightLampsZ[i + 1], 292, 22);
      drawSpan(this.rightLampsZ[i], 292, this.rightLampsZ[i + 1], 292, 34);
    }
    // Cross-street wires every other pole
    for (let i = 0; i < Math.min(this.leftLampsZ.length, this.rightLampsZ.length); i += 2) {
      drawSpan(this.leftLampsZ[i], -292, this.rightLampsZ[i], 292, 28);
    }
  }

  private computeHeroState(
    t: number,
    _cameraZ: number,
    elapsedSec: number,
    reducedMotion: boolean
  ) {
    // V8 Problem–Solution Pacing (t in [0, 8]):
    // Priya stands safely on left roadside (x = -290, z = 160).
    let priyaX = -290;
    let priyaZ = 160;
    let priyaAlpha = 1;
    let priyaWaving = false;
    let priyaBob = 0;
    let priyaTilt = 0;
    let priyaScaleY = 1;

    // Phone glows softly when booking RIDEORA (0..0.65) and when switching to Auto Saathi (3.05..3.95)
    let phoneGlow =
      (1 - smoothstep(0.55, 0.72, t)) * 0.45 +
      smoothstep(3.05, 3.25, t) * (1 - smoothstep(3.85, 4.15, t)) * 1.0;

    // Subtle emotional posture shifts during extra fare surprise, disappointment & calm rejection
    if (!reducedMotion) {
      if (t >= 1.55 && t < 2.35) {
        const reactT = smoothstep(1.55, 1.85, t) * (1 - smoothstep(2.22, 2.38, t));
        priyaTilt = -0.024 * reactT; // slight surprised lean back
        priyaScaleY = 1 + 0.012 * reactT;
      } else if (t >= 2.35 && t < 2.95) {
        const rejectT = smoothstep(2.35, 2.55, t) * (1 - smoothstep(2.78, 2.95, t));
        priyaTilt = -0.018 * rejectT; // calm polite refusal posture
      } else if (t >= 3.25 && t < 4.55) {
        const hopefulT = smoothstep(3.25, 3.55, t) * (1 - smoothstep(4.35, 4.55, t));
        priyaTilt = 0.014 * hopefulT;
      }
    }

    // Scene 7 (t = 4.95..5.20, BOARDING): Priya walks naturally from left roadside ONLY to left passenger door (-206)
    // strictly AFTER transparent fare confirmation (4.68..4.95) and completes boarding BEFORE JOURNEY (5.20)!
    if (t >= 4.95 && t < 7.35) {
      const walkT = smoothstep(4.95, 5.14, t);
      const stepInLift = smoothstep(5.05, 5.16, t) * -14;
      priyaX = lerp(-290, -206, walkT);
      priyaZ = lerp(160, 152, walkT);
      priyaAlpha = 1 - smoothstep(5.06, 5.17, t);
      priyaBob = Math.abs(Math.sin(walkT * Math.PI * 3)) * -7 + stepInLift;
      priyaTilt = 0;
      priyaScaleY = 1;
    } else if (t >= 7.35) {
      // Scene 9 (t = 7.68..7.96): Deepa naturally steps down at Gandhi Chowk, looks at phone to pay & rate,
      // and waves happily once FAREWELL starts at t >= 10.28!
      const exitT = smoothstep(7.68, 7.96, t);
      priyaX = lerp(-206, -290, exitT);
      priyaZ = lerp(-4248, -4260, exitT);
      priyaAlpha = smoothstep(7.66, 7.76, t);
      priyaBob = Math.abs(Math.sin(exitT * Math.PI * 3)) * -7 * (1 - exitT);
      priyaWaving = t >= 10.28;
      phoneGlow =
        t >= 7.98 && t < 10.24
          ? smoothstep(7.98, 8.12, t) * (1 - smoothstep(10.08, 10.24, t)) * 0.72
          : 0;
      priyaTilt = 0;
      priyaScaleY = 1;
    }

    // First fictional Black-and-Yellow Auto (WAITING at POS_A -> POS_B -> DEPARTING along POS_C -> EXITED)
    const blackCorridor = computeBlackAutoCorridor(t);
    const blackAutoVisible = blackCorridor.active;
    const blackAutoMoving = blackCorridor.moving;
    let blackAutoBounce = 0;
    let blackAutoSway = 0;
    let blackAutoWheelPhase = 0;

    if (blackAutoVisible && blackAutoMoving && !reducedMotion) {
      if (t < 1.45) {
        const approachT = smoothstep(0.65, 1.45, t);
        blackAutoBounce = Math.sin(approachT * Math.PI * 10) * 2.2 * (1 - approachT * 0.6);
        blackAutoSway = -Math.sin(approachT * Math.PI) * 0.038;
        blackAutoWheelPhase = approachT * 8.5;
      } else {
        const exitT = smoothstep(2.65, 3.10, t);
        blackAutoBounce = Math.sin(exitT * Math.PI * 8) * 2.0;
        blackAutoSway = Math.sin(exitT * Math.PI) * 0.035;
        blackAutoWheelPhase = exitT * 6.5;
      }
    }

    // Hero Green-and-Yellow Auto Saathi (OFFSCREEN -> ENTERING -> POS_A -> POS_B -> BOARDING -> JOURNEY -> ARRIVED)
    const heroCorridor = computeHeroCorridor(t);
    const autoVisible = heroCorridor.active;
    const autoX = heroCorridor.autoX;
    const autoZ = heroCorridor.autoZ;
    let seatedMix = 0;
    let autoBounce = 0;
    let autoSway = 0;

    if (t >= 0.88 && t < 1.48) {
      // Smooth entry & deceleration into POS_A
      const enterT = smoothstep(0.88, 1.48, t);
      if (!reducedMotion) {
        autoBounce = Math.sin(enterT * Math.PI * 8) * 1.8 * (1 - enterT * 0.7);
        autoSway = Math.sin(enterT * Math.PI) * 0.015;
      }
    } else if (t >= 3.90 && t < 4.46) {
      // Smooth approach from POS_A to POS_B
      const approachT = smoothstep(3.90, 4.46, t);
      if (!reducedMotion) {
        autoBounce = Math.sin(approachT * Math.PI * 10) * 2.2 * (1 - approachT * 0.6);
        autoSway = -Math.sin(approachT * Math.PI) * 0.04;
      }
    } else if (t >= 4.46 && t < 5.20) {
      seatedMix = smoothstep(5.06, 5.18, t);
    } else if (t >= 5.20 && t < 7.35) {
      const toCenter = smoothstep(5.20, 5.48, t);
      const toLeftDrop = smoothstep(7.12, 7.35, t);
      seatedMix = 1;
      if (!reducedMotion) {
        const mergeLean =
          Math.sin(toCenter * Math.PI) * 0.032 - Math.sin(toLeftDrop * Math.PI) * 0.036;
        autoBounce = Math.sin(t * 48 + elapsedSec * 2.0) * 2.6;
        autoSway = Math.sin(t * 22) * 0.014 + mergeLean;
      }
    } else if (t >= 7.35) {
      seatedMix = 1 - smoothstep(7.64, 7.74, t);
    }

    const sparkleAlpha = t > 10.28 ? smoothstep(10.28, 10.48, t) : 0;

    return {
      priyaX,
      priyaZ,
      priyaAlpha,
      priyaWaving,
      priyaBob,
      priyaTilt,
      priyaScaleY,
      phoneGlow,
      blackAutoVisible,
      blackAutoMoving,
      blackAutoX: blackCorridor.autoX,
      blackAutoZ: blackCorridor.autoZ,
      blackAutoBounce,
      blackAutoSway,
      blackAutoWheelPhase,
      autoVisible,
      autoX,
      autoZ,
      seatedMix,
      autoBounce,
      autoSway,
      sparkleAlpha,
    };
  }

  private drawBookingSignal(
    ctx: CanvasRenderingContext2D,
    centerX: number,
    cameraZ: number,
    t: number,
    hero: ReturnType<StreetRenderer['computeHeroState']>
  ): void {
    // Booking 1 (RIDEORA, t in [0.25, 0.65]): Request to Black Auto at POS_A -> Driver Accepted reply
    // Booking 2 (Auto Saathi, t in [3.38, 3.90]): Golden request to Green Auto at POS_A -> Raju Bhaiya green reply
    const isFirstBooking = t >= 0.25 && t <= 0.66;
    const isSecondBooking = t >= 3.38 && t <= 3.92;
    if (!isFirstBooking && !isSecondBooking) return;

    const pDz = hero.priyaZ - cameraZ;
    const pScale = F / (pDz + F);
    const px = centerX + hero.priyaX * pScale + 8 * pScale;
    const py = HORIZON_Y + (GROUND_Y - HORIZON_Y) * pScale - 142 * pScale;

    // Both bookings target the waiting vehicle at POS_A
    const aDz = POS_A.z - cameraZ;
    const aScale = F / (aDz + F);
    const ax = centerX + POS_A.x * aScale;
    const ay = HORIZON_Y + (GROUND_Y - HORIZON_Y) * aScale - 165 * aScale;

    const cx = (px + ax) * 0.5 - 40;
    const cy = Math.min(py, ay) - 90;

    let isReply = false;
    let alpha = 0;
    let dotProgress = 0;
    let lineColor = '#F2A516';

    if (isFirstBooking) {
      isReply = t >= 0.45;
      const fadeIn = smoothstep(0.25, 0.30, t);
      const fadeOut = isReply ? 1 - smoothstep(0.58, 0.66, t) : 1;
      alpha = fadeIn * fadeOut;
      lineColor = isReply ? '#FFFFFF' : '#D4D4D8';
      dotProgress = isReply ? 1 - smoothstep(0.45, 0.62, t) : smoothstep(0.26, 0.44, t);
    } else {
      isReply = t >= 3.68;
      const fadeIn = smoothstep(3.38, 3.44, t);
      const fadeOut = isReply ? 1 - smoothstep(3.84, 3.92, t) : 1;
      alpha = fadeIn * fadeOut;
      lineColor = isReply ? '#1FA766' : '#F2A516';
      dotProgress = isReply ? 1 - smoothstep(3.68, 3.88, t) : smoothstep(3.39, 3.66, t);
    }

    if (alpha <= 0.01) return;

    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.strokeStyle = lineColor;
    ctx.lineWidth = 4;
    ctx.setLineDash([8, 9]);
    ctx.beginPath();
    ctx.moveTo(px, py);
    ctx.quadraticCurveTo(cx, cy, ax, ay);
    ctx.stroke();

    // Travelling glowing dot along quadratic Bezier
    const u = dotProgress;
    const omt = 1 - u;
    const dx = omt * omt * px + 2 * omt * u * cx + u * u * ax;
    const dy = omt * omt * py + 2 * omt * u * cy + u * u * ay;

    ctx.setLineDash([]);
    const glow = ctx.createRadialGradient(dx, dy, 2, dx, dy, 18);
    glow.addColorStop(0, '#FFF9E2');
    glow.addColorStop(0.45, lineColor);
    glow.addColorStop(1, 'rgba(242, 165, 22, 0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(dx, dy, 18, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#FFFFFF';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(dx, dy, 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }

  private drawGroundShadow(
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

  private drawPhoneGlow(
    ctx: CanvasRenderingContext2D,
    x: number,
    y: number,
    r: number,
    alpha: number
  ): void {
    ctx.save();
    ctx.globalAlpha = alpha * 0.75;
    const g = ctx.createRadialGradient(x, y, 1, x, y, r);
    g.addColorStop(0, '#FFF8D6');
    g.addColorStop(0.45, '#F2A516');
    g.addColorStop(1, 'rgba(242, 165, 22, 0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  private drawCharacterGlow(
    ctx: CanvasRenderingContext2D,
    x: number,
    y: number,
    rx: number,
    ry: number,
    alpha: number
  ): void {
    ctx.save();
    ctx.globalAlpha = alpha * 0.42;
    const g = ctx.createRadialGradient(x, y, 10, x, y, Math.max(rx, ry));
    g.addColorStop(0, '#FFF2B2');
    g.addColorStop(0.55, '#F2A516');
    g.addColorStop(1, 'rgba(242, 165, 22, 0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  private drawOverhangingCanopy(
    ctx: CanvasRenderingContext2D,
    logicalW: number,
    driveProgress: number,
    elapsedSec: number,
    reducedMotion: boolean
  ): void {
    const parallax = -driveProgress * 18;

    const drawLeafSprig = (
      lx: number,
      ly: number,
      ang: number,
      scale: number,
      fill: string,
      phase: number
    ) => {
      const leafSway = reducedMotion ? 0 : Math.sin(elapsedSec * 1.9 + phase) * 0.06;
      ctx.save();
      ctx.translate(lx, ly);
      ctx.rotate(ang + leafSway);
      ctx.scale(scale, scale);

      // Feathery compound neem leaf silhouette (5 pointed leaflets, never circular blobs)
      ctx.fillStyle = fill;
      ctx.strokeStyle = INK;
      ctx.lineWidth = 1.6;
      const leaflets = [
        { ox: 0, oy: 0, r: 0, rx: 14, ry: 5.5 },
        { ox: 12, oy: -7, r: -0.45, rx: 12, ry: 4.8 },
        { ox: 12, oy: 7, r: 0.45, rx: 12, ry: 4.8 },
        { ox: 24, oy: -5, r: -0.35, rx: 11, ry: 4.2 },
        { ox: 24, oy: 5, r: 0.35, rx: 11, ry: 4.2 },
        { ox: 34, oy: 0, r: 0, rx: 11, ry: 4.2 },
      ];
      for (const lf of leaflets) {
        ctx.save();
        ctx.translate(lf.ox, lf.oy);
        ctx.rotate(lf.r);
        ctx.beginPath();
        ctx.moveTo(-lf.rx, 0);
        ctx.quadraticCurveTo(0, -lf.ry, lf.rx, 0);
        ctx.quadraticCurveTo(0, lf.ry, -lf.rx, 0);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      }
      ctx.restore();
    };

    const drawBranchCluster = (originX: number, dir: 1 | -1, yBase: number, sidePhase: number) => {
      const branchSway = reducedMotion ? 0 : Math.sin(elapsedSec * 0.95 + sidePhase) * 2.5;
      ctx.save();
      ctx.translate(originX, yBase + parallax * 0.35 + branchSway);

      // Tapered organic main bough + secondary twig
      ctx.strokeStyle = INK;
      ctx.lineCap = 'round';
      ctx.lineWidth = 9;
      ctx.beginPath();
      ctx.moveTo(0, 8);
      ctx.quadraticCurveTo(dir * 85, 16, dir * 170, 52);
      ctx.stroke();
      ctx.strokeStyle = '#6E452B';
      ctx.lineWidth = 5.5;
      ctx.stroke();

      ctx.strokeStyle = INK;
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(dir * 62, 18);
      ctx.quadraticCurveTo(dir * 105, 42, dir * 135, 68);
      ctx.stroke();
      ctx.strokeStyle = '#6E452B';
      ctx.lineWidth = 2.8;
      ctx.stroke();

      // Layered foliage (deep interior -> mid green -> sunlit highlights)
      const sprigs = [
        { x: dir * 24, y: 12, a: dir === 1 ? 0.25 : Math.PI - 0.25, s: 1.15, c: '#3B5D2E', p: 0.2 },
        { x: dir * 74, y: 20, a: dir === 1 ? 0.42 : Math.PI - 0.42, s: 1.05, c: '#47683B', p: 1.1 },
        { x: dir * 118, y: 42, a: dir === 1 ? 0.52 : Math.PI - 0.52, s: 0.95, c: '#5B883C', p: 1.9 },
        { x: dir * 48, y: 34, a: dir === 1 ? 0.65 : Math.PI - 0.65, s: 0.95, c: '#6FA344', p: 2.6 },
        { x: dir * 96, y: 14, a: dir === 1 ? 0.15 : Math.PI - 0.15, s: 0.9, c: '#8AB854', p: 3.3 },
      ];
      for (const sp of sprigs) {
        drawLeafSprig(sp.x, sp.y, sp.a, sp.s, sp.c, sp.p + sidePhase);
      }

      // Left side bursts with fiery orange-red Gulmohar blossoms (inspired by the Indian road reference!)
      const isLeftGulmohar = dir === 1;
      const blossoms = [
        { x: dir * 64, y: 28 },
        { x: dir * 104, y: 32 },
        { x: dir * 142, y: 54 },
        { x: dir * 42, y: 44 },
        { x: dir * 88, y: 18 },
      ];
      for (let i = 0; i < blossoms.length; i++) {
        const b = blossoms[i];
        const bSway = reducedMotion ? 0 : Math.sin(elapsedSec * 2.2 + i) * 2.2;
        ctx.fillStyle = isLeftGulmohar
          ? i % 2 === 0
            ? '#F04A14'
            : '#FF7D1A'
          : '#FFF7DC';
        ctx.strokeStyle = 'rgba(58, 29, 18, 0.5)';
        ctx.lineWidth = 1.1;
        const rad = isLeftGulmohar ? 6.4 : 3.2;
        for (let k = 0; k < 4; k++) {
          const ang = k * 1.57 + i;
          ctx.beginPath();
          ctx.arc(
            b.x + Math.cos(ang) * (isLeftGulmohar ? 8 : 5) + bSway,
            b.y + Math.sin(ang) * (isLeftGulmohar ? 6 : 4),
            rad,
            0,
            Math.PI * 2
          );
          ctx.fill();
          ctx.stroke();
        }
      }

      ctx.restore();
    };

    // Frame left & right edges organically without obscuring top-center phone app
    drawBranchCluster(-12, 1, 118, 0.0);
    drawBranchCluster(logicalW + 12, -1, 134, 1.4);
  }

  private drawMarigoldPetals(
    ctx: CanvasRenderingContext2D,
    logicalW: number,
    alpha: number,
    t: number,
    elapsedSec: number,
    reducedMotion: boolean
  ): void {
    const colors = ['#F2A516', '#E87A14', '#C4512E', '#F8C646'];
    const count = 28;
    const motion = reducedMotion ? 0 : elapsedSec * 55 + (t - 3.7) * 260;

    ctx.save();
    ctx.globalAlpha = alpha * 0.92;
    for (let i = 0; i < count; i++) {
      const seed = (i * 137.5) % 1;
      const baseX = ((i * 89 + 40) % logicalW) + Math.sin(motion * 0.025 + i) * 24;
      const y = ((i * 67 + motion * (0.85 + seed * 0.5)) % (H + 40)) - 20;
      const rot = motion * 0.03 + i;
      ctx.save();
      ctx.translate(baseX, y);
      ctx.rotate(rot);
      ctx.fillStyle = colors[i % colors.length];
      ctx.strokeStyle = INK;
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.ellipse(0, 0, 7.5, 4.2, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }
    ctx.restore();
  }

  private drawSparkles(
    ctx: CanvasRenderingContext2D,
    centerX: number,
    cameraZ: number,
    hero: ReturnType<StreetRenderer['computeHeroState']>,
    alpha: number,
    elapsedSec: number
  ): void {
    const spots = [
      { wx: hero.priyaX - 38, wz: hero.priyaZ, h: 175 },
      { wx: hero.priyaX + 34, wz: hero.priyaZ, h: 210 },
      { wx: hero.autoX - 65, wz: hero.autoZ, h: 230 },
      { wx: hero.autoX + 68, wz: hero.autoZ, h: 205 },
    ];
    ctx.save();
    for (let i = 0; i < spots.length; i++) {
      const sp = spots[i];
      const dz = sp.wz - cameraZ;
      const sc = F / (dz + F);
      const sx = centerX + sp.wx * sc;
      const sy = HORIZON_Y + (GROUND_Y - HORIZON_Y) * sc - sp.h * sc;
      const pulse = 0.65 + 0.35 * Math.sin(elapsedSec * 4 + i * 1.4);
      const r = 13 * sc * pulse;

      ctx.globalAlpha = alpha * pulse;
      ctx.fillStyle = '#FFF9D6';
      ctx.strokeStyle = '#F2A516';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(sx, sy - r);
      ctx.lineTo(sx + r * 0.28, sy - r * 0.28);
      ctx.lineTo(sx + r, sy);
      ctx.lineTo(sx + r * 0.28, sy + r * 0.28);
      ctx.lineTo(sx, sy + r);
      ctx.lineTo(sx - r * 0.28, sy + r * 0.28);
      ctx.lineTo(sx - r, sy);
      ctx.lineTo(sx - r * 0.28, sy - r * 0.28);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }
    ctx.restore();
  }
}
