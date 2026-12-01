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

export type BlackAutoState =
  | 'WAITING'
  | 'REQUEST_RECEIVED'
  | 'ACCEPTED'
  | 'APPROACHING'
  | 'BRAKING'
  | 'STOPPED_AT_PICKUP'
  | 'FARE_DISCUSSION'
  | 'RIDE_REJECTED'
  | 'DEPARTING'
  | 'EXITED';

export type GreenAutoState =
  | 'OFFSCREEN'
  | 'ENTERING'
  | 'APPROACHING_WAITING_POINT'
  | 'BRAKING'
  | 'WAITING'
  | 'REQUEST_RECEIVED'
  | 'ACCEPTED'
  | 'APPROACHING_PICKUP'
  | 'STOPPED_AT_PICKUP'
  | 'FARE_CONFIRMED'
  | 'BOARDING'
  | 'JOURNEY'
  | 'ARRIVED';

/**
 * Three validated world-space choreography locations:
 * - POS_A: Waiting point on right roadside (visible in distance, clear of obstacles)
 * - POS_B: Pickup point beside Priya on left roadside
 * - POS_C: Forward road departure target past camera (left-center lane, clear of POS_A)
 */
export const POS_A = { x: 150, z: 1080 } as const;
export const POS_B = { x: -145, z: 145 } as const;
export const POS_C_EXIT = { x: -65, z: -420 } as const;

/**
 * Deterministic scroll-driven black-and-yellow auto state & footprint at t (0..8).
 *
 * State sequence:
 * - t = 0.00..0.25: WAITING at POS_A (stationary, wheels stopped)
 * - t = 0.25..0.45: REQUEST_RECEIVED at POS_A (booking signal travelling)
 * - t = 0.45..0.65: ACCEPTED at POS_A (acceptance signal returning)
 * - t = 0.65..1.25: APPROACHING from POS_A to POS_B (clears POS_A by t = 0.85)
 * - t = 1.25..1.45: BRAKING into POS_B
 * - t = 1.45..1.50: STOPPED_AT_PICKUP at POS_B
 * - t = 1.50..2.36: FARE_DISCUSSION at POS_B (stationary)
 * - t = 2.36..2.65: RIDE_REJECTED at POS_B (stationary until cancellation completes)
 * - t = 2.65..3.10: DEPARTING forward along validated exit route POS_C
 * - t >= 3.10:      EXITED (completely off-screen)
 */
export function computeBlackAutoCorridor(t: number): {
  active: boolean;
  moving: boolean;
  state: BlackAutoState;
  autoX: number;
  autoZ: number;
  halfW: number;
  halfL: number;
} {
  if (t >= 3.10) {
    return {
      active: false,
      moving: false,
      state: 'EXITED',
      autoX: POS_C_EXIT.x,
      autoZ: -9999,
      halfW: 44,
      halfL: 58,
    };
  }
  if (t < 0.25) {
    return { active: true, moving: false, state: 'WAITING', autoX: POS_A.x, autoZ: POS_A.z, halfW: 44, halfL: 58 };
  }
  if (t < 0.45) {
    return { active: true, moving: false, state: 'REQUEST_RECEIVED', autoX: POS_A.x, autoZ: POS_A.z, halfW: 44, halfL: 58 };
  }
  if (t < 0.65) {
    return { active: true, moving: false, state: 'ACCEPTED', autoX: POS_A.x, autoZ: POS_A.z, halfW: 44, halfL: 58 };
  }
  if (t < 1.45) {
    const approachT = smoothstep(0.65, 1.45, t);
    return {
      active: true,
      moving: true,
      state: t < 1.25 ? 'APPROACHING' : 'BRAKING',
      autoX: lerp(POS_A.x, POS_B.x, approachT),
      autoZ: lerp(POS_A.z, POS_B.z, approachT),
      halfW: 44,
      halfL: 58,
    };
  }
  if (t < 1.50) {
    return { active: true, moving: false, state: 'STOPPED_AT_PICKUP', autoX: POS_B.x, autoZ: POS_B.z, halfW: 44, halfL: 58 };
  }
  if (t < 2.36) {
    return { active: true, moving: false, state: 'FARE_DISCUSSION', autoX: POS_B.x, autoZ: POS_B.z, halfW: 44, halfL: 58 };
  }
  if (t < 2.65) {
    return { active: true, moving: false, state: 'RIDE_REJECTED', autoX: POS_B.x, autoZ: POS_B.z, halfW: 44, halfL: 58 };
  }

  // Depart forward along validated left-center exit route POS_C (never reverses, never touches POS_A)
  const exitT = smoothstep(2.65, 3.10, t);
  return {
    active: true,
    moving: true,
    state: 'DEPARTING',
    autoX: lerp(POS_B.x, POS_C_EXIT.x, exitT),
    autoZ: lerp(POS_B.z, POS_C_EXIT.z, exitT),
    halfW: 44,
    halfL: 58,
  };
}

/**
 * Deterministic scroll-driven hero Green Auto Saathi state, footprint & cameraZ at t (0..8).
 *
 * State sequence:
 * - t = 0.00..0.88: OFFSCREEN (outside visible scene while Black Auto leaves POS_A)
 * - t = 0.88..1.05: ENTERING from distant road on right lane (z: 2350 -> 1880)
 * - t = 1.05..1.32: APPROACHING_WAITING_POINT (z: 1880 -> 1240)
 * - t = 1.32..1.48: BRAKING into POS_A (150, 1080)
 * - t = 1.48..3.38: WAITING stationary at POS_A throughout fare discussion, rejection & app switch
 * - t = 3.38..3.68: REQUEST_RECEIVED at POS_A (Auto Saathi booking signal travelling)
 * - t = 3.68..3.90: ACCEPTED at POS_A (acceptance signal returning; POS_B & exit route already clear)
 * - t = 3.90..4.30: APPROACHING_PICKUP from POS_A to POS_B
 * - t = 4.30..4.46: BRAKING into POS_B (-145, 145)
 * - t = 4.46..4.68: STOPPED_AT_PICKUP at POS_B
 * - t = 4.68..4.95: FARE_CONFIRMED at POS_B (stationary during transparent fare conversation)
 * - t = 4.95..5.20: BOARDING at POS_B (stationary while Priya boards naturally)
 * - t = 5.20..7.35: JOURNEY through Indian town & under Gandhi Chowk gate
 * - t >= 7.35:      ARRIVED at Gandhi Chowk (-145, -4255)
 */
export function computeHeroCorridor(t: number): {
  active: boolean;
  moving: boolean;
  state: GreenAutoState;
  cameraZ: number;
  autoX: number;
  autoZ: number;
  halfW: number;
  halfL: number;
} {
  const driveProgress = smoothstep(5.20, 7.35, t);
  const cameraZ = -4400 * driveProgress;

  if (t < 0.88) {
    return {
      active: false,
      moving: false,
      state: 'OFFSCREEN',
      cameraZ,
      autoX: POS_A.x,
      autoZ: 2450,
      halfW: 44,
      halfL: 58,
    };
  }
  if (t < 1.48) {
    const enterT = smoothstep(0.88, 1.48, t);
    const state: GreenAutoState =
      t < 1.05 ? 'ENTERING' : t < 1.32 ? 'APPROACHING_WAITING_POINT' : 'BRAKING';
    return {
      active: true,
      moving: true,
      state,
      cameraZ,
      autoX: POS_A.x,
      autoZ: lerp(2350, POS_A.z, enterT),
      halfW: 44,
      halfL: 58,
    };
  }
  if (t < 3.90) {
    const state: GreenAutoState =
      t < 3.38 ? 'WAITING' : t < 3.68 ? 'REQUEST_RECEIVED' : 'ACCEPTED';
    return {
      active: true,
      moving: false,
      state,
      cameraZ,
      autoX: POS_A.x,
      autoZ: POS_A.z,
      halfW: 44,
      halfL: 58,
    };
  }
  if (t < 4.46) {
    const approachT = smoothstep(3.90, 4.46, t);
    return {
      active: true,
      moving: true,
      state: t < 4.30 ? 'APPROACHING_PICKUP' : 'BRAKING',
      cameraZ,
      autoX: lerp(POS_A.x, POS_B.x, approachT),
      autoZ: lerp(POS_A.z, POS_B.z, approachT),
      halfW: 44,
      halfL: 58,
    };
  }
  if (t < 5.20) {
    const state: GreenAutoState =
      t < 4.68 ? 'STOPPED_AT_PICKUP' : t < 4.95 ? 'FARE_CONFIRMED' : 'BOARDING';
    return {
      active: true,
      moving: false,
      state,
      cameraZ,
      autoX: POS_B.x,
      autoZ: POS_B.z,
      halfW: 44,
      halfL: 58,
    };
  }
  if (t < 7.35) {
    const gatePrep = smoothstep(6.45, 6.88, t) * (1 - smoothstep(6.95, 7.35, t));
    const toCenter = smoothstep(5.20, 5.48, t);
    const toLeftDrop = smoothstep(7.12, 7.35, t);
    return {
      active: true,
      moving: true,
      state: 'JOURNEY',
      cameraZ,
      autoX: -145 + toCenter * 145 - toLeftDrop * 145,
      autoZ: cameraZ + 145 + gatePrep * 290,
      halfW: 44,
      halfL: 58,
    };
  }

  return {
    active: true,
    moving: false,
    state: 'ARRIVED',
    cameraZ,
    autoX: POS_B.x,
    autoZ: -4255,
    halfW: 44,
    halfL: 58,
  };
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
