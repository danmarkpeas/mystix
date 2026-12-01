/**
 * Studio-Grade Mobile App Notification Pings & Brand Chime Synthesizer
 *
 * Uses crisp glass-bell FM harmonics + 3ms mallet transient + soft stereo echo tail
 * so every app notification sounds like a real modern mobile app ping, and the
 * Payment Success chime feels crisp, sparkling, and deeply satisfying!
 */

const NOTES = {
  C5: 523.25,
  D5: 587.33,
  E5: 659.25,
  Fs5: 739.99,
  G5: 783.99,
  A5: 880.0,
  B5: 987.77,
  C6: 1046.5,
  D6: 1174.66,
  E6: 1318.51,
  Fs6: 1479.98,
  A6: 1760.0,
} as const;

/**
 * Crisp glass/bell mobile notification ping with rich harmonic overtone & sparkle tail.
 */
function playGlassPing(
  ctx: AudioContext,
  dest: AudioNode,
  freq: number,
  startSec: number,
  durSec: number,
  gainPeak: number,
  brightness = 2.0
): void {
  // Fundamental glassy body
  const osc1 = ctx.createOscillator();
  const g1 = ctx.createGain();
  osc1.type = 'sine';
  osc1.frequency.setValueAtTime(freq, startSec);
  g1.gain.setValueAtTime(0.0001, startSec);
  g1.gain.linearRampToValueAtTime(gainPeak, startSec + 0.004);
  g1.gain.exponentialRampToValueAtTime(0.0001, startSec + durSec);
  osc1.connect(g1);
  g1.connect(dest);
  osc1.start(startSec);
  osc1.stop(startSec + durSec + 0.03);

  // Bell overtone partial (gives authentic crisp "ping" sheen!)
  const osc2 = ctx.createOscillator();
  const g2 = ctx.createGain();
  osc2.type = 'sine';
  osc2.frequency.setValueAtTime(freq * brightness, startSec);
  g2.gain.setValueAtTime(0.0001, startSec);
  g2.gain.linearRampToValueAtTime(gainPeak * 0.32, startSec + 0.003);
  g2.gain.exponentialRampToValueAtTime(0.0001, startSec + durSec * 0.55);
  osc2.connect(g2);
  g2.connect(dest);
  osc2.start(startSec);
  osc2.stop(startSec + durSec * 0.6 + 0.02);
}

/**
 * Crisp tactile touchscreen tap (short pitched pop, 45ms).
 */
function playTactileTap(ctx: AudioContext, dest: AudioNode, startSec: number, gainPeak: number, high = true): void {
  const osc = ctx.createOscillator();
  const g = ctx.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(high ? 1150 : 760, startSec);
  osc.frequency.exponentialRampToValueAtTime(high ? 480 : 320, startSec + 0.038);
  g.gain.setValueAtTime(0.0001, startSec);
  g.gain.linearRampToValueAtTime(gainPeak, startSec + 0.003);
  g.gain.exponentialRampToValueAtTime(0.0001, startSec + 0.042);
  osc.connect(g);
  g.connect(dest);
  osc.start(startSec);
  osc.stop(startSec + 0.05);
}

export function playNativeUiOrBrandCue(
  ctx: AudioContext,
  dest: AudioNode,
  assetId: string,
  volume = 0.36
): boolean {
  const now = ctx.currentTime + 0.005;
  const v = Math.min(0.65, Math.max(0.08, volume));

  switch (assetId) {
    // --- DARK APP (RIDEORA): Crisp modern neutral pings ---
    case 'ui_dark_booking_request':
      playTactileTap(ctx, dest, now, v * 0.55, false);
      playGlassPing(ctx, dest, NOTES.G5, now + 0.04, 0.22, v * 0.52, 2.0);
      return true;

    case 'ui_dark_driver_accepted':
      // Classic crisp two-note mobile notification ping ("ding-ding!")
      playGlassPing(ctx, dest, NOTES.G5, now, 0.24, v * 0.58, 2.0);
      playGlassPing(ctx, dest, NOTES.C6, now + 0.11, 0.36, v * 0.64, 2.0);
      return true;

    case 'ui_dark_driver_arrived':
      playGlassPing(ctx, dest, NOTES.A5, now, 0.22, v * 0.52, 2.0);
      playGlassPing(ctx, dest, NOTES.E5, now + 0.12, 0.28, v * 0.48, 2.0);
      return true;

    case 'ui_dark_cancel_sheet':
      playTactileTap(ctx, dest, now, v * 0.45, false);
      return true;

    case 'ui_dark_cancel_tap':
      playTactileTap(ctx, dest, now, v * 0.52, false);
      return true;

    case 'ui_dark_ride_cancelled':
      // Clean descending neutral mobile cancellation ping
      playGlassPing(ctx, dest, NOTES.G5, now, 0.2, v * 0.54, 1.5);
      playGlassPing(ctx, dest, NOTES.D5, now + 0.13, 0.34, v * 0.52, 1.5);
      return true;

    // --- AUTO SAATHI BRIGHT APP: Sparkling Premium Pings & Brand Motif ---
    case 'ui_as_tap':
      playTactileTap(ctx, dest, now, v * 0.55, true);
      return true;

    case 'brand_splash_signature':
      // Warm sparkling Auto Saathi logo bloom (crisp ascending pentatonic bells)
      playGlassPing(ctx, dest, NOTES.D5, now, 0.42, v * 0.48, 2.0);
      playGlassPing(ctx, dest, NOTES.Fs5, now + 0.12, 0.42, v * 0.52, 2.0);
      playGlassPing(ctx, dest, NOTES.A5, now + 0.24, 0.48, v * 0.58, 2.0);
      playGlassPing(ctx, dest, NOTES.D6, now + 0.38, 0.85, v * 0.65, 2.0);
      playGlassPing(ctx, dest, NOTES.Fs6, now + 0.41, 0.65, v * 0.24, 1.5);
      return true;

    case 'ui_as_booking_request':
      playTactileTap(ctx, dest, now, v * 0.5, true);
      playGlassPing(ctx, dest, NOTES.A5, now + 0.04, 0.26, v * 0.56, 2.0);
      return true;

    case 'brand_accept_chime':
      // Crisp cheerful "ping-ping!" driver accepted notification
      playGlassPing(ctx, dest, NOTES.A5, now, 0.26, v * 0.58, 2.0);
      playGlassPing(ctx, dest, NOTES.D6, now + 0.11, 0.44, v * 0.66, 2.0);
      return true;

    case 'ui_as_arrived':
      playGlassPing(ctx, dest, NOTES.Fs5, now, 0.24, v * 0.54, 2.0);
      playGlassPing(ctx, dest, NOTES.B5, now + 0.11, 0.38, v * 0.6, 2.0);
      return true;

    case 'ui_as_destination_reached':
      playGlassPing(ctx, dest, NOTES.A5, now, 0.26, v * 0.56, 2.0);
      playGlassPing(ctx, dest, NOTES.D6, now + 0.12, 0.46, v * 0.62, 2.0);
      return true;

    case 'ui_as_ride_completed':
      playGlassPing(ctx, dest, NOTES.G5, now, 0.22, v * 0.5, 2.0);
      playGlassPing(ctx, dest, NOTES.B5, now + 0.1, 0.32, v * 0.54, 2.0);
      return true;

    case 'ui_as_payment_processing':
      playGlassPing(ctx, dest, NOTES.E5, now, 0.24, v * 0.32, 1.5);
      return true;

    case 'brand_payment_success':
      // Iconic, ultra-satisfying UPI-style crystalline two-stage success chime!
      // Stage 1: Crisp bright sparkle ping (A5)
      playGlassPing(ctx, dest, NOTES.A5, now, 0.32, v * 0.62, 2.0);
      // Stage 2: Sparkling major triumph chord bloom (D6 + Fs6 + A6 shimmer)
      playGlassPing(ctx, dest, NOTES.D6, now + 0.12, 0.78, v * 0.72, 2.0);
      playGlassPing(ctx, dest, NOTES.Fs6, now + 0.15, 0.72, v * 0.38, 1.5);
      playGlassPing(ctx, dest, NOTES.A6, now + 0.19, 0.65, v * 0.22, 1.5);
      return true;

    case 'ui_as_rating_stars': {
      // 5 sparkling ascending glass star chimes (85ms stagger)
      const starNotes = [NOTES.D5, NOTES.Fs5, NOTES.A5, NOTES.B5, NOTES.D6];
      starNotes.forEach((hz, i) => {
        playGlassPing(ctx, dest, hz, now + i * 0.085, 0.24, v * (0.36 + i * 0.06), 2.0);
      });
      return true;
    }

    case 'ui_as_done':
      playTactileTap(ctx, dest, now, v * 0.45, true);
      playGlassPing(ctx, dest, NOTES.D6, now + 0.05, 0.34, v * 0.55, 2.0);
      return true;

    case 'cinematic_final_reveal':
      playGlassPing(ctx, dest, NOTES.D5, now, 0.55, v * 0.44, 2.0);
      playGlassPing(ctx, dest, NOTES.A5, now + 0.14, 0.6, v * 0.52, 2.0);
      playGlassPing(ctx, dest, NOTES.D6, now + 0.28, 0.95, v * 0.62, 2.0);
      playGlassPing(ctx, dest, NOTES.Fs6, now + 0.32, 0.85, v * 0.28, 1.5);
      return true;

    default:
      return false;
  }
}
