import type { KeySignatureId } from './types';

export interface ScaleNoteDef {
  /** Diatonic letter lowercase for VexFlow e.g. 'b' */
  letter: string;
  /** Pitch class 0..11 */
  pitchClass: number;
  /** Portuguese display name */
  ptName: string;
}

export interface KeyDef {
  id: KeySignatureId;
  label: string;
  /** Tonic pitch class 0..11 */
  tonicPc: number;
  /** 7 diatonic degrees of the major scale */
  degrees: ScaleNoteDef[];
}

export const KEYS: Record<KeySignatureId, KeyDef> = {
  C: {
    id: 'C',
    label: 'Dó Maior (C)',
    tonicPc: 0,
    degrees: [
      { letter: 'c', pitchClass: 0, ptName: 'Dó' },
      { letter: 'd', pitchClass: 2, ptName: 'Ré' },
      { letter: 'e', pitchClass: 4, ptName: 'Mi' },
      { letter: 'f', pitchClass: 5, ptName: 'Fá' },
      { letter: 'g', pitchClass: 7, ptName: 'Sol' },
      { letter: 'a', pitchClass: 9, ptName: 'Lá' },
      { letter: 'b', pitchClass: 11, ptName: 'Si' },
    ],
  },
  F: {
    id: 'F',
    label: 'Fá Maior (F)',
    tonicPc: 5,
    degrees: [
      { letter: 'f', pitchClass: 5, ptName: 'Fá' },
      { letter: 'g', pitchClass: 7, ptName: 'Sol' },
      { letter: 'a', pitchClass: 9, ptName: 'Lá' },
      { letter: 'b', pitchClass: 10, ptName: 'Sib' },
      { letter: 'c', pitchClass: 0, ptName: 'Dó' },
      { letter: 'd', pitchClass: 2, ptName: 'Ré' },
      { letter: 'e', pitchClass: 4, ptName: 'Mi' },
    ],
  },
  Bb: {
    id: 'Bb',
    label: 'Sib Maior (Bb)',
    tonicPc: 10,
    degrees: [
      { letter: 'b', pitchClass: 10, ptName: 'Sib' },
      { letter: 'c', pitchClass: 0, ptName: 'Dó' },
      { letter: 'd', pitchClass: 2, ptName: 'Ré' },
      { letter: 'e', pitchClass: 3, ptName: 'Mib' },
      { letter: 'f', pitchClass: 5, ptName: 'Fá' },
      { letter: 'g', pitchClass: 7, ptName: 'Sol' },
      { letter: 'a', pitchClass: 9, ptName: 'Lá' },
    ],
  },
  Eb: {
    id: 'Eb',
    label: 'Mib Maior (Eb)',
    tonicPc: 3,
    degrees: [
      { letter: 'e', pitchClass: 3, ptName: 'Mib' },
      { letter: 'f', pitchClass: 5, ptName: 'Fá' },
      { letter: 'g', pitchClass: 7, ptName: 'Sol' },
      { letter: 'a', pitchClass: 8, ptName: 'Láb' },
      { letter: 'b', pitchClass: 10, ptName: 'Sib' },
      { letter: 'c', pitchClass: 0, ptName: 'Dó' },
      { letter: 'd', pitchClass: 2, ptName: 'Ré' },
    ],
  },
  G: {
    id: 'G',
    label: 'Sol Maior (G)',
    tonicPc: 7,
    degrees: [
      { letter: 'g', pitchClass: 7, ptName: 'Sol' },
      { letter: 'a', pitchClass: 9, ptName: 'Lá' },
      { letter: 'b', pitchClass: 11, ptName: 'Si' },
      { letter: 'c', pitchClass: 0, ptName: 'Dó' },
      { letter: 'd', pitchClass: 2, ptName: 'Ré' },
      { letter: 'e', pitchClass: 4, ptName: 'Mi' },
      { letter: 'f', pitchClass: 6, ptName: 'Fá#' },
    ],
  },
  D: {
    id: 'D',
    label: 'Ré Maior (D)',
    tonicPc: 2,
    degrees: [
      { letter: 'd', pitchClass: 2, ptName: 'Ré' },
      { letter: 'e', pitchClass: 4, ptName: 'Mi' },
      { letter: 'f', pitchClass: 6, ptName: 'Fá#' },
      { letter: 'g', pitchClass: 7, ptName: 'Sol' },
      { letter: 'a', pitchClass: 9, ptName: 'Lá' },
      { letter: 'b', pitchClass: 11, ptName: 'Si' },
      { letter: 'c', pitchClass: 1, ptName: 'Dó#' },
    ],
  },
  A: {
    id: 'A',
    label: 'Lá Maior (A)',
    tonicPc: 9,
    degrees: [
      { letter: 'a', pitchClass: 9, ptName: 'Lá' },
      { letter: 'b', pitchClass: 11, ptName: 'Si' },
      { letter: 'c', pitchClass: 1, ptName: 'Dó#' },
      { letter: 'd', pitchClass: 2, ptName: 'Ré' },
      { letter: 'e', pitchClass: 4, ptName: 'Mi' },
      { letter: 'f', pitchClass: 6, ptName: 'Fá#' },
      { letter: 'g', pitchClass: 8, ptName: 'Sol#' },
    ],
  },
  E: {
    id: 'E',
    label: 'Mi Maior (E)',
    tonicPc: 4,
    degrees: [
      { letter: 'e', pitchClass: 4, ptName: 'Mi' },
      { letter: 'f', pitchClass: 6, ptName: 'Fá#' },
      { letter: 'g', pitchClass: 8, ptName: 'Sol#' },
      { letter: 'a', pitchClass: 9, ptName: 'Lá' },
      { letter: 'b', pitchClass: 11, ptName: 'Si' },
      { letter: 'c', pitchClass: 1, ptName: 'Dó#' },
      { letter: 'd', pitchClass: 3, ptName: 'Ré#' },
    ],
  },
  B: {
    id: 'B',
    label: 'Si Maior (B)',
    tonicPc: 11,
    degrees: [
      { letter: 'b', pitchClass: 11, ptName: 'Si' },
      { letter: 'c', pitchClass: 1, ptName: 'Dó#' },
      { letter: 'd', pitchClass: 3, ptName: 'Ré#' },
      { letter: 'e', pitchClass: 4, ptName: 'Mi' },
      { letter: 'f', pitchClass: 6, ptName: 'Fá#' },
      { letter: 'g', pitchClass: 8, ptName: 'Sol#' },
      { letter: 'a', pitchClass: 10, ptName: 'Lá#' },
    ],
  },
  Ab: {
    id: 'Ab',
    label: 'Láb Maior (Ab)',
    tonicPc: 8,
    degrees: [
      { letter: 'a', pitchClass: 8, ptName: 'Láb' },
      { letter: 'b', pitchClass: 10, ptName: 'Sib' },
      { letter: 'c', pitchClass: 0, ptName: 'Dó' },
      { letter: 'd', pitchClass: 1, ptName: 'Réb' },
      { letter: 'e', pitchClass: 3, ptName: 'Mib' },
      { letter: 'f', pitchClass: 5, ptName: 'Fá' },
      { letter: 'g', pitchClass: 7, ptName: 'Sol' },
    ],
  },
  Db: {
    id: 'Db',
    label: 'Réb Maior (Db)',
    tonicPc: 1,
    degrees: [
      { letter: 'd', pitchClass: 1, ptName: 'Réb' },
      { letter: 'e', pitchClass: 3, ptName: 'Mib' },
      { letter: 'f', pitchClass: 5, ptName: 'Fá' },
      { letter: 'g', pitchClass: 6, ptName: 'Solb' },
      { letter: 'a', pitchClass: 8, ptName: 'Láb' },
      { letter: 'b', pitchClass: 10, ptName: 'Sib' },
      { letter: 'c', pitchClass: 0, ptName: 'Dó' },
    ],
  },
  Gb: {
    id: 'Gb',
    label: 'Solb Maior (Gb)',
    tonicPc: 6,
    degrees: [
      { letter: 'g', pitchClass: 6, ptName: 'Solb' },
      { letter: 'a', pitchClass: 8, ptName: 'Láb' },
      { letter: 'b', pitchClass: 10, ptName: 'Sib' },
      { letter: 'c', pitchClass: 11, ptName: 'Dób' },
      { letter: 'd', pitchClass: 1, ptName: 'Réb' },
      { letter: 'e', pitchClass: 3, ptName: 'Mib' },
      { letter: 'f', pitchClass: 5, ptName: 'Fá' },
    ],
  },
};

export const KEY_LIST = Object.values(KEYS);

export interface ScaleInstanceNote {
  midi: number;
  vexKey: string;
  ptName: string;
  degreeIndex: number; // 0..6
}

/**
 * Builds all diatonic notes of the given key within [minMidi, maxMidi], sorted ascending.
 */
export function buildScaleInRange(
  keyId: KeySignatureId,
  minMidi: number,
  maxMidi: number
): ScaleInstanceNote[] {
  const keyDef = KEYS[keyId];
  const result: ScaleInstanceNote[] = [];

  for (let midi = minMidi; midi <= maxMidi; midi++) {
    const pc = ((midi % 12) + 12) % 12;
    const degIdx = keyDef.degrees.findIndex((d) => d.pitchClass === pc);
    if (degIdx !== -1) {
      const deg = keyDef.degrees[degIdx];
      // Standard MIDI octave: C4 = 60 -> Math.floor(60 / 12) - 1 = 4
      // Note: pitchClass for C#4 (61) is 1, octave is still 4; Cb4 (59) won't appear in our keys.
      const octave = Math.floor(midi / 12) - 1;
      result.push({
        midi,
        vexKey: `${deg.letter}/${octave}`,
        ptName: deg.ptName,
        degreeIndex: degIdx,
      });
    }
  }

  return result;
}

/**
 * Finds the best starting tonic index inside a ScaleInstanceNote array.
 */
export function findBestTonicIndex(scale: ScaleInstanceNote[]): number {
  const tonicIndices = scale
    .map((n, idx) => (n.degreeIndex === 0 ? idx : -1))
    .filter((idx) => idx !== -1);

  if (tonicIndices.length === 0) return 0;
  // Prefer a tonic that allows at least a fifth or octave above
  for (const idx of tonicIndices) {
    if (scale.length - idx >= 8) return idx;
  }
  return tonicIndices[0];
}
