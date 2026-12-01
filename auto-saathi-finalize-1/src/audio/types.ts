export type AudioBusName =
  | 'master'
  | 'music'
  | 'dialogue'
  | 'ambience'
  | 'vehicle'
  | 'foley'
  | 'ui'
  | 'cinematic';

export type MusicSceneState =
  | 'OPENING'
  | 'DISPUTE'
  | 'DISAPPOINTMENT'
  | 'DISCOVERY'
  | 'HAPPY_JOURNEY'
  | 'ARRIVAL'
  | 'FINALE';

export type AmbienceDistrict =
  | 'RESIDENTIAL'
  | 'COMMERCIAL'
  | 'BAZAAR'
  | 'DESTINATION';

export type VehicleEngineState =
  | 'ENGINE_OFF'
  | 'ENGINE_IDLE'
  | 'ENGINE_ACCELERATING'
  | 'ENGINE_CRUISING'
  | 'ENGINE_BRAKING';

export type RetriggerPolicy =
  | 'ONCE_PER_FORWARD_ENTRY'
  | 'ONCE_PER_SESSION'
  | 'ON_STATE_CHANGE';

export interface DialogueManifestEntry {
  dialogueId: string;
  sceneId: string;
  speaker: 'deepa' | 'first-driver' | 'raju';
  displayText: string;
  spokenText: string;
  voiceId: string;
  assetPath: string;
  estimatedDurationMs: number;
  emotion: string;
  speechBubbleId: string;
  startT: number;
  endT: number;
  retriggerPolicy: RetriggerPolicy;
}

export interface AudioCueDefinition {
  cueId: string;
  animationId: string;
  storyState: string;
  emitter: string;
  assetId: string;
  triggerT: number;
  hysteresisT: number;
  bus: Exclude<AudioBusName, 'master'>;
  priority: number;
  volume: number;
  fadeInMs: number;
  fadeOutMs: number;
  retriggerPolicy: RetriggerPolicy;
  spatial: boolean;
  forwardBehavior: 'play' | 'ignore';
  backwardBehavior: 'reset' | 'ignore';
  rapidScrollBehavior: 'skip_if_jumped' | 'reconcile';
  pauseBehavior: 'finish_naturally' | 'hold_loop';
}

export interface AudioFrameContext {
  t: number;
  cameraZ: number;
  ctaActive: boolean;
  duoFold: number;
  blackAutoX: number;
  blackAutoZ: number;
  blackAutoActive: boolean;
  blackAutoMoving: boolean;
  blackAutoState: string;
  greenAutoX: number;
  greenAutoZ: number;
  greenAutoActive: boolean;
  greenAutoMoving: boolean;
  greenAutoState: string;
  activeDialogueIds: string[];
  arrivalState: string;
  reducedMotion: boolean;
}

export interface AudioDebugSnapshot {
  initialized: boolean;
  contextState: string;
  muted: boolean;
  masterVolume: number;
  soloBus: AudioBusName | null;
  storyT: number;
  musicState: MusicSceneState;
  activeMusicStems: string[];
  ambienceDistrict: AmbienceDistrict;
  activeDialogueId: string | null;
  activeDialogueProgressMs: number;
  blackEngineState: VehicleEngineState;
  greenEngineState: VehicleEngineState;
  blackPan: number;
  greenPan: number;
  busGains: Record<AudioBusName, number>;
  loadedAssets: string[];
  missingAssets: string[];
  duplicateCueWarnings: number;
  lastTriggeredCue: string | null;
}
