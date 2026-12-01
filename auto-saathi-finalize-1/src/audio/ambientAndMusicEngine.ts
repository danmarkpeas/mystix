import type { AmbienceDistrict, MusicSceneState } from './types.ts';

/**
 * Soothing Daytime Indian Nature Ambience + Warm Indian Instrumental Groove Engine
 *
 * - Calm Nature Bed: silky pink-noise breeze through leaves + organic intermittent
 *   Indian morning birds (sparrow chirps, distant koel/cuckoo call, soft dove coo).
 * - Warm Indian Soundtrack (100 BPM, D Major Pentatonic / Bhupali):
 *   - Soft resonant Tanpura drone (D3 + A3)
 *   - Breathy Bansuri flute playing a warm original Auto Saathi melody
 *   - Resonant Tabla groove (pitch-bent Bayan bass + tuned Dayan ring) & delicate Manjira
 *   - Dynamically adapts intensity to MusicSceneState (calm in Opening/Dispute,
 *     rich joyful groove in Happy Journey & Finale!)
 */

const SCALE = {
  D3: 146.83,
  A3: 220.0,
  D4: 293.66,
  E4: 329.63,
  Fs4: 369.99,
  A4: 440.0,
  B4: 493.88,
  D5: 587.33,
  E5: 659.25,
  Fs5: 739.99,
  A5: 880.0,
  B5: 987.77,
  D6: 1174.66,
} as const;

// Original 16-step (4-bar at 100 BPM) warm Indian bansuri motif
const BANSURI_PHRASE: Array<number | null> = [
  SCALE.D5, null, SCALE.Fs5, SCALE.A5,
  null, SCALE.B5, SCALE.A5, null,
  SCALE.Fs5, null, SCALE.E5, SCALE.D5,
  null, SCALE.A4, SCALE.D5, null,
];

function createPinkBreezeBuffer(ctx: AudioContext): AudioBuffer {
  const sr = ctx.sampleRate;
  const len = Math.floor(sr * 4.0);
  const buf = ctx.createBuffer(2, len, sr);
  for (let ch = 0; ch < 2; ch++) {
    const out = buf.getChannelData(ch);
    let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0;
    for (let i = 0; i < len; i++) {
      const w = Math.random() * 2 - 1;
      b0 = 0.99886 * b0 + w * 0.0555179;
      b1 = 0.99332 * b1 + w * 0.0750759;
      b2 = 0.96900 * b2 + w * 0.1538520;
      b3 = 0.86650 * b3 + w * 0.3104856;
      b4 = 0.55000 * b4 + w * 0.5329522;
      b5 = -0.7616 * b5 - w * 0.0168980;
      out[i] = (b0 + b1 + b2 + b3 + b4 + b5) * 0.065;
    }
  }
  return buf;
}

export class AmbientAndMusicEngine {
  private ctx: AudioContext | null = null;
  private ambienceBus: AudioNode | null = null;
  private musicBus: AudioNode | null = null;

  private breezeGain: GainNode | null = null;
  private breezeFilter: BiquadFilterNode | null = null;
  private droneGain: GainNode | null = null;

  private musicState: MusicSceneState = 'OPENING';
  private stepIndex = 0;
  private nextBeatTime = 0;
  private nextBirdTime = 0;
  private schedulerId: number | null = null;

  public init(ctx: AudioContext, ambienceBus: AudioNode, musicBus: AudioNode): void {
    if (this.ctx) return;
    this.ctx = ctx;
    this.ambienceBus = ambienceBus;
    this.musicBus = musicBus;

    // 1. Silky calming daytime breeze & rustling leaves bed
    const breezeSrc = ctx.createBufferSource();
    breezeSrc.buffer = createPinkBreezeBuffer(ctx);
    breezeSrc.loop = true;

    this.breezeFilter = ctx.createBiquadFilter();
    this.breezeFilter.type = 'bandpass';
    this.breezeFilter.frequency.value = 520;
    this.breezeFilter.Q.value = 0.55;

    this.breezeGain = ctx.createGain();
    this.breezeGain.gain.value = 0.42;

    breezeSrc.connect(this.breezeFilter);
    this.breezeFilter.connect(this.breezeGain);
    this.breezeGain.connect(ambienceBus);
    breezeSrc.start();

    // 2. Soft acoustic Tanpura drone (D3 + A3 gentle warm pad)
    this.droneGain = ctx.createGain();
    this.droneGain.gain.value = 0.14;
    const droneFilter = ctx.createBiquadFilter();
    droneFilter.type = 'lowpass';
    droneFilter.frequency.value = 620;
    this.droneGain.connect(droneFilter);
    droneFilter.connect(musicBus);

    for (const [hz, vol] of [
      [SCALE.D3, 0.5],
      [SCALE.A3, 0.34],
      [SCALE.D4, 0.18],
    ] as const) {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.value = hz;
      g.gain.value = vol;
      osc.connect(g);
      g.connect(this.droneGain);
      osc.start();
    }

    this.nextBeatTime = ctx.currentTime + 0.15;
    this.nextBirdTime = ctx.currentTime + 1.4;

    // Lightweight 100ms lookahead scheduler for musical groove & organic nature bird calls
    this.schedulerId = window.setInterval(() => this.tickScheduler(), 100);
  }

  public updateState(musicState: MusicSceneState, district: AmbienceDistrict): void {
    this.musicState = musicState;
    if (!this.ctx || !this.breezeFilter || !this.droneGain) return;
    const now = this.ctx.currentTime;

    // Gentle breeze modulation
    const targetBreezeHz =
      district === 'RESIDENTIAL' ? 480 : district === 'DESTINATION' ? 420 : 640;
    this.breezeFilter.frequency.setTargetAtTime(targetBreezeHz, now, 0.6);

    const droneVol =
      musicState === 'DISPUTE' || musicState === 'DISAPPOINTMENT' ? 0.08 : 0.15;
    this.droneGain.gain.setTargetAtTime(droneVol, now, 0.45);
  }

  public dispose(): void {
    if (this.schedulerId !== null) {
      window.clearInterval(this.schedulerId);
      this.schedulerId = null;
    }
  }

  private tickScheduler(): void {
    if (!this.ctx || this.ctx.state !== 'running') return;
    const now = this.ctx.currentTime;

    // 1. Schedule soothing daytime Indian bird calls organically (every 2.8–5.8s)
    if (now >= this.nextBirdTime) {
      this.scheduleBirdCall(now + 0.06);
      this.nextBirdTime = now + 2.8 + Math.random() * 3.0;
    }

    // 2. Schedule 100 BPM (0.3s per 8th note) Indian musical groove & bansuri
    if (this.nextBeatTime < now - 0.5) {
      this.nextBeatTime = now + 0.05;
    }
    while (this.nextBeatTime < now + 0.22) {
      this.scheduleMusicStep(this.stepIndex, this.nextBeatTime);
      this.stepIndex = (this.stepIndex + 1) % 16;
      this.nextBeatTime += 0.3; // 100 BPM eighth-note step
    }
  }

  private scheduleBirdCall(time: number): void {
    if (!this.ctx || !this.ambienceBus) return;
    const panner = this.ctx.createStereoPanner();
    panner.pan.value = (Math.random() - 0.5) * 1.1;
    panner.connect(this.ambienceBus);

    const kind = Math.floor(Math.random() * 3);
    if (kind === 0) {
      // Gentle Indian morning sparrow double chirp
      for (let c = 0; c < 2; c++) {
        const t = time + c * 0.13;
        const osc = this.ctx.createOscillator();
        const g = this.ctx.createGain();
        osc.type = 'sine';
        const base = 3100 + Math.random() * 500;
        osc.frequency.setValueAtTime(base, t);
        osc.frequency.exponentialRampToValueAtTime(base * 1.28, t + 0.045);
        osc.frequency.exponentialRampToValueAtTime(base * 0.92, t + 0.09);
        g.gain.setValueAtTime(0.0001, t);
        g.gain.linearRampToValueAtTime(0.09, t + 0.015);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 0.095);
        osc.connect(g);
        g.connect(panner);
        osc.start(t);
        osc.stop(t + 0.11);
      }
    } else if (kind === 1) {
      // Soothing distant Koel (Indian cuckoo) soft rising-sweet call
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(980, time);
      osc.frequency.exponentialRampToValueAtTime(1320, time + 0.24);
      g.gain.setValueAtTime(0.0001, time);
      g.gain.linearRampToValueAtTime(0.075, time + 0.06);
      g.gain.exponentialRampToValueAtTime(0.0001, time + 0.32);
      osc.connect(g);
      g.connect(panner);
      osc.start(time);
      osc.stop(time + 0.34);
    } else {
      // Soft dove / neighborhood pigeon coo
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(520, time);
      osc.frequency.exponentialRampToValueAtTime(440, time + 0.35);
      g.gain.setValueAtTime(0.0001, time);
      g.gain.linearRampToValueAtTime(0.06, time + 0.08);
      g.gain.exponentialRampToValueAtTime(0.0001, time + 0.38);
      osc.connect(g);
      g.connect(panner);
      osc.start(time);
      osc.stop(time + 0.4);
    }
  }

  private scheduleMusicStep(step: number, time: number): void {
    if (!this.ctx || !this.musicBus) return;
    const st = this.musicState;

    const hasGroove = st === 'HAPPY_JOURNEY' || st === 'FINALE' || st === 'DISCOVERY';
    const grooveVol = st === 'HAPPY_JOURNEY' || st === 'FINALE' ? 1.0 : 0.48;
    const hasMelody = st !== 'DISPUTE';
    const melodyVol = st === 'DISAPPOINTMENT' ? 0.35 : st === 'OPENING' || st === 'ARRIVAL' ? 0.55 : 0.85;

    // 1. Resonant Tabla Groove (Bayan warm bass + Dayan tuned crisp ring)
    if (hasGroove) {
      // Bayan 'Ghe' / 'Dha' on beats 0, 6, 8, 14
      if (step === 0 || step === 6 || step === 8 || step === 14) {
        this.playTablaBayan(time, (step === 0 || step === 8 ? 0.48 : 0.32) * grooveVol);
      }
      // Dayan 'Na' / 'Tin' on beats 2, 4, 10, 12
      if (step === 2 || step === 4 || step === 10 || step === 12) {
        this.playTablaDayan(time, (step === 4 || step === 12 ? 0.36 : 0.24) * grooveVol);
      }
      // Delicate Manjira sparkle on off-beats during Happy Journey & Finale
      if ((st === 'HAPPY_JOURNEY' || st === 'FINALE') && (step === 4 || step === 12)) {
        this.playManjira(time, 0.08);
      }
      // Warm acoustic bass pluck anchoring bar downbeats
      if (step === 0 || step === 8) {
        this.playAcousticPluck(time, step === 0 ? SCALE.D3 : SCALE.A3, 0.32 * grooveVol);
      }
    } else if (st === 'OPENING' || st === 'ARRIVAL') {
      // Gentle sparse acoustic sitar/guitar plucks in calm sections
      if (step === 0 || step === 6 || step === 12) {
        const hz = step === 0 ? SCALE.D4 : step === 6 ? SCALE.Fs4 : SCALE.A4;
        this.playAcousticPluck(time, hz, 0.16);
      }
    }

    // 2. Warm Breathy Bansuri Flute Melody
    const noteHz = BANSURI_PHRASE[step];
    if (hasMelody && noteHz) {
      this.playBansuriNote(time, noteHz, 0.46, 0.18 * melodyVol);
    }
  }

  private playTablaBayan(time: number, gain: number): void {
    if (!this.ctx || !this.musicBus) return;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(148, time);
    osc.frequency.exponentialRampToValueAtTime(74, time + 0.16);
    g.gain.setValueAtTime(0.0001, time);
    g.gain.linearRampToValueAtTime(gain, time + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0001, time + 0.24);
    osc.connect(g);
    g.connect(this.musicBus);
    osc.start(time);
    osc.stop(time + 0.26);
  }

  private playTablaDayan(time: number, gain: number): void {
    if (!this.ctx || !this.musicBus) return;
    // Tuned D4 + resonant D5 overtone ring
    for (const [hz, ratio, decay] of [
      [SCALE.D4, 1.0, 0.14],
      [SCALE.D5, 0.55, 0.1],
    ] as const) {
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(hz, time);
      g.gain.setValueAtTime(0.0001, time);
      g.gain.linearRampToValueAtTime(gain * ratio, time + 0.004);
      g.gain.exponentialRampToValueAtTime(0.0001, time + decay);
      osc.connect(g);
      g.connect(this.musicBus);
      osc.start(time);
      osc.stop(time + decay + 0.02);
    }
  }

  private playManjira(time: number, gain: number): void {
    if (!this.ctx || !this.musicBus) return;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(4680, time);
    g.gain.setValueAtTime(0.0001, time);
    g.gain.linearRampToValueAtTime(gain, time + 0.003);
    g.gain.exponentialRampToValueAtTime(0.0001, time + 0.18);
    osc.connect(g);
    g.connect(this.musicBus);
    osc.start(time);
    osc.stop(time + 0.2);
  }

  private playAcousticPluck(time: number, hz: number, gain: number): void {
    if (!this.ctx || !this.musicBus) return;
    const osc = this.ctx.createOscillator();
    const filter = this.ctx.createBiquadFilter();
    const g = this.ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(hz, time);
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(hz * 4.2, time);
    filter.frequency.exponentialRampToValueAtTime(hz * 1.4, time + 0.36);
    g.gain.setValueAtTime(0.0001, time);
    g.gain.linearRampToValueAtTime(gain, time + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0001, time + 0.42);
    osc.connect(filter);
    filter.connect(g);
    g.connect(this.musicBus);
    osc.start(time);
    osc.stop(time + 0.45);
  }

  private playBansuriNote(time: number, hz: number, dur: number, gain: number): void {
    if (!this.ctx || !this.musicBus) return;
    const osc = this.ctx.createOscillator();
    const lfo = this.ctx.createOscillator();
    const lfoGain = this.ctx.createGain();
    const filter = this.ctx.createBiquadFilter();
    const g = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(hz * 0.985, time);
    osc.frequency.exponentialRampToValueAtTime(hz, time + 0.045);

    // Subtle organic flute vibrato
    lfo.frequency.value = 5.2;
    lfoGain.gain.value = hz * 0.008;
    lfo.connect(lfoGain);
    lfoGain.connect(osc.frequency);

    filter.type = 'lowpass';
    filter.frequency.value = 1800;

    g.gain.setValueAtTime(0.0001, time);
    g.gain.linearRampToValueAtTime(gain, time + 0.055);
    g.gain.exponentialRampToValueAtTime(0.0001, time + dur);

    osc.connect(filter);
    filter.connect(g);
    g.connect(this.musicBus);

    lfo.start(time);
    osc.start(time);
    lfo.stop(time + dur + 0.03);
    osc.stop(time + dur + 0.03);
  }
}
