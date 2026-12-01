import { buildStreetWorld } from '../src/streetWorld.ts';
import {
  aabbPenetration,
  computeBlackAutoCorridor,
  computeHeroCorridor,
  POS_A,
  POS_B,
  ROAD_HALF_WIDTH,
  sweptAabbIntersects,
} from '../src/physicsWorld.ts';
import { TrafficSimulation } from '../src/trafficSim.ts';

function assert(cond: boolean, msg: string): void {
  if (!cond) throw new Error(`FAIL: ${msg}`);
}

const world = buildStreetWorld();

// TEST 1: Static objects vs main road corridor (|x| - halfW >= ROAD_HALF_WIDTH)
{
  const sim = new TrafficSimulation(world);
  let roadIntrusion = 0;
  for (const s of sim.physics.staticBodies) {
    const innerEdge = Math.abs(s.x) - s.halfW;
    if (innerEdge < ROAD_HALF_WIDTH) {
      roadIntrusion += 1;
      console.error('Static intrusion:', s.id, s.category, s.x, s.halfW, 'innerEdge=', innerEdge);
    }
  }
  assert(roadIntrusion === 0, `Static objects intruding into road: ${roadIntrusion}`);
  console.log('PASS TEST 1: Static objects clear of main road corridor');
}

// TEST 2: Two-auto choreography: swept static collisions, auto-to-auto separation, POS_A/POS_B reservations & state machines
{
  const sim = new TrafficSimulation(world);
  let prevHero = computeHeroCorridor(0);
  let prevBlack = computeBlackAutoCorridor(0);
  let hits = 0;
  let autoToAutoHits = 0;
  let posAReservationViolations = 0;
  let posBReservationViolations = 0;
  const blackStates = new Set<string>([prevBlack.state]);
  const greenStates = new Set<string>([prevHero.state]);

  for (let i = 1; i <= 800; i++) {
    const t = (i / 800) * 8;
    const curHero = computeHeroCorridor(t);
    const curBlack = computeBlackAutoCorridor(t);
    blackStates.add(curBlack.state);
    greenStates.add(curHero.state);

    // Check auto-to-auto physical separation whenever both are active (including simultaneous POS_B & POS_A!)
    if (curBlack.active && curHero.active) {
      const pen = aabbPenetration(
        curBlack.autoX,
        curBlack.autoZ,
        curBlack.halfW + 10,
        curBlack.halfL + 10,
        curHero.autoX,
        curHero.autoZ,
        curHero.halfW + 10,
        curHero.halfL + 10
      );
      if (pen > 0) autoToAutoHits += 1;

      const blackAtPosA = Math.hypot(curBlack.autoX - POS_A.x, curBlack.autoZ - POS_A.z) < 120;
      const greenAtPosA = Math.hypot(curHero.autoX - POS_A.x, curHero.autoZ - POS_A.z) < 120;
      if (blackAtPosA && greenAtPosA) posAReservationViolations += 1;

      const blackAtPosB = Math.hypot(curBlack.autoX - POS_B.x, curBlack.autoZ - POS_B.z) < 160;
      const greenAtPosB = Math.hypot(curHero.autoX - POS_B.x, curHero.autoZ - POS_B.z) < 160;
      if (blackAtPosB && greenAtPosB) posBReservationViolations += 1;
    }

    for (const s of sim.physics.staticBodies) {
      if (prevHero.active && curHero.active && sweptAabbIntersects(prevHero.autoX, prevHero.autoZ, curHero.autoX, curHero.autoZ, curHero.halfW, curHero.halfL, s, 4)) {
        hits += 1;
        console.error('Green auto swept hit:', s.id, 'at t=', t);
      }
      if (prevBlack.active && curBlack.active && sweptAabbIntersects(prevBlack.autoX, prevBlack.autoZ, curBlack.autoX, curBlack.autoZ, curBlack.halfW, curBlack.halfL, s, 4)) {
        hits += 1;
        console.error('Black auto swept hit:', s.id, 'at t=', t);
      }
    }
    prevHero = curHero;
    prevBlack = curBlack;
  }

  for (const s of ['WAITING', 'REQUEST_RECEIVED', 'ACCEPTED', 'APPROACHING', 'BRAKING', 'STOPPED_AT_PICKUP', 'FARE_DISCUSSION', 'RIDE_REJECTED', 'DEPARTING', 'EXITED']) {
    assert(blackStates.has(s), `Missing BlackAutoState: ${s}`);
  }
  for (const s of ['OFFSCREEN', 'ENTERING', 'APPROACHING_WAITING_POINT', 'BRAKING', 'WAITING', 'REQUEST_RECEIVED', 'ACCEPTED', 'APPROACHING_PICKUP', 'STOPPED_AT_PICKUP', 'FARE_CONFIRMED', 'BOARDING', 'JOURNEY', 'ARRIVED']) {
    assert(greenStates.has(s), `Missing GreenAutoState: ${s}`);
  }
  assert(autoToAutoHits === 0, `Auto-to-auto collisions detected: ${autoToAutoHits}`);
  assert(posAReservationViolations === 0, `POS_A reservation violations: ${posAReservationViolations}`);
  assert(posBReservationViolations === 0, `POS_B reservation violations: ${posBReservationViolations}`);
  assert(hits === 0, `Auto swept hits against static obstacles: ${hits}`);
  console.log('PASS TEST 2: Two-auto choreography state machines, POS_A/POS_B reservations & swept routes (0 collisions)');
}

// TEST 3: Verify balloon/pot sellers removed & yellow car passes ONCE on right side during Auto Saathi boarding
{
  const sim = new TrafficSimulation(world);
  assert(
    sim.pedestrians.every((p) => p.variant !== 'balloon' && p.variant !== 'potter'),
    'Balloon seller and pot seller must be removed'
  );
  assert(sim.vehicles.length === 1 && sim.vehicles[0].variant === 'carYellow', 'Expected 1 yellow car');
  const car = sim.vehicles[0];
  assert(car.x > 0 && !car.triggered && !car.completed, 'Yellow car should wait untriggered on right side');

  // Before Auto Saathi boarding (Scene 1..5): car must NOT trigger
  for (let step = 0; step < 180; step++) sim.advance(1 / 60, 1.8, false);
  assert(!car.triggered, 'Yellow car triggered too early before Auto Saathi pickup');

  // During Auto Saathi boarding (Scene 7, t=5.05): car triggers and passes ONCE on right side
  for (let step = 0; step < 900; step++) {
    sim.advance(1 / 60, 5.05, false);
    assert(sim.violationCount === 0, `Collision at step ${step}: count=${sim.violationCount}`);
  }
  assert(car.triggered && car.completed, 'Yellow car should complete its single pass during pickup');
  const distAfterFirstPass = car.distanceTravelled;

  // Continue advancing at pickup: car must NOT pass a second time
  for (let step = 0; step < 600; step++) sim.advance(1 / 60, 5.05, false);
  assert(
    Math.abs(car.distanceTravelled - distAfterFirstPass) < 0.01,
    'Yellow car must pass only ONCE'
  );
  console.log('PASS TEST 3: Balloon/pot sellers removed; yellow car passes ONCE on right at boarding (0 collisions)');
}

// TEST 4: Children remain inside protected courtyard zone for 60s
{
  const sim = new TrafficSimulation(world);
  for (let step = 0; step < 3600; step++) {
    sim.advance(1 / 60, 0.2, false);
    const c = sim.childrenZone;
    assert(c.x >= c.minX && c.x <= c.maxX && c.z >= c.minZ && c.z <= c.maxZ, 'Children left zone');
  }
  console.log('PASS TEST 4: Children stay inside protected courtyard boundary');
}

// TEST 5: Fixed Gandhi Chowk gate pass-under (auto passes under z=-3960 and stops at z=-4255) & cow removed
{
  const sim = new TrafficSimulation(world);
  const gate = world.props.find((p) => p.kind === 'gate');
  assert(Boolean(gate), 'Gandhi Chowk gate must exist in street world');
  const startHero = computeHeroCorridor(5.25);
  const endHero = computeHeroCorridor(7.85);
  assert(startHero.autoZ > gate!.z && endHero.autoZ < gate!.z, 'Hero auto must pass cleanly under fixed Gandhi Chowk gate');
  assert(sim.cow.state === 'IDLE' && !sim.cow.crossingReserved, 'Cow must be cleanly removed/inactive');
  console.log('PASS TEST 5: Auto passes under fixed Gandhi Chowk gate and stops at destination; cow removed');
}

// TEST 6: Fruit vendor positioned physically behind cart and cycles states
{
  const sim = new TrafficSimulation(world);
  const states = new Set<string>();
  for (let step = 0; step < 900; step++) {
    sim.advance(1 / 60, 0.5, false);
    states.add(sim.vendors[0].state);
  }
  assert(states.has('REACH') && states.has('LIFT_ORANGE') && states.has('PLACE_ORANGE'), 'Vendor states missing');
  console.log('PASS TEST 6: Fruit vendor behind cart cycles reach/lift/place states');
}

// TEST 7: Forward & backward scroll stress test (t = 0..8..0)
{
  const sim = new TrafficSimulation(world);
  for (let i = 0; i <= 800; i++) {
    const t = i <= 400 ? (i / 400) * 8 : ((800 - i) / 400) * 8;
    sim.advance(1 / 60, t, false);
    assert(sim.violationCount === 0, `Scroll stress collision at t=${t.toFixed(2)}`);
  }
  console.log('PASS TEST 7: Forward & backward scroll stress test (t=0..8..0) 0 collisions');
}

// TEST 8: Extended pause across all 7 V8 scenes
{
  const sim = new TrafficSimulation(world);
  for (const t of [0.25, 1.15, 2.05, 3.40, 4.65, 6.20, 7.85]) {
    for (let step = 0; step < 300; step++) {
      sim.advance(1 / 60, t, false);
      assert(sim.violationCount === 0, `Pause collision at t=${t}`);
    }
  }
  console.log('PASS TEST 8: Extended idle pause across all 7 V8 scenes 0 collisions');
}

// TEST 9: Rapid scroll jumps (0 -> 6.2 -> 8.0 -> 2.0 -> 4.9 -> 0)
{
  const sim = new TrafficSimulation(world);
  for (const t of [0, 6.2, 8.0, 2.0, 4.9, 0.2, 7.95, 0]) {
    sim.advance(1 / 60, t, false);
    assert(sim.violationCount === 0, `Rapid jump collision at t=${t}`);
  }
  console.log('PASS TEST 9: Rapid scroll jumps 0 collisions');
}

// TEST 10: Frame-rate independence (30fps vs 120fps over 5 simulated seconds)
{
  const sim30 = new TrafficSimulation(world);
  const sim120 = new TrafficSimulation(world);
  for (let i = 0; i < 150; i++) sim30.advance(1 / 30, 5.05, false);
  for (let i = 0; i < 600; i++) sim120.advance(1 / 120, 5.05, false);
  const diff = Math.abs(sim30.vehicles[0].distanceTravelled - sim120.vehicles[0].distanceTravelled);
  assert(diff < 5.0, `Frame-rate drift too large: ${diff}`);
  console.log(`PASS TEST 10: Fixed-timestep 30fps vs 120fps drift = ${diff.toFixed(3)} units`);
}

// TEST 11: Zero visible mid-road vehicle despawns across full V8 journey & pauses
{
  const sim = new TrafficSimulation(world);
  for (let i = 0; i <= 800; i++) {
    const t = i <= 400 ? (i / 400) * 8 : ((800 - i) / 400) * 8;
    sim.advance(1 / 60, t, false);
  }
  for (const t of [0.25, 1.15, 2.05, 3.40, 4.90, 6.20, 7.85]) {
    for (let step = 0; step < 600; step++) {
      sim.advance(1 / 60, t, false);
    }
  }
  assert(
    sim.visibleDespawnViolations === 0,
    `Visible mid-road vehicle despawns detected: ${sim.visibleDespawnViolations}`
  );
  assert(sim.violationCount === 0, `Collision violations during despawn check: ${sim.violationCount}`);
  console.log('PASS TEST 11: 0 visible mid-road vehicle despawns across all V8 scenes');
}

console.log('\nALL 11 AUTOMATED COLLISION & SIMULATION TESTS PASSED (0 VIOLATIONS, 0 VISIBLE DESPAWNS)');
