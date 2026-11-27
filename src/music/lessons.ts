import { INSTRUMENTS } from './instruments';
import type {
  Exercise,
  GeneratedMeasure,
  GeneratedNote,
  InstrumentId,
  KeySignatureId,
  NoteDuration,
} from './types';

export type LessonId = 'lesson1' | 'lesson2' | 'lesson3' | 'lesson4';

interface LessonNoteDef {
  vexKey: string;
  writtenMidi: number;
  ptName: string;
  accidental?: '#' | 'b' | 'n';
}

export interface LessonStepInfo {
  step: number;
  label: string;
  focus: string;
}

export interface LessonMeta {
  id: LessonId;
  title: string;
  shortTitle: string;
  steps: LessonStepInfo[];
}

export const LESSONS: LessonMeta[] = [
  {
    id: 'lesson1',
    title: 'Semibreves e Pausas',
    shortTitle: 'Semibreves',
    steps: [
      { step: 1, label: 'Ex. 1', focus: '1ª nota isolada + pausas' },
      { step: 2, label: 'Ex. 2', focus: '2ª nota isolada + pausas' },
      { step: 3, label: 'Ex. 3', focus: '3ª nota isolada + pausas' },
      { step: 4, label: 'Ex. 4', focus: 'Transição entre as 3 notas com pausas' },
      { step: 5, label: 'Ex. 5', focus: '3 notas em grau conjunto (sem pausa no meio)' },
      { step: 6, label: 'Ex. 6', focus: 'Primeiros saltos de 3ª com as 3 notas' },
      { step: 7, label: 'Ex. 7', focus: 'Introdução da 4ª nota + pausas' },
      { step: 8, label: 'Ex. 8', focus: 'Alternância entre a 4ª e a 1ª nota' },
      { step: 9, label: 'Ex. 9', focus: 'Escala de 4 notas descendo e subindo' },
      { step: 10, label: 'Ex. 10', focus: 'Saltos e combinações com as 4 notas' },
      { step: 11, label: 'Ex. 11', focus: 'Consolidação final das 4 notas' },
      { step: 12, label: 'Variação', focus: 'Novo exercício aleatório no mesmo padrão' },
    ],
  },
  {
    id: 'lesson2',
    title: 'Mínimas e Pausas de Mínima',
    shortTitle: 'Mínimas',
    steps: [
      { step: 1, label: 'Ex. 1', focus: 'Mínimas (2 tempos) e Semibreves' },
      { step: 2, label: 'Ex. 2', focus: 'Mínima + Pausa de Mínima (contar 1-2, 3-4)' },
      { step: 3, label: 'Ex. 3', focus: 'Nova nota: Fá# / alteração cromática' },
      { step: 4, label: 'Ex. 4', focus: 'Alternando mínimas e semibreves com a nova nota' },
      { step: 5, label: 'Ex. 5', focus: 'Extensão descendente (nova nota grave)' },
      { step: 6, label: 'Ex. 6', focus: 'Contraste: Natural vs Sustenido/Bemol' },
      { step: 7, label: 'Ex. 7', focus: 'Combinação de todas as notas aprendidas' },
      { step: 8, label: 'Ex. 8', focus: 'Estudo completo em 16 compassos (saltos em mínimas)' },
      { step: 9, label: 'Ex. 9', focus: 'Precisão rítmica: Mínima + Pausa de Mínima' },
      { step: 10, label: 'Ex. 10 (Dueto)', focus: 'Melodia principal do Dueto' },
      { step: 11, label: 'Variação', focus: 'Novo exercício aleatório no mesmo padrão' },
    ],
  },
  {
    id: 'lesson3',
    title: 'Ampliando a Extensão',
    shortTitle: 'Extensão',
    steps: [
      { step: 1, label: 'Ex. 1', focus: 'Salto de oitava: Mi grave -> Mi agudo (chave de oitava)' },
      { step: 2, label: 'Ex. 2', focus: 'Nova nota aguda: Fá agudo' },
      { step: 3, label: 'Ex. 3', focus: 'Nova nota aguda: Sol agudo' },
      { step: 4, label: 'Ex. 4', focus: 'Consolidando o registro agudo (Sol, Fá, Mi, Dó)' },
      { step: 5, label: 'Ex. 5', focus: 'Introdução do Ré médio e ligação com o agudo' },
      { step: 6, label: 'Ex. 6', focus: 'Descida e subida no novo registro' },
      { step: 7, label: 'Ex. 7', focus: 'Melodia ampla ligando região aguda e média' },
      { step: 8, label: 'Ex. 8', focus: 'Escala ascendente em Semibreves' },
      { step: 9, label: 'Ex. 8 (Mín.)', focus: 'Escala ascendente em Mínimas (como pede o livro!)' },
      { step: 10, label: 'Ex. 9', focus: 'Intervalos crescentes (2ª até 8ª) em Semibreves' },
      { step: 11, label: 'Ex. 9 (Mín.)', focus: 'Intervalos crescentes (2ª até 8ª) em Mínimas' },
      { step: 12, label: 'Ex. 10 (Dueto)', focus: 'Melodia principal do Dueto' },
      { step: 13, label: 'Variação', focus: 'Novo exercício aleatório no mesmo padrão' },
    ],
  },
  {
    id: 'lesson4',
    title: 'Semínimas',
    shortTitle: 'Semínimas',
    steps: [
      { step: 1, label: 'Ex. 1', focus: 'Semibreves, mínimas e semínimas (1 tempo)' },
      { step: 2, label: 'Ex. 2', focus: 'Caminhando em semínimas: Dó-Si-Lá-Sol e volta' },
      { step: 3, label: 'Ex. 3', focus: 'Combinações de semínimas e mínimas com Fá' },
      { step: 4, label: 'Ex. 4', focus: 'Padrões descendentes e ascendentes em semínimas' },
      { step: 5, label: 'Ex. 5', focus: 'Registro agudo e compasso repetido (%)' },
      { step: 6, label: 'Ex. 6', focus: 'Graus conjuntos até o Mi agudo em semínimas' },
      { step: 7, label: 'Ex. 7', focus: 'Saltos de 3ª e arpejo em semínimas' },
      { step: 8, label: 'Ex. 8', focus: 'Saltos amplos com Si, Mi e Ré' },
      { step: 9, label: 'Ex. 9', focus: 'Alternância de terças e arpejo final' },
      { step: 10, label: 'Ex. 10', focus: 'Saltos até o Fá agudo em semínimas' },
      { step: 11, label: 'Ex. 11 (Dueto)', focus: 'Melodia principal do Dueto em semínimas' },
      { step: 12, label: 'Variação', focus: 'Novo exercício aleatório no mesmo padrão' },
    ],
  },
];

/**
 * 4-note starter set per instrument (Lesson 1): [n1, n2, n3, n4]
 * Plus 3 downward extension notes for Lesson 2: [n5Sharp, n6Low, n7Nat]
 * Analogous to Rubank: [B4, A4, G4, C5] + [F#4, E4, F4]
 */
const LESSON_NOTES: Record<
  InstrumentId,
  {
    keySignature: KeySignatureId;
    l1: [LessonNoteDef, LessonNoteDef, LessonNoteDef, LessonNoteDef];
    l2: [LessonNoteDef, LessonNoteDef, LessonNoteDef]; // [sharpStep, lowStep, naturalStep]
    // [D5, E5, F5, G5] or instrument-equivalent upper extension
    l3: [LessonNoteDef, LessonNoteDef, LessonNoteDef, LessonNoteDef];
  }
> = {
  alto_sax: {
    keySignature: 'C',
    l1: [
      { vexKey: 'b/4', writtenMidi: 71, ptName: 'Si' },
      { vexKey: 'a/4', writtenMidi: 69, ptName: 'Lá' },
      { vexKey: 'g/4', writtenMidi: 67, ptName: 'Sol' },
      { vexKey: 'c/5', writtenMidi: 72, ptName: 'Dó' },
    ],
    l2: [
      { vexKey: 'f/4', writtenMidi: 66, ptName: 'Fá#', accidental: '#' },
      { vexKey: 'e/4', writtenMidi: 64, ptName: 'Mi' },
      { vexKey: 'f/4', writtenMidi: 65, ptName: 'Fá♮', accidental: 'n' },
    ],
    l3: [
      { vexKey: 'd/5', writtenMidi: 74, ptName: 'Ré5' },
      { vexKey: 'e/5', writtenMidi: 76, ptName: 'Mi5' },
      { vexKey: 'f/5', writtenMidi: 77, ptName: 'Fá5' },
      { vexKey: 'g/5', writtenMidi: 79, ptName: 'Sol5' },
    ],
  },
  tenor_sax: {
    keySignature: 'C',
    l1: [
      { vexKey: 'b/4', writtenMidi: 71, ptName: 'Si' },
      { vexKey: 'a/4', writtenMidi: 69, ptName: 'Lá' },
      { vexKey: 'g/4', writtenMidi: 67, ptName: 'Sol' },
      { vexKey: 'c/5', writtenMidi: 72, ptName: 'Dó' },
    ],
    l2: [
      { vexKey: 'f/4', writtenMidi: 66, ptName: 'Fá#', accidental: '#' },
      { vexKey: 'e/4', writtenMidi: 64, ptName: 'Mi' },
      { vexKey: 'f/4', writtenMidi: 65, ptName: 'Fá♮', accidental: 'n' },
    ],
    l3: [
      { vexKey: 'd/5', writtenMidi: 74, ptName: 'Ré5' },
      { vexKey: 'e/5', writtenMidi: 76, ptName: 'Mi5' },
      { vexKey: 'f/5', writtenMidi: 77, ptName: 'Fá5' },
      { vexKey: 'g/5', writtenMidi: 79, ptName: 'Sol5' },
    ],
  },
  flute: {
    keySignature: 'C',
    l1: [
      { vexKey: 'b/4', writtenMidi: 71, ptName: 'Si' },
      { vexKey: 'a/4', writtenMidi: 69, ptName: 'Lá' },
      { vexKey: 'g/4', writtenMidi: 67, ptName: 'Sol' },
      { vexKey: 'c/5', writtenMidi: 72, ptName: 'Dó' },
    ],
    l2: [
      { vexKey: 'f/4', writtenMidi: 66, ptName: 'Fá#', accidental: '#' },
      { vexKey: 'e/4', writtenMidi: 64, ptName: 'Mi' },
      { vexKey: 'f/4', writtenMidi: 65, ptName: 'Fá♮', accidental: 'n' },
    ],
    l3: [
      { vexKey: 'd/5', writtenMidi: 74, ptName: 'Ré5' },
      { vexKey: 'e/5', writtenMidi: 76, ptName: 'Mi5' },
      { vexKey: 'f/5', writtenMidi: 77, ptName: 'Fá5' },
      { vexKey: 'g/5', writtenMidi: 79, ptName: 'Sol5' },
    ],
  },
  clarinet: {
    keySignature: 'C',
    l1: [
      { vexKey: 'e/4', writtenMidi: 64, ptName: 'Mi' },
      { vexKey: 'd/4', writtenMidi: 62, ptName: 'Ré' },
      { vexKey: 'c/4', writtenMidi: 60, ptName: 'Dó' },
      { vexKey: 'f/4', writtenMidi: 65, ptName: 'Fá' },
    ],
    l2: [
      { vexKey: 'f/4', writtenMidi: 66, ptName: 'Fá#', accidental: '#' },
      { vexKey: 'g/4', writtenMidi: 67, ptName: 'Sol' },
      { vexKey: 'f/4', writtenMidi: 65, ptName: 'Fá♮', accidental: 'n' },
    ],
    l3: [
      { vexKey: 'a/4', writtenMidi: 69, ptName: 'Lá4' },
      { vexKey: 'b/4', writtenMidi: 71, ptName: 'Si4' },
      { vexKey: 'c/5', writtenMidi: 72, ptName: 'Dó5' },
      { vexKey: 'd/5', writtenMidi: 74, ptName: 'Ré5' },
    ],
  },
  trumpet: {
    keySignature: 'C',
    l1: [
      { vexKey: 'e/4', writtenMidi: 64, ptName: 'Mi' },
      { vexKey: 'd/4', writtenMidi: 62, ptName: 'Ré' },
      { vexKey: 'c/4', writtenMidi: 60, ptName: 'Dó' },
      { vexKey: 'g/4', writtenMidi: 67, ptName: 'Sol' },
    ],
    l2: [
      { vexKey: 'f/4', writtenMidi: 66, ptName: 'Fá#', accidental: '#' },
      { vexKey: 'a/4', writtenMidi: 69, ptName: 'Lá' },
      { vexKey: 'f/4', writtenMidi: 65, ptName: 'Fá♮', accidental: 'n' },
    ],
    l3: [
      { vexKey: 'b/4', writtenMidi: 71, ptName: 'Si4' },
      { vexKey: 'c/5', writtenMidi: 72, ptName: 'Dó5' },
      { vexKey: 'd/5', writtenMidi: 74, ptName: 'Ré5' },
      { vexKey: 'e/5', writtenMidi: 76, ptName: 'Mi5' },
    ],
  },
  trombone: {
    keySignature: 'Bb',
    l1: [
      { vexKey: 'd/3', writtenMidi: 50, ptName: 'Ré' },
      { vexKey: 'c/3', writtenMidi: 48, ptName: 'Dó' },
      { vexKey: 'b/2', writtenMidi: 46, ptName: 'Sib' },
      { vexKey: 'f/3', writtenMidi: 53, ptName: 'Fá' },
    ],
    l2: [
      { vexKey: 'e/3', writtenMidi: 52, ptName: 'Mi♮', accidental: 'n' },
      { vexKey: 'g/3', writtenMidi: 55, ptName: 'Sol' },
      { vexKey: 'e/3', writtenMidi: 51, ptName: 'Mib', accidental: 'b' },
    ],
    l3: [
      { vexKey: 'a/3', writtenMidi: 57, ptName: 'Lá3' },
      { vexKey: 'b/3', writtenMidi: 58, ptName: 'Sib3' },
      { vexKey: 'c/4', writtenMidi: 60, ptName: 'Dó4' },
      { vexKey: 'd/4', writtenMidi: 62, ptName: 'Ré4' },
    ],
  },
  euphonium: {
    keySignature: 'Bb',
    l1: [
      { vexKey: 'd/3', writtenMidi: 50, ptName: 'Ré' },
      { vexKey: 'c/3', writtenMidi: 48, ptName: 'Dó' },
      { vexKey: 'b/2', writtenMidi: 46, ptName: 'Sib' },
      { vexKey: 'f/3', writtenMidi: 53, ptName: 'Fá' },
    ],
    l2: [
      { vexKey: 'e/3', writtenMidi: 52, ptName: 'Mi♮', accidental: 'n' },
      { vexKey: 'g/3', writtenMidi: 55, ptName: 'Sol' },
      { vexKey: 'e/3', writtenMidi: 51, ptName: 'Mib', accidental: 'b' },
    ],
    l3: [
      { vexKey: 'a/3', writtenMidi: 57, ptName: 'Lá3' },
      { vexKey: 'b/3', writtenMidi: 58, ptName: 'Sib3' },
      { vexKey: 'c/4', writtenMidi: 60, ptName: 'Dó4' },
      { vexKey: 'd/4', writtenMidi: 62, ptName: 'Ré4' },
    ],
  },
};

function makeLessonNote(
  note: LessonNoteDef,
  duration: NoteDuration,
  beats: number,
  transposeSemitones: number
): GeneratedNote {
  return {
    vexKey: note.vexKey,
    writtenMidi: note.writtenMidi,
    concertMidi: note.writtenMidi + transposeSemitones,
    duration,
    beats,
    label: note.ptName,
    accidental: note.accidental,
  };
}

function makeLessonRest(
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

export function generateLessonExercise(
  lessonId: LessonId,
  instrumentId: InstrumentId,
  step: number,
  seed: number
): Exercise {
  if (lessonId === 'lesson4') {
    return generateLesson4(instrumentId, step, seed);
  }
  if (lessonId === 'lesson3') {
    return generateLesson3(instrumentId, step, seed);
  }
  if (lessonId === 'lesson2') {
    return generateLesson2(instrumentId, step, seed);
  }
  return generateLesson1(instrumentId, step, seed);
}

function generateLesson1(
  instrumentId: InstrumentId,
  step: number,
  seed: number
): Exercise {
  const instrument = INSTRUMENTS[instrumentId];
  const config = LESSON_NOTES[instrumentId];
  const [n1, n2, n3, n4] = config.l1;
  const transpose = instrument.transposeSemitones;

  let seq: number[] = [];
  switch (step) {
    case 1:
      seq = [0, -1, 0, -1, 0, -1, 0, -1];
      break;
    case 2:
      seq = [1, -1, 1, -1, 1, -1, 1, -1];
      break;
    case 3:
      seq = [2, -1, 2, -1, 2, -1, 2, -1];
      break;
    case 4:
      seq = [0, -1, 1, -1, 2, -1, 1, -1, 0, -1];
      break;
    case 5:
      seq = [0, 1, 2, -1, 2, 1, 0, -1];
      break;
    case 6:
      seq = [0, 2, 1, -1, 2, 0, 1, 2, -1];
      break;
    case 7:
      seq = [3, -1, 3, -1, 3, -1, 3, -1];
      break;
    case 8:
      seq = [3, 0, 3, 0, 3, 0, 3, -1];
      break;
    case 9:
      seq = [3, 0, 1, 2, 1, 0, 3, -1];
      break;
    case 10:
      seq = [3, 1, 0, 2, 1, 2, 3, -1];
      break;
    case 11:
      seq = [3, 2, 1, 2, 0, 2, 3, -1];
      break;
    default: {
      let s = seed >>> 0;
      const rand = () => {
        s = (s * 1664525 + 1013904223) >>> 0;
        return s / 4294967296;
      };
      const pool = [0, 1, 2, 3];
      seq = [
        pool[Math.floor(rand() * pool.length)],
        pool[Math.floor(rand() * pool.length)],
        pool[Math.floor(rand() * pool.length)],
        -1,
        pool[Math.floor(rand() * pool.length)],
        pool[Math.floor(rand() * pool.length)],
        pool[Math.floor(rand() * pool.length)],
        -1,
      ];
      break;
    }
  }

  const measures: GeneratedMeasure[] = seq.map((idx, mIdx) => {
    if (idx === -1) {
      return { index: mIdx, notes: [makeLessonRest(instrument.clef, 'w', 4)] };
    }
    return {
      index: mIdx,
      notes: [makeLessonNote(config.l1[idx], 'w', 4, transpose)],
    };
  });

  const stepInfo = LESSONS[0].steps.find((s) => s.step === step) ?? LESSONS[0].steps[0];

  return {
    id: `lesson1-${instrumentId}-step${step}-${seed}`,
    title: `${stepInfo.label}: Semibreves e Pausas`,
    subtitle: stepInfo.focus,
    pedagogicalTip:
      'Pratique suavemente e descanse os lábios com frequência. Conte 1-2-3-4 firmemente tanto nas notas quanto nas pausas.',
    module: 'long_tones',
    level: 'elementary',
    instrument,
    keySignature: config.keySignature,
    timeSignature: '4/4',
    recommendedBpm: 64,
    measures,
    totalBeats: measures.length * 4,
    tonicConcertMidi: n3.writtenMidi + transpose,
    lessonProblems: [
      { label: 'Figuras', value: 'Semibreve (4 tempos) e Pausa de Semibreve (4 tempos)' },
      { label: 'Notas da Lição', value: `${n1.ptName} • ${n2.ptName} • ${n3.ptName} • ${n4.ptName}` },
      { label: 'Compasso', value: '4/4 (Quaternário)' },
    ],
  };
}

function generateLesson2(
  instrumentId: InstrumentId,
  step: number,
  seed: number
): Exercise {
  const instrument = INSTRUMENTS[instrumentId];
  const config = LESSON_NOTES[instrumentId];
  // Pool: 0:n1(B), 1:n2(A), 2:n3(G), 3:n4(C), 4:sharp(F#), 5:low(E), 6:nat(F)
  const pool = [...config.l1, ...config.l2];
  const t = instrument.transposeSemitones;
  const clef = instrument.clef;

  const w = (idx: number) => makeLessonNote(pool[idx], 'w', 4, t);
  const h = (idx: number) => makeLessonNote(pool[idx], 'h', 2, t);
  const wr = () => makeLessonRest(clef, 'w', 4);
  const hr = () => makeLessonRest(clef, 'h', 2);

  let rawBars: GeneratedNote[][] = [];

  switch (step) {
    case 1:
      // Half notes & whole notes on C, B, A, G
      rawBars = [
        [h(0), h(0)],
        [w(3)],
        [h(0), h(0)],
        [w(1)],
        [h(2), h(1)],
        [h(0), h(0)],
        [h(3), h(3)],
        [w(0)],
      ];
      break;
    case 2:
      // Half rest introduction: half note + half rest
      rawBars = [
        [h(0), hr()],
        [h(0), hr()],
        [h(1), hr()],
        [h(2), hr()],
        [h(1), hr()],
        [h(0), h(0)],
        [h(3), h(1)],
        [h(0), hr()],
      ];
      break;
    case 3:
      // Introduce F# (index 4)
      rawBars = [
        [w(2)],
        [w(4)],
        [w(2)],
        [wr()],
        [h(2), h(1)],
        [h(2), h(4)],
        [w(2)],
        [wr()],
      ];
      break;
    case 4:
      // Consolidate F# with half notes & whole notes
      rawBars = [
        [w(2)],
        [h(4), h(2)],
        [w(1)],
        [h(0), h(1)],
        [w(2)],
        [h(1), h(4)],
        [h(2), h(1)],
        [w(0)],
      ];
      break;
    case 5:
      // Introduce low note E (index 5)
      rawBars = [
        [w(2)],
        [w(4)],
        [w(5)],
        [w(4)],
        [h(2), h(5)],
        [h(4), h(1)],
        [h(2), h(0)],
        [w(2)],
      ];
      break;
    case 6:
      // Introduce F natural (index 6)
      rawBars = [
        [w(2)],
        [w(6)],
        [w(2)],
        [wr()],
        [h(2), h(1)],
        [h(2), h(1)],
        [h(2), h(6)],
        [w(5)],
      ];
      break;
    case 7:
      // Combine G, A, B, A, G-A, B-A, G-F, E
      rawBars = [
        [w(2)],
        [w(1)],
        [w(0)],
        [w(1)],
        [h(2), h(1)],
        [h(0), h(1)],
        [h(2), h(6)],
        [w(5)],
      ];
      break;
    case 8:
      // Full 16-bar melodic study with leaps
      rawBars = [
        [w(2)],
        [w(5)],
        [h(1), h(6)],
        [h(1), h(6)],
        [w(0)],
        [w(2)],
        [h(3), h(1)],
        [h(3), h(1)],
        [w(3)],
        [w(2)],
        [h(0), h(2)],
        [h(0), h(2)],
        [w(1)],
        [w(6)],
        [h(0), h(2)],
        [w(3)],
      ];
      break;
    case 9:
      // Half note + half rest alternation across the range
      rawBars = [
        [h(0), hr()],
        [hr(), h(0)],
        [h(1), hr()],
        [hr(), h(1)],
        [h(2), hr()],
        [h(6), hr()],
        [h(5), h(0)],
        [h(3), hr()],
      ];
      break;
    case 10:
      // Ex. 10 Duet (Voice 1)
      rawBars = [
        [h(3), h(0)],
        [h(3), h(2)],
        [h(1), h(0)],
        [{ ...w(3), breathAfter: true }],
        [h(2), h(1)],
        [h(2), h(6)],
        [h(2), h(2)],
        [w(5)],
      ];
      break;
    default: {
      // Step 10: Random variation in Lesson 2 style
      let s = seed >>> 0;
      const rand = () => {
        s = (s * 1664525 + 1013904223) >>> 0;
        return s / 4294967296;
      };
      const pickPool = [0, 1, 2, 3, 5, 6]; // diatonic + F natural
      const p = () => pickPool[Math.floor(rand() * pickPool.length)];
      for (let m = 0; m < 7; m++) {
        const roll = rand();
        if (roll < 0.35) {
          rawBars.push([w(p())]);
        } else if (roll < 0.75) {
          rawBars.push([h(p()), h(p())]);
        } else {
          rawBars.push([h(p()), hr()]);
        }
      }
      rawBars.push([w(2)]);
      break;
    }
  }

  const measures: GeneratedMeasure[] = rawBars.map((notes, index) => ({
    index,
    notes,
  }));

  const stepInfo = LESSONS[1].steps.find((s) => s.step === step) ?? LESSONS[1].steps[0];
  const [sharpN, lowN, natN] = config.l2;

  return {
    id: `lesson2-${instrumentId}-step${step}-${seed}`,
    title: `${stepInfo.label}: Mínimas e Pausas`,
    subtitle: stepInfo.focus,
    pedagogicalTip:
      'Conte 1-2 na primeira mínima e 3-4 na segunda (ou na pausa de mínima). Atenção aos acidentes novos!',
    module: 'rhythm',
    level: 'elementary',
    instrument,
    keySignature: config.keySignature,
    timeSignature: '4/4',
    recommendedBpm: 72,
    measures,
    totalBeats: measures.length * 4,
    tonicConcertMidi: pool[2].writtenMidi + t,
    lessonProblems: [
      { label: 'Figuras', value: 'Mínima (2 tempos), Pausa de Mínima (2 tempos) e Semibreve' },
      { label: 'Novas Notas', value: `${sharpN.ptName} • ${lowN.ptName} • ${natN.ptName}` },
      { label: 'Compasso', value: '4/4 (Contar 1-2, 3-4)' },
    ],
  };
}

function generateLesson3(
  instrumentId: InstrumentId,
  step: number,
  seed: number
): Exercise {
  const instrument = INSTRUMENTS[instrumentId];
  const config = LESSON_NOTES[instrumentId];
  // Pool: 0:B4, 1:A4, 2:G4, 3:C5, 4:F#4, 5:E4, 6:F4, 7:D5, 8:E5, 9:F5, 10:G5
  const pool = [...config.l1, ...config.l2, ...config.l3];
  const t = instrument.transposeSemitones;
  const clef = instrument.clef;

  const w = (idx: number) => makeLessonNote(pool[idx], 'w', 4, t);
  const h = (idx: number) => makeLessonNote(pool[idx], 'h', 2, t);
  const wr = () => makeLessonRest(clef, 'w', 4);

  let rawBars: GeneratedNote[][] = [];

  switch (step) {
    case 1:
      // Octave jump: E4 -> E5 -> E4 -> rest | E4 E5 | E4 G4 | C5 | rest
      rawBars = [
        [w(5)],
        [w(8)],
        [w(5)],
        [wr()],
        [h(5), h(8)],
        [h(5), h(2)],
        [w(3)],
        [wr()],
      ];
      break;
    case 2:
      // Introduce F5: C5 -> F5 -> C5 -> rest | C5 F5 | C5 F5 | E5 | rest
      rawBars = [
        [w(3)],
        [w(9)],
        [w(3)],
        [wr()],
        [h(3), h(9)],
        [h(3), h(9)],
        [w(8)],
        [wr()],
      ];
      break;
    case 3:
      // Introduce G5: E5 -> F5 -> G5 -> rest | E5 F5 | G5 F5 | E5 | rest
      rawBars = [
        [w(8)],
        [w(9)],
        [w(10)],
        [wr()],
        [h(8), h(9)],
        [h(10), h(9)],
        [w(8)],
        [wr()],
      ];
      break;
    case 4:
      // Consolidate G5, C5, F5, E5
      rawBars = [
        [w(10)],
        [w(3)],
        [w(10)],
        [wr()],
        [h(9), h(9)],
        [h(8), h(8)],
        [w(3)],
        [wr()],
      ];
      break;
    case 5:
      // Introduce D5: C5 -> E5 -> D5 -> D5 | C5 D5 | E5 D5 | G5 | rest
      rawBars = [
        [w(3)],
        [w(8)],
        [w(7)],
        [w(7)],
        [h(3), h(7)],
        [h(8), h(7)],
        [w(10)],
        [wr()],
      ];
      break;
    case 6:
      // G5 -> E5 -> D5 -> C5 | D5 E5 | F5 E5 | C5 | rest
      rawBars = [
        [w(10)],
        [w(8)],
        [w(7)],
        [w(3)],
        [h(7), h(8)],
        [h(9), h(8)],
        [w(3)],
        [wr()],
      ];
      break;
    case 7:
      // Wide melody descending from G5 down to B4 and back to E5
      rawBars = [
        [w(10)],
        [w(9)],
        [w(8)],
        [w(7)],
        [h(3), h(3)],
        [h(0), h(0)],
        [h(3), h(7)],
        [w(8)],
      ];
      break;
    case 8:
      // Ascending scale in whole notes: G4 A4 B4 C5 D5 E5 F5 rest
      rawBars = [
        [w(2)],
        [w(1)],
        [w(0)],
        [w(3)],
        [w(7)],
        [w(8)],
        [w(9)],
        [wr()],
      ];
      break;
    case 9:
      // "Also play no. 8 in half notes"
      rawBars = [
        [h(2), h(2)],
        [h(1), h(1)],
        [h(0), h(0)],
        [h(3), h(3)],
        [h(7), h(7)],
        [h(8), h(8)],
        [h(9), h(9)],
        [w(10)],
      ];
      break;
    case 10:
      // Ex. 9 (Whole notes): Growing intervals from G4 (2nd up to 8ve) - 16 bars
      rawBars = [
        [w(2)], [w(1)],
        [w(2)], [w(0)],
        [w(2)], [w(3)],
        [w(2)], [w(7)],
        [w(2)], [w(8)],
        [w(2)], [w(9)],
        [w(2)], [w(10)],
        [w(2)], [wr()],
      ];
      break;
    case 11:
      // Ex. 9 in half notes: G-A | G-B | G-C | G-D | G-E | G-F | G-G | G (rest)
      rawBars = [
        [h(2), h(1)],
        [h(2), h(0)],
        [h(2), h(3)],
        [h(2), h(7)],
        [h(2), h(8)],
        [h(2), h(9)],
        [h(2), h(10)],
        [h(2), makeLessonRest(clef, 'h', 2)],
      ];
      break;
    case 12:
      // Ex. 10 Duet (Voice 1)
      rawBars = [
        [h(3), h(7)],
        [h(3), h(8)],
        [h(7), h(9)],
        [h(8), h(7)],
        [h(3), h(2)],
        [h(1), h(0)],
        [h(3), h(7)],
        [w(3)],
      ];
      break;
    default: {
      // Random variation within Lesson 3 range
      let s = seed >>> 0;
      const rand = () => {
        s = (s * 1664525 + 1013904223) >>> 0;
        return s / 4294967296;
      };
      const pickPool = [2, 1, 0, 3, 7, 8, 9, 10];
      const p = () => pickPool[Math.floor(rand() * pickPool.length)];
      for (let m = 0; m < 7; m++) {
        if (rand() < 0.45) {
          rawBars.push([w(p())]);
        } else {
          rawBars.push([h(p()), h(p())]);
        }
      }
      rawBars.push([w(3)]);
      break;
    }
  }

  const measures: GeneratedMeasure[] = rawBars.map((notes, index) => ({
    index,
    notes,
  }));

  const stepInfo = LESSONS[2].steps.find((s) => s.step === step) ?? LESSONS[2].steps[0];
  const [u1, u2, u3, u4] = config.l3;

  return {
    id: `lesson3-${instrumentId}-step${step}-${seed}`,
    title: `${stepInfo.label}: Ampliando a Extensão`,
    subtitle: stepInfo.focus,
    pedagogicalTip:
      'Para alcançar as notas mais agudas com clareza, aumente a velocidade do ar sem apertar a garganta ou morder o bocal.',
    module: 'long_tones',
    level: 'elementary',
    instrument,
    keySignature: config.keySignature,
    timeSignature: '4/4',
    recommendedBpm: 72,
    measures,
    totalBeats: measures.length * 4,
    tonicConcertMidi: pool[3].writtenMidi + t,
    lessonProblems: [
      { label: 'Extensão Nova', value: `${u1.ptName} • ${u2.ptName} • ${u3.ptName} • ${u4.ptName}` },
      { label: 'Foco Técnico', value: 'Registro agudo, chave de oitava e apoio de ar' },
      { label: 'Compasso', value: '4/4 (Semibreves e Mínimas)' },
    ],
  };
}

function generateLesson4(
  instrumentId: InstrumentId,
  step: number,
  seed: number
): Exercise {
  const instrument = INSTRUMENTS[instrumentId];
  const config = LESSON_NOTES[instrumentId];
  const t = instrument.transposeSemitones;
  const clef = instrument.clef;

  // Pool: 0=B4, 1=A4, 2=G4, 3=C5, 4=F#4, 5=E4, 6=F4, 7=D5, 8=E5, 9=F5, 10=G5
  const pool: LessonNoteDef[] = [...config.l1, ...config.l2, ...config.l3];
  const w = (idx: number) => makeLessonNote(pool[idx], 'w', 4, t);
  const h = (idx: number) => makeLessonNote(pool[idx], 'h', 2, t);
  const q = (idx: number) => makeLessonNote(pool[idx], 'q', 1, t);
  const hr = () => makeLessonRest(clef, 'h', 2);

  let rawBars: GeneratedNote[][] = [];

  switch (step) {
    case 1:
      rawBars = [
        [w(2)],
        [h(1), h(1)],
        [q(1), q(1), q(1), q(1)],
        [h(2), hr()],
        [w(3)],
        [h(7), h(7)],
        [q(7), q(7), q(7), q(7)],
        [h(3), hr()],
      ];
      break;
    case 2:
      rawBars = [
        [q(3), q(3), q(3), q(3)],
        [q(0), q(0), q(0), q(0)],
        [q(1), q(1), q(1), q(1)],
        [h(2), hr()],
        [q(2), q(2), q(2), q(2)],
        [q(1), q(1), q(1), q(1)],
        [q(0), q(0), q(0), q(0)],
        [h(3), hr()],
      ];
      break;
    case 3:
      rawBars = [
        [q(3), q(3), q(0), q(0)],
        [h(3), h(0)],
        [q(1), q(1), q(2), q(1)],
        [h(2), h(2)],
        [q(2), q(2), q(6), q(2)],
        [h(2), h(1)],
        [q(0), q(0), q(3), q(3)],
        [h(7), h(7)],
      ];
      break;
    case 4:
      rawBars = [
        [q(3), q(0), q(3), q(1)],
        [h(0), h(0)],
        [q(0), q(1), q(0), q(2)],
        [h(1), h(1)],
        [q(1), q(2), q(1), q(6)],
        [h(2), h(2)],
        [q(2), q(1), q(0), q(2)],
        [h(3), h(3)],
      ];
      break;
    case 5:
      rawBars = [
        [w(3)],
        [w(7)],
        [h(3), h(7)],
        [h(3), h(7)],
        [q(8), q(8), q(7), q(7)],
        [q(3), q(3), q(0), q(0)],
        [q(3), q(0), q(1), q(2)],
        [w(3)],
      ];
      break;
    case 6:
      rawBars = [
        [w(3)],
        [w(7)],
        [w(8)],
        [w(3)],
        [h(3), h(7)],
        [h(8), h(7)],
        [q(3), q(7), q(8), q(7)],
        [w(3)],
      ];
      break;
    case 7:
      rawBars = [
        [w(3)],
        [w(7)],
        [h(3), h(7)],
        [h(0), h(7)],
        [q(3), q(7), q(3), q(7)],
        [q(3), q(7), q(3), q(7)],
        [q(3), q(2), q(5), q(2)],
        [w(3)],
      ];
      break;
    case 8:
      rawBars = [
        [w(3)],
        [w(8)],
        [w(7)],
        [w(3)],
        [h(0), h(8)],
        [h(7), h(3)],
        [q(0), q(8), q(7), q(0)],
        [w(3)],
      ];
      break;
    case 9:
      rawBars = [
        [w(3)],
        [w(8)],
        [h(3), h(8)],
        [h(0), h(7)],
        [q(3), q(8), q(0), q(7)],
        [q(3), q(8), q(0), q(7)],
        [q(3), q(2), q(5), q(2)],
        [w(3)],
      ];
      break;
    case 10:
      rawBars = [
        [w(3)],
        [w(7)],
        [w(9)],
        [w(7)],
        [h(0), h(7)],
        [h(9), h(7)],
        [q(0), q(7), q(9), q(7)],
        [w(3)],
      ];
      break;
    case 11:
      // Duet (Voice 1)
      rawBars = [
        [q(3), q(7), q(8), q(9)],
        [h(10), h(8)],
        [q(9), q(8), q(7), q(3)],
        [w(0)],
        [q(1), q(2), q(1), q(0)],
        [h(3), h(7)],
        [q(8), q(9), q(7), q(10)],
        [w(8)],
      ];
      break;
    default: {
      let s = seed >>> 0;
      const rand = () => {
        s = (s * 1664525 + 1013904223) >>> 0;
        return s / 4294967296;
      };
      const pickPool = [5, 6, 2, 1, 0, 3, 7, 8, 9, 10];
      const p = () => pickPool[Math.floor(rand() * pickPool.length)];
      for (let m = 0; m < 7; m++) {
        const r = rand();
        if (r < 0.5) {
          rawBars.push([q(p()), q(p()), q(p()), q(p())]);
        } else if (r < 0.85) {
          rawBars.push([h(p()), h(p())]);
        } else {
          rawBars.push([w(p())]);
        }
      }
      rawBars.push([w(3)]);
      break;
    }
  }

  const measures: GeneratedMeasure[] = rawBars.map((notes, index) => ({
    index,
    notes,
  }));

  const stepInfo = LESSONS[3].steps.find((s) => s.step === step) ?? LESSONS[3].steps[0];

  return {
    id: `lesson4-${instrumentId}-step${step}-${seed}`,
    title: `${stepInfo.label}: Semínimas`,
    subtitle: stepInfo.focus,
    pedagogicalTip:
      'Mantenha o pulso constante contando 1-2-3-4 em cada compasso e articule cada semínima com um golpe leve de língua sem interromper o apoio de ar.',
    module: 'rhythm',
    level: 'elementary',
    instrument,
    keySignature: config.keySignature,
    timeSignature: '4/4',
    recommendedBpm: 76,
    measures,
    totalBeats: measures.length * 4,
    tonicConcertMidi: pool[3].writtenMidi + t,
    lessonProblems: [
      { label: 'Figura Nova', value: 'Semínima (1 tempo)' },
      { label: 'Foco Técnico', value: 'Articulação em 4 tempos por compasso e saltos' },
      { label: 'Compasso', value: '4/4 (Semibreves, Mínimas e Semínimas)' },
    ],
  };
}
