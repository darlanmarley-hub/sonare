export type ClefType = 'treble' | 'bass';

export type InstrumentId =
  | 'clarinet'
  | 'alto_sax'
  | 'tenor_sax'
  | 'trumpet'
  | 'flute'
  | 'trombone'
  | 'euphonium';

export type DifficultyLevel = 'elementary' | 'intermediate' | 'advanced';

export type RubankModule =
  | 'long_tones'
  | 'scales'
  | 'rhythm'
  | 'intervals'
  | 'sight_reading';

export type KeySignatureId = 'C' | 'F' | 'Bb' | 'Eb' | 'Ab' | 'Db' | 'Gb' | 'G' | 'D' | 'A' | 'E' | 'B';

export type TimeSignatureId = '4/4' | '3/4' | '2/4' | '6/8' | '2/2';

export type NoteDuration = 'w' | 'h' | 'hd' | 'q' | 'qd' | '8' | '8d' | '16';

export type ArticulationType = 'none' | 'staccato' | 'tenuto' | 'accent';

export interface InstrumentConfig {
  id: InstrumentId;
  name: string;
  shortName: string;
  transpositionLabel: string;
  clef: ClefType;
  /** Semitones to add to written MIDI to get sounding concert MIDI */
  transposeSemitones: number;
  /** Written MIDI ranges per level */
  ranges: Record<DifficultyLevel, { minMidi: number; maxMidi: number }>;
  defaultKey: KeySignatureId;
  tip: string;
}

export interface GeneratedNote {
  /** VexFlow key string e.g. 'c/4' (diatonic letter + octave) */
  vexKey: string;
  /** Written MIDI note number */
  writtenMidi: number;
  /** Sounding concert MIDI note number */
  concertMidi: number;
  /** VexFlow duration string: 'w', 'h', 'q', '8', '16' (plus 'd' for dotted) */
  duration: NoteDuration;
  /** Duration in quarter-note beats (e.g. quarter = 1, eighth = 0.5, dotted half = 3) */
  beats: number;
  /** True if this is a rest */
  isRest?: boolean;
  /** Optional accidental to display ('#', 'b', 'n') when outside key signature */
  accidental?: '#' | 'b' | 'n';
  /** Optional articulation */
  articulation?: ArticulationType;
  /** Optional slur start/end with next note */
  slurStart?: boolean;
  slurEnd?: boolean;
  /** Tie across barline */
  tieToNextBar?: boolean;
  tieFromPrevBar?: boolean;
  /** Triplet grouping */
  triplet?: 'start' | 'mid' | 'end';
  /** Breath mark after this note */
  breathAfter?: boolean;
  /** Note display name e.g. 'Dó', 'Fá#' */
  label?: string;
}

export interface GeneratedMeasure {
  index: number;
  notes: GeneratedNote[];
}

export interface Exercise {
  id: string;
  title: string;
  subtitle: string;
  pedagogicalTip: string;
  module: RubankModule;
  level: DifficultyLevel;
  instrument: InstrumentConfig;
  keySignature: KeySignatureId;
  timeSignature: TimeSignatureId;
  recommendedBpm: number;
  measures: GeneratedMeasure[];
  totalBeats: number;
  tonicConcertMidi: number;
  lessonProblems?: { label: string; value: string }[];
}
