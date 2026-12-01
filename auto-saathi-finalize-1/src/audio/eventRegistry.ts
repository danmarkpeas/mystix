import type { AudioCueDefinition, AmbienceDistrict, MusicSceneState } from './types.ts';

/**
 * Master Scroll-Synchronized Audio Cue Registry.
 * Pure TypeScript (zero DOM dependencies) so it can be deterministically tested in Node.
 */
export const MASTER_AUDIO_CUES: readonly AudioCueDefinition[] = [
  {
    cueId: 'first_booking_requested',
    animationId: 'booking-signal-1',
    storyState: 'RIDEORA_BOOKING',
    emitter: 'phone-ui',
    assetId: 'ui_dark_booking_request',
    triggerT: 0.25,
    hysteresisT: 0.08,
    bus: 'ui',
    priority: 2,
    volume: 0.34,
    fadeInMs: 10,
    fadeOutMs: 40,
    retriggerPolicy: 'ONCE_PER_FORWARD_ENTRY',
    spatial: false,
    forwardBehavior: 'play',
    backwardBehavior: 'reset',
    rapidScrollBehavior: 'skip_if_jumped',
    pauseBehavior: 'finish_naturally',
  },
  {
    cueId: 'first_driver_accepted',
    animationId: 'booking-accept-1',
    storyState: 'RIDEORA_ACCEPTED',
    emitter: 'phone-ui',
    assetId: 'ui_dark_driver_accepted',
    triggerT: 0.45,
    hysteresisT: 0.08,
    bus: 'ui',
    priority: 2,
    volume: 0.36,
    fadeInMs: 10,
    fadeOutMs: 50,
    retriggerPolicy: 'ONCE_PER_FORWARD_ENTRY',
    spatial: false,
    forwardBehavior: 'play',
    backwardBehavior: 'reset',
    rapidScrollBehavior: 'skip_if_jumped',
    pauseBehavior: 'finish_naturally',
  },
  {
    cueId: 'black_auto_stopped',
    animationId: 'black-auto-arrive',
    storyState: 'STOPPED_AT_PICKUP',
    emitter: 'black-auto',
    assetId: 'ui_dark_driver_arrived',
    triggerT: 1.45,
    hysteresisT: 0.08,
    bus: 'ui',
    priority: 3,
    volume: 0.30,
    fadeInMs: 10,
    fadeOutMs: 40,
    retriggerPolicy: 'ONCE_PER_FORWARD_ENTRY',
    spatial: false,
    forwardBehavior: 'play',
    backwardBehavior: 'reset',
    rapidScrollBehavior: 'skip_if_jumped',
    pauseBehavior: 'finish_naturally',
  },
  {
    cueId: 'cancel_sheet_opened',
    animationId: 'cancel-modal-open',
    storyState: 'RIDE_REJECTED',
    emitter: 'phone-ui',
    assetId: 'ui_dark_cancel_sheet',
    triggerT: 2.36,
    hysteresisT: 0.06,
    bus: 'ui',
    priority: 3,
    volume: 0.32,
    fadeInMs: 10,
    fadeOutMs: 40,
    retriggerPolicy: 'ONCE_PER_FORWARD_ENTRY',
    spatial: false,
    forwardBehavior: 'play',
    backwardBehavior: 'reset',
    rapidScrollBehavior: 'skip_if_jumped',
    pauseBehavior: 'finish_naturally',
  },
  {
    cueId: 'cancellation_confirmed',
    animationId: 'cancel-confirm-tap',
    storyState: 'RIDE_REJECTED',
    emitter: 'phone-ui',
    assetId: 'ui_dark_cancel_tap',
    triggerT: 2.46,
    hysteresisT: 0.05,
    bus: 'ui',
    priority: 3,
    volume: 0.30,
    fadeInMs: 5,
    fadeOutMs: 30,
    retriggerPolicy: 'ONCE_PER_FORWARD_ENTRY',
    spatial: false,
    forwardBehavior: 'play',
    backwardBehavior: 'reset',
    rapidScrollBehavior: 'skip_if_jumped',
    pauseBehavior: 'finish_naturally',
  },
  {
    cueId: 'ride_cancelled',
    animationId: 'cancel-complete',
    storyState: 'DEPARTING',
    emitter: 'phone-ui',
    assetId: 'ui_dark_ride_cancelled',
    triggerT: 2.65,
    hysteresisT: 0.08,
    bus: 'ui',
    priority: 3,
    volume: 0.36,
    fadeInMs: 10,
    fadeOutMs: 60,
    retriggerPolicy: 'ONCE_PER_FORWARD_ENTRY',
    spatial: false,
    forwardBehavior: 'play',
    backwardBehavior: 'reset',
    rapidScrollBehavior: 'skip_if_jumped',
    pauseBehavior: 'finish_naturally',
  },
  {
    cueId: 'auto_saathi_app_opened',
    animationId: 'homescreen-tap',
    storyState: 'HOMESCREEN',
    emitter: 'phone-ui',
    assetId: 'ui_as_tap',
    triggerT: 3.12,
    hysteresisT: 0.06,
    bus: 'ui',
    priority: 3,
    volume: 0.32,
    fadeInMs: 5,
    fadeOutMs: 30,
    retriggerPolicy: 'ONCE_PER_FORWARD_ENTRY',
    spatial: false,
    forwardBehavior: 'play',
    backwardBehavior: 'reset',
    rapidScrollBehavior: 'skip_if_jumped',
    pauseBehavior: 'finish_naturally',
  },
  {
    cueId: 'brand_logo_revealed',
    animationId: 'auto-saathi-splash',
    storyState: 'SPLASH',
    emitter: 'phone-ui',
    assetId: 'brand_splash_signature',
    triggerT: 3.22,
    hysteresisT: 0.10,
    bus: 'cinematic',
    priority: 2,
    volume: 0.36,
    fadeInMs: 20,
    fadeOutMs: 120,
    retriggerPolicy: 'ONCE_PER_FORWARD_ENTRY',
    spatial: false,
    forwardBehavior: 'play',
    backwardBehavior: 'reset',
    rapidScrollBehavior: 'skip_if_jumped',
    pauseBehavior: 'finish_naturally',
  },
  {
    cueId: 'second_booking_requested',
    animationId: 'booking-signal-2',
    storyState: 'AUTO_SAATHI_BOOKING',
    emitter: 'phone-ui',
    assetId: 'ui_as_booking_request',
    triggerT: 3.42,
    hysteresisT: 0.08,
    bus: 'ui',
    priority: 2,
    volume: 0.34,
    fadeInMs: 10,
    fadeOutMs: 50,
    retriggerPolicy: 'ONCE_PER_FORWARD_ENTRY',
    spatial: false,
    forwardBehavior: 'play',
    backwardBehavior: 'reset',
    rapidScrollBehavior: 'skip_if_jumped',
    pauseBehavior: 'finish_naturally',
  },
  {
    cueId: 'raju_booking_accepted',
    animationId: 'booking-accept-2',
    storyState: 'ACCEPTED',
    emitter: 'phone-ui',
    assetId: 'brand_accept_chime',
    triggerT: 3.68,
    hysteresisT: 0.08,
    bus: 'ui',
    priority: 2,
    volume: 0.36,
    fadeInMs: 10,
    fadeOutMs: 80,
    retriggerPolicy: 'ONCE_PER_FORWARD_ENTRY',
    spatial: false,
    forwardBehavior: 'play',
    backwardBehavior: 'reset',
    rapidScrollBehavior: 'skip_if_jumped',
    pauseBehavior: 'finish_naturally',
  },
  {
    cueId: 'green_auto_stopped',
    animationId: 'green-auto-arrive',
    storyState: 'STOPPED_AT_PICKUP',
    emitter: 'green-auto',
    assetId: 'ui_as_arrived',
    triggerT: 4.46,
    hysteresisT: 0.08,
    bus: 'ui',
    priority: 3,
    volume: 0.32,
    fadeInMs: 10,
    fadeOutMs: 50,
    retriggerPolicy: 'ONCE_PER_FORWARD_ENTRY',
    spatial: false,
    forwardBehavior: 'play',
    backwardBehavior: 'reset',
    rapidScrollBehavior: 'skip_if_jumped',
    pauseBehavior: 'finish_naturally',
  },
  {
    cueId: 'deepa_boarding_started',
    animationId: 'deepa-boarding',
    storyState: 'BOARDING',
    emitter: 'deepa',
    assetId: 'foley_boarding_step',
    triggerT: 4.96,
    hysteresisT: 0.08,
    bus: 'foley',
    priority: 6,
    volume: 0.55,
    fadeInMs: 5,
    fadeOutMs: 40,
    retriggerPolicy: 'ONCE_PER_FORWARD_ENTRY',
    spatial: true,
    forwardBehavior: 'play',
    backwardBehavior: 'reset',
    rapidScrollBehavior: 'skip_if_jumped',
    pauseBehavior: 'finish_naturally',
  },
  {
    cueId: 'destination_reached',
    animationId: 'gandhi-chowk-arrive',
    storyState: 'DESTINATION_REACHED',
    emitter: 'phone-ui',
    assetId: 'ui_as_destination_reached',
    triggerT: 7.35,
    hysteresisT: 0.08,
    bus: 'ui',
    priority: 2,
    volume: 0.34,
    fadeInMs: 10,
    fadeOutMs: 80,
    retriggerPolicy: 'ONCE_PER_FORWARD_ENTRY',
    spatial: false,
    forwardBehavior: 'play',
    backwardBehavior: 'reset',
    rapidScrollBehavior: 'skip_if_jumped',
    pauseBehavior: 'finish_naturally',
  },
  {
    cueId: 'ride_completed',
    animationId: 'ride-completed-sheet',
    storyState: 'RIDE_COMPLETED',
    emitter: 'phone-ui',
    assetId: 'ui_as_ride_completed',
    triggerT: 7.68,
    hysteresisT: 0.08,
    bus: 'ui',
    priority: 2,
    volume: 0.32,
    fadeInMs: 10,
    fadeOutMs: 60,
    retriggerPolicy: 'ONCE_PER_FORWARD_ENTRY',
    spatial: false,
    forwardBehavior: 'play',
    backwardBehavior: 'reset',
    rapidScrollBehavior: 'skip_if_jumped',
    pauseBehavior: 'finish_naturally',
  },
  {
    cueId: 'deepa_dropoff_started',
    animationId: 'deepa-dropoff',
    storyState: 'RIDE_COMPLETED',
    emitter: 'deepa',
    assetId: 'foley_dropoff_step',
    triggerT: 7.70,
    hysteresisT: 0.08,
    bus: 'foley',
    priority: 6,
    volume: 0.55,
    fadeInMs: 5,
    fadeOutMs: 40,
    retriggerPolicy: 'ONCE_PER_FORWARD_ENTRY',
    spatial: true,
    forwardBehavior: 'play',
    backwardBehavior: 'reset',
    rapidScrollBehavior: 'skip_if_jumped',
    pauseBehavior: 'finish_naturally',
  },
  {
    cueId: 'payment_button_tapped',
    animationId: 'pay-btn-tap',
    storyState: 'PAYMENT_PENDING',
    emitter: 'phone-ui',
    assetId: 'ui_as_tap',
    triggerT: 8.34,
    hysteresisT: 0.06,
    bus: 'ui',
    priority: 2,
    volume: 0.32,
    fadeInMs: 5,
    fadeOutMs: 30,
    retriggerPolicy: 'ONCE_PER_FORWARD_ENTRY',
    spatial: false,
    forwardBehavior: 'play',
    backwardBehavior: 'reset',
    rapidScrollBehavior: 'skip_if_jumped',
    pauseBehavior: 'finish_naturally',
  },
  {
    cueId: 'payment_processing_started',
    animationId: 'pay-processing',
    storyState: 'PAYMENT_PROCESSING',
    emitter: 'phone-ui',
    assetId: 'ui_as_payment_processing',
    triggerT: 8.46,
    hysteresisT: 0.06,
    bus: 'ui',
    priority: 3,
    volume: 0.22,
    fadeInMs: 20,
    fadeOutMs: 80,
    retriggerPolicy: 'ONCE_PER_FORWARD_ENTRY',
    spatial: false,
    forwardBehavior: 'play',
    backwardBehavior: 'reset',
    rapidScrollBehavior: 'skip_if_jumped',
    pauseBehavior: 'finish_naturally',
  },
  {
    cueId: 'payment_success',
    animationId: 'pay-success-check',
    storyState: 'PAYMENT_SUCCESS',
    emitter: 'phone-ui',
    assetId: 'brand_payment_success',
    triggerT: 8.80,
    hysteresisT: 0.10,
    bus: 'cinematic',
    priority: 2,
    volume: 0.40,
    fadeInMs: 10,
    fadeOutMs: 120,
    retriggerPolicy: 'ONCE_PER_FORWARD_ENTRY',
    spatial: false,
    forwardBehavior: 'play',
    backwardBehavior: 'reset',
    rapidScrollBehavior: 'skip_if_jumped',
    pauseBehavior: 'finish_naturally',
  },
  {
    cueId: 'rating_selected',
    animationId: 'stars-fill',
    storyState: 'DRIVER_RATING',
    emitter: 'phone-ui',
    assetId: 'ui_as_rating_stars',
    triggerT: 9.45,
    hysteresisT: 0.08,
    bus: 'ui',
    priority: 3,
    volume: 0.28,
    fadeInMs: 10,
    fadeOutMs: 60,
    retriggerPolicy: 'ONCE_PER_FORWARD_ENTRY',
    spatial: false,
    forwardBehavior: 'play',
    backwardBehavior: 'reset',
    rapidScrollBehavior: 'skip_if_jumped',
    pauseBehavior: 'finish_naturally',
  },
  {
    cueId: 'done_tapped',
    animationId: 'done-btn-tap',
    storyState: 'DRIVER_RATING',
    emitter: 'phone-ui',
    assetId: 'ui_as_done',
    triggerT: 9.85,
    hysteresisT: 0.06,
    bus: 'ui',
    priority: 3,
    volume: 0.30,
    fadeInMs: 5,
    fadeOutMs: 50,
    retriggerPolicy: 'ONCE_PER_FORWARD_ENTRY',
    spatial: false,
    forwardBehavior: 'play',
    backwardBehavior: 'reset',
    rapidScrollBehavior: 'skip_if_jumped',
    pauseBehavior: 'finish_naturally',
  },
  {
    cueId: 'final_phone_revealed',
    animationId: 'cta-duo-unfold',
    storyState: 'FINAL_CTA',
    emitter: 'cta-stage',
    assetId: 'cinematic_final_reveal',
    triggerT: 10.58,
    hysteresisT: 0.15,
    bus: 'cinematic',
    priority: 2,
    volume: 0.34,
    fadeInMs: 40,
    fadeOutMs: 200,
    retriggerPolicy: 'ONCE_PER_FORWARD_ENTRY',
    spatial: false,
    forwardBehavior: 'play',
    backwardBehavior: 'reset',
    rapidScrollBehavior: 'skip_if_jumped',
    pauseBehavior: 'finish_naturally',
  },
];

/**
 * Pure deterministic ScrollAudioController tracker:
 * - Fires one-shot cues strictly once on forward threshold crossing
 * - Applies hysteresis so small scroll oscillations never duplicate cues
 * - Skips bypassed cues on rapid jumps (> 0.65 t jump in one frame)
 * - Resets fired flags cleanly when scrolling backward below (triggerT - hysteresisT)
 */
export class ScrollCueTracker {
  private fired = new Set<string>();
  private lastT = 0;
  private hasInitialized = false;
  public duplicateWarnings = 0;
  public generationToken = 0;

  public reset(initialT = 0): void {
    this.fired.clear();
    this.lastT = initialT;
    this.hasInitialized = true;
    this.generationToken += 1;
    // Mark cues strictly before initialT as already passed so initial load doesn't burst old cues
    for (const cue of MASTER_AUDIO_CUES) {
      if (cue.triggerT <= initialT) {
        this.fired.add(cue.cueId);
      }
    }
  }

  public evaluate(t: number): {
    triggered: AudioCueDefinition[];
    jumped: boolean;
    direction: 'forward' | 'backward' | 'stationary';
  } {
    if (!this.hasInitialized) {
      this.reset(t);
      return { triggered: [], jumped: false, direction: 'stationary' };
    }

    const delta = t - this.lastT;
    const absDelta = Math.abs(delta);
    const direction: 'forward' | 'backward' | 'stationary' =
      absDelta < 0.0005 ? 'stationary' : delta > 0 ? 'forward' : 'backward';
    const jumped = absDelta > 0.65;

    if (jumped) {
      // Rapid jump: invalidate stale pending cues and reconcile cleanly without bursting skipped cues
      this.generationToken += 1;
      this.fired.clear();
      for (const cue of MASTER_AUDIO_CUES) {
        if (cue.triggerT <= t) {
          this.fired.add(cue.cueId);
        }
      }
      this.lastT = t;
      return { triggered: [], jumped: true, direction };
    }

    const triggered: AudioCueDefinition[] = [];

    if (direction === 'backward') {
      for (const cue of MASTER_AUDIO_CUES) {
        if (cue.backwardBehavior === 'reset' && t < cue.triggerT - cue.hysteresisT) {
          this.fired.delete(cue.cueId);
        }
      }
    } else if (direction === 'forward') {
      for (const cue of MASTER_AUDIO_CUES) {
        if (this.lastT < cue.triggerT && t >= cue.triggerT) {
          if (this.fired.has(cue.cueId)) {
            this.duplicateWarnings += 1;
          } else {
            this.fired.add(cue.cueId);
            triggered.push(cue);
          }
        }
      }
    }

    this.lastT = t;
    return { triggered, jumped: false, direction };
  }
}

export function resolveMusicState(t: number, ctaActive: boolean): MusicSceneState {
  if (ctaActive) return 'FINALE';
  if (t < 1.50) return 'OPENING';
  if (t < 2.36) return 'DISPUTE';
  if (t < 3.10) return 'DISAPPOINTMENT';
  if (t < 5.20) return 'DISCOVERY';
  if (t < 7.35) return 'HAPPY_JOURNEY';
  return 'ARRIVAL';
}

export function resolveAmbienceDistrict(cameraZ: number): AmbienceDistrict {
  if (cameraZ > -900) return 'RESIDENTIAL';
  if (cameraZ > -2200) return 'COMMERCIAL';
  if (cameraZ > -3600) return 'BAZAAR';
  return 'DESTINATION';
}
