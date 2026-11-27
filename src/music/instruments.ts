import type { InstrumentConfig, InstrumentId } from './types';

export const INSTRUMENTS: Record<InstrumentId, InstrumentConfig> = {
  clarinet: {
    id: 'clarinet',
    name: 'Clarinete em Sib',
    shortName: 'Clarinete (Bb)',
    transpositionLabel: 'Em Sib (soa 1 tom abaixo)',
    clef: 'treble',
    transposeSemitones: -2,
    ranges: {
      // Chalumeau register (Rubank Elementary)
      elementary: { minMidi: 52, maxMidi: 67 }, // E3 - G4
      intermediate: { minMidi: 52, maxMidi: 74 }, // E3 - D5
      advanced: { minMidi: 52, maxMidi: 81 }, // E3 - A5
    },
    defaultKey: 'C',
    tip: 'Mantenha os dedos próximos às chaves e embocadura firme sem morder a palheta.',
  },
  alto_sax: {
    id: 'alto_sax',
    name: 'Saxofone Alto em Mib',
    shortName: 'Sax Alto (Eb)',
    transpositionLabel: 'Em Mib (soa 6ª maior abaixo)',
    clef: 'treble',
    transposeSemitones: -9,
    ranges: {
      elementary: { minMidi: 62, maxMidi: 74 }, // D4 - D5
      intermediate: { minMidi: 60, maxMidi: 81 }, // C4 - A5
      advanced: { minMidi: 58, maxMidi: 84 }, // Bb3 - C6
    },
    defaultKey: 'C',
    tip: 'Garganta aberta e apoio diafragmático constante para equalizar o registro grave e agudo.',
  },
  tenor_sax: {
    id: 'tenor_sax',
    name: 'Saxofone Tenor em Sib',
    shortName: 'Sax Tenor (Bb)',
    transpositionLabel: 'Em Sib (soa 9ª maior abaixo)',
    clef: 'treble',
    transposeSemitones: -14,
    ranges: {
      elementary: { minMidi: 62, maxMidi: 74 }, // D4 - D5
      intermediate: { minMidi: 60, maxMidi: 81 }, // C4 - A5
      advanced: { minMidi: 58, maxMidi: 84 }, // Bb3 - C6
    },
    defaultKey: 'C',
    tip: 'Use ar quente e amplo; relaxe o maxilar inferior nas notas graves.',
  },
  trumpet: {
    id: 'trumpet',
    name: 'Trompete em Sib',
    shortName: 'Trompete (Bb)',
    transpositionLabel: 'Em Sib (soa 1 tom abaixo)',
    clef: 'treble',
    transposeSemitones: -2,
    ranges: {
      elementary: { minMidi: 60, maxMidi: 69 }, // C4 - A4
      intermediate: { minMidi: 58, maxMidi: 76 }, // Bb3 - E5
      advanced: { minMidi: 55, maxMidi: 79 }, // G3 - G5
    },
    defaultKey: 'C',
    tip: 'Evite pressionar o bocal contra os lábios; controle a altura com a velocidade do ar.',
  },
  flute: {
    id: 'flute',
    name: 'Flauta Transversal em Dó',
    shortName: 'Flauta (C)',
    transpositionLabel: 'Em Dó (som real)',
    clef: 'treble',
    transposeSemitones: 0,
    ranges: {
      elementary: { minMidi: 62, maxMidi: 74 }, // D4 - D5
      intermediate: { minMidi: 60, maxMidi: 81 }, // C4 - A5
      advanced: { minMidi: 60, maxMidi: 86 }, // C4 - D6
    },
    defaultKey: 'F',
    tip: 'Direcione o fluxo de ar de forma focada na borda do porta-lábio sem tensionar os ombros.',
  },
  trombone: {
    id: 'trombone',
    name: 'Trombone em Dó',
    shortName: 'Trombone (C)',
    transpositionLabel: 'Em Dó (Clave de Fá)',
    clef: 'bass',
    transposeSemitones: 0,
    ranges: {
      elementary: { minMidi: 46, maxMidi: 58 }, // Bb2 - Bb3
      intermediate: { minMidi: 43, maxMidi: 62 }, // G2 - D4
      advanced: { minMidi: 41, maxMidi: 65 }, // F2 - F4
    },
    defaultKey: 'Bb',
    tip: 'Movimente a vara com precisão e rapidez entre as notas, usando legato de língua leve ("dá").',
  },
  euphonium: {
    id: 'euphonium',
    name: 'Bombardino / Eufônio em Dó',
    shortName: 'Bombardino (C)',
    transpositionLabel: 'Em Dó (Clave de Fá)',
    clef: 'bass',
    transposeSemitones: 0,
    ranges: {
      elementary: { minMidi: 46, maxMidi: 58 }, // Bb2 - Bb3
      intermediate: { minMidi: 43, maxMidi: 62 }, // G2 - D4
      advanced: { minMidi: 41, maxMidi: 65 }, // F2 - F4
    },
    defaultKey: 'Bb',
    tip: 'Busque um som redondo e cheio; respire profundamente antes de cada frase.',
  },
};

export const INSTRUMENT_LIST = Object.values(INSTRUMENTS);
