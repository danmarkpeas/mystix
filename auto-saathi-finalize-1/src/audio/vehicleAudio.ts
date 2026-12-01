import type { VehicleEngineState } from './types.ts';

function clamp(v: number, lo: number, hi: number): number {
  return v < lo ? lo : v > hi ? hi : v;
}

export type AutoOneShotName =
  | 'acceleration'
  | 'deceleration'
  | 'brake'
  | 'departure'
  | 'arrival'
  | 'horn';

const AUTO_ASSET_URLS: Record<'cruise' | AutoOneShotName, string> = {
  cruise: './audio/vehicles/auto/cruise.mp3',
  acceleration: './audio/vehicles/auto/acceleration.mp3',
  deceleration: './audio/vehicles/auto/deceleration.mp3',
  brake: './audio/vehicles/auto/brake.mp3',
  departure: './audio/vehicles/auto/departure.mp3',
  arrival: './audio/vehicles/auto/arrival.mp3',
  horn: './audio/vehicles/auto/horn.mp3',
};

/**
 * Plays continuous cruise.mp3 ONLY while actively cruising (zero idle noise when stationary!).
 */
class RealAutoCruiseEmitter {
  private ctx: AudioContext;
  private cruiseSrc: AudioBufferSourceNode;
  private cruiseGain: GainNode;
  private filter: BiquadFilterNode;
  private panner: StereoPannerNode;
  private started = false;
  private lastState: VehicleEngineState = 'ENGINE_OFF';

  constructor(
    ctx: AudioContext,
    dest: AudioNode,
    cruiseBuf: AudioBuffer,
    pitchOffset: number
  ) {
    this.ctx = ctx;

    this.panner = ctx.createStereoPanner();
    this.panner.connect(dest);

    this.filter = ctx.createBiquadFilter();
    this.filter.type = 'lowpass';
    this.filter.frequency.value = 3000;
    this.filter.Q.value = 0.65;
    this.filter.connect(this.panner);

    this.cruiseGain = ctx.createGain();
    this.cruiseGain.gain.value = 0.0001;
    this.cruiseGain.connect(this.filter);

    this.cruiseSrc = ctx.createBufferSource();
    this.cruiseSrc.buffer = cruiseBuf;
    this.cruiseSrc.loop = true;
    this.cruiseSrc.playbackRate.value = pitchOffset;
    this.cruiseSrc.connect(this.cruiseGain);
  }

  public start(startOffsetSec: number): void {
    if (this.started) return;
    this.started = true;
    this.cruiseSrc.start(0, startOffsetSec % Math.max(0.5, this.cruiseSrc.buffer?.duration ?? 1));
  }

  public update(
    state: VehicleEngineState,
    worldX: number,
    worldZ: number,
    cameraZ: number
  ): VehicleEngineState | null {
    if (!this.started) return null;
    const now = this.ctx.currentTime;
    const prev = this.lastState;
    this.lastState = state;

    // Zero sound when parked/idle/off — ONLY play continuous cruise loop while actively cruising!
    if (state !== 'ENGINE_CRUISING') {
      this.cruiseGain.gain.setTargetAtTime(0.0001, now, 0.14);
      return prev !== state ? state : null;
    }

    const dz = worldZ - cameraZ;
    const dist = Math.hypot(worldX * 0.55, Math.max(0, dz));
    const distAtten = clamp(1 - dist / 2050, 0.12, 1.0);
    const pan = clamp(worldX / 360, -0.68, 0.68);
    this.panner.pan.setTargetAtTime(pan, now, 0.12);

    this.filter.frequency.setTargetAtTime(3200 * (0.65 + 0.35 * distAtten), now, 0.16);
    this.cruiseGain.gain.setTargetAtTime(0.62 * distAtten, now, 0.22);

    return prev !== state ? state : null;
  }
}

export class VehicleAudioController {
  private ctx: AudioContext | null = null;
  private vehicleBus: AudioNode | null = null;
  private buffers = new Map<string, AudioBuffer>();
  private blackEmitter: RealAutoCruiseEmitter | null = null;
  private greenEmitter: RealAutoCruiseEmitter | null = null;
  private activeOneShots: AudioBufferSourceNode[] = [];
  private loadingStarted = false;

  // One-shot trigger guards (reset cleanly on backward scroll)
  private blackArrivalPlayed = false;
  private blackHornPlayed = false;
  private blackDeparturePlayed = false;
  private greenArrivalPlayed = false;
  private greenHornPlayed = false;
  private greenDeparturePlayed = false;

  public async init(ctx: AudioContext, vehicleBus: AudioNode): Promise<void> {
    if (this.loadingStarted) return;
    this.loadingStarted = true;
    this.ctx = ctx;
    this.vehicleBus = vehicleBus;

    await Promise.all(
      (Object.entries(AUTO_ASSET_URLS) as Array<[string, string]>).map(async ([key, url]) => {
        try {
          const resp = await fetch(url);
          if (!resp.ok) return;
          const arr = await resp.arrayBuffer();
          const decoded = await ctx.decodeAudioData(arr);
          this.buffers.set(key, decoded);
        } catch {
          // Gracefully ignore decode issues
        }
      })
    );

    const cruiseBuf = this.buffers.get('cruise');
    if (cruiseBuf) {
      this.blackEmitter = new RealAutoCruiseEmitter(ctx, vehicleBus, cruiseBuf, 0.96);
      this.greenEmitter = new RealAutoCruiseEmitter(ctx, vehicleBus, cruiseBuf, 1.03);
      this.blackEmitter.start(0);
      this.greenEmitter.start(3.2);
    }
  }

  public getLoadedKeys(): string[] {
    return Array.from(this.buffers.keys()).map((k) => `auto_${k}`);
  }

  public update(
    t: number,
    blackState: VehicleEngineState,
    blackX: number,
    blackZ: number,
    blackStoryState: string,
    greenState: VehicleEngineState,
    greenX: number,
    greenZ: number,
    greenStoryState: string,
    cameraZ: number,
    jumped: boolean
  ): void {
    if (jumped) {
      this.stopAllOneShots();
    }

    // Backward-scroll resets so re-entering any scene replays its sound cleanly
    if (t < 0.60) this.blackArrivalPlayed = false;
    if (t < 1.30) this.blackHornPlayed = false;
    if (t < 2.58) this.blackDeparturePlayed = false;
    if (t < 3.85) this.greenArrivalPlayed = false;
    if (t < 4.30) this.greenHornPlayed = false;
    if (t < 5.12) this.greenDeparturePlayed = false;

    this.blackEmitter?.update(blackState, blackX, blackZ, cameraZ);
    this.greenEmitter?.update(greenState, greenX, greenZ, cameraZ);

    if (jumped) return;

    // 1. Black Auto arriving -> arrival sound + gentle horn as it reaches pickup
    if (!this.blackArrivalPlayed && t >= 0.65 && t < 1.35 && blackStoryState === 'APPROACHING') {
      this.blackArrivalPlayed = true;
      this.playOneShot('arrival', blackX, blackZ, cameraZ, 0.62, 3.8);
    }
    if (!this.blackHornPlayed && t >= 1.36 && t < 1.52) {
      this.blackHornPlayed = true;
      this.playOneShot('horn', blackX, blackZ, cameraZ, 0.58, 1.4);
    }

    // 2. Black Auto departing after rejection -> departure sound
    if (!this.blackDeparturePlayed && t >= 2.65 && t < 3.05 && blackStoryState === 'DEPARTING') {
      this.blackDeparturePlayed = true;
      this.playOneShot('departure', blackX, blackZ, cameraZ, 0.64, 4.2);
    }

    // 3. Green Auto Saathi arriving -> arrival sound + friendly horn as it arrives beside Deepa
    if (!this.greenArrivalPlayed && t >= 3.90 && t < 4.35 && greenStoryState === 'APPROACHING_PICKUP') {
      this.greenArrivalPlayed = true;
      this.playOneShot('arrival', greenX, greenZ, cameraZ, 0.62, 3.6);
    }
    if (!this.greenHornPlayed && t >= 4.36 && t < 4.52) {
      this.greenHornPlayed = true;
      this.playOneShot('horn', greenX, greenZ, cameraZ, 0.60, 1.4);
    }

    // 4. Green Auto Saathi departing on Happy Journey -> departure sound (blends into cruise loop!)
    if (!this.greenDeparturePlayed && t >= 5.20 && t < 5.55 && greenStoryState === 'JOURNEY') {
      this.greenDeparturePlayed = true;
      this.playOneShot('departure', greenX, greenZ, cameraZ, 0.62, 3.4);
    }
  }

  public stopAllOneShots(): void {
    for (const src of this.activeOneShots) {
      try {
        src.stop();
      } catch {
        // Already stopped
      }
    }
    this.activeOneShots = [];
  }

  private playOneShot(
    name: AutoOneShotName,
    worldX: number,
    worldZ: number,
    cameraZ: number,
    volume: number,
    maxDurSec: number
  ): void {
    if (!this.ctx || !this.vehicleBus) return;
    const buf = this.buffers.get(name);
    if (!buf) return;

    const now = this.ctx.currentTime;
    const dz = worldZ - cameraZ;
    const dist = Math.hypot(worldX * 0.55, Math.max(0, dz));
    const distAtten = clamp(1 - dist / 2050, 0.2, 1.0);
    const pan = clamp(worldX / 360, -0.68, 0.68);

    const src = this.ctx.createBufferSource();
    const g = this.ctx.createGain();
    const panner = this.ctx.createStereoPanner();
    panner.pan.value = pan;

    const dur = Math.min(buf.duration, maxDurSec);
    const peak = volume * distAtten;
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(peak, now + 0.06);
    g.gain.setValueAtTime(peak, now + Math.max(0.12, dur - 0.35));
    g.gain.linearRampToValueAtTime(0.0001, now + dur);

    src.buffer = buf;
    src.connect(g);
    g.connect(panner);
    panner.connect(this.vehicleBus);

    this.activeOneShots.push(src);
    src.onended = () => {
      this.activeOneShots = this.activeOneShots.filter((s) => s !== src);
    };
    src.start(now);
    src.stop(now + dur + 0.05);
  }
}
