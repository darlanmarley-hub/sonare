import { INSTRUMENTS } from './instruments';
import { buildScaleInRange, findBestTonicIndex, KEYS, type ScaleInstanceNote } from './scales';
import type {
  ArticulationType,
  DifficultyLevel,
  Exercise,
  GeneratedMeasure,
  GeneratedNote,
  InstrumentId,
  KeySignatureId,
  NoteDuration,
  RubankModule,
  TimeSignatureId,
} from './types';

export interface GeneratorOptions {
  instrumentId: InstrumentId;
  module: RubankModule;
  level: DifficultyLevel;
  keySignature: KeySignatureId;
  timeSignature: TimeSignatureId;
  measureCount: 4 | 8;
  seed?: number;
}

// Deterministic PRNG (Mulberry32) so exercises can be reproduced or regenerated cleanly
function createRng(seed: number) {
  let a = seed >>> 0;
  return function () {
    let t = (a += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function pick<T>(arr: T[], rng: () => number): T {
  return arr[Math.floor(rng() * arr.length)];
}

function makeNote(
  scaleNote: ScaleInstanceNote,
  duration: NoteDuration,
  beats: number,
  transposeSemitones: number,
  opts?: {
    articulation?: ArticulationType;
    slurStart?: boolean;
    slurEnd?: boolean;
    breathAfter?: boolean;
  }
): GeneratedNote {
  return {
    vexKey: scaleNote.vexKey,
    writtenMidi: scaleNote.midi,
    concertMidi: scaleNote.midi + transposeSemitones,
    duration,
    beats,
    label: scaleNote.ptName,
    articulation: opts?.articulation,
    slurStart: opts?.slurStart,
    slurEnd: opts?.slurEnd,
    breathAfter: opts?.breathAfter,
  };
}

function makeRest(
  clef: 'treble' | 'bass',
  duration: NoteDuration,
  beats: number
): GeneratedNote {
  return {
    vexKey: clef === 'treble' ? 'b/4' : 'd/3',
    writtenMidi: 0,
    concertMidi: 0,
    duration,
    beats,
    isRest: true,
  };
}

interface RhythmCell {
  durations: { dur: NoteDuration; beats: number; isRest?: boolean }[];
}

function getRhythmCells(
  timeSig: TimeSignatureId,
  level: DifficultyLevel
): RhythmCell[] {
  if (timeSig === '4/4') {
    const basic: RhythmCell[] = [
      { durations: [{ dur: 'q', beats: 1 }, { dur: 'q', beats: 1 }, { dur: 'q', beats: 1 }, { dur: 'q', beats: 1 }] },
      { durations: [{ dur: 'h', beats: 2 }, { dur: 'h', beats: 2 }] },
      { durations: [{ dur: 'h', beats: 2 }, { dur: 'q', beats: 1 }, { dur: 'q', beats: 1 }] },
      { durations: [{ dur: 'q', beats: 1 }, { dur: 'q', beats: 1 }, { dur: 'h', beats: 2 }] },
    ];
    if (level === 'elementary') return basic;
    const inter: RhythmCell[] = [
      ...basic,
      {
        durations: [
          { dur: 'q', beats: 1 },
          { dur: '8', beats: 0.5 },
          { dur: '8', beats: 0.5 },
          { dur: 'q', beats: 1 },
          { dur: 'q', beats: 1 },
        ],
      },
      {
        durations: [
          { dur: '8', beats: 0.5 },
          { dur: '8', beats: 0.5 },
          { dur: '8', beats: 0.5 },
          { dur: '8', beats: 0.5 },
          { dur: 'h', beats: 2 },
        ],
      },
      {
        durations: [
          { dur: 'qd', beats: 1.5 },
          { dur: '8', beats: 0.5 },
          { dur: 'q', beats: 1 },
          { dur: 'q', beats: 1 },
        ],
      },
    ];
    if (level === 'intermediate') return inter;
    return [
      ...inter,
      {
        durations: [
          { dur: '8', beats: 0.5 },
          { dur: 'q', beats: 1 },
          { dur: '8', beats: 0.5 },
          { dur: '8', beats: 0.5 },
          { dur: '8', beats: 0.5 },
          { dur: 'q', beats: 1 },
        ],
      },
      {
        durations: [
          { dur: '8', beats: 0.5 },
          { dur: '8', beats: 0.5 },
          { dur: '8', beats: 0.5 },
          { dur: '8', beats: 0.5 },
          { dur: '8', beats: 0.5 },
          { dur: '8', beats: 0.5 },
          { dur: '8', beats: 0.5 },
          { dur: '8', beats: 0.5 },
        ],
      },
    ];
  }

  if (timeSig === '3/4') {
    const basic: RhythmCell[] = [
      { durations: [{ dur: 'q', beats: 1 }, { dur: 'q', beats: 1 }, { dur: 'q', beats: 1 }] },
      { durations: [{ dur: 'h', beats: 2 }, { dur: 'q', beats: 1 }] },
      { durations: [{ dur: 'q', beats: 1 }, { dur: 'h', beats: 2 }] },
    ];
    if (level === 'elementary') return basic;
    return [
      ...basic,
      {
        durations: [
          { dur: 'q', beats: 1 },
          { dur: '8', beats: 0.5 },
          { dur: '8', beats: 0.5 },
          { dur: 'q', beats: 1 },
        ],
      },
      {
        durations: [
          { dur: 'qd', beats: 1.5 },
          { dur: '8', beats: 0.5 },
          { dur: 'q', beats: 1 },
        ],
      },
      {
        durations: [
          { dur: '8', beats: 0.5 },
          { dur: '8', beats: 0.5 },
          { dur: '8', beats: 0.5 },
          { dur: '8', beats: 0.5 },
          { dur: 'q', beats: 1 },
        ],
      },
    ];
  }

  if (timeSig === '2/4') {
    const basic: RhythmCell[] = [
      { durations: [{ dur: 'q', beats: 1 }, { dur: 'q', beats: 1 }] },
      { durations: [{ dur: 'h', beats: 2 }] },
    ];
    if (level === 'elementary') return basic;
    return [
      ...basic,
      { durations: [{ dur: '8', beats: 0.5 }, { dur: '8', beats: 0.5 }, { dur: 'q', beats: 1 }] },
      { durations: [{ dur: 'q', beats: 1 }, { dur: '8', beats: 0.5 }, { dur: '8', beats: 0.5 }] },
      {
        durations: [
          { dur: '8', beats: 0.5 },
          { dur: '8', beats: 0.5 },
          { dur: '8', beats: 0.5 },
          { dur: '8', beats: 0.5 },
        ],
      },
    ];
  }

  // 6/8 (each eighth = 0.5 quarter beats, total 3 quarter beats per bar)
  const basic68: RhythmCell[] = [
    { durations: [{ dur: 'qd', beats: 1.5 }, { dur: 'qd', beats: 1.5 }] },
    {
      durations: [
        { dur: '8', beats: 0.5 },
        { dur: '8', beats: 0.5 },
        { dur: '8', beats: 0.5 },
        { dur: 'qd', beats: 1.5 },
      ],
    },
  ];
  if (level === 'elementary') return basic68;
  return [
    ...basic68,
    {
      durations: [
        { dur: '8', beats: 0.5 },
        { dur: '8', beats: 0.5 },
        { dur: '8', beats: 0.5 },
        { dur: '8', beats: 0.5 },
        { dur: '8', beats: 0.5 },
        { dur: '8', beats: 0.5 },
      ],
    },
    {
      durations: [
        { dur: 'q', beats: 1 },
        { dur: '8', beats: 0.5 },
        { dur: 'q', beats: 1 },
        { dur: '8', beats: 0.5 },
      ],
    },
  ];
}

function getBeatsPerMeasure(timeSig: TimeSignatureId): number {
  switch (timeSig) {
    case '4/4':
      return 4;
    case '3/4':
      return 3;
    case '2/4':
      return 2;
    case '6/8':
      return 3;
    case '2/2':
      return 4;
  }
}

function getFullBarDuration(timeSig: TimeSignatureId): { dur: NoteDuration; beats: number } {
  switch (timeSig) {
    case '4/4':
      return { dur: 'w', beats: 4 };
    case '3/4':
      return { dur: 'hd', beats: 3 };
    case '2/4':
      return { dur: 'h', beats: 2 };
    case '6/8':
      return { dur: 'hd', beats: 3 };
    case '2/2':
      return { dur: 'w', beats: 4 };
  }
}

export function generateExercise(options: GeneratorOptions): Exercise {
  const seed = options.seed ?? Date.now();
  const rng = createRng(seed);
  const instrument = INSTRUMENTS[options.instrumentId];
  const range = instrument.ranges[options.level];
  const scale = buildScaleInRange(options.keySignature, range.minMidi, range.maxMidi);
  const tonicIdx = findBestTonicIndex(scale);
  const tonicNote = scale[tonicIdx] ?? scale[0];
  const tonicConcertMidi = tonicNote.midi + instrument.transposeSemitones;
  const beatsPerBar = getBeatsPerMeasure(options.timeSignature);
  const fullBar = getFullBarDuration(options.timeSignature);
  const transpose = instrument.transposeSemitones;

  let title = '';
  let subtitle = '';
  let pedagogicalTip = '';
  let recommendedBpm = 72;
  const measures: GeneratedMeasure[] = [];

  if (options.module === 'long_tones') {
    title = 'Estudo de Notas Longas & Sonoridade';
    subtitle = `Baseado no Rubank — Sustentação e Afinação em ${KEYS[options.keySignature].label}`;
    pedagogicalTip =
      'Ataque cada nota com coluna de ar firme ("tá"), mantenha o som estável até o último tempo e respire apenas nas vírgulas.';
    recommendedBpm = options.level === 'elementary' ? 60 : options.level === 'intermediate' ? 68 : 76;

    // Pattern of degrees: e.g. 0, 1, 2, 1, 0, 2, 4, 0 or ascending/descending
    const patterns = [
      [0, 1, 2, 3, 4, 3, 2, 0],
      [0, 2, 4, 2, 1, 3, 2, 0],
      [0, 4, 2, 4, 5, 4, 2, 0],
    ];
    const pat = pick(patterns, rng);

    for (let m = 0; m < options.measureCount; m++) {
      const degOffset = pat[m % pat.length];
      const noteIdx = Math.min(scale.length - 1, Math.max(0, tonicIdx + degOffset));
      const note = scale[noteIdx];

      if (options.timeSignature === '4/4' && m % 2 === 1 && options.level !== 'elementary') {
        // Two half notes on alternating bars
        const nextOffset = pat[(m + 1) % pat.length];
        const nextIdx = Math.min(scale.length - 1, Math.max(0, tonicIdx + nextOffset));
        measures.push({
          index: m,
          notes: [
            makeNote(note, 'h', 2, transpose, { articulation: 'tenuto', slurStart: true }),
            makeNote(scale[nextIdx], 'h', 2, transpose, { slurEnd: true, breathAfter: true }),
          ],
        });
      } else {
        measures.push({
          index: m,
          notes: [
            makeNote(note, fullBar.dur, fullBar.beats, transpose, {
              articulation: 'tenuto',
              breathAfter: m < options.measureCount - 1 && m % 2 === 1,
            }),
          ],
        });
      }
    }
  } else if (options.module === 'scales') {
    title = 'Escalas & Arpejos Progressivos';
    subtitle = `Mecanismo e Fluência em ${KEYS[options.keySignature].label}`;
    pedagogicalTip =
      'Mantenha os dedos relaxados e sincronizados com a língua. Busque igualdade rítmica entre todas as notas.';
    recommendedBpm = options.level === 'elementary' ? 72 : options.level === 'intermediate' ? 88 : 104;

    // Build melodic contour: scale up & down + tonic triad arpeggio
    const maxSpan = Math.min(scale.length - 1 - tonicIdx, options.level === 'elementary' ? 4 : 7);
    const contour: number[] = [];
    for (let i = 0; i <= maxSpan; i++) contour.push(tonicIdx + i);
    for (let i = maxSpan - 1; i >= 0; i--) contour.push(tonicIdx + i);
    // Add arpeggio
    const arpOffsets = [0, 2, 4, maxSpan >= 7 ? 7 : 4, 2, 0];
    for (const off of arpOffsets) {
      contour.push(Math.min(scale.length - 1, tonicIdx + off));
    }

    let cursor = 0;
    const cells = getRhythmCells(options.timeSignature, options.level);

    for (let m = 0; m < options.measureCount; m++) {
      if (m === options.measureCount - 1) {
        // Cadence on tonic
        measures.push({
          index: m,
          notes: [makeNote(scale[tonicIdx], fullBar.dur, fullBar.beats, transpose, { articulation: 'tenuto' })],
        });
        continue;
      }

      const cell =
        options.level === 'elementary'
          ? cells[0]
          : cells[m % Math.min(cells.length, 3)];

      const barNotes: GeneratedNote[] = cell.durations.map((d, idx) => {
        const scaleIdx = contour[cursor % contour.length];
        cursor++;
        const isLastInBar = idx === cell.durations.length - 1;
        return makeNote(scale[scaleIdx], d.dur, d.beats, transpose, {
          slurStart: idx === 0 && d.dur === '8',
          slurEnd: idx === 1 && cell.durations[0].dur === '8',
          breathAfter: isLastInBar && m % 2 === 1 && m < options.measureCount - 2,
        });
      });

      measures.push({ index: m, notes: barNotes });
    }
  } else if (options.module === 'rhythm') {
    title = 'Rítmica & Articulação';
    subtitle = `Combinações de Staccato, Tenuto e Ligaduras — ${options.timeSignature}`;
    pedagogicalTip =
      'Diferencie claramente notas ligadas, destacadas (staccato leve com ponta da língua) e apoiadas (tenuto).';
    recommendedBpm = options.level === 'elementary' ? 76 : options.level === 'intermediate' ? 86 : 96;

    const cells = getRhythmCells(options.timeSignature, options.level);
    let currentIdx = tonicIdx;

    for (let m = 0; m < options.measureCount; m++) {
      if (m === options.measureCount - 1) {
        measures.push({
          index: m,
          notes: [makeNote(scale[tonicIdx], fullBar.dur, fullBar.beats, transpose, { articulation: 'accent' })],
        });
        continue;
      }

      const cell = pick(cells, rng);
      const barNotes: GeneratedNote[] = [];

      cell.durations.forEach((d, idx) => {
        // Stepwise motion with occasional 3rd
        const step = pick([-2, -1, 0, 1, 1, 2], rng);
        currentIdx = Math.max(0, Math.min(scale.length - 1, currentIdx + step));

        let art: ArticulationType = 'none';
        let slurStart = false;
        let slurEnd = false;

        if (d.dur === '8' && idx < cell.durations.length - 1 && cell.durations[idx + 1].dur === '8' && idx % 2 === 0) {
          if (rng() > 0.45) {
            slurStart = true;
          } else {
            art = 'staccato';
          }
        } else if (idx > 0 && barNotes[idx - 1]?.slurStart) {
          slurEnd = true;
        } else if (d.dur === 'q' && rng() > 0.55) {
          art = pick(['staccato', 'tenuto'], rng);
        }

        barNotes.push(
          makeNote(scale[currentIdx], d.dur, d.beats, transpose, {
            articulation: art,
            slurStart,
            slurEnd,
            breathAfter: idx === cell.durations.length - 1 && m % 2 === 1,
          })
        );
      });

      measures.push({ index: m, notes: barNotes });
    }
  } else if (options.module === 'intervals') {
    title = 'Estudo de Intervalos & Flexibilidade';
    subtitle = `Saltos Diatônicos e Controle de Embocadura em ${KEYS[options.keySignature].label}`;
    pedagogicalTip =
      'Nos saltos ascendentes ligados, aumente a velocidade do ar sem tensionar a garganta ou apertar o bocal.';
    recommendedBpm = options.level === 'elementary' ? 68 : options.level === 'intermediate' ? 78 : 90;

    const intervalSize = options.level === 'elementary' ? 2 : options.level === 'intermediate' ? 3 : 4; // 3rds, 4ths, 5ths in scale steps
    const cells = getRhythmCells(options.timeSignature, options.level === 'advanced' ? 'intermediate' : 'elementary');

    for (let m = 0; m < options.measureCount; m++) {
      if (m === options.measureCount - 1) {
        measures.push({
          index: m,
          notes: [makeNote(scale[tonicIdx], fullBar.dur, fullBar.beats, transpose)],
        });
        continue;
      }

      const base = Math.min(scale.length - 1 - intervalSize, tonicIdx + (m % 4));
      const cell = cells[0];
      const barNotes: GeneratedNote[] = cell.durations.map((d, idx) => {
        const target = idx % 2 === 0 ? base : Math.min(scale.length - 1, base + intervalSize);
        return makeNote(scale[target], d.dur, d.beats, transpose, {
          slurStart: idx % 2 === 0 && idx + 1 < cell.durations.length,
          slurEnd: idx % 2 === 1,
          breathAfter: idx === cell.durations.length - 1 && m % 2 === 1,
        });
      });

      measures.push({ index: m, notes: barNotes });
    }
  } else {
    // sight_reading
    title = 'Leitura à Primeira Vista';
    subtitle = `Estudo Melódico Inédito — ${KEYS[options.keySignature].label} (${options.timeSignature})`;
    pedagogicalTip =
      'Antes de tocar: verifique armadura de clave, fórmula de compasso e identifique o ritmo mais difícil mentalmente.';
    recommendedBpm = options.level === 'elementary' ? 72 : options.level === 'intermediate' ? 84 : 96;

    const cells = getRhythmCells(options.timeSignature, options.level);
    let currentIdx = tonicIdx;

    for (let m = 0; m < options.measureCount; m++) {
      if (m === options.measureCount - 1) {
        // Resolve nicely: leading tone or supertonic -> tonic
        if (options.timeSignature === '4/4') {
          const leadIdx = Math.max(0, tonicIdx + (rng() > 0.5 ? 1 : -1));
          measures.push({
            index: m,
            notes: [
              makeNote(scale[leadIdx], 'h', 2, transpose),
              makeNote(scale[tonicIdx], 'h', 2, transpose, { articulation: 'tenuto' }),
            ],
          });
        } else {
          measures.push({
            index: m,
            notes: [makeNote(scale[tonicIdx], fullBar.dur, fullBar.beats, transpose)],
          });
        }
        continue;
      }

      const cell = pick(cells, rng);
      const barNotes: GeneratedNote[] = cell.durations.map((d, idx) => {
        if (d.isRest) {
          return makeRest(instrument.clef, d.dur, d.beats);
        }
        const leap = rng() > 0.78 ? pick([-3, -2, 2, 3], rng) : pick([-1, 0, 1], rng);
        currentIdx = Math.max(0, Math.min(scale.length - 1, currentIdx + leap));
        return makeNote(scale[currentIdx], d.dur, d.beats, transpose, {
          articulation: rng() > 0.8 ? 'staccato' : 'none',
          breathAfter: idx === cell.durations.length - 1 && m === Math.floor(options.measureCount / 2) - 1,
        });
      });

      measures.push({ index: m, notes: barNotes });
    }
  }

  return {
    id: `${options.instrumentId}-${options.module}-${seed}`,
    title,
    subtitle,
    pedagogicalTip,
    module: options.module,
    level: options.level,
    instrument,
    keySignature: options.keySignature,
    timeSignature: options.timeSignature,
    recommendedBpm,
    measures,
    totalBeats: options.measureCount * beatsPerBar,
    tonicConcertMidi,
  };
}
