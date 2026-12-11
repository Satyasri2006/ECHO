export type MoodPalette = 'dreamy' | 'mystical';

export interface EchoUserProfile {
  id: string;
  displayName: string;
  email: string;
  pronouns?: string;
  personalIntention?: string;
  isPrototypeGuest: boolean;
  createdAt: string;
}

export interface PersonalStateEntry {
  id: string;
  createdAt: string;
  words: string[];
  sensoryTexture?: string;
  energyPace?: 'still' | 'gentle' | 'steady' | 'restless' | 'full';
  claritySense?: 'misty' | 'shifting' | 'open' | 'clear';
  contextTags: string[];
  note?: string;
}

export type WeatherKind =
  | 'clear-sky'
  | 'soft-mist'
  | 'passing-clouds'
  | 'steady-rain'
  | 'quiet-dusk'
  | 'shifting-breeze'
  | 'still-water';

export interface EmotionalWeatherEntry {
  id: string;
  date: string;
  weather: WeatherKind;
  temperatureNote?: string;
  caption?: string;
  contextTags: string[];
}

export interface ReflectionEntry {
  id: string;
  createdAt: string;
  updatedAt?: string;
  title?: string;
  body: string;
  promptUsed?: string;
  contextTags: string[];
  stateWords: string[];
  isPrivateLocked?: boolean;
}

export type UncertaintyStatus =
  | 'sitting-with-it'
  | 'shifting'
  | 'okay-not-knowing'
  | 'found-my-clarity';

export interface UncertaintyEntry {
  id: string;
  createdAt: string;
  question: string;
  whatFeelsUnfinished?: string;
  status: UncertaintyStatus;
  contextTags: string[];
  revisitNote?: string;
}

export interface VoiceNoteEntry {
  id: string;
  createdAt: string;
  title: string;
  durationSeconds: number;
  audioPath?: string;
  audioDataUrl?: string;
  waveformBars: number[];
  personalSummary?: string;
  contextTags: string[];
}

export type PatternConfidence = 'just-a-hunch' | 'noticing-often' | 'feels-clear';

export interface PersonalPatternEntry {
  id: string;
  createdAt: string;
  observation: string;
  contextTags: string[];
  linkedWords: string[];
  confidence: PatternConfidence;
  personalCaveat?: string;
}

export interface ExpectationExperiment {
  id: string;
  createdAt: string;
  situation: string;
  expectedFeelingOrOutcome: string;
  actualExperience?: string;
  surpriseOrNuance?: string;
  status: 'before' | 'revisited';
  contextTags: string[];
}

export interface TinyChangeExperiment {
  id: string;
  createdAt: string;
  title: string;
  curiosityQuestion?: string;
  rhythmLabel: string;
  checkIns: {
    id: string;
    date: string;
    note?: string;
    kind: 'noticed' | 'skipped-kindly' | 'adjusted';
  }[];
  archived?: boolean;
}

export interface TimeCapsuleEntry {
  id: string;
  createdAt: string;
  unlockDate: string;
  title: string;
  letter: string;
  presentWords: string[];
  openedAt?: string;
  reflectionAfterOpening?: string;
}

export interface AIPreferences {
  enabled: boolean;
  allowGentlePrompts: boolean;
  allowPatternSummaries: boolean;
  showFactVsSuggestionBadge: boolean;
}

export interface UserPreferences {
  mood: MoodPalette;
  reducedMotion: boolean;
  showOptionalPrompts: boolean;
  ai: AIPreferences;
}

export interface EchoWorkspaceData {
  profile: EchoUserProfile;
  preferences: UserPreferences;
  states: PersonalStateEntry[];
  weather: EmotionalWeatherEntry[];
  reflections: ReflectionEntry[];
  uncertainties: UncertaintyEntry[];
  voiceNotes: VoiceNoteEntry[];
  patterns: PersonalPatternEntry[];
  expectations: ExpectationExperiment[];
  tinyChanges: TinyChangeExperiment[];
  capsules: TimeCapsuleEntry[];
}
