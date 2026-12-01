/**
 * Centralized World-Space Collision System (Auto Saathi V4)
 *
 * Pure TypeScript (zero DOM dependencies) so it runs identically in both the
 * browser renderer and the automated Node collision test suite.
 *
 * Features:
 * - Explicit physical collision categories
 * - Uniform spatial hash grid (broad phase)
 * - Exact AABB & continuous swept-segment intersection tests (narrow phase)
 * - Protected hero auto space-time corridor
 */

export type CollisionCategory =
  | 'STATIC_BUILDING'
  | 'STATIC_TREE'
  | 'STATIC_CART'
  | 'STATIC_STREET_OBJECT'
  | 'HERO_AUTO'
  | 'TRAFFIC_CAR'
  | 'TRAFFIC_SCOOTER'
  | 'CYCLIST'
  | 'PEDESTRIAN'
  | 'CHILD'
  | 'ANIMAL_COW'
  | 'ANIMAL_DOG';

export interface PhysicalBody {
  id: string;
  category: CollisionCategory;
  x: number;
  z: number;
  halfW: number;
  halfL: number;
  height: number;
  vx: number;
  vz: number;
  isStatic: boolean;
}

export interface CollisionPair {
  a: PhysicalBody;
  b: PhysicalBody;
  penetration: number;
}

export const ROAD_HALF_WIDTH = 255;
export const SIDEWALK_MIN_X = 255;
export const SIDEWALK_MAX_X = 395;

export function isStaticCategory(cat: CollisionCategory): boolean {
  return (
    cat === 'STATIC_BUILDING' ||
    cat === 'STATIC_TREE' ||
    cat === 'STATIC_CART' ||
    cat === 'STATIC_STREET_OBJECT'
  );
}

export function canCollide(a: CollisionCategory, b: CollisionCategory): boolean {
  if (isStaticCategory(a) && isStaticCategory(b)) return false;
  return true;
}

export function aabbPenetration(
  ax: number,
  az: number,
  ahw: number,
  ahl: number,
  bx: number,
  bz: number,
  bhw: number,
  bhl: number
): number {
  const ox = ahw + bhw - Math.abs(ax - bx);
  if (ox <= 0) return 0;
  const oz = ahl + bhl - Math.abs(az - bz);
  if (oz <= 0) return 0;
  return Math.min(ox, oz);
}

/**
 * Continuous swept-segment AABB intersection test (prevents high-speed tunneling).
 * Returns true if the moving footprint from (x0,z0) to (x1,z1) intersects target.
 */
export function sweptAabbIntersects(
  x0: number,
  z0: number,
  x1: number,
  z1: number,
  halfW: number,
  halfL: number,
  target: PhysicalBody,
  margin = 0
): boolean {
  const exW = halfW + target.halfW + margin;
  const exL = halfL + target.halfL + margin;
  const minX = target.x - exW;
  const maxX = target.x + exW;
  const minZ = target.z - exL;
  const maxZ = target.z + exL;

  const dx = x1 - x0;
  const dz = z1 - z0;

  let tMin = 0;
  let tMax = 1;

  if (Math.abs(dx) < 1e-6) {
    if (x0 < minX || x0 > maxX) return false;
  } else {
    let tx1 = (minX - x0) / dx;
    let tx2 = (maxX - x0) / dx;
    if (tx1 > tx2) [tx1, tx2] = [tx2, tx1];
    tMin = Math.max(tMin, tx1);
    tMax = Math.min(tMax, tx2);
    if (tMin > tMax) return false;
  }

  if (Math.abs(dz) < 1e-6) {
    if (z0 < minZ || z0 > maxZ) return false;
  } else {
    let tz1 = (minZ - z0) / dz;
    let tz2 = (maxZ - z0) / dz;
    if (tz1 > tz2) [tz1, tz2] = [tz2, tz1];
    tMin = Math.max(tMin, tz1);
    tMax = Math.min(tMax, tz2);
    if (tMin > tMax) return false;
  }

  return tMax >= 0 && tMin <= 1;
}

export class SpatialHashGrid {
  private cellSize: number;
  private cells = new Map<string, PhysicalBody[]>();

  constructor(cellSize = 180) {
    this.cellSize = cellSize;
  }

  public clear(): void {
    this.cells.clear();
  }

  private key(cx: number, cz: number): string {
    return `${cx},${cz}`;
  }

  public insert(body: PhysicalBody): void {
    const minCx = Math.floor((body.x - body.halfW) / this.cellSize);
    const maxCx = Math.floor((body.x + body.halfW) / this.cellSize);
    const minCz = Math.floor((body.z - body.halfL) / this.cellSize);
    const maxCz = Math.floor((body.z + body.halfL) / this.cellSize);

    for (let cx = minCx; cx <= maxCx; cx++) {
      for (let cz = minCz; cz <= maxCz; cz++) {
        const k = this.key(cx, cz);
        let bucket = this.cells.get(k);
        if (!bucket) {
          bucket = [];
          this.cells.set(k, bucket);
        }
        bucket.push(body);
      }
    }
  }

  public queryBox(x: number, z: number, halfW: number, halfL: number): PhysicalBody[] {
    const minCx = Math.floor((x - halfW) / this.cellSize);
    const maxCx = Math.floor((x + halfW) / this.cellSize);
    const minCz = Math.floor((z - halfL) / this.cellSize);
    const maxCz = Math.floor((z + halfL) / this.cellSize);

    const seen = new Set<string>();
    const results: PhysicalBody[] = [];

    for (let cx = minCx; cx <= maxCx; cx++) {
      for (let cz = minCz; cz <= maxCz; cz++) {
        const bucket = this.cells.get(this.key(cx, cz));
        if (!bucket) continue;
        for (const b of bucket) {
          if (!seen.has(b.id)) {
            seen.add(b.id);
            results.push(b);
          }
        }
      }
    }
    return results;
  }
}

function clamp(v: number, lo: number, hi: number): number {
  return v < lo ? lo : v > hi ? hi : v;
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function smoothstep(e0: number, e1: number, x: number): number {
  const t = clamp((x - e0) / (e1 - e0), 0, 1);
  return t * t * (3 - 2 * t);
}

/**
 * Deterministic scroll-driven hero auto footprint & cameraZ at story time t (0..4).
 *
 * V6 Pacing Allocation:
 * - 0%–10%  (t = 0.00..0.40): Booking request
 * - 10%–24% (t = 0.40..0.96): Driver acceptance & smooth auto approach
 * - 24%–34% (t = 0.96..1.36): Auto stopped, Priya natural boarding
 * - 34%–82% (t = 1.36..3.28): Extended cinematic city journey (4400 units)
 * - 82%–100%(t = 3.28..4.00): Gandhi Chowk arrival, Priya step-out & farewell
 */
export function computeHeroCorridor(t: number): {
  cameraZ: number;
  autoX: number;
  autoZ: number;
  halfW: number;
  halfL: number;
} {
  const driveProgress = smoothstep(1.36, 3.44, t);
  const cameraZ = -4400 * driveProgress;

  let autoX = 150;
  let autoZ = 1080;
  if (t < 0.48) {
    autoX = 150;
    autoZ = 1080;
  } else if (t < 0.96) {
    const approachT = smoothstep(0.48, 0.96, t);
    autoZ = lerp(1080, 145, approachT);
    autoX = lerp(150, -145, approachT);
  } else if (t < 1.36) {
    autoZ = 145;
    autoX = -145;
  } else if (t < 3.44) {
    // Merge from left pickup (-145) to center of road (0), drive straight through the
    // center of the fixed Gandhi Chowk gate (~t=3.22), then pull back to left (-145) to drop Priya.
    const gatePrep = smoothstep(2.6, 3.0, t) * (1 - smoothstep(3.06, 3.44, t));
    const toCenter = smoothstep(1.36, 1.62, t);
    const toLeftDrop = smoothstep(3.22, 3.44, t);
    autoZ = cameraZ + 145 + gatePrep * 290;
    autoX = -145 + toCenter * 145 - toLeftDrop * 145;
  } else {
    autoZ = -4255;
    autoX = -145;
  }

  return { cameraZ, autoX, autoZ, halfW: 44, halfL: 58 };
}

export class PhysicsWorld {
  public staticBodies: PhysicalBody[] = [];
  public dynamicBodies: PhysicalBody[] = [];
  private grid = new SpatialHashGrid(180);

  public setStaticBodies(bodies: PhysicalBody[]): void {
    this.staticBodies = bodies;
  }

  public rebuildGrid(dynamicBodies: PhysicalBody[]): void {
    this.dynamicBodies = dynamicBodies;
    this.grid.clear();
    for (const b of this.staticBodies) this.grid.insert(b);
    for (const b of dynamicBodies) this.grid.insert(b);
  }

  public queryNearby(x: number, z: number, halfW: number, halfL: number): PhysicalBody[] {
    return this.grid.queryBox(x, z, halfW, halfL);
  }

  /**
   * Returns all active physical collision pairs (target: 0 violations).
   */
  public detectAllViolations(): CollisionPair[] {
    const violations: CollisionPair[] = [];
    const seenPairs = new Set<string>();

    for (const a of this.dynamicBodies) {
      const nearby = this.grid.queryBox(a.x, a.z, a.halfW + 4, a.halfL + 4);
      for (const b of nearby) {
        if (a.id === b.id) continue;
        if (!canCollide(a.category, b.category)) continue;
        const pairKey = a.id < b.id ? `${a.id}|${b.id}` : `${b.id}|${a.id}`;
        if (seenPairs.has(pairKey)) continue;

        const pen = aabbPenetration(
          a.x,
          a.z,
          a.halfW,
          a.halfL,
          b.x,
          b.z,
          b.halfW,
          b.halfL
        );
        if (pen > 0.01) {
          seenPairs.add(pairKey);
          violations.push({ a, b, penetration: pen });
        }
      }
    }
    return violations;
  }
}
