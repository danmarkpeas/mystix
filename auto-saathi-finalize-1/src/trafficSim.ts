import {
  PhysicsWorld,
  computeBlackAutoCorridor,
  computeHeroCorridor,
  sweptAabbIntersects,
  type PhysicalBody,
} from './physicsWorld.ts';
import type { StreetWorld } from './streetWorld.ts';

export type VehicleState = 'IDLE' | 'ACCELERATE' | 'CRUISE' | 'BRAKE' | 'WAIT';
export type CowState = 'APPROACH_CROSSING' | 'WAIT' | 'CROSS' | 'CLEAR_ROAD' | 'IDLE';
export type VendorState = 'IDLE' | 'REACH' | 'LIFT_ORANGE' | 'PLACE_ORANGE';

export type VehicleVariant =
  | 'cycleRickshaw'
  | 'scooterCream'
  | 'scooterBlue'
  | 'carRed'
  | 'carBlue'
  | 'carYellow';

export interface SimVehicle {
  id: string;
  kind: 'cyclist' | 'scooter' | 'car';
  variant: VehicleVariant;
  x: number;
  z: number;
  halfW: number;
  halfL: number;
  speed: number;
  maxSpeed: number;
  accel: number;
  decel: number;
  wheelRadius: number;
  wheelAngle: number;
  distanceTravelled: number;
  state: VehicleState;
  zStart: number;
  zEnd: number;
  activeChapterMinT: number;
  activeChapterMaxT: number;
  oneShot?: boolean;
  triggered?: boolean;
  completed?: boolean;
}

export interface SimPedestrian {
  id: string;
  variant: 'potter' | 'elder' | 'coconut' | 'balloon';
  x: number;
  z: number;
  dir: 1 | -1;
  speed: number;
  stridePhase: number;
  zMin: number;
  zMax: number;
  flip: boolean;
}

export interface SimCow {
  id: string;
  x: number;
  z: number;
  halfW: number;
  halfL: number;
  speed: number;
  maxSpeed: number;
  currentSpeed: number;
  distanceTravelled: number;
  state: CowState;
  stateTimer: number;
  gaitPhase: number;
  crossingReserved: boolean;
}

export interface SimVendor {
  id: string;
  x: number;
  z: number;
  side: -1 | 1;
  state: VendorState;
  phase: number;
}

export interface SimChildrenZone {
  id: string;
  x: number;
  z: number;
  minX: number;
  maxX: number;
  minZ: number;
  maxZ: number;
  ballPhase: number;
}

export const FIXED_DT = 1 / 60;

export class TrafficSimulation {
  public physics = new PhysicsWorld();
  public vehicles: SimVehicle[] = [];
  public pedestrians: SimPedestrian[] = [];
  public cow: SimCow;
  public vendors: SimVendor[] = [];
  public childrenZone: SimChildrenZone;
  public dogPos = { x: -272, z: 215, breathPhase: 0 };
  public heroBody: PhysicalBody;
  public violationCount = 0;
  public maxPenetration = 0;
  public visibleDespawnViolations = 0;
  public simTime = 0;

  private accumulator = 0;
  private lastCameraZ = 0;

  constructor(world: StreetWorld) {
    // 1. Register all static world footprints (buildings, tree trunks, carts, lamps)
    const statics: PhysicalBody[] = [];

    world.buildings.forEach((b, i) => {
      if (b.isOuter) return;
      statics.push({
        id: `bldg-${i}`,
        category: 'STATIC_BUILDING',
        x: b.x,
        z: b.z,
        halfW: 115,
        halfL: 115,
        height: b.worldH,
        vx: 0,
        vz: 0,
        isStatic: true,
      });
    });

    world.props.forEach((p, i) => {
      if (p.kind === 'tree') {
        // Solid trunk footprint only (vehicles can pass under high overhead canopy)
        statics.push({
          id: `tree-${i}`,
          category: 'STATIC_TREE',
          x: p.x,
          z: p.z,
          halfW: 26,
          halfL: 26,
          height: p.worldH,
          vx: 0,
          vz: 0,
          isStatic: true,
        });
      } else if (p.kind === 'cart') {
        statics.push({
          id: `cart-${i}`,
          category: 'STATIC_CART',
          x: p.x,
          z: p.z,
          halfW: 28,
          halfL: 34,
          height: p.worldH,
          vx: 0,
          vz: 0,
          isStatic: true,
        });
        // Place fruit vendor physically behind the cart (z + 48 so vendor footprint clears cart halfL=34 + vendor halfL=10)
        this.vendors.push({
          id: `vendor-${i}`,
          x: p.x + (p.x < 0 ? -6 : 6),
          z: p.z + 48,
          side: p.x < 0 ? -1 : 1,
          state: 'IDLE',
          phase: i * 1.3,
        });
      } else if (p.kind === 'lamp') {
        statics.push({
          id: `lamp-${i}`,
          category: 'STATIC_STREET_OBJECT',
          x: p.x,
          z: p.z,
          halfW: 8,
          halfL: 8,
          height: p.worldH,
          vx: 0,
          vz: 0,
          isStatic: true,
        });
      }
    });

    this.physics.setStaticBodies(statics);

    // 2. Hero auto initial body
    const h = computeHeroCorridor(0);
    this.heroBody = {
      id: 'hero-auto',
      category: 'HERO_AUTO',
      x: h.autoX,
      z: h.autoZ,
      halfW: h.halfW,
      halfL: h.halfL,
      height: 268,
      vx: 0,
      vz: 0,
      isStatic: false,
    };

    // 3. Protected children play zone (fully OFF the widened road on right sidewalk, X >= 275)
    this.childrenZone = {
      id: 'children-courtyard',
      x: 322,
      z: 245,
      minX: 275,
      maxX: 375,
      minZ: 215,
      maxZ: 295,
      ballPhase: 0,
    };

    // 4. Cow removed per user request (kept dormant/off-road for state compatibility)
    this.cow = {
      id: 'cow-crossing',
      x: -9999,
      z: -9999,
      halfW: 28,
      halfL: 24,
      speed: 0,
      maxSpeed: 0,
      currentSpeed: 0,
      distanceTravelled: 0,
      state: 'IDLE',
      stateTimer: 0,
      gaitPhase: 0,
      crossingReserved: false,
    };

    // 5. One-shot yellow vintage car passing once on the right side when the auto stops to pick up Priya
    this.vehicles = [
      {
        id: 'car-yellow-pickup-pass',
        kind: 'car',
        variant: 'carYellow',
        x: 132,
        z: 2600,
        halfW: 38,
        halfL: 58,
        speed: 0,
        maxSpeed: 620,
        accel: 520,
        decel: 420,
        wheelRadius: 24,
        wheelAngle: 0,
        distanceTravelled: 0,
        state: 'IDLE',
        zStart: 1350,
        zEnd: -340,
        activeChapterMinT: 4.95,
        activeChapterMaxT: 8.0,
        oneShot: true,
        triggered: false,
        completed: false,
      },
    ];

    // 6. Authentic Indian Sidewalk Passersby (balloon seller and pot seller removed per user request)
    this.pedestrians = [
      { id: 'ped-elder', variant: 'elder', x: -268, z: 360, dir: 1, speed: 0, stridePhase: 0, zMin: 360, zMax: 360, flip: false },
      { id: 'ped-coconut', variant: 'coconut', x: 268, z: -1120, dir: -1, speed: 0, stridePhase: 0.5, zMin: -1120, zMax: -1120, flip: false },
    ];
  }

  /**
   * Fixed-timestep update with accumulator (frame-rate independent 30fps–120fps).
   */
  public advance(dtSec: number, storyT: number, paused: boolean): void {
    const hero = computeHeroCorridor(storyT);
    this.lastCameraZ = hero.cameraZ;
    this.heroBody.x = hero.autoX;
    this.heroBody.z = hero.autoZ;

    if (paused) {
      this.syncPhysicsAndCheckViolations(storyT);
      return;
    }

    const clampedDt = Math.min(Math.max(dtSec, 0), 0.1);
    this.accumulator += clampedDt;

    let steps = 0;
    while (this.accumulator >= FIXED_DT && steps < 6) {
      this.stepFixed(FIXED_DT, storyT);
      this.accumulator -= FIXED_DT;
      steps += 1;
    }
  }

  private stepFixed(dt: number, storyT: number): void {
    this.simTime += dt;
    this.dogPos.breathPhase += dt * 2.1;
    this.childrenZone.ballPhase = (this.childrenZone.ballPhase + dt * 0.25) % 1;

    // Update fruit vendors (calm reach -> lift orange -> place -> idle cycle)
    for (const v of this.vendors) {
      v.phase = (v.phase + dt * 0.35) % 4;
      if (v.phase < 1.5) v.state = 'IDLE';
      else if (v.phase < 2.2) v.state = 'REACH';
      else if (v.phase < 3.1) v.state = 'LIFT_ORANGE';
      else v.state = 'PLACE_ORANGE';
    }

    // Update sidewalk passersby (only walkers advance; seated/stall characters stay grounded!)
    for (const p of this.pedestrians) {
      if (p.speed <= 0) continue;
      p.z += p.dir * p.speed * dt;
      p.stridePhase += ((p.speed * dt) / 42) * Math.PI * 2;
      if (p.dir === 1 && p.z > p.zMax) p.z = p.zMin;
      if (p.dir === -1 && p.z < p.zMin) p.z = p.zMax;
    }

    // Cow removed per user request
    this.cow.crossingReserved = false;
    this.cow.state = 'IDLE';

    // Update vehicles with speed-dependent following distance & swept collision checks
    for (const v of this.vehicles) {
      this.updateVehicle(v, dt, storyT);
    }

    this.syncPhysicsAndCheckViolations(storyT);
  }

  private updateVehicle(v: SimVehicle, dt: number, storyT: number): void {
    if (v.oneShot) {
      // 100% scroll-driven pass on the right lane (x = +132) strictly while Green Auto
      // is parked on the left at POS_B (t in [4.90, 5.20)) — ZERO possible collision or overlap!
      const startT = 4.90;
      const endT = 5.20;
      if (storyT < startT) {
        v.triggered = false;
        v.completed = false;
        v.z = 2600;
        v.speed = 0;
        v.state = 'IDLE';
        return;
      }
      if (storyT >= endT) {
        v.triggered = true;
        v.completed = true;
        v.z = -9999;
        v.speed = 0;
        v.state = 'IDLE';
        return;
      }
      const p = (storyT - startT) / (endT - startT);
      const smoothP = p * p * (3 - 2 * p);
      const nextZ = v.zStart + (v.zEnd - v.zStart) * smoothP;
      const deltaZ = Math.abs(v.z - nextZ);
      v.triggered = true;
      v.completed = false;
      v.z = nextZ;
      v.speed = v.maxSpeed;
      v.state = 'CRUISE';
      v.distanceTravelled = Math.abs(v.zStart - nextZ);
      v.wheelAngle += (deltaZ > 0.01 ? deltaZ : v.maxSpeed * dt * 0.25) / v.wheelRadius;
      return;
    } else {
      const active = storyT >= v.activeChapterMinT && storyT <= v.activeChapterMaxT;
      if (!active) {
        v.speed = 0;
        v.state = 'IDLE';
        return;
      }
    }

    // Speed-dependent safe following distance: minGap + speed * reactionTime + v^2 / (2 * decel)
    const minGap = 42;
    const reactionTime = 0.45;
    const brakingDist = (v.speed * v.speed) / (2 * v.decel);
    const safeGap = minGap + v.speed * reactionTime + brakingDist;

    let mustYield = false;

    // 1. Check cow crossing reservation ahead (vehicles move toward negative z)
    if (this.cow.crossingReserved) {
      const distToCow = v.z - (this.cow.z + this.cow.halfL + v.halfL);
      if (distToCow > 0 && distToCow < safeGap + 35) {
        mustYield = true;
      }
    }

    // 2. Check hero auto protected corridor ahead
    const heroOverlapX = Math.abs(v.x - this.heroBody.x) < v.halfW + this.heroBody.halfW + 14;
    if (heroOverlapX) {
      const distToHero = v.z - (this.heroBody.z + this.heroBody.halfL + v.halfL);
      if (distToHero > -20 && distToHero < safeGap + 25) {
        mustYield = true;
      }
    }

    // 3. Check other vehicles ahead in the same lane
    for (const other of this.vehicles) {
      if (other.id === v.id) continue;
      if (Math.abs(other.x - v.x) < v.halfW + other.halfW + 10) {
        const distAhead = v.z - (other.z + other.halfL + v.halfL);
        if (distAhead > 0 && distAhead < safeGap) {
          mustYield = true;
          break;
        }
      }
    }

    // Smooth acceleration / braking state machine
    if (mustYield) {
      v.speed = Math.max(0, v.speed - v.decel * dt);
      v.state = v.speed > 1 ? 'BRAKE' : 'WAIT';
    } else {
      v.speed = Math.min(v.maxSpeed, v.speed + v.accel * dt);
      v.state = v.speed < v.maxSpeed * 0.92 ? 'ACCELERATE' : 'CRUISE';
    }

    // Continuous swept-segment validation before committing movement
    const nextZ = v.z - v.speed * dt;
    let sweptBlocked = false;
    if (
      sweptAabbIntersects(v.x, v.z, v.x, nextZ, v.halfW, v.halfL, this.heroBody, 6)
    ) {
      sweptBlocked = true;
    }
    if (!sweptBlocked && this.cow.crossingReserved) {
      const cowBody: PhysicalBody = {
        id: this.cow.id,
        category: 'ANIMAL_COW',
        x: this.cow.x,
        z: this.cow.z,
        halfW: this.cow.halfW,
        halfL: this.cow.halfL,
        height: 126,
        vx: 0,
        vz: 0,
        isStatic: false,
      };
      if (sweptAabbIntersects(v.x, v.z, v.x, nextZ, v.halfW, v.halfL, cowBody, 6)) {
        sweptBlocked = true;
      }
    }

    if (sweptBlocked) {
      v.speed = 0;
      v.state = 'WAIT';
    } else {
      const stepDist = v.speed * dt;
      v.z = nextZ;
      v.distanceTravelled += stepDist;
      v.wheelAngle += stepDist / v.wheelRadius;
    }

    // Recycle ONLY when completely off-screen behind the camera (dz < -260) or past city end
    // NEVER recycle inside the visible camera frustum (-220 <= dz <= 2100)!
    const dz = v.z - this.lastCameraZ;
    if (v.oneShot) {
      if (dz < -260 || v.z < v.zEnd) {
        v.completed = true;
        v.speed = 0;
        v.state = 'IDLE';
        v.z = -9999;
      }
      return;
    }
    if (v.z < v.zEnd || dz < -260) {
      if (dz >= -200 && dz <= 2000) {
        this.visibleDespawnViolations += 1;
      }
      // Respawn far ahead of the camera beyond the horizon haze (>= cameraZ + 2250)
      let spawnZ = Math.max(v.zStart, this.lastCameraZ + 2280);
      for (const other of this.vehicles) {
        if (other.id === v.id) continue;
        if (Math.abs(other.x - v.x) < v.halfW + other.halfW + 14 && Math.abs(other.z - spawnZ) < 220) {
          spawnZ = Math.max(spawnZ, other.z + other.halfL + v.halfL + 160);
        }
      }
      v.z = spawnZ;
    }
  }

  private syncPhysicsAndCheckViolations(storyT: number): void {
    const dynamics: PhysicalBody[] = [];

    // Register hero Green Auto Saathi body whenever active (t >= 0.88, including simultaneous POS_A waiting!)
    const heroCorridor = computeHeroCorridor(storyT);
    if (heroCorridor.active) {
      dynamics.push(this.heroBody);
    }

    // Register first fictional black-and-yellow auto whenever active (t < 3.10)
    const blackAuto = computeBlackAutoCorridor(storyT);
    if (blackAuto.active) {
      dynamics.push({
        id: 'black-auto',
        category: 'TRAFFIC_CAR',
        x: blackAuto.autoX,
        z: blackAuto.autoZ,
        halfW: blackAuto.halfW,
        halfL: blackAuto.halfL,
        height: 268,
        vx: 0,
        vz: 0,
        isStatic: false,
      });
    }

    // Dog
    dynamics.push({
      id: 'dog-res',
      category: 'ANIMAL_DOG',
      x: this.dogPos.x,
      z: this.dogPos.z,
      halfW: 16,
      halfL: 14,
      height: 48,
      vx: 0,
      vz: 0,
      isStatic: false,
    });

    // Children protected zone
    dynamics.push({
      id: this.childrenZone.id,
      category: 'CHILD',
      x: this.childrenZone.x,
      z: this.childrenZone.z,
      halfW: 18,
      halfL: 16,
      height: 150,
      vx: 0,
      vz: 0,
      isStatic: false,
    });

    // Cow removed per user request (not registered in active physics)

    // Active vehicles
    for (const v of this.vehicles) {
      if (v.oneShot && (!v.triggered || v.completed)) continue;
      if (!v.oneShot && (storyT < v.activeChapterMinT || storyT > v.activeChapterMaxT)) continue;
      dynamics.push({
        id: v.id,
        category:
          v.kind === 'cyclist'
            ? 'CYCLIST'
            : v.kind === 'scooter'
            ? 'TRAFFIC_SCOOTER'
            : 'TRAFFIC_CAR',
        x: v.x,
        z: v.z,
        halfW: v.halfW,
        halfL: v.halfL,
        height: v.kind === 'car' ? 152 : 160,
        vx: 0,
        vz: -v.speed,
        isStatic: false,
      });
    }

    // Fruit vendors behind carts
    for (const v of this.vendors) {
      dynamics.push({
        id: v.id,
        category: 'PEDESTRIAN',
        x: v.x,
        z: v.z,
        halfW: 10,
        halfL: 10,
        height: 156,
        vx: 0,
        vz: 0,
        isStatic: false,
      });
    }

    // Pedestrians
    for (const p of this.pedestrians) {
      dynamics.push({
        id: p.id,
        category: 'PEDESTRIAN',
        x: p.x,
        z: p.z,
        halfW: 12,
        halfL: 12,
        height: 162,
        vx: 0,
        vz: p.dir * p.speed,
        isStatic: false,
      });
    }

    this.physics.rebuildGrid(dynamics);
    const violations = this.physics.detectAllViolations();
    this.violationCount = violations.length;
    for (const v of violations) {
      if (v.penetration > this.maxPenetration) {
        this.maxPenetration = v.penetration;
      }
    }
  }
}
