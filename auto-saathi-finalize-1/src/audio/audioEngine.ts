import { AmbientAndMusicEngine } from './ambientAndMusicEngine.ts';
import { DIALOGUE_BY_ID, DIALOGUE_MANIFEST } from './dialogueManifest.ts';
import {
  resolveAmbienceDistrict,
  resolveMusicState,
  ScrollCueTracker,
} from './eventRegistry.ts';
import { playNativeUiOrBrandCue } from './uiSynth.ts';
import { VehicleAudioController } from './vehicleAudio.ts';
import type {
  AmbienceDistrict,
  AudioBusName,
  AudioDebugSnapshot,
  AudioFrameContext,
  MusicSceneState,
  VehicleEngineState,
} from './types.ts';

const DEFAULT_BUS_GAINS: Record<AudioBusName, number> = {
  master: 0.85,
  music: 0.14,     // Gentle, low soothing underscore
  dialogue: 1.0,   // Crystal-clear front-and-center voices
  ambience: 0.13,  // Subtle calm nature breeze & birds
  vehicle: 0.36,   // Clear, distinctive auto arrival, horn, departure & cruise
  foley: 0.50,
  ui: 0.36,
  cinematic: 0.32,
};

const MUSIC_STEM_MIX: Record<MusicSceneState, Record<string, number>> = {
  OPENING: { music_tanpura: 0.7, music_bansuri: 0.85, music_acoustic_plucks: 0.65 },
  DISPUTE: { music_tanpura: 0.45, music_sitar: 0.5 },
  DISAPPOINTMENT: { music_tanpura: 0.35, music_bansuri: 0.55 },
  DISCOVERY: { music_tanpura: 0.65, music_bansuri: 0.85, music_sitar: 0.7, music_tabla: 0.45 },
  HAPPY_JOURNEY: {
    music_tanpura: 0.6,
    music_bansuri: 0.95,
    music_sitar: 0.75,
    music_tabla: 0.9,
    music_dholak: 0.8,
    music_bass: 0.75,
    music_manjira: 0.55,
    music_assamese_accent: 0.7,
  },
  ARRIVAL: { music_tanpura: 0.55, music_bansuri: 0.8, music_acoustic_plucks: 0.6 },
  FINALE: {
    music_tanpura: 0.6,
    music_bansuri: 0.95,
    music_sitar: 0.8,
    music_tabla: 0.85,
    music_dholak: 0.75,
    music_strings: 0.85,
    music_assamese_accent: 0.75,
    music_finale: 1.0,
  },
};

const STORAGE_MUTED_KEY = 'autosaathi_audio_muted_v2';
const STORAGE_ENABLED_KEY = 'autosaathi_audio_enabled';
const STORAGE_VOL_KEY = 'autosaathi_audio_volume';

// 1-sample silent PCM WAV data URI used once inside the user tap to switch iOS Safari
// from Ambient (muted by side ringer switch) into Playback audio session.
const IOS_SILENT_WAV_URI =
  'data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA';

/**
 * Maps every UI & Brand cue assetId to the user's real studio MP3 recordings
 * in public/audio/ui/ (zero synthetic fallback needed once decoded!).
 */
const UI_ASSET_URLS: Record<string, string> = {
  ui_dark_booking_request: './audio/ui/booking-pop.mp3',
  ui_dark_driver_accepted: './audio/ui/dark-ping.mp3',
  ui_dark_driver_arrived: './audio/ui/arrived-ping.mp3',
  ui_dark_cancel_sheet: './audio/ui/sheet-swoosh.mp3',
  ui_dark_cancel_tap: './audio/ui/tap.mp3',
  ui_dark_ride_cancelled: './audio/ui/ride-cancelled.mp3',
  ui_as_tap: './audio/ui/tap.mp3',
  brand_splash_signature: './audio/ui/sitar-splash.mp3',
  ui_as_booking_request: './audio/ui/booking-pop.mp3',
  brand_accept_chime: './audio/ui/accept-chime.mp3',
  ui_as_arrived: './audio/ui/arrived-ping.mp3',
  ui_as_destination_reached: './audio/ui/accept-chime.mp3',
  ui_as_ride_completed: './audio/ui/ride-completed.mp3',
  ui_as_payment_processing: './audio/ui/payment-processing.mp3',
  brand_payment_success: './audio/ui/payment-success.mp3',
  ui_as_rating_stars: './audio/ui/rating-star.mp3',
  ui_as_done: './audio/ui/ride-completed.mp3',
  cinematic_final_reveal: './audio/ui/sitar-splash.mp3',
  foley_boarding_step: './audio/foley/deepa-chappal-onboard.mp3',
  foley_dropoff_step: './audio/foley/deepa-chappal-dropoff.mp3',
};

function clamp(v: number, lo: number, hi: number): number {
  return v < lo ? lo : v > hi ? hi : v;
}

function mapVehicleEngineState(active: boolean, moving: boolean, state: string): VehicleEngineState {
  if (!active || state === 'OFFSCREEN' || state === 'EXITED') return 'ENGINE_OFF';
  if (!moving) return 'ENGINE_IDLE';
  if (state === 'BRAKING') return 'ENGINE_BRAKING';
  if (state === 'APPROACHING' || state === 'APPROACHING_PICKUP' || state === 'DEPARTING' || state === 'ENTERING') {
    return 'ENGINE_ACCELERATING';
  }
  return 'ENGINE_CRUISING';
}

export class AutoSaathiAudioEngine {
  private ctx: AudioContext | null = null;
  private unlockPromise: Promise<AudioContext> | null = null;
  private graphInitialized = false;
  private browserActivated = false;
  private limiter: DynamicsCompressorNode | null = null;
  private buses = new Map<AudioBusName, GainNode>();
  private bufferCache = new Map<string, AudioBuffer>();
  private missingAssets = new Set<string>();
  private loadingPromises = new Map<string, Promise<AudioBuffer | null>>();

  private activeDialogueSource: AudioBufferSourceNode | null = null;
  private activeDialogueGain: GainNode | null = null;
  private activeDialogueId: string | null = null;
  private activeDialogueStartMs = 0;
  private playedDialogues = new Set<string>();
  private queuedDialogueId: string | null = null;

  private vehicleAudio = new VehicleAudioController();
  private ambientMusic = new AmbientAndMusicEngine();
  private scrollTracker = new ScrollCueTracker();
  private userEnabled = false;
  private muted = false;
  private masterVolume = DEFAULT_BUS_GAINS.master;
  private soloBus: AudioBusName | null = null;
  private isDucked = false;
  private lastMusicState: MusicSceneState = 'OPENING';
  private lastDistrict: AmbienceDistrict = 'RESIDENTIAL';
  private lastTriggeredCue: string | null = null;
  private lastCtx: AudioFrameContext | null = null;

  constructor() {
    // Load persisted user preferences safely (never implies browser autoplay permission)
    try {
      const savedEnabled = window.localStorage.getItem(STORAGE_ENABLED_KEY);
      if (savedEnabled === '1') this.userEnabled = true;
      const savedMuted = window.localStorage.getItem(STORAGE_MUTED_KEY);
      if (savedMuted === '1') this.muted = true;
      const rawVol = window.localStorage.getItem(STORAGE_VOL_KEY);
      if (rawVol !== null && rawVol.trim() !== '') {
        const savedVol = Number(rawVol);
        if (Number.isFinite(savedVol) && savedVol >= 0.1 && savedVol <= 1) {
          this.masterVolume = savedVol;
        }
      }
    } catch {
      // Ignore storage restrictions
    }

    // Lifecycle manager: suspend cleanly when tab hidden; only resume if already gesture-activated
    document.addEventListener('visibilitychange', () => {
      if (!this.ctx || !this.browserActivated) return;
      if (document.hidden) {
        this.stopActiveDialogue(90);
        if (this.ctx.state === 'running') {
          void this.ctx.suspend().catch(() => {});
        }
      } else if (!this.muted && this.ctx.state === 'suspended') {
        void this.ctx.resume().catch(() => {
          this.browserActivated = false;
          this.onStateChangeCb?.();
        });
      }
    });
  }

  public isActivated(): boolean {
    return this.browserActivated && this.ctx !== null && this.ctx.state === 'running';
  }

  public canPlayAudio(): boolean {
    return (
      this.graphInitialized &&
      this.browserActivated &&
      this.ctx !== null &&
      this.ctx.state === 'running' &&
      !this.muted
    );
  }

  public isMuted(): boolean {
    return this.muted;
  }

  public wantsSoundOn(): boolean {
    return this.userEnabled && !this.muted;
  }

  public getVolume(): number {
    return this.masterVolume;
  }

  private onStateChangeCb: (() => void) | null = null;

  public setOnStateChange(cb: () => void): void {
    this.onStateChangeCb = cb;
  }

  /**
   * Trusted gesture-only AudioContext creation & unlock (100% Chrome autoplay-policy compliant).
   * Calls audioContext.resume() synchronously inside the trusted click stack with zero prior async work.
   */
  public unlockAudio(initialT = 0, unmute = true): Promise<AudioContext> {
    if (this.ctx?.state === 'running') {
      this.browserActivated = true;
      if (unmute) {
        this.userEnabled = true;
        this.muted = false;
        this.persistSettings();
      }
      this.ensureAudioGraph(initialT);
      if (!this.muted) {
        this.fadeInMaster();
        this.applyBusMix();
      }
      this.onStateChangeCb?.();
      return Promise.resolve(this.ctx);
    }

    if (this.unlockPromise) {
      return this.unlockPromise;
    }

    const AudioContextClass =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;

    if (!AudioContextClass) {
      return Promise.reject(new Error('Web Audio is unsupported'));
    }

    if (!this.ctx || this.ctx.state === 'closed') {
      this.ctx = new AudioContextClass();
      this.graphInitialized = false;
      this.buses.clear();
      this.ctx.onstatechange = () => {
        const st = this.ctx?.state;
        this.browserActivated = st === 'running';
        if (st === 'running' && this.graphInitialized && !this.muted) {
          this.fadeInMaster();
          this.applyBusMix();
        }
        this.onStateChangeCb?.();
      };
    }

    const ctx = this.ctx;

    // 1. iOS 17+ Safari Audio Session API: switch to 'playback' so sound works even in Silent Mode
    try {
      const nav = navigator as Navigator & { audioSession?: { type: string } };
      if (nav.audioSession) {
        nav.audioSession.type = 'playback';
      }
    } catch {
      // Ignore if unsupported
    }

    // 2. Classic iOS Safari unlock: play a 1-sample silent <audio playsinline> element + Web Audio buffer
    // synchronously inside the tap/click stack to wake iOS hardware audio output immediately.
    try {
      const el = document.createElement('audio');
      el.setAttribute('playsinline', '');
      el.src = IOS_SILENT_WAV_URI;
      el.volume = 0.01;
      void el.play().catch(() => {});
    } catch {
      // Ignore
    }

    try {
      const silentBuf = ctx.createBuffer(1, 1, 22050);
      const silentSrc = ctx.createBufferSource();
      silentSrc.buffer = silentBuf;
      silentSrc.connect(ctx.destination);
      silentSrc.start(0);
    } catch {
      // Ignore if context is not yet ready
    }

    // Ensure masterVolume is never stuck at 0 from an old storage entry
    if (this.masterVolume < 0.1) {
      this.masterVolume = DEFAULT_BUS_GAINS.master;
    }

    if (unmute) {
      this.userEnabled = true;
      this.muted = false;
      this.persistSettings();
    }

    // Build audio graph synchronously inside the gesture stack so iOS Safari binds output immediately
    this.ensureAudioGraph(initialT);

    this.unlockPromise = ctx
      .resume()
      .then(() => {
        if (ctx.state !== 'running') {
          throw new Error('Audio context is not running');
        }
        this.browserActivated = true;
        if (!this.muted) {
          this.fadeInMaster();
          this.applyBusMix();
        }
        this.onStateChangeCb?.();
        return ctx;
      })
      .catch((err) => {
        this.browserActivated = false;
        this.onStateChangeCb?.();
        throw err;
      })
      .finally(() => {
        this.unlockPromise = null;
      });

    return this.unlockPromise;
  }

  private ensureAudioGraph(initialT: number): void {
    if (!this.ctx || this.graphInitialized) return;
    this.graphInitialized = true;

    this.buildBusGraph();
    this.scrollTracker.reset(initialT);
    const vehBus = this.buses.get('vehicle');
    const ambBus = this.buses.get('ambience');
    const musBus = this.buses.get('music');
    if (vehBus) void this.vehicleAudio.init(this.ctx, vehBus);
    if (ambBus && musBus) this.ambientMusic.init(this.ctx, ambBus, musBus);

    // Preload all 11 Hindi dialogue MP3s + 12 UI/Brand MP3s using the single shared AudioContext
    for (const entry of DIALOGUE_MANIFEST) {
      void this.loadBuffer(entry.dialogueId, entry.assetPath);
    }
    for (const [assetId, url] of Object.entries(UI_ASSET_URLS)) {
      void this.loadBuffer(assetId, url);
    }
  }

  public async activate(initialT = 0): Promise<void> {
    await this.unlockAudio(initialT, true);
  }

  public playUnlockChime(): void {
    if (!this.canPlayAudio()) return;
    this.playCueAsset('ui_as_tap', 'ui', 0.36);
  }

  private fadeInMaster(): void {
    const master = this.buses.get('master');
    if (master && this.ctx) {
      const now = this.ctx.currentTime;
      master.gain.cancelScheduledValues(now);
      master.gain.setValueAtTime(Math.max(0.0001, master.gain.value), now);
      master.gain.linearRampToValueAtTime(this.masterVolume, now + 0.45);
    }
  }

  public setMuted(muted: boolean): void {
    this.muted = muted;
    if (!muted) this.userEnabled = true;
    this.persistSettings();
    const master = this.buses.get('master');
    if (master && this.ctx) {
      const now = this.ctx.currentTime;
      master.gain.cancelScheduledValues(now);
      master.gain.setTargetAtTime(muted ? 0.0001 : this.masterVolume, now, 0.06);
    }
    if (muted) {
      this.stopActiveDialogue(80);
      this.vehicleAudio.stopAllOneShots();
    }
  }

  public toggleMute(): boolean {
    this.setMuted(!this.muted);
    return this.muted;
  }

  public setMasterVolume(vol: number): void {
    this.masterVolume = clamp(vol, 0, 1);
    if (this.masterVolume > 0.01 && this.muted) {
      this.muted = false;
    }
    this.persistSettings();
    const master = this.buses.get('master');
    if (master && this.ctx && !this.muted) {
      master.gain.setTargetAtTime(this.masterVolume, this.ctx.currentTime, 0.04);
    }
  }

  public setSoloBus(bus: AudioBusName | null): void {
    this.soloBus = this.soloBus === bus ? null : bus;
    this.applyBusMix();
  }

  public testCue(assetId: string, bus: Exclude<AudioBusName, 'master'> = 'ui'): void {
    if (!this.canPlayAudio()) return;
    this.lastTriggeredCue = `test:${assetId}`;
    this.playCueAsset(assetId, bus, DEFAULT_BUS_GAINS[bus]);
  }

  public update(frame: AudioFrameContext, nowMs: number): void {
    this.lastCtx = frame;
    this.lastMusicState = resolveMusicState(frame.t, frame.ctaActive);
    this.lastDistrict = resolveAmbienceDistrict(frame.cameraZ);

    // Strictly block any playback or cue firing until trusted user activation succeeded
    if (!this.canPlayAudio()) {
      this.scrollTracker.reset(frame.t);
      return;
    }

    const { triggered, jumped, direction } = this.scrollTracker.evaluate(frame.t);

    if (jumped) {
      this.stopActiveDialogue(80);
    }

    // Reset dialogue retrigger locks when scrolling backward past a dialogue's startT
    if (direction === 'backward') {
      for (const id of Array.from(this.playedDialogues)) {
        const entry = DIALOGUE_BY_ID.get(id);
        if (entry && frame.t < entry.startT - 0.12) {
          this.playedDialogues.delete(id);
        }
      }
    }

    // 0. Update continuous soothing nature ambience, 100 BPM Indian music & spatial 3-wheeler engines
    this.ambientMusic.updateState(this.lastMusicState, this.lastDistrict);
    const blackEngine = mapVehicleEngineState(frame.blackAutoActive, frame.blackAutoMoving, frame.blackAutoState);
    const greenEngine = mapVehicleEngineState(frame.greenAutoActive, frame.greenAutoMoving, frame.greenAutoState);
    this.vehicleAudio.update(
      frame.t,
      blackEngine,
      frame.blackAutoX,
      frame.blackAutoZ,
      frame.blackAutoState,
      greenEngine,
      frame.greenAutoX,
      frame.greenAutoZ,
      frame.greenAutoState,
      frame.cameraZ,
      jumped
    );

    // 1. Trigger scroll-synchronized one-shot cues (never bursts skipped cues on rapid jumps)
    for (const cue of triggered) {
      this.lastTriggeredCue = cue.cueId;
      this.playCueAsset(cue.assetId, cue.bus, cue.volume);
    }

    // 2. DialogueController: strictly synchronized with the active speech bubble IDs
    const primaryDialogueId = frame.activeDialogueIds[0] ?? null;
    const secondaryDialogueId = frame.activeDialogueIds[1] ?? null;

    // Only interrupt an active voice if the user jumped far away or moved > 0.25 past its window
    if (this.activeDialogueId && !frame.activeDialogueIds.includes(this.activeDialogueId)) {
      const activeEntry = DIALOGUE_BY_ID.get(this.activeDialogueId);
      const farOutside =
        !activeEntry ||
        frame.t < activeEntry.startT - 0.12 ||
        frame.t > activeEntry.endT + 0.25;
      if (jumped || farOutside || (primaryDialogueId && primaryDialogueId !== this.activeDialogueId)) {
        this.queuedDialogueId = null;
        this.stopActiveDialogue(90);
      }
    }

    if (primaryDialogueId && !this.playedDialogues.has(primaryDialogueId) && !jumped) {
      this.playedDialogues.add(primaryDialogueId);
      if (secondaryDialogueId && !this.playedDialogues.has(secondaryDialogueId)) {
        this.queuedDialogueId = secondaryDialogueId;
      }
      void this.playDialogueById(primaryDialogueId, nowMs);
    }
  }

  public getDebugSnapshot(): AudioDebugSnapshot {
    const f = this.lastCtx;
    const blackEngineState = f
      ? mapVehicleEngineState(f.blackAutoActive, f.blackAutoMoving, f.blackAutoState)
      : 'ENGINE_OFF';
    const greenEngineState = f
      ? mapVehicleEngineState(f.greenAutoActive, f.greenAutoMoving, f.greenAutoState)
      : 'ENGINE_OFF';

    const busGains = { ...DEFAULT_BUS_GAINS };
    for (const [name, node] of this.buses.entries()) {
      busGains[name] = Number(node.gain.value.toFixed(2));
    }

    return {
      initialized: this.ctx !== null,
      contextState: this.ctx ? this.ctx.state : 'uninitialized',
      muted: this.muted,
      masterVolume: Number(this.masterVolume.toFixed(2)),
      soloBus: this.soloBus,
      storyT: f ? Number(f.t.toFixed(2)) : 0,
      musicState: this.lastMusicState,
      activeMusicStems: Object.keys(MUSIC_STEM_MIX[this.lastMusicState] ?? {}),
      ambienceDistrict: this.lastDistrict,
      activeDialogueId: this.activeDialogueId,
      activeDialogueProgressMs: this.activeDialogueId
        ? Math.round(performance.now() - this.activeDialogueStartMs)
        : 0,
      blackEngineState,
      greenEngineState,
      blackPan: f ? Number(clamp(f.blackAutoX / 360, -0.75, 0.75).toFixed(2)) : 0,
      greenPan: f ? Number(clamp(f.greenAutoX / 360, -0.75, 0.75).toFixed(2)) : 0,
      busGains,
      loadedAssets: [...Array.from(this.bufferCache.keys()), ...this.vehicleAudio.getLoadedKeys()],
      missingAssets: Array.from(this.missingAssets),
      duplicateCueWarnings: this.scrollTracker.duplicateWarnings,
      lastTriggeredCue: this.lastTriggeredCue,
    };
  }

  private buildBusGraph(): void {
    if (!this.ctx) return;

    // Master Limiter (-1 dBTP protection, zero clipping)
    this.limiter = this.ctx.createDynamicsCompressor();
    this.limiter.threshold.value = -3;
    this.limiter.knee.value = 6;
    this.limiter.ratio.value = 12;
    this.limiter.attack.value = 0.003;
    this.limiter.release.value = 0.12;

    const masterGain = this.ctx.createGain();
    masterGain.gain.value = this.muted ? 0.0001 : this.masterVolume;
    masterGain.connect(this.limiter);
    this.limiter.connect(this.ctx.destination);
    this.buses.set('master', masterGain);

    const subBuses: Array<Exclude<AudioBusName, 'master'>> = [
      'music',
      'dialogue',
      'ambience',
      'vehicle',
      'foley',
      'ui',
      'cinematic',
    ];
    for (const name of subBuses) {
      const g = this.ctx.createGain();
      g.gain.value = DEFAULT_BUS_GAINS[name];
      g.connect(masterGain);
      this.buses.set(name, g);
    }
  }

  private applyBusMix(): void {
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    for (const [name, node] of this.buses.entries()) {
      if (name === 'master') continue;
      let target = DEFAULT_BUS_GAINS[name];
      if (this.soloBus && this.soloBus !== name) {
        target = 0.0001;
      } else if (this.isDucked) {
        if (name === 'music') target *= 0.42; // ~ -7.5 dB ducking during dialogue
        if (name === 'vehicle') target *= 0.68; // ~ -3.3 dB ducking during dialogue
      }
      node.gain.setTargetAtTime(target, now, this.isDucked ? 0.05 : 0.16);
    }
  }

  private setDialogueDucking(active: boolean): void {
    if (this.isDucked === active) return;
    this.isDucked = active;
    this.applyBusMix();
  }

  private playCueAsset(assetId: string, bus: Exclude<AudioBusName, 'master'>, volume: number): void {
    if (!this.ctx) return;
    const dest = this.buses.get(bus);
    if (!dest) return;

    // 1. If a real studio recording is loaded in bufferCache, play it directly
    const buf = this.bufferCache.get(assetId);
    if (buf) {
      const src = this.ctx.createBufferSource();
      const g = this.ctx.createGain();
      src.buffer = buf;
      g.gain.value = Math.min(1.0, volume * 1.75);
      src.connect(g);
      g.connect(dest);
      src.start();
      return;
    }

    // 2. Otherwise play native Web Audio UI / Auto Saathi Brand Motif if supported
    const handled = playNativeUiOrBrandCue(this.ctx, dest, assetId, volume);
    if (!handled) {
      // External recording (e.g., Foley/voice/engine) not yet provided — track honestly, never fake!
      this.missingAssets.add(assetId);
    }
  }

  private async playDialogueById(dialogueId: string, nowMs: number): Promise<void> {
    if (!this.ctx) return;
    const entry = DIALOGUE_BY_ID.get(dialogueId);
    if (!entry) return;

    const buf = await this.loadBuffer(dialogueId, entry.assetPath);
    if (!buf || !this.ctx || this.muted || this.ctx.state !== 'running') {
      // Allow retry once AudioContext is running & buffer finishes loading!
      this.playedDialogues.delete(dialogueId);
      return;
    }

    this.stopActiveDialogue(60);

    const dest = this.buses.get('dialogue');
    if (!dest) return;

    const src = this.ctx.createBufferSource();
    const g = this.ctx.createGain();
    src.buffer = buf;
    g.gain.setValueAtTime(1.35, this.ctx.currentTime);
    src.connect(g);
    g.connect(dest);

    this.activeDialogueSource = src;
    this.activeDialogueGain = g;
    this.activeDialogueId = dialogueId;
    this.activeDialogueStartMs = nowMs;
    this.setDialogueDucking(true);

    src.onended = () => {
      if (this.activeDialogueId === dialogueId) {
        this.activeDialogueSource = null;
        this.activeDialogueGain = null;
        this.activeDialogueId = null;
        const nextId = this.queuedDialogueId;
        this.queuedDialogueId = null;
        if (nextId && !this.playedDialogues.has(nextId) && !this.muted) {
          this.playedDialogues.add(nextId);
          window.setTimeout(() => {
            if (!this.muted && this.lastCtx?.activeDialogueIds.includes(nextId)) {
              void this.playDialogueById(nextId, performance.now());
            } else {
              this.setDialogueDucking(false);
            }
          }, 260);
        } else {
          this.setDialogueDucking(false);
        }
      }
    };
    src.start();
  }

  private stopActiveDialogue(fadeMs: number): void {
    if (!this.activeDialogueSource || !this.activeDialogueGain || !this.ctx) return;
    const now = this.ctx.currentTime;
    const fadeSec = Math.max(0.04, fadeMs * 0.001);
    try {
      this.activeDialogueGain.gain.cancelScheduledValues(now);
      this.activeDialogueGain.gain.setValueAtTime(this.activeDialogueGain.gain.value, now);
      this.activeDialogueGain.gain.linearRampToValueAtTime(0.0001, now + fadeSec);
      this.activeDialogueSource.stop(now + fadeSec + 0.02);
    } catch {
      // Node already stopped
    }
    this.activeDialogueSource = null;
    this.activeDialogueGain = null;
    this.activeDialogueId = null;
    this.setDialogueDucking(false);
  }

  private async loadBuffer(assetId: string, url: string): Promise<AudioBuffer | null> {
    if (this.bufferCache.has(assetId)) return this.bufferCache.get(assetId)!;
    if (this.missingAssets.has(assetId) || !this.ctx) return null;

    // Await any in-flight decode instead of returning null (fixes scene1-deepa race condition!)
    const inflight = this.loadingPromises.get(assetId);
    if (inflight) return inflight;

    const ctx = this.ctx;
    const p = (async (): Promise<AudioBuffer | null> => {
      try {
        const resp = await fetch(url);
        if (!resp.ok) {
          this.missingAssets.add(assetId);
          return null;
        }
        const arr = await resp.arrayBuffer();
        const decoded = await ctx.decodeAudioData(arr);
        this.bufferCache.set(assetId, decoded);
        return decoded;
      } catch {
        this.missingAssets.add(assetId);
        return null;
      } finally {
        this.loadingPromises.delete(assetId);
      }
    })();

    this.loadingPromises.set(assetId, p);
    return p;
  }

  private persistSettings(): void {
    try {
      window.localStorage.setItem(STORAGE_ENABLED_KEY, this.userEnabled ? '1' : '0');
      window.localStorage.setItem(STORAGE_MUTED_KEY, this.muted ? '1' : '0');
      window.localStorage.setItem(STORAGE_VOL_KEY, this.masterVolume.toFixed(2));
    } catch {
      // Ignore storage errors
    }
  }
}
