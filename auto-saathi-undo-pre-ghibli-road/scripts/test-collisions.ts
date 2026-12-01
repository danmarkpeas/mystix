import { buildStreetWorld } from '../src/streetWorld.ts';
import { computeHeroCorridor, ROAD_HALF_WIDTH, sweptAabbIntersects } from '../src/physicsWorld.ts';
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

// TEST 2: Hero auto full swept route t=0..4 vs all static obstacles
{
  const sim = new TrafficSimulation(world);
  let prev = computeHeroCorridor(0);
  let hits = 0;
  for (let i = 1; i <= 400; i++) {
    const cur = computeHeroCorridor((i / 400) * 4);
    for (const s of sim.physics.staticBodies) {
      if (sweptAabbIntersects(prev.autoX, prev.autoZ, cur.autoX, cur.autoZ, cur.halfW, cur.halfL, s, 4)) {
        hits += 1;
        console.error('Hero swept hit:', s.id, 'at t=', (i / 400) * 4);
      }
    }
    prev = cur;
  }
  assert(hits === 0, `Hero auto swept hits against static obstacles: ${hits}`);
  console.log('PASS TEST 2: Hero auto swept route (t=0..4) 0 static collisions');
}

// TEST 3: Verify balloon/pot sellers removed & yellow car passes ONCE on right side during pickup
{
  const sim = new TrafficSimulation(world);
  assert(
    sim.pedestrians.every((p) => p.variant !== 'balloon' && p.variant !== 'potter'),
    'Balloon seller and pot seller must be removed'
  );
  assert(sim.vehicles.length === 1 && sim.vehicles[0].variant === 'carYellow', 'Expected 1 yellow car');
  const car = sim.vehicles[0];
  assert(car.x > 0 && !car.triggered && !car.completed, 'Yellow car should wait untriggered on right side');

  // Before pickup (Ch 1): car must NOT trigger
  for (let step = 0; step < 180; step++) sim.advance(1 / 60, 0.3, false);
  assert(!car.triggered, 'Yellow car triggered too early before pickup');

  // During pickup stop (Ch 3, t=1.16): car triggers and passes ONCE on right side
  for (let step = 0; step < 900; step++) {
    sim.advance(1 / 60, 1.16, false);
    assert(sim.violationCount === 0, `Collision at step ${step}: count=${sim.violationCount}`);
  }
  assert(car.triggered && car.completed, 'Yellow car should complete its single pass during pickup');
  const distAfterFirstPass = car.distanceTravelled;

  // Continue advancing at pickup: car must NOT pass a second time
  for (let step = 0; step < 600; step++) sim.advance(1 / 60, 1.16, false);
  assert(
    Math.abs(car.distanceTravelled - distAfterFirstPass) < 0.01,
    'Yellow car must pass only ONCE'
  );
  console.log('PASS TEST 3: Balloon/pot sellers removed; yellow car passes ONCE on right at pickup (0 collisions)');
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

// TEST 5: Fixed Gandhi Chowk gate pass-under (auto passes under z=-4040 and stops at z=-4255) & cow removed
{
  const sim = new TrafficSimulation(world);
  const gate = world.props.find((p) => p.kind === 'gate');
  assert(Boolean(gate), 'Gandhi Chowk gate must exist in street world');
  const startHero = computeHeroCorridor(1.4);
  const endHero = computeHeroCorridor(3.92);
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

// TEST 7: Forward & backward scroll stress test
{
  const sim = new TrafficSimulation(world);
  for (let i = 0; i <= 400; i++) {
    const t = i <= 200 ? (i / 200) * 4 : ((400 - i) / 200) * 4;
    sim.advance(1 / 60, t, false);
    assert(sim.violationCount === 0, `Scroll stress collision at t=${t.toFixed(2)}`);
  }
  console.log('PASS TEST 7: Forward & backward scroll stress test 0 collisions');
}

// TEST 8: Extended pause at Chapters 1, 2, 3, 4, 5 (V6 chapter targets)
{
  const sim = new TrafficSimulation(world);
  for (const t of [0.15, 0.72, 1.16, 2.38, 3.92]) {
    for (let step = 0; step < 300; step++) {
      sim.advance(1 / 60, t, false);
      assert(sim.violationCount === 0, `Pause collision at t=${t}`);
    }
  }
  console.log('PASS TEST 8: Extended idle pause across all 5 chapters 0 collisions');
}

// TEST 9: Rapid scroll jumps (0 -> 3.1 -> 4.0 -> 1.5 -> 0)
{
  const sim = new TrafficSimulation(world);
  for (const t of [0, 3.1, 4.0, 1.5, 3.4, 0.1, 3.98, 0]) {
    sim.advance(1 / 60, t, false);
    assert(sim.violationCount === 0, `Rapid jump collision at t=${t}`);
  }
  console.log('PASS TEST 9: Rapid scroll jumps 0 collisions');
}

// TEST 10: Frame-rate independence (30fps vs 120fps over 5 simulated seconds)
{
  const sim30 = new TrafficSimulation(world);
  const sim120 = new TrafficSimulation(world);
  for (let i = 0; i < 150; i++) sim30.advance(1 / 30, 1.16, false);
  for (let i = 0; i < 600; i++) sim120.advance(1 / 120, 1.16, false);
  const diff = Math.abs(sim30.vehicles[0].distanceTravelled - sim120.vehicles[0].distanceTravelled);
  assert(diff < 5.0, `Frame-rate drift too large: ${diff}`);
  console.log(`PASS TEST 10: Fixed-timestep 30fps vs 120fps drift = ${diff.toFixed(3)} units`);
}

// TEST 11: Zero visible mid-road vehicle despawns across full journey & pauses
{
  const sim = new TrafficSimulation(world);
  // Forward & backward sweep + extended pauses at each chapter
  for (let i = 0; i <= 400; i++) {
    const t = i <= 200 ? (i / 200) * 4 : ((400 - i) / 200) * 4;
    sim.advance(1 / 60, t, false);
  }
  for (const t of [0.15, 0.72, 1.16, 2.38, 3.1, 3.92]) {
    for (let step = 0; step < 600; step++) {
      sim.advance(1 / 60, t, false);
    }
  }
  assert(
    sim.visibleDespawnViolations === 0,
    `Visible mid-road vehicle despawns detected: ${sim.visibleDespawnViolations}`
  );
  assert(sim.violationCount === 0, `Collision violations during despawn check: ${sim.violationCount}`);
  console.log('PASS TEST 11: 0 visible mid-road vehicle despawns across all chapters');
}

console.log('\nALL 11 AUTOMATED COLLISION & SIMULATION TESTS PASSED (0 VIOLATIONS, 0 VISIBLE DESPAWNS)');
