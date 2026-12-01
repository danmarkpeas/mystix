import { DIALOGUE_MANIFEST } from '../src/audio/dialogueManifest.ts';
import {
  MASTER_AUDIO_CUES,
  resolveAmbienceDistrict,
  resolveMusicState,
  ScrollCueTracker,
} from '../src/audio/eventRegistry.ts';

function assert(cond: boolean, msg: string): void {
  if (!cond) throw new Error(`AUDIO TEST FAIL: ${msg}`);
}

// TEST 1: Exact dialogue count (11) & zero "Priya" references
{
  assert(DIALOGUE_MANIFEST.length === 11, `Expected 11 dialogues, got ${DIALOGUE_MANIFEST.length}`);
  for (const d of DIALOGUE_MANIFEST) {
    assert(!d.displayText.toLowerCase().includes('priya'), `Found Priya in ${d.dialogueId}`);
    assert(!d.spokenText.toLowerCase().includes('priya'), `Found Priya in spokenText ${d.dialogueId}`);
    assert(d.spokenText.length > 0 && d.assetPath.endsWith('.mp3'), `Invalid manifest entry ${d.dialogueId}`);
  }
  console.log('PASS AUDIO TEST 1: Exact 11-dialogue manifest verified (0 Priya references)');
}

// TEST 2: Forward scroll fires every one-shot cue strictly ONCE
{
  const tracker = new ScrollCueTracker();
  tracker.reset(0);
  const firedIds: string[] = [];
  for (let i = 1; i <= 1060; i++) {
    const res = tracker.evaluate((i / 1060) * 10.6);
    for (const c of res.triggered) firedIds.push(c.cueId);
  }
  assert(firedIds.length === MASTER_AUDIO_CUES.length, `Expected ${MASTER_AUDIO_CUES.length} cues, fired ${firedIds.length}`);
  assert(new Set(firedIds).size === MASTER_AUDIO_CUES.length, 'Duplicate cue triggered on forward sweep');
  assert(tracker.duplicateWarnings === 0, `Duplicate warnings: ${tracker.duplicateWarnings}`);
  console.log(`PASS AUDIO TEST 2: All ${firedIds.length} scroll cues fired strictly once on forward sweep`);
}

// TEST 3: Small scroll oscillation hysteresis & stationary viewing (0 duplicate triggers)
{
  const tracker = new ScrollCueTracker();
  tracker.reset(8.6);
  const first = tracker.evaluate(8.85);
  assert(first.triggered.some((c) => c.cueId === 'payment_success'), 'payment_success should trigger at 8.85');
  // Small wobble around 8.80 (within hysteresisT = 0.10) must NOT retrigger payment_success
  const wobbleBack = tracker.evaluate(8.76);
  assert(wobbleBack.triggered.length === 0, 'Backward wobble should not trigger');
  const wobbleFwd = tracker.evaluate(8.84);
  assert(wobbleFwd.triggered.length === 0, 'Hysteresis failed: payment_success retriggered on tiny wobble');
  // Stationary hold
  for (let k = 0; k < 20; k++) {
    assert(tracker.evaluate(8.84).triggered.length === 0, 'Stationary frame must not retrigger');
  }
  console.log('PASS AUDIO TEST 3: Hysteresis & stationary viewing prevent duplicate payment_success triggers');
}

// TEST 4: Rapid scroll jump skips bypassed cues without bursting
{
  const tracker = new ScrollCueTracker();
  tracker.reset(0.1);
  const res = tracker.evaluate(6.2);
  assert(res.jumped === true, 'Expected rapid jump flag');
  assert(res.triggered.length === 0, `Rapid jump must skip bypassed cues, got ${res.triggered.length}`);
  console.log('PASS AUDIO TEST 4: Rapid jump (0.1 -> 6.2) skips all bypassed cues cleanly (0 burst)');
}

// TEST 5: Intentional backward scroll resets cue & allows clean re-entry replay
{
  const tracker = new ScrollCueTracker();
  tracker.reset(3.0);
  assert(tracker.evaluate(3.25).triggered.some((c) => c.cueId === 'brand_logo_revealed'), 'Splash should trigger');
  // Scroll back past hysteresis (3.22 - 0.10 = 3.12)
  tracker.evaluate(3.0);
  const replay = tracker.evaluate(3.25);
  assert(replay.triggered.some((c) => c.cueId === 'brand_logo_revealed'), 'Splash should replay on intentional re-entry');
  console.log('PASS AUDIO TEST 5: Backward scroll resets cues cleanly for intentional scene re-entry');
}

// TEST 6: Music state & ambience district progression
{
  assert(resolveMusicState(0.2, false) === 'OPENING', 'Expected OPENING');
  assert(resolveMusicState(1.8, false) === 'DISPUTE', 'Expected DISPUTE');
  assert(resolveMusicState(2.7, false) === 'DISAPPOINTMENT', 'Expected DISAPPOINTMENT');
  assert(resolveMusicState(3.8, false) === 'DISCOVERY', 'Expected DISCOVERY');
  assert(resolveMusicState(6.0, false) === 'HAPPY_JOURNEY', 'Expected HAPPY_JOURNEY');
  assert(resolveMusicState(8.8, false) === 'ARRIVAL', 'Expected ARRIVAL');
  assert(resolveMusicState(10.6, true) === 'FINALE', 'Expected FINALE');

  assert(resolveAmbienceDistrict(0) === 'RESIDENTIAL', 'Expected RESIDENTIAL');
  assert(resolveAmbienceDistrict(-1400) === 'COMMERCIAL', 'Expected COMMERCIAL');
  assert(resolveAmbienceDistrict(-2900) === 'BAZAAR', 'Expected BAZAAR');
  assert(resolveAmbienceDistrict(-4200) === 'DESTINATION', 'Expected DESTINATION');
  console.log('PASS AUDIO TEST 6: All 7 music states & 4 ambience districts resolve accurately');
}

console.log('\nALL 6 AUTOMATED AUDIO ENGINE TESTS PASSED (0 ERRORS, 0 DUPLICATE CUES)');
