import { INSTRUMENTS } from './instruments';
import type {
  Exercise,
  GeneratedMeasure,
  GeneratedNote,
  InstrumentId,
  KeySignatureId,
  NoteDuration,
} from './types';

export type LessonId =
  | 'lesson1'
  | 'lesson2'
  | 'lesson3'
  | 'lesson4'
  | 'lesson5'
  | 'lesson6'
  | 'lesson7'
  | 'lesson8'
  | 'lesson9'
  | 'lesson10'
  | 'lesson11'
  | 'lesson12'
  | 'lesson13'
  | 'lesson14'
  | 'lesson15'
  | 'lesson16'
  | 'lesson17'
  | 'lesson18'
  | 'lesson19'
  | 'lesson20'
  | 'lesson21'
  | 'lesson22'
  | 'lesson23'
  | 'lesson24'
  | 'lesson25'
  | 'lesson26'
  | 'lesson27'
  | 'lesson28'
  | 'lesson29'
  | 'lesson30'
  | 'lesson31'
  | 'lesson32'
  | 'lesson33'
  | 'lesson34'
  | 'lesson35'
  | 'lesson36'
  | 'lesson37'
  | 'lesson38'
  | 'lesson39'
  | 'lesson40'
  | 'lesson41'
  | 'lesson42'
  | 'lesson43'
  | 'lesson44'
  | 'majorScalesRef'
  | 'minorScalesRef'
  | 'chordStudies';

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
  {
    id: 'lesson5',
    title: 'Semínimas e Pausas',
    shortTitle: 'Semínimas e Pausas',
    steps: [
      { step: 1, label: 'Ex. 1', focus: 'Semínimas e pausa de semínima (4 tempos por compasso)' },
      { step: 2, label: 'Ex. 2', focus: 'Combinação de semínimas e mínimas em 16 compassos' },
      { step: 3, label: 'Ex. 3', focus: 'Nova nota aguda: Lá5' },
      { step: 4, label: 'Ex. 4', focus: 'Leitura alternando semínima e pausa de semínima' },
      { step: 5, label: 'Ex. 5', focus: 'Padrões melódicos com 3 semínimas e 1 pausa' },
      { step: 6, label: 'Ex. 6', focus: 'Estudo melódico completo em semínimas' },
      { step: 7, label: 'Variação', focus: 'Novo exercício aleatório no mesmo padrão' },
    ],
  },
  {
    id: 'lesson6',
    title: 'Tonalidade de Fá Maior (1 Bemol)',
    shortTitle: 'Fá Maior (Sib)',
    steps: [
      { step: 1, label: 'Ex. 1', focus: 'Escala de Fá Maior em semibreves (com Sib na armadura)' },
      { step: 2, label: 'Ex. 2', focus: 'Escala de Fá Maior subindo e descendo em mínimas' },
      { step: 3, label: 'Ex. 3', focus: 'Arpejo e graus conjuntos em Fá Maior' },
      { step: 4, label: 'Ex. 4', focus: 'Saltos de 5ª e condução melódica em Fá Maior' },
      { step: 5, label: 'Ex. 5', focus: 'Padrões de 2 semínimas + 1 mínima em 16 compassos' },
      { step: 6, label: 'Ex. 6', focus: 'Padrões de 1 mínima + 2 semínimas em 16 compassos' },
      { step: 7, label: 'Ex. 7 (2/4)', focus: 'Compasso binário (2/4) — terças em Fá Maior' },
      { step: 8, label: 'Ex. 8 (Dueto)', focus: 'Melodia principal: Lightly Row em Fá Maior' },
      { step: 9, label: 'Variação', focus: 'Novo exercício aleatório em Fá Maior' },
    ],
  },
  {
    id: 'lesson7',
    title: 'Ligadura e Mínima Pontuada',
    shortTitle: 'Ligadura e Pontuada',
    steps: [
      { step: 1, label: 'Ex. 1', focus: 'Ligadura de valor atravessando a barra de compasso' },
      { step: 2, label: 'Ex. 2', focus: 'Ligadura dentro do compasso (mínima + semínima)' },
      { step: 3, label: 'Ex. 3', focus: 'Mínima pontuada (3 tempos) — equivalência com a ligadura' },
      { step: 4, label: 'Ex. 4', focus: 'Escala em mínimas pontuadas e semínimas' },
      { step: 5, label: 'Ex. 5', focus: 'Estudo melódico de 16 compassos com mínimas pontuadas' },
      { step: 6, label: 'Ex. 6 (Dueto)', focus: 'Melodia principal com introdução do bequadro (Si♮)' },
      { step: 7, label: 'Variação', focus: 'Novo exercício aleatório com mínimas pontuadas' },
    ],
  },
  {
    id: 'lesson8',
    title: 'Compasso 3/4 (Ternário)',
    shortTitle: 'Compasso 3/4',
    steps: [
      { step: 1, label: 'Ex. 1', focus: 'Escala em mínimas pontuadas (3 tempos por compasso)' },
      { step: 2, label: 'Ex. 2', focus: 'Ritmo de valsa: mínima + semínima e três semínimas' },
      { step: 3, label: 'Ex. 3', focus: 'Padrões ternários com pausas de semínima' },
      { step: 4, label: 'Ex. 4 (Valsa)', focus: 'Dueto German Waltz (Voz Principal em 3/4)' },
      { step: 5, label: 'Ex. 5', focus: 'Arpejos e graus conjuntos em 3/4 (com Si♮)' },
      { step: 6, label: 'Variação', focus: 'Novo exercício aleatório em 3/4' },
    ],
  },
  {
    id: 'lesson9',
    title: 'Colcheias',
    shortTitle: 'Colcheias',
    steps: [
      { step: 1, label: 'Ex. 1 (a–i)', focus: '9 padrões rítmicos de colcheias (1 e 2 e 3 e 4 e)' },
      { step: 2, label: 'Ex. 2', focus: 'Combinações de colcheias e mínimas na escala' },
      { step: 3, label: 'Ex. 3 (Dueto)', focus: 'Blue Bells of Scotland (Voz Principal)' },
      { step: 4, label: 'Ex. 4 (3/4)', focus: 'Introdução da nota grave Ré4 em 3/4' },
      { step: 5, label: 'Ex. 5', focus: 'Estudo melódico completo em colcheias' },
      { step: 6, label: 'Variação', focus: 'Novo exercício aleatório com colcheias' },
    ],
  },
  {
    id: 'lesson10',
    title: 'Colcheias em 2/4 e 3/4',
    shortTitle: 'Colcheias (2/4 e 3/4)',
    steps: [
      { step: 1, label: 'Ex. 1 (2/4)', focus: 'Estudo de 32 compassos em 2/4 com colcheias e Si♮' },
      { step: 2, label: 'Ex. 2 (3/4)', focus: 'Colcheias em compasso ternário (3/4)' },
      { step: 3, label: 'Ex. 3 (Dueto)', focus: 'Long Long Ago (Voz Principal)' },
      { step: 4, label: 'Ex. 4 (Sonoridade)', focus: 'Notas longas sustentadas de 8 tempos (ligadas)' },
      { step: 5, label: 'Variação', focus: 'Novo exercício aleatório em 2/4 com colcheias' },
    ],
  },
  {
    id: 'lesson11',
    title: 'Colcheias e Escala de Dó Maior',
    shortTitle: 'Colcheias e Dó Maior',
    steps: [
      { step: 1, label: 'Ex. 1', focus: 'Colcheias e acidentes ocorrentes (Si♮ / Sib) em Fá Maior' },
      { step: 2, label: 'Ex. 2 (Dueto 3/4)', focus: 'Estudo ternário com escalas em colcheias' },
      { step: 3, label: 'Ex. 3', focus: 'Escala descendente até o Dó4 grave (nota nova)' },
      { step: 4, label: 'Ex. 4', focus: 'Padrões ascendentes de colcheias a partir do Dó4' },
      { step: 5, label: 'Escala de Dó', focus: 'Escala de Dó Maior para memorizar' },
      { step: 6, label: 'Escala de Fá', focus: 'Escala de Fá Maior para memorizar' },
      { step: 7, label: 'Variação', focus: 'Novo exercício aleatório em Dó Maior' },
    ],
  },
  {
    id: 'lesson12',
    title: 'Desenvolvimento de Técnica',
    shortTitle: 'Técnica (Colcheias)',
    steps: [
      { step: 1, label: 'Parte 1 (Dó Maior)', focus: 'Mecanismo contínuo em colcheias — graus conjuntos' },
      { step: 2, label: 'Parte 2 (Dó Maior)', focus: 'Terças e extensão até o Lá5 em colcheias' },
      { step: 3, label: 'Parte 3 (Dó Maior)', focus: 'Arpejos e saltos em toda a extensão de Dó Maior' },
      { step: 4, label: 'Parte 4 (Fá Maior)', focus: 'Mecanismo contínuo em colcheias em Fá Maior' },
      { step: 5, label: 'Parte 5 (Fá Maior)', focus: 'Escalas ascendentes e descendentes até o Lá5' },
      { step: 6, label: 'Parte 6 (Fá Maior)', focus: 'Arpejos e agilidade final em Fá Maior' },
      { step: 7, label: 'Variação', focus: 'Novo estudo técnico aleatório em colcheias' },
    ],
  },
  {
    id: 'lesson13',
    title: 'Tonalidade de Sol Maior (1 Sustenido)',
    shortTitle: 'Sol Maior (Fá#)',
    steps: [
      { step: 1, label: 'Ex. 1', focus: 'Escala de Sol Maior em mínimas (com Fá# na armadura)' },
      { step: 2, label: 'Ex. 2 (2/4)', focus: 'Escala de Sol Maior em compasso binário (2/4)' },
      { step: 3, label: 'Ex. 3', focus: 'Arpejos e o Fá# grave em Sol Maior' },
      { step: 4, label: 'Ex. 4 (2/4)', focus: 'Terças em Sol Maior até o Lá5' },
      { step: 5, label: 'Ex. 5', focus: 'Arpejos e colcheias em Sol Maior' },
      { step: 6, label: 'Ex. 6 (Duke Street)', focus: 'Melodia Duke Street (com semínima pontuada)' },
      { step: 7, label: 'Ex. 7 (3/4)', focus: 'Estudo ternário em Sol Maior com colcheias' },
      { step: 8, label: 'Escala de Sol', focus: 'Escala de Sol Maior para memorizar' },
      { step: 9, label: 'Variação', focus: 'Novo exercício aleatório em Sol Maior' },
    ],
  },
  {
    id: 'lesson14',
    title: 'Semínimas Pontuadas',
    shortTitle: 'Semínima Pontuada',
    steps: [
      { step: 1, label: 'Ex. 1', focus: 'Equivalência rítmica: ligadura vs semínima pontuada + colcheia' },
      { step: 2, label: 'Ex. 2', focus: 'Escala de Sol Maior em semínimas pontuadas (16 compassos)' },
      { step: 3, label: 'Ex. 3 (2/4)', focus: 'Ligaduras, semínimas pontuadas e acidentes em 2/4' },
      { step: 4, label: 'Ex. 4 (Dueto)', focus: 'In the Gloaming (Voz Principal em 2/4)' },
      { step: 5, label: 'Variação', focus: 'Novo exercício aleatório com semínimas pontuadas' },
    ],
  },
  {
    id: 'lesson15',
    title: 'Semínimas Pontuadas (4/4, 3/4 e 2/4)',
    shortTitle: 'Pontuadas (Parte 2)',
    steps: [
      { step: 1, label: 'Ex. 1', focus: 'Estudo melódico em Fá Maior com semínimas pontuadas' },
      { step: 2, label: 'Ex. 2 (3/4)', focus: 'Semínimas pontuadas em compasso ternário (Dó Maior)' },
      { step: 3, label: 'Ex. 3', focus: 'Duas semínimas pontuadas por compasso e Fá#4' },
      { step: 4, label: 'Ex. 4 (2/4)', focus: 'Ligaduras e semínimas pontuadas em compasso binário' },
      { step: 5, label: 'Variação', focus: 'Novo exercício aleatório em 3/4 com semínimas pontuadas' },
    ],
  },
  {
    id: 'lesson16',
    title: 'Ligaduras de Expressão (Slurs)',
    shortTitle: 'Ligaduras (Slurs)',
    steps: [
      { step: 1, label: 'Ex. 1 (Fá)', focus: 'Ligaduras de 2 notas em mínimas (Fá Maior)' },
      { step: 2, label: 'Ex. 2 (Sol)', focus: 'Ligaduras de 2 notas em mínimas (Sol Maior)' },
      { step: 3, label: 'Ex. 3', focus: 'Ligaduras de 4 semínimas e Si♮4 (Fá Maior)' },
      { step: 4, label: 'Ex. 4 (2/4)', focus: 'Colcheias ligadas em pares em 2/4' },
      { step: 5, label: 'Ex. 5', focus: 'Pares de colcheias ligadas em Sol Maior' },
      { step: 6, label: 'Ex. 6', focus: 'Nova nota aguda: Si5 (com ligaduras)' },
      { step: 7, label: 'Ex. 7', focus: 'Nova nota aguda: Dó6 (com ligaduras)' },
      { step: 8, label: 'Variação', focus: 'Novo exercício aleatório com ligaduras de expressão' },
    ],
  },
  {
    id: 'lesson17',
    title: 'Tonalidade de Sib Maior (2 Bemóis)',
    shortTitle: 'Sib Maior (Sib e Mib)',
    steps: [
      { step: 1, label: 'Ex. 1', focus: 'Escala de Sib Maior em mínimas (Sib e Mib na armadura)' },
      { step: 2, label: 'Ex. 2', focus: 'Ligaduras de expressão em Sib Maior' },
      { step: 3, label: 'Ex. 3', focus: 'Introdução do Mib4 grave em Sib Maior' },
      { step: 4, label: 'Ex. 4', focus: 'Progressões ligadas por toda a extensão de Sib Maior' },
      { step: 5, label: 'Ex. 5 (Marcha)', focus: 'Trio to "Ambassador" March em 2/4' },
      { step: 6, label: 'Escala de Sib', focus: 'Escala de Sib Maior para memorizar' },
      { step: 7, label: 'Variação', focus: 'Novo exercício aleatório em Sib Maior' },
    ],
  },
  {
    id: 'lesson18',
    title: 'Pausas de Colcheia',
    shortTitle: 'Pausas de Colcheia',
    steps: [
      { step: 1, label: 'Ex. 1 (a–j)', focus: '10 padrões rítmicos com pausas de colcheia' },
      { step: 2, label: 'Ex. 2 (Sib)', focus: 'Pausa de colcheia no contratempo (2/4 em Sib Maior)' },
      { step: 3, label: 'Ex. 3 (Fá)', focus: 'Entradas após pausa de colcheia em Fá Maior' },
      { step: 4, label: 'Ex. 4 (Dó)', focus: 'Pausa de colcheia no início do compasso em Dó Maior' },
      { step: 5, label: 'Ex. 5 (Dó)', focus: 'Combinações com pausa de colcheia e Fá#5' },
      { step: 6, label: 'Variação', focus: 'Novo exercício aleatório com pausas de colcheia' },
    ],
  },
  {
    id: 'lesson19',
    title: 'Pausas de Colcheia e Acentos',
    shortTitle: 'Pausas e Acentos',
    steps: [
      { step: 1, label: 'Ex. 1 (Fá)', focus: 'Contratempo com pausa de colcheia em 4/4' },
      { step: 2, label: 'Ex. 2 (Sol 3/4)', focus: 'Pausas de colcheia em compasso ternário (3/4)' },
      { step: 3, label: 'Ex. 3 (Acentos)', focus: 'Introdução do acento (>) após pausa de colcheia' },
      { step: 4, label: 'Ex. 4', focus: 'Arpejos ligados iniciados em pausa de colcheia' },
      { step: 5, label: 'Ex. 5', focus: 'Nova nota superaguda: Ré6 (com ligaduras)' },
      { step: 6, label: 'Variação', focus: 'Novo exercício aleatório com pausas e acentos' },
    ],
  },
  {
    id: 'lesson20',
    title: 'Alla Breve (Compasso 2/2)',
    shortTitle: 'Alla Breve (2/2)',
    steps: [
      { step: 1, label: 'Ex. 1 (Dó)', focus: 'Semibreves em Alla Breve (contar 1 - 2 por compasso)' },
      { step: 2, label: 'Ex. 2 (Fá)', focus: 'Mínimas e semibreves em 2/2 (com Si♮, Dó# e Mib)' },
      { step: 3, label: 'Ex. 3 (Sol)', focus: 'Mínima + pausa de mínima em Alla Breve' },
      { step: 4, label: 'Ex. 4 (Sib)', focus: 'Semínimas em Alla Breve ("1 e 2 e") com ligaduras' },
      { step: 5, label: 'Ex. 5 (Fá)', focus: 'Semínimas ligadas e acidentes em 2/2' },
      { step: 6, label: 'Variação', focus: 'Novo exercício aleatório em Alla Breve (2/2)' },
    ],
  },
  {
    id: 'lesson21',
    title: 'Alla Breve: Staccato e Acentos',
    shortTitle: 'Alla Breve (Staccato)',
    steps: [
      { step: 1, label: 'Ex. 1 (Sol)', focus: 'Acento (>) e staccato (.) em Alla Breve (Sol Maior)' },
      { step: 2, label: 'Ex. 2 (Sib)', focus: 'Staccato no 1º tempo e acento no 2º (Sib Maior)' },
      { step: 3, label: 'Ex. 3 (Marcha)', focus: 'Alla Breve March em Fá Maior (32 compassos)' },
      { step: 4, label: 'Ex. 4 (Dó)', focus: 'Ligaduras e mínimas pontuadas em 2/2 (Dó Maior)' },
      { step: 5, label: 'Variação', focus: 'Novo exercício aleatório com staccato e acentos em 2/2' },
    ],
  },
  {
    id: 'lesson22',
    title: 'Alla Breve: Padrões e Marcha',
    shortTitle: 'Alla Breve (Marcha)',
    steps: [
      { step: 1, label: 'Ex. 1 (a–g)', focus: '7 padrões rítmicos de Alla Breve ("1 and 2 and")' },
      { step: 2, label: 'Ex. 2 (Fá)', focus: 'Staccato e pausas em 2/2 (com Fá#4)' },
      { step: 3, label: 'Ex. 3 (Sib)', focus: 'Contratempos e síncopes em Sib Maior (com Mi♮4)' },
      { step: 4, label: 'Ex. 4 (Marcha)', focus: 'Trio to "Airport" March (com Ré#5 e Dó#5)' },
      { step: 5, label: 'Variação', focus: 'Novo exercício aleatório em Alla Breve' },
    ],
  },
  {
    id: 'lesson23',
    title: 'Tonalidade de Ré Maior (2 Sustenidos)',
    shortTitle: 'Ré Maior (Fá# e Dó#)',
    steps: [
      { step: 1, label: 'Ex. 1', focus: 'Escala de Ré Maior em 2 oitavas (até Ré6)' },
      { step: 2, label: 'Ex. 2', focus: 'Arpejo e introdução do Dó#4 grave' },
      { step: 3, label: 'Ex. 3 (2/2)', focus: 'Ligaduras e staccato em Alla Breve (Ré Maior)' },
      { step: 4, label: 'Ex. 4 (2/2)', focus: 'Síncopes ligadas em Alla Breve (Ré Maior)' },
      { step: 5, label: 'Ex. 5 (Hino)', focus: 'America, the Beautiful (com semínima pontuada)' },
      { step: 6, label: 'Variação', focus: 'Novo exercício aleatório em Ré Maior' },
    ],
  },
  {
    id: 'lesson24',
    title: 'Ritmos em Compasso 6/8',
    shortTitle: 'Compasso 6/8',
    steps: [
      { step: 1, label: 'Ex. 1 (Dó)', focus: 'Mínimas pontuadas e semínimas pontuadas em 6/8' },
      { step: 2, label: 'Ex. 2 (Fá)', focus: 'Grupos de 3 colcheias + semínima pontuada em 6/8' },
      { step: 3, label: 'Ex. 3 (Sol)', focus: '6 colcheias por compasso, ligaduras e pausas em 6/8' },
      { step: 4, label: 'Ex. 4 (Sib)', focus: 'Ritmo de marcha em 6/8 (semínima + colcheia)' },
      { step: 5, label: 'Variação', focus: 'Novo exercício aleatório em compasso 6/8' },
    ],
  },
  {
    id: 'lesson25',
    title: 'Compasso 6/8 (Parte 2)',
    shortTitle: '6/8 (Parte 2)',
    steps: [
      { step: 1, label: 'Ex. 1 (Ré)', focus: 'Padrões variados e pausas de colcheia em Ré Maior (6/8)' },
      { step: 2, label: 'Ex. 2 (Dueto)', focus: 'Drink to Me Only with Thine Eyes (Sib Maior 6/8)' },
      { step: 3, label: 'Ex. 3 (Sol)', focus: 'Síncopes ligadas em Sol Maior (6/8)' },
      { step: 4, label: 'Ex. 4 (Canção)', focus: 'German Folk Song em Fá Maior (6/8)' },
      { step: 5, label: 'Variação', focus: 'Novo exercício aleatório em 6/8 (Parte 2)' },
    ],
  },
  {
    id: 'lesson26',
    title: 'Semicolcheias em 6/8',
    shortTitle: 'Semicolcheias (6/8)',
    steps: [
      { step: 1, label: 'Ex. 1 (a–c)', focus: 'Padrões rítmicos com semicolcheias e colcheia pontuada' },
      { step: 2, label: 'Ex. 2 (Sib)', focus: 'Agilidade em semicolcheias na escala de Sib Maior (6/8)' },
      { step: 3, label: 'Ex. 3 (Ré)', focus: 'Colcheia pontuada + semicolcheia em Ré Maior (6/8)' },
      { step: 4, label: 'Ex. 4 (Silent Night)', focus: 'Dueto Silent Night em Sol Maior (6/8)' },
      { step: 5, label: 'Ex. 5 (Believe Me)', focus: 'Believe Me, If All Those Endearing Young Charms (Fá 6/8)' },
      { step: 6, label: 'Variação', focus: 'Novo exercício aleatório com semicolcheias em 6/8' },
    ],
  },
  {
    id: 'lesson27',
    title: 'Revisão Técnica em 6/8',
    shortTitle: 'Revisão Técnica (6/8)',
    steps: [
      { step: 1, label: 'Estudo 1 (Sol Maior)', focus: 'Colcheias articuladas, ligaduras agudas e arpejos' },
      { step: 2, label: 'Estudo 2 (Sib Maior)', focus: 'Ligaduras, cromatismos (Fá#5 / Mi♮5) e saltos em 6/8' },
      { step: 3, label: 'Estudo 3 (Ré Maior)', focus: 'Escalas ligadas de 6 colcheias e arpejos em Ré Maior' },
      { step: 4, label: 'Variação', focus: 'Novo estudo técnico aleatório em 6/8' },
    ],
  },
  {
    id: 'lesson28',
    title: 'Tonalidade de Mib Maior e Escala Cromática',
    shortTitle: 'Mib Maior e Cromática',
    steps: [
      { step: 1, label: 'Ex. 1', focus: 'Escala de Mib Maior em mínimas (Sib, Mib e Láb)' },
      { step: 2, label: 'Ex. 2', focus: 'Melodia em Mib Maior até o Láb5' },
      { step: 3, label: 'Ex. 3', focus: 'Ligaduras de expressão em Mib Maior' },
      { step: 4, label: 'Ex. 4 (Cromática)', focus: 'Primeiro Exercício Cromático (ascendente e descendente)' },
      { step: 5, label: 'Ex. 5 (6/8)', focus: 'There is a Green Hill em Mib Maior (6/8)' },
      { step: 6, label: 'Escala de Mib', focus: 'Escala de Mib Maior para memorizar' },
      { step: 7, label: 'Variação', focus: 'Novo exercício aleatório em Mib Maior' },
    ],
  },
  {
    id: 'lesson29',
    title: 'Semicolcheias em 2/4',
    shortTitle: 'Semicolcheias (2/4)',
    steps: [
      { step: 1, label: 'Ex. 1 (Padrões)', focus: 'As 3 células básicas de semicolcheias em 2/4' },
      { step: 2, label: 'Ex. 2 (Mib)', focus: 'Células de semicolcheias na escala de Mib Maior' },
      { step: 3, label: 'Ex. 3 (Sib)', focus: 'Semicolcheias e semínima pontuada em Sib Maior' },
      { step: 4, label: 'Ex. 4 (Dó)', focus: 'Estudo completo combinando todas as células em Dó Maior' },
      { step: 5, label: 'Ex. 5 (Acomp.)', focus: 'Accompaniment Rhythms em Fá Maior (2/4)' },
      { step: 6, label: 'Variação', focus: 'Novo exercício aleatório com semicolcheias em 2/4' },
    ],
  },
  {
    id: 'lesson29',
    title: 'Semicolcheias em 2/4',
    shortTitle: 'Semicolcheias (2/4)',
    steps: [
      { step: 1, label: 'Ex. 1 (Padrões)', focus: 'As 3 células básicas de semicolcheias em 2/4' },
      { step: 2, label: 'Ex. 2 (Mib)', focus: 'Células de semicolcheias na escala de Mib Maior' },
      { step: 3, label: 'Ex. 3 (Sib)', focus: 'Semicolcheias e semínima pontuada em Sib Maior' },
      { step: 4, label: 'Ex. 4 (Dó)', focus: 'Estudo completo combinando todas as células em Dó Maior' },
      { step: 5, label: 'Ex. 5 (Acomp.)', focus: 'Accompaniment Rhythms em Fá Maior (2/4)' },
      { step: 6, label: 'Variação', focus: 'Novo exercício aleatório com semicolcheias em 2/4' },
    ],
  },
  {
    id: 'lesson30',
    title: 'Semicolcheias (Parte 2)',
    shortTitle: 'Semicolcheias (Pt. 2)',
    steps: [
      { step: 1, label: 'Ex. 1 (Fá)', focus: 'Padrões de semicolcheias em Fá Maior (2/4)' },
      { step: 2, label: 'Ex. 2 (Dó)', focus: 'Semicolcheias ascendentes e pausas em Dó Maior (2/4)' },
      { step: 3, label: 'Ex. 3 (Mib)', focus: 'Agilidade em semicolcheias em Mib Maior (2/4)' },
      { step: 4, label: 'Ex. 4 (3/4)', focus: 'Estudo melódico com semicolcheias em Fá Maior (3/4)' },
      { step: 5, label: 'Variação', focus: 'Novo estudo aleatório de semicolcheias' },
    ],
  },
  {
    id: 'lesson31',
    title: 'Semicolcheias (Parte 3)',
    shortTitle: 'Semicolcheias (Pt. 3)',
    steps: [
      { step: 1, label: 'Ex. 1 (Fá)', focus: 'Grupos de 4 semicolcheias repetidas em Fá Maior (2/4)' },
      { step: 2, label: 'Ex. 2 (Sol)', focus: 'Semicolcheias ligadas e articuladas em Sol Maior (2/4)' },
      { step: 3, label: 'Ex. 3 (Mib)', focus: 'Semicolcheias em escala ascendente em Mib Maior (3/4)' },
      { step: 4, label: 'Ex. 4 (Dó)', focus: 'Agilidade contínua de 8 semicolcheias por compasso (2/4)' },
      { step: 5, label: 'Variação', focus: 'Novo estudo aleatório com grupos de 4 semicolcheias' },
    ],
  },
  {
    id: 'lesson32',
    title: 'Tonalidade de Lá Maior',
    shortTitle: 'Lá Maior',
    steps: [
      { step: 1, label: 'Ex. 1', focus: 'Escala de Lá Maior em mínimas (Fá#, Dó# e Sol#)' },
      { step: 2, label: 'Ex. 2', focus: 'Saltos de oitava, quinta e ligaduras em Lá Maior' },
      { step: 3, label: 'Ex. 3', focus: 'Frases ligadas com colcheias e semicolcheias em Lá Maior (2/4)' },
      { step: 4, label: 'Ex. 4', focus: 'Articulação e agilidade em Lá Maior (2/4)' },
      { step: 5, label: 'Ex. 5 (6/8)', focus: 'Sweet and Low (Barnby) em Lá Maior (6/8)' },
      { step: 6, label: 'Escala de Lá', focus: 'Escala de Lá Maior para memorizar' },
      { step: 7, label: 'Variação', focus: 'Novo exercício aleatório em Lá Maior' },
    ],
  },
  {
    id: 'lesson33',
    title: 'Colcheia Pontuada + Semicolcheia',
    shortTitle: 'Colcheia Pont. + 16',
    steps: [
      { step: 1, label: 'Ex. 1 (a–c)', focus: 'Comparação rítmica entre semicolcheias, ligadura e colcheia pontuada' },
      { step: 2, label: 'Ex. 2 (Fá)', focus: 'Colcheia pontuada + semicolcheia em Fá Maior (2/4)' },
      { step: 3, label: 'Ex. 3 (Mib)', focus: 'Ritmo pontuado com alterações (Mi♮4 e Fá#4) em Mib Maior' },
      { step: 4, label: 'Ex. 4 (Lá)', focus: 'Frases pontuadas em Lá Maior (4/4)' },
      { step: 5, label: 'Ex. 5 (Dueto)', focus: 'Tramp, Tramp, Tramp (Root) em Sol Maior (4/4)' },
      { step: 6, label: 'Variação', focus: 'Novo exercício aleatório com colcheia pontuada + semicolcheia' },
    ],
  },
  {
    id: 'lesson34',
    title: 'Colcheia Pontuada + Semicolcheia (Parte 2)',
    shortTitle: 'Colcheia Pont. (Pt. 2)',
    steps: [
      { step: 1, label: 'Ex. 1 (Fá)', focus: 'Escala e sequências contínuas de colcheia pontuada + 16 em Fá Maior' },
      { step: 2, label: 'Ex. 2 (Sol)', focus: 'Colcheia pontuada + 4 semicolcheias em Sol Maior (2/4)' },
      { step: 3, label: 'Ex. 3 (Trio)', focus: 'My Maryland em Mib Maior (3/4)' },
      { step: 4, label: 'Variação', focus: 'Novo exercício aleatório em 3/4 com ritmo pontuado' },
    ],
  },
  {
    id: 'lesson35',
    title: 'Ritmos Adicionais em Alla Breve (2/2)',
    shortTitle: 'Alla Breve (Pt. 3)',
    steps: [
      { step: 1, label: 'Ex. 1 (2/4)', focus: 'Padrões rítmicos de referência em 2/4' },
      { step: 2, label: 'Ex. 2 (Alla Breve)', focus: 'Os mesmos padrões aumentados em 2/2 (Alla Breve)' },
      { step: 3, label: 'Ex. 3 (Sol)', focus: 'Melodia em Sol Maior com colcheias em Alla Breve (2/2)' },
      { step: 4, label: 'Ex. 4 (Marcha)', focus: 'March in F Major (Alla Breve) com staccato, acentos e cromatismos' },
      { step: 5, label: 'Variação', focus: 'Novo estudo aleatório em Alla Breve (2/2)' },
    ],
  },
  {
    id: 'lesson36',
    title: 'Revisão Técnica (Mib e Lá Maior)',
    shortTitle: 'Revisão Técnica (2/4)',
    steps: [
      { step: 1, label: 'Estudo 1 (Mib Maior)', focus: 'Agilidade em semicolcheias, arpejos e cromatismos em Mib Maior' },
      { step: 2, label: 'Estudo 2 (Lá Maior)', focus: 'Sincopas, ligaduras, staccato e ritmo pontuado em Lá Maior' },
      { step: 3, label: 'Variação', focus: 'Novo estudo técnico aleatório em 2/4' },
    ],
  },
  {
    id: 'lesson37',
    title: 'Tonalidade de Láb Maior',
    shortTitle: 'Láb Maior',
    steps: [
      { step: 1, label: 'Ex. 1', focus: 'Escala de Láb Maior em mínimas (Sib, Mib, Láb e Réb)' },
      { step: 2, label: 'Ex. 2 (Agudo)', focus: 'Registro agudo e Réb5 em Láb Maior' },
      { step: 3, label: 'Ex. 3 (Médio)', focus: 'Afinação de Dó5 e Réb5 em Láb Maior' },
      { step: 4, label: 'Ex. 4 (Grave)', focus: 'Registro grave (Dó4 e Réb4) em Láb Maior' },
      { step: 5, label: 'Ex. 5 (Alla Breve)', focus: 'Estudo melódico em Alla Breve (2/2) em Láb Maior' },
      { step: 6, label: 'Ex. 6 (Schumann)', focus: 'Melody (Schumann) em Láb Maior (4/4)' },
      { step: 7, label: 'Escala de Láb', focus: 'Escala de Láb Maior para memorizar' },
      { step: 8, label: 'Variação', focus: 'Novo exercício aleatório em Láb Maior' },
    ],
  },
  {
    id: 'lesson38',
    title: 'Síncopa',
    shortTitle: 'Síncopa',
    steps: [
      { step: 1, label: 'Ex. 1 (Mib)', focus: 'Padrões de síncopa e acentos no contratempo em Mib Maior (2/4)' },
      { step: 2, label: 'Ex. 2 (Lá)', focus: 'Síncopas com colcheia + semínima pontuada em Lá Maior (2/4)' },
      { step: 3, label: 'Ex. 3 (Foster)', focus: 'Old Folks at Home (Foster) em Sib Maior (4/4)' },
      { step: 4, label: 'Ex. 4 (Annie Laurie)', focus: 'Annie Laurie (Melodia Escocesa) em Sol Maior (4/4)' },
      { step: 5, label: 'Variação', focus: 'Novo exercício aleatório com síncopas em 2/4' },
    ],
  },
  {
    id: 'lesson39',
    title: 'Síncopa (Parte 2)',
    shortTitle: 'Síncopa (Pt. 2)',
    steps: [
      { step: 1, label: 'Ex. 1 (Sol)', focus: 'Síncopas, acentos e colcheia pontuada em Sol Maior (2/4)' },
      { step: 2, label: 'Ex. 2 (Fá)', focus: 'Síncopas em compasso ternário (3/4) em Fá Maior' },
      { step: 3, label: 'Ex. 3 (Láb)', focus: 'Síncopas duplas por compasso em Láb Maior (4/4)' },
      { step: 4, label: 'Ex. 4 (Ré)', focus: 'Síncopas ligadas através da barra de compasso em Ré Maior (2/4)' },
      { step: 5, label: 'Variação', focus: 'Novo estudo aleatório de síncopas' },
    ],
  },
  {
    id: 'lesson40',
    title: 'Tonalidade de Réb Maior',
    shortTitle: 'Réb Maior',
    steps: [
      { step: 1, label: 'Ex. 1', focus: 'Escala de Réb Maior em mínimas (Sib, Mib, Láb, Réb e Solb)' },
      { step: 2, label: 'Ex. 2', focus: 'Ligaduras de expressão e intervalos em Réb Maior' },
      { step: 3, label: 'Ex. 3 (Weber)', focus: "Hunter's Chorus (Weber) em Réb Maior (2/4)" },
      { step: 4, label: 'Escala de Réb', focus: 'Escala de Réb Maior em 2 oitavas para memorizar' },
      { step: 5, label: 'Variação', focus: 'Novo exercício aleatório em Réb Maior' },
    ],
  },
  {
    id: 'lesson41',
    title: 'Estudos Cromáticos',
    shortTitle: 'Cromático',
    steps: [
      { step: 1, label: 'Ex. 1 (Mínimas)', focus: 'Escalas cromáticas em mínimas por oitava (Dó4 a Dó6)' },
      { step: 2, label: 'Ex. 2 (Colcheias)', focus: 'Escalas cromáticas ascendentes e descendentes em colcheias' },
      { step: 3, label: 'Variação', focus: 'Novo estudo cromático aleatório' },
    ],
  },
  {
    id: 'lesson42',
    title: 'Estudos Cromáticos (Parte 2)',
    shortTitle: 'Cromático (Pt. 2)',
    steps: [
      { step: 1, label: 'Ex. 1 (6/8)', focus: 'Bordaduras e passagens cromáticas em 6/8 (Dó Maior)' },
      { step: 2, label: 'Ex. 2 (Semicolcheias)', focus: 'Escalas cromáticas descendentes e ascendentes em semicolcheias (Sol Maior)' },
      { step: 3, label: 'Ex. 3 (Valsa)', focus: 'Waltz com cromatismos expressivos em Sib Maior (3/4)' },
      { step: 4, label: 'Variação', focus: 'Novo estudo cromático aleatório em 6/8' },
    ],
  },
  {
    id: 'lesson43',
    title: 'Tercinas (Quiálteras de 3)',
    shortTitle: 'Tercinas',
    steps: [
      { step: 1, label: 'Ex. 1 (Padrão)', focus: 'Divisão de 1 tempo em 3 colcheias iguais (tercina)' },
      { step: 2, label: 'Ex. 2 (Dó)', focus: 'Tercinas em grau conjunto ascendente e descendente (Dó Maior)' },
      { step: 3, label: 'Ex. 3 (Sib)', focus: 'Tercinas com mínimas e colcheia pontuada em Sib Maior' },
      { step: 4, label: 'Ex. 4 (Mib)', focus: 'Sequências contínuas de tercinas em Mib Maior' },
      { step: 5, label: 'Ex. 5 (Wallace)', focus: 'Scenes that are Brightest (Wallace) em Sol Maior' },
      { step: 6, label: 'Variação', focus: 'Novo exercício aleatório com tercinas em 4/4' },
    ],
  },
  {
    id: 'lesson44',
    title: 'Construção de Escalas Maiores e Menores',
    shortTitle: 'Escalas Maiores/Menores',
    steps: [
      { step: 1, label: 'Exemplo: Dó Maior', focus: 'Estrutura T-T-st-T-T-T-st da escala maior' },
      { step: 2, label: 'Escalas Maiores (Sol, Ré, Sib, Mib)', focus: 'As 4 escalas maiores construídas com suas armaduras' },
      { step: 3, label: 'Exemplo: Lá menor melódica', focus: 'Subida com 6º e 7º graus elevados e descida natural' },
      { step: 4, label: 'Escalas Menores (Mi, Sol, Ré, Si)', focus: 'As 4 escalas menores melódicas com suas armaduras relativas' },
      { step: 5, label: 'Variação', focus: 'Estudo aleatório comparando escalas maiores e menores' },
    ],
  },
  {
    id: 'majorScalesRef',
    title: 'Escalas Maiores de Referência (12 Tons)',
    shortTitle: '12 Escalas Maiores',
    steps: [
      { step: 1, label: 'Dó Maior (C)', focus: 'Escala de Dó Maior em 2 oitavas (sem acidentes)' },
      { step: 2, label: 'Fá Maior (F)', focus: 'Escala de Fá Maior em 2 oitavas (1 bemol: Sib)' },
      { step: 3, label: 'Sib Maior (Bb)', focus: 'Escala de Sib Maior em 2 oitavas (2 bemóis: Sib, Mib)' },
      { step: 4, label: 'Mib Maior (Eb)', focus: 'Escala de Mib Maior em 2 oitavas (3 bemóis)' },
      { step: 5, label: 'Láb Maior (Ab)', focus: 'Escala de Láb Maior em 1 oitava (4 bemóis)' },
      { step: 6, label: 'Réb Maior (Db)', focus: 'Escala de Réb Maior em 2 oitavas (5 bemóis)' },
      { step: 7, label: 'Solb Maior (Gb)', focus: 'Escala de Solb Maior em 1 oitava (6 bemóis)' },
      { step: 8, label: 'Sol Maior (G)', focus: 'Escala de Sol Maior em 1 oitava (1 sustenido: Fá#)' },
      { step: 9, label: 'Ré Maior (D)', focus: 'Escala de Ré Maior em 2 oitavas (2 sustenidos)' },
      { step: 10, label: 'Lá Maior (A)', focus: 'Escala de Lá Maior em 1 oitava (3 sustenidos)' },
      { step: 11, label: 'Mi Maior (E)', focus: 'Escala de Mi Maior em 2 oitavas (4 sustenidos)' },
      { step: 12, label: 'Si Maior (B)', focus: 'Escala de Si Maior em 2 oitavas (5 sustenidos)' },
    ],
  },
  {
    id: 'minorScalesRef',
    title: 'Escalas Menores Comuns e Cromática',
    shortTitle: 'Escalas Menores',
    steps: [
      { step: 1, label: 'Lá menor (Am)', focus: 'Escala de Lá menor melódica em 1 oitava' },
      { step: 2, label: 'Ré menor (Dm)', focus: 'Escala de Ré menor melódica em 2 oitavas' },
      { step: 3, label: 'Sol menor (Gm)', focus: 'Escala de Sol menor melódica em 1 oitava' },
      { step: 4, label: 'Dó menor (Cm)', focus: 'Escala de Dó menor melódica em 2 oitavas' },
      { step: 5, label: 'Fá menor (Fm)', focus: 'Escala de Fá menor melódica em 2 oitavas' },
      { step: 6, label: 'Sib menor (Bbm)', focus: 'Escala de Sib menor melódica em 2 oitavas' },
      { step: 7, label: 'Mi menor (Em)', focus: 'Escala de Mi menor melódica em 2 oitavas' },
      { step: 8, label: 'Si menor (Bm)', focus: 'Escala de Si menor melódica em 2 oitavas' },
      { step: 9, label: 'Fá# menor (F#m)', focus: 'Escala de Fá# menor melódica em 1 oitava' },
      { step: 10, label: 'Dó# menor (C#m)', focus: 'Escala de Dó# menor melódica em 2 oitavas' },
      { step: 11, label: 'Cromática (3/4)', focus: 'Escala cromática de Dó4 a Dó6 em semicolcheias' },
    ],
  },
  {
    id: 'chordStudies',
    title: 'Estudos de Acordes (Tônica e Dominante 7ª)',
    shortTitle: 'Estudos de Acordes',
    steps: [
      { step: 1, label: 'Ciclo dos Bemóis (C a Db)', focus: 'Arpejos Tônica → Dominante 7ª em Dó, Fá, Sib, Mib, Láb e Réb' },
      { step: 2, label: 'Ciclo dos Sustenidos (F# a C)', focus: 'Arpejos Tônica → Dominante 7ª em Fá#, Si, Mi, Lá, Ré, Sol e Dó' },
      { step: 3, label: 'Estudo Completo (Pág. 48)', focus: 'Todos os 13 ciclos modulantes em sequência contínua' },
      { step: 4, label: 'Variação', focus: 'Arpejos aleatórios de Tônica e Dominante 7ª' },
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
    // [D5, E5, F5, G5, A5] or instrument-equivalent upper extension
    l3: [LessonNoteDef, LessonNoteDef, LessonNoteDef, LessonNoteDef, LessonNoteDef];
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
      { vexKey: 'a/5', writtenMidi: 81, ptName: 'Lá5' },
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
      { vexKey: 'a/5', writtenMidi: 81, ptName: 'Lá5' },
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
      { vexKey: 'a/5', writtenMidi: 81, ptName: 'Lá5' },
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
      { vexKey: 'e/5', writtenMidi: 76, ptName: 'Mi5' },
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
      { vexKey: 'f/5', writtenMidi: 77, ptName: 'Fá5' },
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
      { vexKey: 'e/4', writtenMidi: 63, ptName: 'Mib4' },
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
      { vexKey: 'e/4', writtenMidi: 63, ptName: 'Mib4' },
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
  if (lessonId === 'chordStudies') {
    return generateChordStudies(instrumentId, step, seed);
  }
  if (lessonId === 'minorScalesRef') {
    return generateMinorScalesRef(instrumentId, step, seed);
  }
  if (lessonId === 'majorScalesRef') {
    return generateMajorScalesRef(instrumentId, step, seed);
  }
  if (lessonId === 'lesson44') {
    return generateLesson44(instrumentId, step, seed);
  }
  if (lessonId === 'lesson43') {
    return generateLesson43(instrumentId, step, seed);
  }
  if (lessonId === 'lesson42') {
    return generateLesson42(instrumentId, step, seed);
  }
  if (lessonId === 'lesson41') {
    return generateLesson41(instrumentId, step, seed);
  }
  if (lessonId === 'lesson40') {
    return generateLesson40(instrumentId, step, seed);
  }
  if (lessonId === 'lesson39') {
    return generateLesson39(instrumentId, step, seed);
  }
  if (lessonId === 'lesson38') {
    return generateLesson38(instrumentId, step, seed);
  }
  if (lessonId === 'lesson37') {
    return generateLesson37(instrumentId, step, seed);
  }
  if (lessonId === 'lesson36') {
    return generateLesson36(instrumentId, step, seed);
  }
  if (lessonId === 'lesson35') {
    return generateLesson35(instrumentId, step, seed);
  }
  if (lessonId === 'lesson34') {
    return generateLesson34(instrumentId, step, seed);
  }
  if (lessonId === 'lesson33') {
    return generateLesson33(instrumentId, step, seed);
  }
  if (lessonId === 'lesson32') {
    return generateLesson32(instrumentId, step, seed);
  }
  if (lessonId === 'lesson31') {
    return generateLesson31(instrumentId, step, seed);
  }
  if (lessonId === 'lesson30') {
    return generateLesson30(instrumentId, step, seed);
  }
  if (lessonId === 'lesson29') {
    return generateLesson29(instrumentId, step, seed);
  }
  if (lessonId === 'lesson28') {
    return generateLesson28(instrumentId, step, seed);
  }
  if (lessonId === 'lesson27') {
    return generateLesson27(instrumentId, step, seed);
  }
  if (lessonId === 'lesson26') {
    return generateLesson26(instrumentId, step, seed);
  }
  if (lessonId === 'lesson25') {
    return generateLesson25(instrumentId, step, seed);
  }
  if (lessonId === 'lesson24') {
    return generateLesson24(instrumentId, step, seed);
  }
  if (lessonId === 'lesson23') {
    return generateLesson23(instrumentId, step, seed);
  }
  if (lessonId === 'lesson22') {
    return generateLesson22(instrumentId, step, seed);
  }
  if (lessonId === 'lesson21') {
    return generateLesson21(instrumentId, step, seed);
  }
  if (lessonId === 'lesson20') {
    return generateLesson20(instrumentId, step, seed);
  }
  if (lessonId === 'lesson19') {
    return generateLesson19(instrumentId, step, seed);
  }
  if (lessonId === 'lesson18') {
    return generateLesson18(instrumentId, step, seed);
  }
  if (lessonId === 'lesson17') {
    return generateLesson17(instrumentId, step, seed);
  }
  if (lessonId === 'lesson16') {
    return generateLesson16(instrumentId, step, seed);
  }
  if (lessonId === 'lesson15') {
    return generateLesson15(instrumentId, step, seed);
  }
  if (lessonId === 'lesson14') {
    return generateLesson14(instrumentId, step, seed);
  }
  if (lessonId === 'lesson13') {
    return generateLesson13(instrumentId, step, seed);
  }
  if (lessonId === 'lesson12') {
    return generateLesson12(instrumentId, step, seed);
  }
  if (lessonId === 'lesson11') {
    return generateLesson11(instrumentId, step, seed);
  }
  if (lessonId === 'lesson10') {
    return generateLesson10(instrumentId, step, seed);
  }
  if (lessonId === 'lesson9') {
    return generateLesson9(instrumentId, step, seed);
  }
  if (lessonId === 'lesson8') {
    return generateLesson8(instrumentId, step, seed);
  }
  if (lessonId === 'lesson7') {
    return generateLesson7(instrumentId, step, seed);
  }
  if (lessonId === 'lesson6') {
    return generateLesson6(instrumentId, step, seed);
  }
  if (lessonId === 'lesson5') {
    return generateLesson5(instrumentId, step, seed);
  }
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

function generateLesson5(
  instrumentId: InstrumentId,
  step: number,
  seed: number
): Exercise {
  const instrument = INSTRUMENTS[instrumentId];
  const config = LESSON_NOTES[instrumentId];
  // Pool: 0:B4, 1:A4, 2:G4, 3:C5, 4:F#4, 5:E4, 6:F4, 7:D5, 8:E5, 9:F5, 10:G5, 11:A5
  const pool = [...config.l1, ...config.l2, ...config.l3];
  const t = instrument.transposeSemitones;
  const clef = instrument.clef;

  const w = (idx: number) => makeLessonNote(pool[idx], 'w', 4, t);
  const h = (idx: number) => makeLessonNote(pool[idx], 'h', 2, t);
  const q = (idx: number) => makeLessonNote(pool[idx], 'q', 1, t);
  const hr = () => makeLessonRest(clef, 'h', 2);
  const qr = () => makeLessonRest(clef, 'q', 1);

  let rawBars: GeneratedNote[][] = [];

  switch (step) {
    case 1:
      // Quarter notes & quarter rests
      rawBars = [
        [q(3), q(3), q(3), q(3)],
        [q(3), q(3), q(3), qr()],
        [q(0), q(0), q(0), q(0)],
        [q(0), q(0), q(0), qr()],
        [q(1), q(1), q(1), q(1)],
        [q(1), q(1), q(1), qr()],
        [q(2), q(1), q(0), q(1)],
        [q(3), q(3), q(3), qr()],
      ];
      break;
    case 2:
      // 16 bars combining quarter & half notes
      rawBars = [
        [q(3), q(7), q(8), q(3)],
        [h(7), h(9)],
        [q(0), q(3), q(7), q(0)],
        [h(3), h(8)],
        [q(1), q(0), q(3), q(1)],
        [h(0), h(7)],
        [q(2), q(1), q(0), q(2)],
        [h(1), h(3)],
        [q(2), q(1), q(0), q(1)],
        [h(2), h(0)],
        [q(6), q(2), q(1), q(2)],
        [h(6), h(1)],
        [q(2), q(1), q(0), q(3)],
        [h(7), h(8)],
        [q(9), q(8), q(7), q(3)],
        [h(7), hr()],
      ];
      break;
    case 3:
      // Introduce A5 (index 11)
      rawBars = [
        [h(7), h(8)],
        [h(9), h(10)],
        [w(11)],
        [h(10), hr()],
        [w(11)],
        [h(10), h(9)],
        [h(8), h(7)],
        [h(3), hr()],
      ];
      break;
    case 4:
      // 12 bars alternating quarter + quarter rest
      rawBars = [
        [q(8), qr(), q(8), qr()],
        [h(8), hr()],
        [q(7), q(3), q(0), q(7)],
        [h(3), hr()],
        [q(8), qr(), q(8), qr()],
        [h(8), hr()],
        [q(9), q(8), q(7), q(9)],
        [h(8), hr()],
        [q(10), qr(), q(10), qr()],
        [h(11), hr()],
        [q(10), q(9), q(8), q(7)],
        [h(3), hr()],
      ];
      break;
    case 5:
      // 16 bars: 3 quarters + 1 quarter rest
      rawBars = [
        [q(3), q(8), q(3), qr()],
        [q(7), q(9), q(7), qr()],
        [q(8), q(10), q(8), qr()],
        [q(9), q(11), q(9), qr()],
        [q(10), q(8), q(3), qr()],
        [q(9), q(7), q(0), qr()],
        [q(8), q(3), q(1), qr()],
        [q(7), q(0), q(2), qr()],
        [q(2), q(1), q(0), q(3)],
        [q(7), q(8), q(9), qr()],
        [q(8), q(10), q(9), qr()],
        [q(10), q(8), q(3), qr()],
        [q(9), q(7), q(0), qr()],
        [q(2), q(3), q(8), qr()],
        [q(2), q(0), q(7), qr()],
        [q(3), q(8), q(3), qr()],
      ];
      break;
    case 6:
      // 8 bars running quarters & halves
      rawBars = [
        [q(3), q(7), q(8), q(9)],
        [h(8), h(10)],
        [q(11), q(10), q(9), q(8)],
        [q(9), q(7), q(0), q(2)],
        [q(3), q(7), q(8), q(9)],
        [q(8), q(10), q(9), q(11)],
        [q(10), q(9), q(8), q(7)],
        [w(3)],
      ];
      break;
    default: {
      let s = seed >>> 0;
      const rand = () => {
        s = (s * 1664525 + 1013904223) >>> 0;
        return s / 4294967296;
      };
      const pickPool = [2, 1, 0, 3, 7, 8, 9, 10, 11];
      const p = () => pickPool[Math.floor(rand() * pickPool.length)];
      for (let m = 0; m < 7; m++) {
        const roll = rand();
        if (roll < 0.4) {
          rawBars.push([q(p()), q(p()), q(p()), qr()]);
        } else if (roll < 0.7) {
          rawBars.push([q(p()), qr(), q(p()), qr()]);
        } else {
          rawBars.push([q(p()), q(p()), q(p()), q(p())]);
        }
      }
      rawBars.push([h(3), hr()]);
      break;
    }
  }

  const measures: GeneratedMeasure[] = rawBars.map((notes, index) => ({
    index,
    notes,
  }));

  const stepInfo = LESSONS[3].steps.find((s) => s.step === step) ?? LESSONS[3].steps[0];
  const topNote = pool[11];

  return {
    id: `lesson5-${instrumentId}-step${step}-${seed}`,
    title: `${stepInfo.label}: Semínimas e Pausas`,
    subtitle: stepInfo.focus,
    pedagogicalTip:
      'Mantenha o pulso firme nas semínimas (1 tempo cada) e conte com precisão as pausas de 1 tempo.',
    module: 'rhythm',
    level: 'elementary',
    instrument,
    keySignature: config.keySignature,
    timeSignature: '4/4',
    recommendedBpm: 80,
    measures,
    totalBeats: measures.length * 4,
    tonicConcertMidi: pool[3].writtenMidi + t,
    lessonProblems: [
      { label: 'Figuras', value: 'Semínima (1 tempo) e Pausa de Semínima (1 tempo)' },
      { label: 'Nota Nova', value: topNote.ptName },
      { label: 'Compasso', value: '4/4 (Quaternário)' },
    ],
  };
}

function generateLesson6(
  instrumentId: InstrumentId,
  step: number,
  seed: number
): Exercise {
  const instrument = INSTRUMENTS[instrumentId];
  const t = instrument.transposeSemitones;
  const isBass = instrument.clef === 'bass';

  // F Major scale [E4, F4, G4, A4, Bb4, C5, D5, E5, F5] (shifted down 2 octaves for bass clef)
  const octShift = isBass ? -24 : 0;
  const octBase = isBass ? 2 : 4;
  const octHigh = isBass ? 3 : 5;

  const fScale: LessonNoteDef[] = [
    { vexKey: `e/${octBase}`, writtenMidi: 64 + octShift, ptName: 'Mi' }, // 0: E4
    { vexKey: `f/${octBase}`, writtenMidi: 65 + octShift, ptName: 'Fá' }, // 1: F4
    { vexKey: `g/${octBase}`, writtenMidi: 67 + octShift, ptName: 'Sol' }, // 2: G4
    { vexKey: `a/${octBase}`, writtenMidi: 69 + octShift, ptName: 'Lá' }, // 3: A4
    { vexKey: `b/${octBase}`, writtenMidi: 70 + octShift, ptName: 'Sib' }, // 4: Bb4 (from key sig)
    { vexKey: `c/${octHigh}`, writtenMidi: 72 + octShift, ptName: 'Dó' }, // 5: C5
    { vexKey: `d/${octHigh}`, writtenMidi: 74 + octShift, ptName: 'Ré' }, // 6: D5
    { vexKey: `e/${octHigh}`, writtenMidi: 76 + octShift, ptName: 'Mi5' }, // 7: E5
    { vexKey: `f/${octHigh}`, writtenMidi: 77 + octShift, ptName: 'Fá5' }, // 8: F5
  ];

  const w = (idx: number) => makeLessonNote(fScale[idx], 'w', 4, t);
  const h = (idx: number) => makeLessonNote(fScale[idx], 'h', 2, t);
  const q = (idx: number) => makeLessonNote(fScale[idx], 'q', 1, t);

  let rawBars: GeneratedNote[][] = [];
  let timeSignature: '4/4' | '2/4' = '4/4';

  switch (step) {
    case 1:
      // F major ascending whole notes
      rawBars = [[w(1)], [w(2)], [w(3)], [w(4)], [w(5)], [w(6)], [w(7)], [w(8)]];
      break;
    case 2:
      // Ascending & descending in half notes
      rawBars = [
        [h(1), h(2)],
        [h(3), h(4)],
        [h(5), h(6)],
        [h(7), h(8)],
        [h(8), h(7)],
        [h(6), h(5)],
        [h(4), h(3)],
        [h(2), h(1)],
      ];
      break;
    case 3:
      rawBars = [
        [h(1), h(3)],
        [h(2), h(4)],
        [q(3), q(5), q(4), q(2)],
        [w(1)],
        [q(3), q(4), q(5), q(6)],
        [q(3), q(4), q(5), q(6)],
        [q(3), q(4), q(5), q(6)],
        [w(5)],
      ];
      break;
    case 4:
      rawBars = [
        [h(1), h(5)],
        [h(6), h(5)],
        [q(3), q(4), q(5), q(6)],
        [w(5)],
        [q(3), q(5), q(4), q(6)],
        [q(3), q(5), q(4), q(6)],
        [q(3), q(5), q(4), q(6)],
        [w(5)],
      ];
      break;
    case 5:
      rawBars = [
        [q(1), q(2), h(3)],
        [q(2), q(3), h(4)],
        [q(3), q(4), h(5)],
        [q(4), q(5), h(6)],
        [q(5), q(6), h(7)],
        [q(6), q(7), h(8)],
        [q(8), q(7), q(6), q(5)],
        [q(4), q(3), h(2)],
        [q(7), q(6), h(5)],
        [q(6), q(5), h(4)],
        [q(5), q(4), h(3)],
        [q(4), q(3), h(2)],
        [q(3), q(2), h(1)],
        [q(2), q(1), h(0)],
        [q(1), q(2), q(3), q(4)],
        [q(5), q(6), h(8)],
      ];
      break;
    case 6:
      rawBars = [
        [h(1), q(2), q(3)],
        [h(2), q(4), q(3)],
        [h(2), q(1), q(2)],
        [h(3), h(5)],
        [h(4), q(5), q(6)],
        [h(5), q(4), q(3)],
        [h(2), q(3), q(4)],
        [w(3)],
        [h(1), q(2), q(3)],
        [h(2), q(3), q(4)],
        [h(3), q(4), q(5)],
        [h(4), h(6)],
        [h(5), q(6), q(7)],
        [h(6), q(5), q(4)],
        [h(3), h(2)],
        [w(1)],
      ];
      break;
    case 7:
      timeSignature = '2/4';
      rawBars = [
        [q(1), q(3)],
        [q(2), q(4)],
        [q(3), q(5)],
        [q(4), q(6)],
        [q(5), q(3)],
        [q(6), q(4)],
        [q(7), q(5)],
        [h(8)],
        [q(8), q(6)],
        [q(7), q(5)],
        [q(6), q(4)],
        [q(5), q(3)],
        [q(4), q(2)],
        [q(3), q(1)],
        [q(2), q(0)],
        [h(1)],
      ];
      break;
    case 8:
      // Duet - Lightly Row (Voice 1)
      rawBars = [
        [q(5), q(3), h(3)],
        [q(4), q(2), h(2)],
        [q(1), q(2), q(3), q(4)],
        [q(5), q(5), h(5)],
        [q(5), q(3), h(3)],
        [q(4), q(2), h(2)],
        [q(1), q(3), q(5), q(5)],
        [w(1)],
        [q(2), q(2), q(2), q(2)],
        [q(2), q(3), h(4)],
        [q(3), q(3), q(3), q(3)],
        [q(3), q(4), h(5)],
        [q(5), q(3), h(3)],
        [q(4), q(2), h(2)],
        [q(1), q(3), q(5), q(5)],
        [w(1)],
      ];
      break;
    default: {
      let s = seed >>> 0;
      const rand = () => {
        s = (s * 1664525 + 1013904223) >>> 0;
        return s / 4294967296;
      };
      const pickPool = [1, 2, 3, 4, 5, 6, 7, 8];
      const p = () => pickPool[Math.floor(rand() * pickPool.length)];
      for (let m = 0; m < 7; m++) {
        const roll = rand();
        if (roll < 0.35) {
          rawBars.push([q(p()), q(p()), h(p())]);
        } else if (roll < 0.7) {
          rawBars.push([h(p()), q(p()), q(p())]);
        } else {
          rawBars.push([q(p()), q(p()), q(p()), q(p())]);
        }
      }
      rawBars.push([w(1)]);
      break;
    }
  }

  const measures: GeneratedMeasure[] = rawBars.map((notes, index) => ({
    index,
    notes,
  }));

  const stepInfo = LESSONS[5].steps.find((s) => s.step === step) ?? LESSONS[5].steps[0];
  const beatsPerBar = timeSignature === '2/4' ? 2 : 4;

  return {
    id: `lesson6-${instrumentId}-step${step}-${seed}`,
    title: `${stepInfo.label}: Fá Maior (1 Bemol)`,
    subtitle: stepInfo.focus,
    pedagogicalTip:
      'Atenção à armadura de clave: todo Si nesta tonalidade é bemol (Sib).',
    module: 'scales',
    level: 'elementary',
    instrument,
    keySignature: 'F',
    timeSignature,
    recommendedBpm: timeSignature === '2/4' ? 84 : 78,
    measures,
    totalBeats: measures.length * beatsPerBar,
    tonicConcertMidi: fScale[1].writtenMidi + t,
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

function generateLesson7(
  instrumentId: InstrumentId,
  step: number,
  seed: number
): Exercise {
  const instrument = INSTRUMENTS[instrumentId];
  const t = instrument.transposeSemitones;
  const isBass = instrument.clef === 'bass';
  const clef = instrument.clef;

  const octShift = isBass ? -24 : 0;
  const octBase = isBass ? 2 : 4;
  const octHigh = isBass ? 3 : 5;

  const fScale: LessonNoteDef[] = [
    { vexKey: `f/${octBase}`, writtenMidi: 65 + octShift, ptName: 'Fá' }, // 0: F4
    { vexKey: `g/${octBase}`, writtenMidi: 67 + octShift, ptName: 'Sol' }, // 1: G4
    { vexKey: `a/${octBase}`, writtenMidi: 69 + octShift, ptName: 'Lá' }, // 2: A4
    { vexKey: `b/${octBase}`, writtenMidi: 70 + octShift, ptName: 'Sib' }, // 3: Bb4
    { vexKey: `c/${octHigh}`, writtenMidi: 72 + octShift, ptName: 'Dó' }, // 4: C5
    { vexKey: `d/${octHigh}`, writtenMidi: 74 + octShift, ptName: 'Ré' }, // 5: D5
    { vexKey: `e/${octHigh}`, writtenMidi: 76 + octShift, ptName: 'Mi5' }, // 6: E5
    { vexKey: `f/${octHigh}`, writtenMidi: 77 + octShift, ptName: 'Fá5' }, // 7: F5
    { vexKey: `b/${octBase}`, writtenMidi: 71 + octShift, ptName: 'Si♮', accidental: 'n' }, // 8: B natural
  ];

  const w = (idx: number, extra?: Partial<GeneratedNote>) => ({
    ...makeLessonNote(fScale[idx], 'w', 4, t),
    ...extra,
  });
  const hd = (idx: number) => makeLessonNote(fScale[idx], 'hd', 3, t);
  const h = (idx: number, extra?: Partial<GeneratedNote>) => ({
    ...makeLessonNote(fScale[idx], 'h', 2, t),
    ...extra,
  });
  const q = (idx: number, extra?: Partial<GeneratedNote>) => ({
    ...makeLessonNote(fScale[idx], 'q', 1, t),
    ...extra,
  });
  const hr = () => makeLessonRest(clef, 'h', 2);
  const qr = () => makeLessonRest(clef, 'q', 1);

  let rawBars: GeneratedNote[][] = [];

  switch (step) {
    case 1:
      // The Tie across barlines (16 bars)
      rawBars = [
        [w(0, { tieToNextBar: true })],
        [q(0, { tieFromPrevBar: true }), qr(), hr()],
        [w(1, { tieToNextBar: true })],
        [q(1, { tieFromPrevBar: true }), qr(), hr()],
        [w(2, { tieToNextBar: true })],
        [q(2, { tieFromPrevBar: true }), qr(), hr()],
        [w(3, { tieToNextBar: true })],
        [q(3, { tieFromPrevBar: true }), qr(), hr()],
        [w(4, { tieToNextBar: true })],
        [q(4, { tieFromPrevBar: true }), q(1), q(2), q(3)],
        [w(4, { tieToNextBar: true })],
        [q(4, { tieFromPrevBar: true }), qr(), hr()],
        [w(5, { tieToNextBar: true })],
        [q(5, { tieFromPrevBar: true }), q(4), q(5), q(6)],
        [w(7, { tieToNextBar: true })],
        [q(7, { tieFromPrevBar: true }), qr(), hr()],
      ];
      break;
    case 2:
      // Ties within measures (h tied to q + q)
      rawBars = [
        [h(5, { slurStart: true }), q(5, { slurEnd: true }), q(5)],
        [h(4, { slurStart: true }), q(4, { slurEnd: true }), q(4)],
        [q(3), q(2), q(1), q(0)],
        [h(1, { slurStart: true }), q(1, { slurEnd: true }), qr()],
        [h(1, { slurStart: true }), q(1, { slurEnd: true }), q(1)],
        [h(2, { slurStart: true }), q(2, { slurEnd: true }), q(2)],
        [q(3), q(4), q(5), q(6)],
        [h(7, { slurStart: true }), q(7, { slurEnd: true }), qr()],
      ];
      break;
    case 3:
      // Dotted half notes (same melody as Ex. 2)
      rawBars = [
        [hd(5), q(5)],
        [hd(4), q(4)],
        [q(3), q(2), q(1), q(0)],
        [hd(1), qr()],
        [hd(1), q(1)],
        [hd(2), q(2)],
        [q(3), q(4), q(5), q(6)],
        [hd(7), qr()],
      ];
      break;
    case 4:
      // 16 bars scale in dotted halves + quarters
      rawBars = [
        [hd(0), q(1)],
        [hd(2), q(0)],
        [hd(1), q(2)],
        [hd(3), qr()],
        [hd(1), q(2)],
        [hd(3), q(1)],
        [hd(2), q(3)],
        [hd(4), qr()],
        [hd(5), q(4)],
        [hd(3), q(4)],
        [hd(2), q(1)],
        [hd(0), qr()],
        [hd(1), q(2)],
        [hd(3), q(4)],
        [hd(5), q(6)],
        [hd(7), qr()],
      ];
      break;
    case 5:
      // 16 bars melodic study with dotted halves
      rawBars = [
        [hd(2), q(3)],
        [q(4), q(2), q(3), q(1)],
        [hd(0), q(1)],
        [h(2), h(1)],
        [hd(0), q(1)],
        [q(2), q(0), q(1), q(3)],
        [hd(2), q(1)],
        [hd(2), qr()],
        [hd(0), q(1)],
        [hd(2), q(3)],
        [q(4), q(3), q(2), q(1)],
        [h(0), h(1)],
        [q(2), q(3), q(4), q(5)],
        [hd(1), q(2)],
        [q(0), q(3), q(2), q(1)],
        [hd(0), qr()],
      ];
      break;
    case 6:
      // Duet (Voice 1) with B natural accidental in bar 5
      rawBars = [
        [h(0), q(4), q(4)],
        [hd(2), q(2)],
        [h(3), q(4), q(3)],
        [h(2), h(2)],
        [h(1), q(8), q(8)],
        [h(4), qr(), q(4)],
        [h(5), q(4), q(3)],
        [hd(2), qr()],
        [qr(), q(4), q(4), q(4)],
        [h(5), h(5)],
        [qr(), q(3), q(3), q(3)],
        [h(4), h(4)],
        [qr(), q(2), q(3), q(4)],
        [h(5), h(4)],
        [q(7), q(6), q(5), q(6)],
        [h(7, { slurStart: true }), q(7, { slurEnd: true }), qr()],
      ];
      break;
    default: {
      let s = seed >>> 0;
      const rand = () => {
        s = (s * 1664525 + 1013904223) >>> 0;
        return s / 4294967296;
      };
      const pickPool = [0, 1, 2, 3, 4, 5, 6, 7];
      const p = () => pickPool[Math.floor(rand() * pickPool.length)];
      for (let m = 0; m < 7; m++) {
        const roll = rand();
        if (roll < 0.5) {
          rawBars.push([hd(p()), q(p())]);
        } else if (roll < 0.8) {
          rawBars.push([hd(p()), qr()]);
        } else {
          rawBars.push([q(p()), q(p()), q(p()), q(p())]);
        }
      }
      rawBars.push([hd(0), qr()]);
      break;
    }
  }

  const measures: GeneratedMeasure[] = rawBars.map((notes, index) => ({
    index,
    notes,
  }));

  const stepInfo = LESSONS[6].steps.find((s) => s.step === step) ?? LESSONS[6].steps[0];

  return {
    id: `lesson7-${instrumentId}-step${step}-${seed}`,
    title: `${stepInfo.label}: Ligadura e Mínima Pontuada`,
    subtitle: stepInfo.focus,
    pedagogicalTip:
      'Sustente a nota ligada somando os valores sem reatacar. Na mínima pontuada, conte 3 tempos completos.',
    module: 'rhythm',
    level: 'elementary',
    instrument,
    keySignature: 'F',
    timeSignature: '4/4',
    recommendedBpm: 76,
    measures,
    totalBeats: measures.length * 4,
    tonicConcertMidi: fScale[0].writtenMidi + t,
  };
}

function generateLesson8(
  instrumentId: InstrumentId,
  step: number,
  seed: number
): Exercise {
  const instrument = INSTRUMENTS[instrumentId];
  const t = instrument.transposeSemitones;
  const isBass = instrument.clef === 'bass';
  const clef = instrument.clef;

  const octShift = isBass ? -24 : 0;
  const octBase = isBass ? 2 : 4;
  const octHigh = isBass ? 3 : 5;

  const fScale: LessonNoteDef[] = [
    { vexKey: `f/${octBase}`, writtenMidi: 65 + octShift, ptName: 'Fá' }, // 0: F4
    { vexKey: `g/${octBase}`, writtenMidi: 67 + octShift, ptName: 'Sol' }, // 1: G4
    { vexKey: `a/${octBase}`, writtenMidi: 69 + octShift, ptName: 'Lá' }, // 2: A4
    { vexKey: `b/${octBase}`, writtenMidi: 70 + octShift, ptName: 'Sib' }, // 3: Bb4
    { vexKey: `c/${octHigh}`, writtenMidi: 72 + octShift, ptName: 'Dó' }, // 4: C5
    { vexKey: `d/${octHigh}`, writtenMidi: 74 + octShift, ptName: 'Ré' }, // 5: D5
    { vexKey: `e/${octHigh}`, writtenMidi: 76 + octShift, ptName: 'Mi5' }, // 6: E5
    { vexKey: `f/${octHigh}`, writtenMidi: 77 + octShift, ptName: 'Fá5' }, // 7: F5
    { vexKey: `g/${octHigh}`, writtenMidi: 79 + octShift, ptName: 'Sol5' }, // 8: G5
    { vexKey: `a/${octHigh}`, writtenMidi: 81 + octShift, ptName: 'Lá5' }, // 9: A5
    { vexKey: `b/${octBase}`, writtenMidi: 71 + octShift, ptName: 'Si♮', accidental: 'n' }, // 10: B natural
  ];

  const hd = (idx: number, extra?: Partial<GeneratedNote>) => ({
    ...makeLessonNote(fScale[idx], 'hd', 3, t),
    ...extra,
  });
  const h = (idx: number) => makeLessonNote(fScale[idx], 'h', 2, t);
  const q = (idx: number, extra?: Partial<GeneratedNote>) => ({
    ...makeLessonNote(fScale[idx], 'q', 1, t),
    ...extra,
  });
  const qr = () => makeLessonRest(clef, 'q', 1);

  let rawBars: GeneratedNote[][] = [];

  switch (step) {
    case 1:
      // 16 bars in 3/4 dotted halves with tie across barlines
      rawBars = [
        [hd(0)],
        [hd(1)],
        [hd(2)],
        [hd(3)],
        [hd(4)],
        [hd(5)],
        [hd(7, { tieToNextBar: true })],
        [q(7, { tieFromPrevBar: true }), qr(), qr()],
        [hd(7)],
        [hd(6)],
        [hd(5)],
        [hd(4)],
        [hd(3)],
        [hd(1)],
        [hd(4, { tieToNextBar: true })],
        [q(4, { tieFromPrevBar: true }), qr(), qr()],
      ];
      break;
    case 2:
      // 16 bars waltz rhythm
      rawBars = [
        [h(0), q(1)],
        [h(2), q(3)],
        [q(4), q(3), q(2)],
        [q(1), qr(), qr()],
        [h(1), q(2)],
        [h(3), q(4)],
        [q(5), q(4), q(3)],
        [q(4), qr(), qr()],
        [h(7), q(9)],
        [h(8), q(6)],
        [q(7), q(8), q(6)],
        [q(5), qr(), qr()],
        [h(3), q(4)],
        [h(5), q(2)],
        [q(1), q(0), q(1)],
        [q(0), qr(), qr()],
      ];
      break;
    case 3:
      // 16 bars: 3 quarters + quarter with 2 rests
      rawBars = [
        [q(0), q(1), q(2)],
        [q(1), qr(), qr()],
        [q(1), q(2), q(3)],
        [q(2), qr(), qr()],
        [q(2), q(3), q(4)],
        [q(3), qr(), qr()],
        [q(3), q(4), q(5)],
        [q(4), qr(), qr()],
        [q(4), q(5), q(6)],
        [q(5), qr(), qr()],
        [q(5), q(6), q(7)],
        [q(6), qr(), qr()],
        [q(7), q(8), q(9)],
        [q(8), qr(), qr()],
        [q(8), q(6), q(4)],
        [q(0), qr(), qr()],
      ];
      break;
    case 4:
      // Duet - German Waltz (Voice 1, 16 bars A + B)
      rawBars = [
        [hd(4)],
        [hd(4)],
        [q(3), q(4), q(3)],
        [h(5), q(4)],
        [hd(2)],
        [hd(2)],
        [q(1), q(5), q(4)],
        [hd(2)],
        [hd(4)],
        [hd(4)],
        [q(3), q(4), q(3)],
        [h(5), q(4)],
        [q(2), q(3), q(4)],
        [q(7), q(6), q(1)],
        [hd(0, { tieToNextBar: true })],
        [q(0, { tieFromPrevBar: true }), qr(), qr()],
      ];
      break;
    case 5:
      // 16 bars arpeggios & scales with B natural
      rawBars = [
        [q(0), q(2), q(4)],
        [q(7), q(5), q(3)],
        [q(4), q(2), q(0)],
        [q(1), q(2), q(0)],
        [q(1), q(3), q(5)],
        [q(7), q(5), q(3)],
        [q(1), q(10), q(5)],
        [q(4), qr(), qr()],
        [q(5), q(4), q(3)],
        [q(4), q(3), q(2)],
        [q(3), q(2), q(1)],
        [q(2), q(1), q(0)],
        [q(1), q(2), q(3)],
        [q(4), q(2), q(0)],
        [q(1), q(2), q(1)],
        [q(0), qr(), qr()],
      ];
      break;
    default: {
      let s = seed >>> 0;
      const rand = () => {
        s = (s * 1664525 + 1013904223) >>> 0;
        return s / 4294967296;
      };
      const pickPool = [0, 1, 2, 3, 4, 5, 6, 7];
      const p = () => pickPool[Math.floor(rand() * pickPool.length)];
      for (let m = 0; m < 7; m++) {
        const roll = rand();
        if (roll < 0.3) {
          rawBars.push([hd(p())]);
        } else if (roll < 0.65) {
          rawBars.push([h(p()), q(p())]);
        } else {
          rawBars.push([q(p()), q(p()), q(p())]);
        }
      }
      rawBars.push([q(0), qr(), qr()]);
      break;
    }
  }

  const measures: GeneratedMeasure[] = rawBars.map((notes, index) => ({
    index,
    notes,
  }));

  const stepInfo = LESSONS[7].steps.find((s) => s.step === step) ?? LESSONS[7].steps[0];

  return {
    id: `lesson8-${instrumentId}-step${step}-${seed}`,
    title: `${stepInfo.label}: Compasso 3/4`,
    subtitle: stepInfo.focus,
    pedagogicalTip:
      'Sinta o pulso ternário (1-2-3, 1-2-3), acentuando levemente o primeiro tempo de cada compasso.',
    module: 'rhythm',
    level: 'elementary',
    instrument,
    keySignature: 'F',
    timeSignature: '3/4',
    recommendedBpm: 92,
    measures,
    totalBeats: measures.length * 3,
    tonicConcertMidi: fScale[0].writtenMidi + t,
  };
}

function generateLesson9(
  instrumentId: InstrumentId,
  step: number,
  seed: number
): Exercise {
  const instrument = INSTRUMENTS[instrumentId];
  const t = instrument.transposeSemitones;
  const isBass = instrument.clef === 'bass';
  const clef = instrument.clef;

  const octShift = isBass ? -24 : 0;
  const octBase = isBass ? 2 : 4;
  const octHigh = isBass ? 3 : 5;

  const fScale: LessonNoteDef[] = [
    { vexKey: `d/${octBase}`, writtenMidi: 62 + octShift, ptName: 'Ré' }, // 0: D4 (new low!)
    { vexKey: `e/${octBase}`, writtenMidi: 64 + octShift, ptName: 'Mi' }, // 1: E4
    { vexKey: `f/${octBase}`, writtenMidi: 65 + octShift, ptName: 'Fá' }, // 2: F4
    { vexKey: `g/${octBase}`, writtenMidi: 67 + octShift, ptName: 'Sol' }, // 3: G4
    { vexKey: `a/${octBase}`, writtenMidi: 69 + octShift, ptName: 'Lá' }, // 4: A4
    { vexKey: `b/${octBase}`, writtenMidi: 70 + octShift, ptName: 'Sib' }, // 5: Bb4
    { vexKey: `c/${octHigh}`, writtenMidi: 72 + octShift, ptName: 'Dó' }, // 6: C5
    { vexKey: `d/${octHigh}`, writtenMidi: 74 + octShift, ptName: 'Ré5' }, // 7: D5
    { vexKey: `e/${octHigh}`, writtenMidi: 76 + octShift, ptName: 'Mi5' }, // 8: E5
    { vexKey: `f/${octHigh}`, writtenMidi: 77 + octShift, ptName: 'Fá5' }, // 9: F5
    { vexKey: `b/${octBase}`, writtenMidi: 71 + octShift, ptName: 'Si♮', accidental: 'n' }, // 10: B natural
  ];

  const hd = (idx: number) => makeLessonNote(fScale[idx], 'hd', 3, t);
  const h = (idx: number, extra?: Partial<GeneratedNote>) => ({
    ...makeLessonNote(fScale[idx], 'h', 2, t),
    ...extra,
  });
  const q = (idx: number, extra?: Partial<GeneratedNote>) => ({
    ...makeLessonNote(fScale[idx], 'q', 1, t),
    ...extra,
  });
  const e = (idx: number) => makeLessonNote(fScale[idx], '8', 0.5, t);
  const qr = () => makeLessonRest(clef, 'q', 1);

  let rawBars: GeneratedNote[][] = [];
  let timeSignature: '4/4' | '3/4' = '4/4';

  switch (step) {
    case 1:
      // Patterns a through i on C5 (index 6)
      rawBars = [
        [q(6), e(6), e(6), q(6), q(6)], [hd(6), qr()], // a
        [q(6), q(6), q(6), e(6), e(6)], [hd(6), qr()], // b
        [q(6), q(6), e(6), e(6), q(6)], [hd(6), qr()], // c
        [e(6), e(6), e(6), e(6), q(6), q(6)], [hd(6), qr()], // d
        [q(6), e(6), e(6), q(6), e(6), e(6)], [hd(6), qr()], // e
        [q(6), e(6), e(6), e(6), e(6), e(6), e(6)], [hd(6), qr()], // f
        [q(6), q(6), e(6), e(6), e(6), e(6)], [hd(6), qr()], // g
        [q(6), qr(), e(6), e(6), e(6), e(6)], [hd(6), qr()], // h
        [qr(), e(6), e(6), q(6), q(6)], [hd(6), qr()], // i
      ];
      break;
    case 2:
      rawBars = [
        [q(2), e(3), e(3), q(3), q(3)],
        [h(4), h(4)],
        [q(3), e(4), e(4), q(4), q(4)],
        [h(5), h(5)],
        [q(4), e(5), e(5), q(5), q(5)],
        [h(6), h(6)],
        [q(7), e(6), e(6), q(5), q(4)],
        [h(9), h(2)],
        [q(3), e(4), e(4), q(5), q(3)],
        [q(4), e(5), e(5), q(6), q(4)],
        [q(5), e(6), e(6), q(7), q(5)],
        [q(6), e(7), e(7), q(8), q(9)],
        [q(8), e(7), e(7), q(6), q(5)],
        [q(7), e(6), e(6), q(5), q(4)],
        [q(6), e(5), e(5), q(4), q(3)],
        [h(2, { slurStart: true }), q(2, { slurEnd: true }), qr()],
      ];
      break;
    case 3:
      // Duet - Blue Bells of Scotland (Voice 1)
      rawBars = [
        [qr(), qr(), qr(), q(6)],
        [h(9), q(8), q(7)],
        [h(6), q(7), e(8), e(9)],
        [q(4), q(4), q(3), q(5)],
        [hd(4), q(6)],
        [h(9), q(8), q(7)],
        [h(6), q(7), e(8), e(9)],
        [q(4), q(4), q(3), q(5)],
        [hd(2), q(6)],
        [q(4), q(2), q(4), q(6)],
        [h(9), q(7), e(8), e(9)],
        [q(6), q(4), q(10), q(3)],
        [h(6), qr(), q(6)],
        [h(9), q(8), q(7)],
        [h(6), q(7), e(8), e(9)],
        [q(4), q(4), q(3), q(5)],
        [h(2, { slurStart: true }), q(2, { slurEnd: true }), qr()],
      ];
      break;
    case 4:
      // 3/4 introducing low D4 (index 0)
      timeSignature = '3/4';
      rawBars = [
        [hd(2)],
        [hd(1)],
        [hd(0)],
        [hd(1)],
        [h(2), q(3)],
        [h(2), q(3)],
        [q(4), q(5), q(6)],
        [q(9), qr(), qr()],
      ];
      break;
    case 5:
      // 12 bars running eighth-note patterns
      rawBars = [
        [q(2), e(3), e(4), q(5), e(6), e(7)],
        [e(6), e(5), q(4), q(3), q(2)],
        [q(3), e(4), e(5), q(6), e(7), e(8)],
        [e(7), e(6), q(5), q(4), q(3)],
        [q(4), e(5), e(6), q(7), e(8), e(9)],
        [e(8), e(7), q(6), q(5), q(4)],
        [q(9), e(8), e(7), q(6), e(5), e(4)],
        [e(5), e(4), q(3), q(2), q(1)],
        [q(2), e(3), e(4), q(5), e(4), e(3)],
        [q(4), e(5), e(6), q(7), e(6), e(5)],
        [q(6), e(5), e(4), q(3), e(4), e(5)],
        [hd(2), qr()],
      ];
      break;
    default: {
      let s = seed >>> 0;
      const rand = () => {
        s = (s * 1664525 + 1013904223) >>> 0;
        return s / 4294967296;
      };
      const pickPool = [2, 3, 4, 5, 6, 7, 8, 9];
      const p = () => pickPool[Math.floor(rand() * pickPool.length)];
      for (let m = 0; m < 7; m++) {
        const roll = rand();
        if (roll < 0.35) {
          rawBars.push([q(p()), e(p()), e(p()), q(p()), q(p())]);
        } else if (roll < 0.7) {
          rawBars.push([q(p()), q(p()), e(p()), e(p()), q(p())]);
        } else {
          rawBars.push([q(p()), e(p()), e(p()), q(p()), e(p()), e(p())]);
        }
      }
      rawBars.push([hd(2), qr()]);
      break;
    }
  }

  const measures: GeneratedMeasure[] = rawBars.map((notes, index) => ({
    index,
    notes,
  }));

  const stepInfo = LESSONS[8].steps.find((s) => s.step === step) ?? LESSONS[8].steps[0];
  const beatsPerBar = timeSignature === '3/4' ? 3 : 4;

  return {
    id: `lesson9-${instrumentId}-step${step}-${seed}`,
    title: `${stepInfo.label}: Colcheias`,
    subtitle: stepInfo.focus,
    pedagogicalTip:
      'Divida o pulso igualmente ao meio nas colcheias ("1 e 2 e 3 e 4 e") mantendo o fluxo de ar contínuo.',
    module: 'rhythm',
    level: 'intermediate',
    instrument,
    keySignature: 'F',
    timeSignature,
    recommendedBpm: timeSignature === '3/4' ? 84 : 76,
    measures,
    totalBeats: measures.length * beatsPerBar,
    tonicConcertMidi: fScale[2].writtenMidi + t,
  };
}

function generateLesson10(
  instrumentId: InstrumentId,
  step: number,
  seed: number
): Exercise {
  const instrument = INSTRUMENTS[instrumentId];
  const t = instrument.transposeSemitones;
  const isBass = instrument.clef === 'bass';
  const clef = instrument.clef;

  const octShift = isBass ? -24 : 0;
  const octBase = isBass ? 2 : 4;
  const octHigh = isBass ? 3 : 5;

  const fScale: LessonNoteDef[] = [
    { vexKey: `f/${octBase}`, writtenMidi: 65 + octShift, ptName: 'Fá' }, // 0: F4
    { vexKey: `g/${octBase}`, writtenMidi: 67 + octShift, ptName: 'Sol' }, // 1: G4
    { vexKey: `a/${octBase}`, writtenMidi: 69 + octShift, ptName: 'Lá' }, // 2: A4
    { vexKey: `b/${octBase}`, writtenMidi: 70 + octShift, ptName: 'Sib' }, // 3: Bb4
    { vexKey: `c/${octHigh}`, writtenMidi: 72 + octShift, ptName: 'Dó' }, // 4: C5
    { vexKey: `d/${octHigh}`, writtenMidi: 74 + octShift, ptName: 'Ré5' }, // 5: D5
    { vexKey: `e/${octHigh}`, writtenMidi: 76 + octShift, ptName: 'Mi5' }, // 6: E5
    { vexKey: `f/${octHigh}`, writtenMidi: 77 + octShift, ptName: 'Fá5' }, // 7: F5
    { vexKey: `b/${octBase}`, writtenMidi: 71 + octShift, ptName: 'Si♮', accidental: 'n' }, // 8: B natural
  ];

  const w = (idx: number, extra?: Partial<GeneratedNote>) => ({
    ...makeLessonNote(fScale[idx], 'w', 4, t),
    ...extra,
  });
  const hd = (idx: number) => makeLessonNote(fScale[idx], 'hd', 3, t);
  const h = (idx: number) => makeLessonNote(fScale[idx], 'h', 2, t);
  const q = (idx: number, extra?: Partial<GeneratedNote>) => ({
    ...makeLessonNote(fScale[idx], 'q', 1, t),
    ...extra,
  });
  const e = (idx: number) => makeLessonNote(fScale[idx], '8', 0.5, t);
  const qr = () => makeLessonRest(clef, 'q', 1);

  let rawBars: GeneratedNote[][] = [];
  let timeSignature: '4/4' | '3/4' | '2/4' = '2/4';

  switch (step) {
    case 1:
      // 32 bars in 2/4 with B natural
      timeSignature = '2/4';
      rawBars = [
        [q(0), q(0)], [h(1)], [e(2), e(1), e(2), e(3)], [q(1), q(1)],
        [e(2), e(3), e(4), e(5)], [h(4)], [e(5), e(4), e(3), e(2)], [h(1)],
        [q(1), q(2)], [h(3)], [e(2), e(3), e(4), e(5)], [h(4)],
        [q(4), q(5)], [q(4), q(3)], [e(2), e(1), e(8), e(4)], [h(4)],
        [q(4), q(2)], [h(1)], [e(0), e(1), e(2), e(3)], [h(4)],
        [q(3), q(1)], [h(0)], [e(1), e(2), e(3), e(4)], [h(5)],
        [q(5), q(4)], [h(3)], [e(2), e(3), e(4), e(3)], [q(2), q(1)],
        [e(0), e(1), e(2), e(3)], [e(4), e(5), e(6), e(7)], [q(6), q(5)], [h(7)],
      ];
      break;
    case 2:
      // 16 bars in 3/4
      timeSignature = '3/4';
      rawBars = [
        [q(2), q(3), q(4)], [q(5), q(4), q(3)], [e(2), e(3), q(4), q(5)], [h(6), qr()],
        [q(5), q(4), q(3)], [q(4), q(3), q(2)], [e(1), e(2), q(3), q(1)], [q(0), qr(), qr()],
        [q(2), q(3), q(4)], [q(5), q(4), q(3)], [e(2), e(3), q(4), q(5)], [h(6), qr()],
        [q(7), q(6), q(5)], [q(6), q(5), q(4)], [e(3), e(4), q(5), q(3)], [h(2), qr()],
      ];
      break;
    case 3:
      // Duet - Long Long Ago (Voice 1, 12 bars A + A' + B)
      timeSignature = '4/4';
      rawBars = [
        [q(0), e(0), e(1), q(2), e(2), e(3)],
        [q(4), e(5), e(4), h(2)],
        [q(4), e(3), e(2), h(1)],
        [q(3), e(2), e(1), h(0)],
        [q(0), e(0), e(1), q(2), e(2), e(3)],
        [q(4), e(5), e(4), h(2)],
        [q(4), e(3), e(2), q(1), e(2), e(1)],
        [hd(0), qr()],
        [q(4), e(3), e(2), q(1), e(0), e(1)],
        [q(2), e(3), e(4), h(2)],
        [q(4), e(3), e(2), q(1), e(0), e(1)],
        [q(2), e(4), e(3), h(2)],
      ];
      break;
    case 4:
      // Long sustained 8-beat tied whole notes
      timeSignature = '4/4';
      rawBars = [
        [w(4, { tieToNextBar: true })], [w(4, { tieFromPrevBar: true })],
        [w(1, { tieToNextBar: true })], [w(1, { tieFromPrevBar: true, breathAfter: true })],
        [w(0, { tieToNextBar: true })], [w(0, { tieFromPrevBar: true })],
        [w(5, { tieToNextBar: true })], [w(5, { tieFromPrevBar: true })],
        [w(6, { tieToNextBar: true })], [w(6, { tieFromPrevBar: true })],
        [w(0, { tieToNextBar: true })], [w(0, { tieFromPrevBar: true })],
        [w(3, { tieToNextBar: true })], [w(3, { tieFromPrevBar: true })],
        [w(2, { tieToNextBar: true })], [w(2, { tieFromPrevBar: true })],
      ];
      break;
    default: {
      timeSignature = '2/4';
      let s = seed >>> 0;
      const rand = () => {
        s = (s * 1664525 + 1013904223) >>> 0;
        return s / 4294967296;
      };
      const pickPool = [0, 1, 2, 3, 4, 5, 6, 7];
      const p = () => pickPool[Math.floor(rand() * pickPool.length)];
      for (let m = 0; m < 7; m++) {
        const roll = rand();
        if (roll < 0.45) {
          rawBars.push([e(p()), e(p()), e(p()), e(p())]);
        } else if (roll < 0.75) {
          rawBars.push([q(p()), e(p()), e(p())]);
        } else {
          rawBars.push([q(p()), q(p())]);
        }
      }
      rawBars.push([h(0)]);
      break;
    }
  }

  const measures: GeneratedMeasure[] = rawBars.map((notes, index) => ({
    index,
    notes,
  }));

  const stepInfo = LESSONS[9].steps.find((s) => s.step === step) ?? LESSONS[9].steps[0];
  const beatsPerBar = timeSignature === '2/4' ? 2 : timeSignature === '3/4' ? 3 : 4;

  return {
    id: `lesson10-${instrumentId}-step${step}-${seed}`,
    title: `${stepInfo.label}: Colcheias em ${timeSignature}`,
    subtitle: stepInfo.focus,
    pedagogicalTip:
      step === 4
        ? 'Sustente cada nota por 8 tempos completos com som estável e afinação constante.'
        : 'Mantenha a regularidade das colcheias e observe as mudanças de compasso (2/4, 3/4 e 4/4).',
    module: step === 4 ? 'long_tones' : 'rhythm',
    level: 'intermediate',
    instrument,
    keySignature: 'F',
    timeSignature,
    recommendedBpm: step === 4 ? 64 : 80,
    measures,
    totalBeats: measures.length * beatsPerBar,
    tonicConcertMidi: fScale[0].writtenMidi + t,
  };
}

function generateLesson11(
  instrumentId: InstrumentId,
  step: number,
  seed: number
): Exercise {
  const instrument = INSTRUMENTS[instrumentId];
  const t = instrument.transposeSemitones;
  const isBass = instrument.clef === 'bass';
  const clef = instrument.clef;

  const octShift = isBass ? -24 : 0;
  const octBase = isBass ? 2 : 4;
  const octHigh = isBass ? 3 : 5;

  const notes: LessonNoteDef[] = [
    { vexKey: `c/${octBase}`, writtenMidi: 60 + octShift, ptName: 'Dó4' }, // 0: C4
    { vexKey: `d/${octBase}`, writtenMidi: 62 + octShift, ptName: 'Ré4' }, // 1: D4
    { vexKey: `e/${octBase}`, writtenMidi: 64 + octShift, ptName: 'Mi4' }, // 2: E4
    { vexKey: `f/${octBase}`, writtenMidi: 65 + octShift, ptName: 'Fá4' }, // 3: F4
    { vexKey: `g/${octBase}`, writtenMidi: 67 + octShift, ptName: 'Sol4' }, // 4: G4
    { vexKey: `a/${octBase}`, writtenMidi: 69 + octShift, ptName: 'Lá4' }, // 5: A4
    { vexKey: `b/${octBase}`, writtenMidi: 71 + octShift, ptName: 'Si4' }, // 6: B4
    { vexKey: `c/${octHigh}`, writtenMidi: 72 + octShift, ptName: 'Dó5' }, // 7: C5
    { vexKey: `d/${octHigh}`, writtenMidi: 74 + octShift, ptName: 'Ré5' }, // 8: D5
    { vexKey: `e/${octHigh}`, writtenMidi: 76 + octShift, ptName: 'Mi5' }, // 9: E5
    { vexKey: `f/${octHigh}`, writtenMidi: 77 + octShift, ptName: 'Fá5' }, // 10: F5
    { vexKey: `g/${octHigh}`, writtenMidi: 79 + octShift, ptName: 'Sol5' }, // 11: G5
    { vexKey: `a/${octHigh}`, writtenMidi: 81 + octShift, ptName: 'Lá5' }, // 12: A5
    { vexKey: `b/${octBase}`, writtenMidi: 70 + octShift, ptName: 'Sib' }, // 13: Bb4 (in F key sig)
    { vexKey: `b/${octBase}`, writtenMidi: 71 + octShift, ptName: 'Si♮', accidental: 'n' }, // 14: B nat
    { vexKey: `b/${octBase}`, writtenMidi: 70 + octShift, ptName: 'Sib', accidental: 'b' }, // 15: Bb4 explicit
  ];

  const w = (idx: number) => makeLessonNote(notes[idx], 'w', 4, t);
  const hd = (idx: number) => makeLessonNote(notes[idx], 'hd', 3, t);
  const h = (idx: number) => makeLessonNote(notes[idx], 'h', 2, t);
  const q = (idx: number) => makeLessonNote(notes[idx], 'q', 1, t);
  const e = (idx: number) => makeLessonNote(notes[idx], '8', 0.5, t);
  const hr = () => makeLessonRest(clef, 'h', 2);
  const qr = () => makeLessonRest(clef, 'q', 1);

  let rawBars: GeneratedNote[][] = [];
  let keySignature: 'C' | 'F' = 'C';
  let timeSignature: '4/4' | '3/4' = '4/4';

  switch (step) {
    case 1:
      keySignature = 'F';
      rawBars = [
        [q(3), qr(), e(4), e(5), e(13), e(5)],
        [q(4), q(7), h(10)],
        [q(10), q(9), q(8), q(7)],
        [e(8), e(7), e(14), e(7), e(8), e(15), e(5), e(4)],
        [q(3), qr(), e(4), e(5), e(13), e(5)],
        [q(4), q(7), q(11), q(12)],
        [e(11), e(10), e(9), e(8), e(9), e(8), e(7), e(13)],
        [e(5), e(13), e(4), e(5), h(3)],
        [e(3), e(4), e(5), e(4), q(5), e(4), e(5)],
        [q(13), e(5), e(13), q(7), e(13), e(7)],
        [e(8), e(7), e(8), e(9), e(10), e(9), e(8), e(7)],
        [e(8), e(7), e(8), e(9), q(10), qr()],
        [q(10), qr(), q(11), q(7)],
        [e(8), e(7), e(13), e(5), e(4), e(5), e(13), e(4)],
        [e(3), e(4), e(5), e(13), e(7), e(8), e(9), e(10)],
        [q(9), q(8), h(10)],
      ];
      break;
    case 2:
      keySignature = 'C';
      timeSignature = '3/4';
      rawBars = [
        [hd(7)], [h(6), q(7)], [e(8), e(9), e(10), e(9), e(8), e(7)], [h(6), qr()],
        [hd(8)], [h(7), q(8)], [e(9), e(10), e(11), e(10), e(9), e(8)], [h(7), qr()],
        [hd(9)], [h(8), q(9)], [e(10), e(11), e(12), e(11), e(10), e(9)], [h(8), qr()],
        [e(11), e(10), e(9), e(8), e(7), e(6)], [e(7), e(8), e(9), e(10), e(11), e(9)],
        [e(10), e(9), e(8), e(7), e(8), e(6)], [h(7), qr()],
      ];
      break;
    case 3:
      keySignature = 'C';
      rawBars = [[w(7)], [w(6)], [w(5)], [w(4)], [w(3)], [w(2)], [w(1)], [w(0)]];
      break;
    case 4:
      keySignature = 'C';
      rawBars = [
        [e(0), e(1), e(2), e(3), e(4), e(5), e(6), e(4)],
        [q(0), qr(), q(4), qr()],
        [e(1), e(2), e(3), e(4), e(5), e(6), e(7), e(5)],
        [q(1), qr(), q(5), qr()],
        [e(2), e(3), e(4), e(5), e(6), e(7), e(8), e(6)],
        [q(2), qr(), q(6), qr()],
        [e(3), e(4), e(5), e(6), e(7), e(8), e(9), e(7)],
        [q(3), qr(), q(7), qr()],
        [e(4), e(5), e(6), e(7), e(8), e(9), e(10), e(8)],
        [q(4), qr(), q(8), qr()],
        [e(5), e(6), e(7), e(8), e(9), e(10), e(11), e(9)],
        [q(5), qr(), q(9), qr()],
        [e(6), e(7), e(8), e(9), e(10), e(11), e(12), e(10)],
        [q(6), qr(), q(10), qr()],
        [e(7), e(8), e(9), e(10), e(11), e(10), e(9), e(8)],
        [q(7), qr(), h(7)],
      ];
      break;
    case 5:
      keySignature = 'C';
      rawBars = [
        [q(0), e(1), e(2), e(3), e(4), e(5), e(6)],
        [q(7), e(6), e(5), e(4), e(3), e(2), e(1)],
        [w(0)],
      ];
      break;
    case 6:
      keySignature = 'F';
      rawBars = [
        [q(3), e(4), e(5), e(13), e(7), e(8), e(9)],
        [q(10), e(9), e(8), e(7), e(13), e(5), e(4)],
        [w(3)],
      ];
      break;
    default: {
      keySignature = 'C';
      let s = seed >>> 0;
      const rand = () => {
        s = (s * 1664525 + 1013904223) >>> 0;
        return s / 4294967296;
      };
      const pickPool = [0, 1, 2, 3, 4, 5, 6, 7];
      const p = () => pickPool[Math.floor(rand() * pickPool.length)];
      for (let m = 0; m < 7; m++) {
        if (rand() < 0.5) {
          rawBars.push([e(p()), e(p()), e(p()), e(p()), q(p()), q(p())]);
        } else {
          rawBars.push([q(p()), e(p()), e(p()), q(p()), e(p()), e(p())]);
        }
      }
      rawBars.push([h(0), hr()]);
      break;
    }
  }

  const measures: GeneratedMeasure[] = rawBars.map((notes, index) => ({
    index,
    notes,
  }));

  const stepInfo = LESSONS[10].steps.find((s) => s.step === step) ?? LESSONS[10].steps[0];
  const beatsPerBar = timeSignature === '3/4' ? 3 : 4;

  return {
    id: `lesson11-${instrumentId}-step${step}-${seed}`,
    title: `${stepInfo.label}: Colcheias e Dó Maior`,
    subtitle: stepInfo.focus,
    pedagogicalTip:
      'Pratique as escalas de Dó Maior e Fá Maior até memorizar os dedilhados sem olhar para a partitura.',
    module: step >= 5 && step <= 6 ? 'scales' : 'rhythm',
    level: 'intermediate',
    instrument,
    keySignature,
    timeSignature,
    recommendedBpm: 76,
    measures,
    totalBeats: measures.length * beatsPerBar,
    tonicConcertMidi: (keySignature === 'F' ? notes[3].writtenMidi : notes[0].writtenMidi) + t,
  };
}

function generateLesson12(
  instrumentId: InstrumentId,
  step: number,
  seed: number
): Exercise {
  const instrument = INSTRUMENTS[instrumentId];
  const t = instrument.transposeSemitones;
  const isBass = instrument.clef === 'bass';
  const clef = instrument.clef;

  const octShift = isBass ? -24 : 0;
  const octBase = isBass ? 2 : 4;
  const octHigh = isBass ? 3 : 5;

  // 0:C4..12:A5, 13:Bb4 (for F major)
  const notes: LessonNoteDef[] = [
    { vexKey: `c/${octBase}`, writtenMidi: 60 + octShift, ptName: 'Dó4' }, // 0
    { vexKey: `d/${octBase}`, writtenMidi: 62 + octShift, ptName: 'Ré4' }, // 1
    { vexKey: `e/${octBase}`, writtenMidi: 64 + octShift, ptName: 'Mi4' }, // 2
    { vexKey: `f/${octBase}`, writtenMidi: 65 + octShift, ptName: 'Fá4' }, // 3
    { vexKey: `g/${octBase}`, writtenMidi: 67 + octShift, ptName: 'Sol4' }, // 4
    { vexKey: `a/${octBase}`, writtenMidi: 69 + octShift, ptName: 'Lá4' }, // 5
    { vexKey: `b/${octBase}`, writtenMidi: 71 + octShift, ptName: 'Si4' }, // 6
    { vexKey: `c/${octHigh}`, writtenMidi: 72 + octShift, ptName: 'Dó5' }, // 7
    { vexKey: `d/${octHigh}`, writtenMidi: 74 + octShift, ptName: 'Ré5' }, // 8
    { vexKey: `e/${octHigh}`, writtenMidi: 76 + octShift, ptName: 'Mi5' }, // 9
    { vexKey: `f/${octHigh}`, writtenMidi: 77 + octShift, ptName: 'Fá5' }, // 10
    { vexKey: `g/${octHigh}`, writtenMidi: 79 + octShift, ptName: 'Sol5' }, // 11
    { vexKey: `a/${octHigh}`, writtenMidi: 81 + octShift, ptName: 'Lá5' }, // 12
    { vexKey: `b/${octBase}`, writtenMidi: 70 + octShift, ptName: 'Sib4' }, // 13
  ];

  const q = (idx: number) => makeLessonNote(notes[idx], 'q', 1, t);
  const e = (idx: number) => makeLessonNote(notes[idx], '8', 0.5, t);
  const qr = () => makeLessonRest(clef, 'q', 1);

  let rawBars: GeneratedNote[][] = [];
  let keySignature: 'C' | 'F' = 'C';

  switch (step) {
    case 1:
      keySignature = 'C';
      rawBars = [
        [e(0), e(1), e(2), e(3), e(4), e(7), q(6)],
        [e(5), e(7), e(6), e(5), e(4), e(3), q(2)],
        [e(3), e(4), e(5), e(6), e(7), e(8), q(9)],
        [e(8), e(7), e(6), e(7), e(8), e(6), q(4)],
        [e(9), e(8), e(7), e(6), e(5), e(4), q(3)],
        [e(2), e(3), e(4), e(5), e(6), e(7), q(8)],
        [e(7), e(6), e(5), e(4), e(3), e(2), q(1)],
        [e(0), e(1), e(2), e(3), e(4), e(5), q(7)],
      ];
      break;
    case 2:
      keySignature = 'C';
      rawBars = [
        [e(2), e(3), e(4), e(5), e(6), e(7), q(8)],
        [e(7), e(8), e(9), e(10), e(11), e(12), q(11)],
        [e(10), e(9), e(8), e(7), e(6), e(5), q(4)],
        [e(5), e(6), e(7), e(8), e(9), e(10), q(11)],
        [e(10), e(9), e(8), e(7), e(6), e(5), q(4)],
        [e(3), e(4), e(5), e(6), e(7), e(8), q(9)],
        [e(8), e(7), e(6), e(5), e(4), e(3), q(2)],
        [e(1), e(2), e(3), e(4), e(5), e(6), q(0)],
      ];
      break;
    case 3:
      keySignature = 'C';
      rawBars = [
        [e(0), e(4), e(2), e(7), e(4), e(9), q(7)],
        [e(8), e(10), e(9), e(11), e(12), e(10), q(8)],
        [e(7), e(5), e(4), e(3), e(2), e(1), q(0)],
        [e(1), e(3), e(2), e(4), e(3), e(1), q(0)],
        [e(2), e(4), e(3), e(5), e(4), e(2), q(0)],
        [e(3), e(5), e(4), e(6), e(5), e(3), q(1)],
        [e(4), e(7), e(6), e(8), e(7), e(5), q(4)],
        [e(7), e(4), e(2), e(4), q(0), qr()],
      ];
      break;
    case 4:
      keySignature = 'F';
      rawBars = [
        [e(3), e(4), e(5), e(13), e(7), e(8), q(9)],
        [e(8), e(7), e(13), e(5), e(4), e(5), q(7)],
        [e(13), e(5), e(4), e(3), e(4), e(5), q(13)],
        [e(7), e(8), e(9), e(10), e(9), e(8), q(7)],
        [e(5), e(4), e(3), e(4), e(5), e(13), q(7)],
        [e(8), e(7), e(13), e(5), e(4), e(5), q(3)],
        [e(4), e(5), e(13), e(7), e(8), e(9), q(10)],
        [e(9), e(8), e(7), e(13), e(5), e(4), q(3)],
      ];
      break;
    case 5:
      keySignature = 'F';
      rawBars = [
        [e(3), e(4), e(5), e(13), e(7), e(8), q(9)],
        [e(10), e(9), e(8), e(7), e(13), e(5), q(4)],
        [e(5), e(13), e(7), e(8), e(9), e(10), q(11)],
        [e(12), e(11), e(10), e(9), e(8), e(7), q(13)],
        [e(5), e(13), e(7), e(8), e(9), e(10), q(11)],
        [e(10), e(9), e(8), e(7), e(13), e(5), q(4)],
        [e(3), e(4), e(5), e(13), e(7), e(8), q(9)],
        [e(8), e(7), e(13), e(5), e(4), e(5), q(3)],
      ];
      break;
    case 6:
      keySignature = 'F';
      rawBars = [
        [e(3), e(5), e(7), e(5), e(3), e(5), q(7)],
        [e(4), e(13), e(8), e(13), e(4), e(13), q(8)],
        [e(5), e(7), e(9), e(7), e(5), e(7), q(9)],
        [e(13), e(8), e(10), e(8), e(13), e(8), q(10)],
        [e(7), e(9), e(11), e(9), e(7), e(9), q(11)],
        [e(8), e(10), e(12), e(10), e(8), e(10), q(12)],
        [e(10), e(9), e(8), e(7), e(13), e(5), q(4)],
        [e(3), e(5), e(7), e(10), q(3), qr()],
      ];
      break;
    default: {
      keySignature = seed % 2 === 0 ? 'C' : 'F';
      let s = seed >>> 0;
      const rand = () => {
        s = (s * 1664525 + 1013904223) >>> 0;
        return s / 4294967296;
      };
      const pickPool =
        keySignature === 'C'
          ? [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]
          : [3, 4, 5, 13, 7, 8, 9, 10];
      const p = () => pickPool[Math.floor(rand() * pickPool.length)];
      for (let m = 0; m < 7; m++) {
        rawBars.push([e(p()), e(p()), e(p()), e(p()), e(p()), e(p()), q(p())]);
      }
      rawBars.push([e(pickPool[0]), e(pickPool[2]), e(pickPool[4]), e(pickPool[2]), q(pickPool[0]), qr()]);
      break;
    }
  }

  const measures: GeneratedMeasure[] = rawBars.map((notes, index) => ({
    index,
    notes,
  }));

  const stepInfo = LESSONS[11].steps.find((s) => s.step === step) ?? LESSONS[11].steps[0];

  return {
    id: `lesson12-${instrumentId}-step${step}-${seed}`,
    title: `${stepInfo.label}: Desenvolvimento de Técnica`,
    subtitle: stepInfo.focus,
    pedagogicalTip:
      'Comece em andamento lento garantindo igualdade entre todas as colcheias e só acelere o BPM quando estiver limpo.',
    module: 'scales',
    level: 'intermediate',
    instrument,
    keySignature,
    timeSignature: '4/4',
    recommendedBpm: 72,
    measures,
    totalBeats: measures.length * 4,
    tonicConcertMidi: (keySignature === 'F' ? notes[3].writtenMidi : notes[0].writtenMidi) + t,
  };
}

function generateLesson13(
  instrumentId: InstrumentId,
  step: number,
  seed: number
): Exercise {
  const instrument = INSTRUMENTS[instrumentId];
  const t = instrument.transposeSemitones;
  const isBass = instrument.clef === 'bass';
  const clef = instrument.clef;

  const octShift = isBass ? -24 : 0;
  const octBase = isBass ? 2 : 4;
  const octHigh = isBass ? 3 : 5;

  // G Major scale: 0:D4, 1:E4, 2:F#4, 3:G4, 4:A4, 5:B4, 6:C5, 7:D5, 8:E5, 9:F#5, 10:G5, 11:A5
  const gScale: LessonNoteDef[] = [
    { vexKey: `d/${octBase}`, writtenMidi: 62 + octShift, ptName: 'Ré4' }, // 0
    { vexKey: `e/${octBase}`, writtenMidi: 64 + octShift, ptName: 'Mi4' }, // 1
    { vexKey: `f/${octBase}`, writtenMidi: 66 + octShift, ptName: 'Fá#4' }, // 2
    { vexKey: `g/${octBase}`, writtenMidi: 67 + octShift, ptName: 'Sol4' }, // 3
    { vexKey: `a/${octBase}`, writtenMidi: 69 + octShift, ptName: 'Lá4' }, // 4
    { vexKey: `b/${octBase}`, writtenMidi: 71 + octShift, ptName: 'Si4' }, // 5
    { vexKey: `c/${octHigh}`, writtenMidi: 72 + octShift, ptName: 'Dó5' }, // 6
    { vexKey: `d/${octHigh}`, writtenMidi: 74 + octShift, ptName: 'Ré5' }, // 7
    { vexKey: `e/${octHigh}`, writtenMidi: 76 + octShift, ptName: 'Mi5' }, // 8
    { vexKey: `f/${octHigh}`, writtenMidi: 78 + octShift, ptName: 'Fá#5' }, // 9
    { vexKey: `g/${octHigh}`, writtenMidi: 79 + octShift, ptName: 'Sol5' }, // 10
    { vexKey: `a/${octHigh}`, writtenMidi: 81 + octShift, ptName: 'Lá5' }, // 11
  ];

  const w = (idx: number) => makeLessonNote(gScale[idx], 'w', 4, t);
  const hd = (idx: number) => makeLessonNote(gScale[idx], 'hd', 3, t);
  const h = (idx: number) => makeLessonNote(gScale[idx], 'h', 2, t);
  const qd = (idx: number) => makeLessonNote(gScale[idx], 'qd', 1.5, t);
  const q = (idx: number) => makeLessonNote(gScale[idx], 'q', 1, t);
  const e = (idx: number) => makeLessonNote(gScale[idx], '8', 0.5, t);
  const qr = () => makeLessonRest(clef, 'q', 1);

  let rawBars: GeneratedNote[][] = [];
  let timeSignature: '4/4' | '3/4' | '2/4' = '4/4';

  switch (step) {
    case 1:
      rawBars = [
        [h(3), h(4)], [h(5), h(6)], [h(7), h(8)], [h(9), h(10)],
        [h(9), h(8)], [h(7), h(6)], [h(5), h(4)], [w(3)],
      ];
      break;
    case 2:
      timeSignature = '2/4';
      rawBars = [
        [q(3), q(4)], [q(5), q(6)], [q(7), q(8)], [q(9), q(10)],
        [q(9), q(8)], [q(7), q(6)], [q(5), q(4)], [h(3)],
      ];
      break;
    case 3:
      rawBars = [
        [h(10), h(7)], [h(10), h(7)], [q(10), q(9), q(8), q(7)], [w(8)],
        [h(3), h(2)], [h(3), h(2)], [q(3), q(4), q(2), q(4)], [w(3)],
      ];
      break;
    case 4:
      timeSignature = '2/4';
      rawBars = [
        [q(3), q(5)], [q(4), q(6)], [q(5), q(7)], [q(6), q(8)],
        [q(7), q(9)], [q(8), q(10)], [q(9), q(11)], [h(10)],
        [q(10), q(8)], [q(9), q(7)], [q(8), q(6)], [q(7), q(5)],
        [q(6), q(4)], [q(5), q(3)], [q(4), q(2)], [h(3)],
      ];
      break;
    case 5:
      rawBars = [
        [h(3), h(5)], [h(7), h(10)], [h(9), h(7)], [h(5), h(3)],
        [e(3), e(4), e(5), e(6), e(7), e(8), e(9), e(7)],
        [e(10), e(9), e(8), e(7), e(6), e(5), e(4), e(3)],
        [e(4), e(5), e(6), e(7), q(10), q(7)],
        [w(3)],
      ];
      break;
    case 6:
      // Duke Street
      rawBars = [
        [h(3), q(5), q(6)], [h(7), q(8), q(9)], [h(10), q(9), q(8)], [w(7)],
        [h(7), q(7), q(7)], [h(8), q(10), q(10)], [h(9), q(8), q(7)], [w(8)],
        [q(5), q(5), q(5), q(4)], [q(3), q(4), q(5), q(6)], [q(7), q(8), q(7), q(6)], [w(5)],
        [q(7), q(7), q(8), q(10)], [qd(9), e(8), q(7), q(5)], [q(6), q(5), q(4), q(3)], [hd(3), qr()],
      ];
      break;
    case 7:
      timeSignature = '3/4';
      rawBars = [
        [q(3), e(4), e(5), q(4)], [q(5), q(6), q(7)], [q(5), e(4), e(3), q(4)], [q(7), e(6), e(5), e(4), e(3)],
        [q(2), e(3), e(4), q(3)], [q(5), q(7), q(10)], [q(5), q(4), q(3)], [h(0), qr()],
        [q(3), e(4), e(5), q(6)], [q(7), q(10), q(9)], [q(8), q(9), q(10)], [q(7), q(5), q(3)],
        [q(6), e(5), e(4), q(3)], [q(7), q(6), q(5)], [e(4), e(5), e(6), e(7), e(8), e(9)], [h(10), qr()],
      ];
      break;
    case 8:
      // G major scale (memorize)
      rawBars = [
        [q(3), e(4), e(5), e(6), e(7), e(8), e(9)],
        [q(10), e(9), e(8), e(7), e(6), e(5), e(4)],
        [w(3)],
      ];
      break;
    default: {
      let s = seed >>> 0;
      const rand = () => {
        s = (s * 1664525 + 1013904223) >>> 0;
        return s / 4294967296;
      };
      const pickPool = [2, 3, 4, 5, 6, 7, 8, 9, 10];
      const p = () => pickPool[Math.floor(rand() * pickPool.length)];
      for (let m = 0; m < 7; m++) {
        const roll = rand();
        if (roll < 0.4) {
          rawBars.push([q(p()), e(p()), e(p()), q(p()), q(p())]);
        } else if (roll < 0.75) {
          rawBars.push([qd(p()), e(p()), q(p()), q(p())]);
        } else {
          rawBars.push([h(p()), q(p()), q(p())]);
        }
      }
      rawBars.push([hd(3), qr()]);
      break;
    }
  }

  const measures: GeneratedMeasure[] = rawBars.map((notes, index) => ({
    index,
    notes,
  }));

  const stepInfo = LESSONS[12].steps.find((s) => s.step === step) ?? LESSONS[12].steps[0];
  const beatsPerBar = timeSignature === '2/4' ? 2 : timeSignature === '3/4' ? 3 : 4;

  return {
    id: `lesson13-${instrumentId}-step${step}-${seed}`,
    title: `${stepInfo.label}: Sol Maior (1 Sustenido)`,
    subtitle: stepInfo.focus,
    pedagogicalTip:
      'Lembre-se da armadura de clave: todo Fá em Sol Maior é sustenido (Fá#).',
    module: step === 8 ? 'scales' : 'rhythm',
    level: 'intermediate',
    instrument,
    keySignature: 'G',
    timeSignature,
    recommendedBpm: 80,
    measures,
    totalBeats: measures.length * beatsPerBar,
    tonicConcertMidi: gScale[3].writtenMidi + t,
  };
}

function generateLesson14(
  instrumentId: InstrumentId,
  step: number,
  seed: number
): Exercise {
  const instrument = INSTRUMENTS[instrumentId];
  const t = instrument.transposeSemitones;
  const isBass = instrument.clef === 'bass';
  const clef = instrument.clef;

  const octShift = isBass ? -24 : 0;
  const octBase = isBass ? 2 : 4;
  const octHigh = isBass ? 3 : 5;

  // 0:F#4, 1:G4, 2:A4, 3:B4, 4:C5, 5:D5, 6:E5, 7:F#5, 8:G5, 9:A5
  // 10:F4 (for key of F), 11:Bb4 (in F), 12:F#5_acc, 13:Bnat4_acc, 14:F5 (in F), 15:C#5_acc
  const notes: LessonNoteDef[] = [
    { vexKey: `f/${octBase}`, writtenMidi: 66 + octShift, ptName: 'Fá#4' }, // 0
    { vexKey: `g/${octBase}`, writtenMidi: 67 + octShift, ptName: 'Sol4' }, // 1
    { vexKey: `a/${octBase}`, writtenMidi: 69 + octShift, ptName: 'Lá4' }, // 2
    { vexKey: `b/${octBase}`, writtenMidi: 71 + octShift, ptName: 'Si4' }, // 3
    { vexKey: `c/${octHigh}`, writtenMidi: 72 + octShift, ptName: 'Dó5' }, // 4
    { vexKey: `d/${octHigh}`, writtenMidi: 74 + octShift, ptName: 'Ré5' }, // 5
    { vexKey: `e/${octHigh}`, writtenMidi: 76 + octShift, ptName: 'Mi5' }, // 6
    { vexKey: `f/${octHigh}`, writtenMidi: 78 + octShift, ptName: 'Fá#5' }, // 7
    { vexKey: `g/${octHigh}`, writtenMidi: 79 + octShift, ptName: 'Sol5' }, // 8
    { vexKey: `a/${octHigh}`, writtenMidi: 81 + octShift, ptName: 'Lá5' }, // 9
    { vexKey: `f/${octBase}`, writtenMidi: 65 + octShift, ptName: 'Fá4' }, // 10
    { vexKey: `b/${octBase}`, writtenMidi: 70 + octShift, ptName: 'Sib4' }, // 11
    { vexKey: `f/${octHigh}`, writtenMidi: 78 + octShift, ptName: 'Fá#5', accidental: '#' }, // 12
    { vexKey: `b/${octBase}`, writtenMidi: 71 + octShift, ptName: 'Si♮4', accidental: 'n' }, // 13
    { vexKey: `f/${octHigh}`, writtenMidi: 77 + octShift, ptName: 'Fá5' }, // 14
    { vexKey: `c/${octHigh}`, writtenMidi: 73 + octShift, ptName: 'Dó#5', accidental: '#' }, // 15
  ];

  const hd = (idx: number) => makeLessonNote(notes[idx], 'hd', 3, t);
  const h = (idx: number, extra?: Partial<GeneratedNote>) => ({
    ...makeLessonNote(notes[idx], 'h', 2, t),
    ...extra,
  });
  const qd = (idx: number) => makeLessonNote(notes[idx], 'qd', 1.5, t);
  const q = (idx: number, extra?: Partial<GeneratedNote>) => ({
    ...makeLessonNote(notes[idx], 'q', 1, t),
    ...extra,
  });
  const e = (idx: number, extra?: Partial<GeneratedNote>) => ({
    ...makeLessonNote(notes[idx], '8', 0.5, t),
    ...extra,
  });
  const qr = () => makeLessonRest(clef, 'q', 1);

  let rawBars: GeneratedNote[][] = [];
  let keySignature: 'G' | 'F' = 'G';
  let timeSignature: '4/4' | '2/4' = '4/4';

  switch (step) {
    case 1:
      keySignature = 'G';
      rawBars = [
        [q(1), e(1), e(1), q(1), q(1)], [hd(1), qr()],
        [q(1, { slurStart: true }), e(1, { slurEnd: true }), e(1), q(1), q(1)], [hd(1), qr()],
        [qd(1), e(1), q(1), q(1)], [hd(1), qr()],
      ];
      break;
    case 2:
      keySignature = 'G';
      rawBars = [
        [qd(1), e(2), q(3), q(1)],
        [qd(2), e(3), q(4), q(2)],
        [qd(3), e(4), q(5), q(3)],
        [qd(4), e(5), q(6), q(4)],
        [qd(5), e(6), q(7), q(5)],
        [qd(6), e(7), q(8), q(6)],
        [qd(7), e(8), q(9), q(7)],
        [hd(8), qr()],
        [qd(8), e(7), q(6), q(8)],
        [qd(7), e(6), q(5), q(7)],
        [qd(6), e(5), q(4), q(6)],
        [qd(5), e(4), q(3), q(5)],
        [qd(4), e(3), q(2), q(4)],
        [qd(3), e(2), q(1), q(3)],
        [qd(2), e(1), q(0), q(2)],
        [hd(1), qr()],
      ];
      break;
    case 3:
      keySignature = 'F';
      timeSignature = '2/4';
      rawBars = [
        [h(4, { tieToNextBar: true })], [e(4, { tieFromPrevBar: true }), e(5), e(4), e(11)],
        [qd(2), e(5)], [q(8), q(4)], [q(6), q(15)], [q(5), q(4)],
        [e(5), e(4), e(13), e(4)], [e(11), e(2), e(1), e(13)],
        [h(4, { tieToNextBar: true })], [e(4, { tieFromPrevBar: true }), e(5), e(4), e(11)],
        [qd(2), e(5)], [q(8), q(6)], [q(8), q(9)], [e(8), e(6), e(5), e(4)],
        [e(2), e(13), e(4), e(5)], [h(4)],
        [h(4, { tieToNextBar: true })], [e(4, { tieFromPrevBar: true }), e(5), e(4), e(11)],
        [qd(2), e(9)], [q(5), qr()],
        [h(4, { tieToNextBar: true })], [e(4, { tieFromPrevBar: true }), e(5), e(4), e(11)],
        [qd(2), e(4)], [q(2), qr()],
        [h(10)], [e(10), e(1), e(2), e(11)], [q(4), q(2)], [q(1), q(13)],
        [h(4, { tieToNextBar: true })], [e(4, { tieFromPrevBar: true }), e(5), e(2), e(1)],
        [qd(10), e(1)], [h(10)],
      ];
      break;
    case 4:
      // Duet - In the Gloaming (Voice 1)
      keySignature = 'F';
      timeSignature = '2/4';
      rawBars = [
        [qd(2), e(4)], [q(4), q(11)], [qd(2), e(11)], [q(2), q(1)],
        [q(10), q(1)], [q(2), q(4)], [qd(1), e(2)], [h(1)],
        [qd(2), e(4)], [q(4), q(11)], [qd(2), e(11)], [q(2), q(1)],
        [q(10), q(1)], [q(2), q(1)], [qd(10), e(1)], [h(10)],
        [qd(1), e(2)], [q(11), q(2)], [qd(1), e(11)], [q(2), q(1)],
        [qd(13), e(4)], [q(5), q(6)], [q(8), e(6), e(5)], [h(4)],
        [qd(2), e(4)], [q(4), q(11)], [qd(2), e(11)], [q(2), q(1)],
        [q(10), q(1)], [q(2), q(1)], [qd(10), e(1)], [h(10)],
      ];
      break;
    default: {
      keySignature = 'G';
      let s = seed >>> 0;
      const rand = () => {
        s = (s * 1664525 + 1013904223) >>> 0;
        return s / 4294967296;
      };
      const pickPool = [0, 1, 2, 3, 4, 5, 6, 7, 8];
      const p = () => pickPool[Math.floor(rand() * pickPool.length)];
      for (let m = 0; m < 7; m++) {
        if (rand() < 0.65) {
          rawBars.push([qd(p()), e(p()), q(p()), q(p())]);
        } else {
          rawBars.push([q(p()), q(p()), qd(p()), e(p())]);
        }
      }
      rawBars.push([hd(1), qr()]);
      break;
    }
  }

  const measures: GeneratedMeasure[] = rawBars.map((notes, index) => ({
    index,
    notes,
  }));

  const stepInfo = LESSONS[13].steps.find((s) => s.step === step) ?? LESSONS[13].steps[0];
  const beatsPerBar = timeSignature === '2/4' ? 2 : 4;

  return {
    id: `lesson14-${instrumentId}-step${step}-${seed}`,
    title: `${stepInfo.label}: Semínimas Pontuadas`,
    subtitle: stepInfo.focus,
    pedagogicalTip:
      'Sinta a subdivisão interna ("1 - 2 - e") na semínima pontuada para entrar exatamente na colcheia do contratempo.',
    module: 'rhythm',
    level: 'intermediate',
    instrument,
    keySignature,
    timeSignature,
    recommendedBpm: timeSignature === '2/4' ? 76 : 74,
    measures,
    totalBeats: measures.length * beatsPerBar,
    tonicConcertMidi: (keySignature === 'F' ? notes[10].writtenMidi : notes[1].writtenMidi) + t,
  };
}

function generateLesson15(
  instrumentId: InstrumentId,
  step: number,
  seed: number
): Exercise {
  const instrument = INSTRUMENTS[instrumentId];
  const t = instrument.transposeSemitones;
  const isBass = instrument.clef === 'bass';
  const clef = instrument.clef;

  const octShift = isBass ? -24 : 0;
  const octBase = isBass ? 2 : 4;
  const octHigh = isBass ? 3 : 5;

  // 0:F4, 1:G4, 2:A4, 3:Bb4 (in F), 4:C5, 5:D5, 6:E5, 7:F5, 8:G5, 9:B4 (in C), 10:Bnat4 (acc), 11:F#4 (acc)
  const notes: LessonNoteDef[] = [
    { vexKey: `f/${octBase}`, writtenMidi: 65 + octShift, ptName: 'Fá4' }, // 0
    { vexKey: `g/${octBase}`, writtenMidi: 67 + octShift, ptName: 'Sol4' }, // 1
    { vexKey: `a/${octBase}`, writtenMidi: 69 + octShift, ptName: 'Lá4' }, // 2
    { vexKey: `b/${octBase}`, writtenMidi: 70 + octShift, ptName: 'Sib4' }, // 3
    { vexKey: `c/${octHigh}`, writtenMidi: 72 + octShift, ptName: 'Dó5' }, // 4
    { vexKey: `d/${octHigh}`, writtenMidi: 74 + octShift, ptName: 'Ré5' }, // 5
    { vexKey: `e/${octHigh}`, writtenMidi: 76 + octShift, ptName: 'Mi5' }, // 6
    { vexKey: `f/${octHigh}`, writtenMidi: 77 + octShift, ptName: 'Fá5' }, // 7
    { vexKey: `g/${octHigh}`, writtenMidi: 79 + octShift, ptName: 'Sol5' }, // 8
    { vexKey: `b/${octBase}`, writtenMidi: 71 + octShift, ptName: 'Si4' }, // 9
    { vexKey: `b/${octBase}`, writtenMidi: 71 + octShift, ptName: 'Si♮4', accidental: 'n' }, // 10
    { vexKey: `f/${octBase}`, writtenMidi: 66 + octShift, ptName: 'Fá#4', accidental: '#' }, // 11
  ];

  const h = (idx: number, extra?: Partial<GeneratedNote>) => ({
    ...makeLessonNote(notes[idx], 'h', 2, t),
    ...extra,
  });
  const qd = (idx: number) => makeLessonNote(notes[idx], 'qd', 1.5, t);
  const q = (idx: number, extra?: Partial<GeneratedNote>) => ({
    ...makeLessonNote(notes[idx], 'q', 1, t),
    ...extra,
  });
  const e = (idx: number, extra?: Partial<GeneratedNote>) => ({
    ...makeLessonNote(notes[idx], '8', 0.5, t),
    ...extra,
  });
  const qr = () => makeLessonRest(clef, 'q', 1);

  let rawBars: GeneratedNote[][] = [];
  let keySignature: 'F' | 'C' = 'F';
  let timeSignature: '4/4' | '3/4' | '2/4' = '4/4';

  switch (step) {
    case 1:
      keySignature = 'F';
      rawBars = [
        [h(0), q(2), q(3)],
        [qd(4), e(5), q(4), q(7)],
        [q(8), e(7), e(6), q(5), q(4)],
        [qd(7), e(8), q(4), qr()],
        [h(5), q(6), q(7)],
        [e(5), e(4), e(3), e(4), q(5), q(7)],
        [qd(6), e(5), q(4), q(10)],
        [h(4, { slurStart: true }), q(4, { slurEnd: true }), qr()],
        [h(0), q(2), q(2)],
        [e(0), e(1), e(2), e(3), q(4), qr()],
        [qd(2), e(3), q(4), q(2)],
        [e(1), e(2), e(3), e(4), q(5), qr()],
        [h(7), q(8), q(7)],
        [qd(4), e(7), q(8), q(7)],
        [h(4), h(2)],
        [h(0, { slurStart: true }), q(0, { slurEnd: true }), qr()],
      ];
      break;
    case 2:
      // 3/4 in C major, 24 bars
      keySignature = 'C';
      timeSignature = '3/4';
      rawBars = [
        [qd(6), e(5), q(4)], [qd(1), e(2), q(9)], [qd(4), e(9), q(4)], [qd(5), e(4), q(5)],
        [qd(6), e(5), q(6)], [qd(4), e(9), q(2)], [qd(1), e(2), q(1)], [h(4), qr()],
        [qd(5), e(4), q(9)], [qd(2), e(9), q(4)], [qd(9), e(2), q(1)], [qd(4), e(5), q(6)],
        [qd(7), e(6), q(5)], [qd(6), e(5), q(4)], [qd(5), e(4), q(9)], [h(2), q(4)],
        [qd(4), e(9), q(2)], [qd(1), e(2), q(9)], [qd(4), e(9), q(4)], [qd(5), e(4), q(5)],
        [qd(6), e(5), q(4)], [qd(9), e(2), q(1)], [qd(1), e(2), q(9)], [h(4), qr()],
      ];
      break;
    case 3:
      // Key of F, two dotted quarters per bar + F#4
      keySignature = 'F';
      rawBars = [
        [qd(0), e(1), qd(2), e(3)], [qd(4), e(3), q(2), qr()],
        [qd(1), e(2), qd(3), e(4)], [qd(5), e(4), q(3), qr()],
        [qd(2), e(3), qd(4), e(5)], [qd(6), e(5), q(4), qr()],
        [qd(4), e(3), qd(2), e(1)], [qd(2), e(1), q(11), qr()],
        [qd(1), e(2), q(3), q(4)], [qd(2), e(1), h(0)],
        [qd(1), e(2), qd(3), e(4)], [qd(2), e(1), h(0)],
        [qd(4), e(5), q(6), q(7)], [qd(5), e(4), h(2)],
        [qd(1), e(2), qd(3), e(4)], [qd(5), e(6), h(7)],
      ];
      break;
    case 4:
      // 2/4 in F major with ties across barlines
      keySignature = 'F';
      timeSignature = '2/4';
      rawBars = [
        [h(5, { tieToNextBar: true })], [e(5, { tieFromPrevBar: true }), e(4), e(5), e(6)],
        [qd(7), e(6)], [h(5)],
        [h(5, { tieToNextBar: true })], [e(5, { tieFromPrevBar: true }), e(4), e(3), e(2)],
        [qd(1), e(2)], [h(1)],
        [h(0, { tieToNextBar: true })], [e(0, { tieFromPrevBar: true }), e(1), e(2), e(3)],
        [h(4, { tieToNextBar: true })], [e(4, { tieFromPrevBar: true }), e(5), e(6), e(7)],
        [e(6), e(5), e(4), e(3)], [e(2), e(1), e(0), e(1)],
        [qd(0), e(1)], [h(0)],
      ];
      break;
    default: {
      keySignature = 'C';
      timeSignature = '3/4';
      let s = seed >>> 0;
      const rand = () => {
        s = (s * 1664525 + 1013904223) >>> 0;
        return s / 4294967296;
      };
      const pickPool = [1, 2, 9, 4, 5, 6, 7];
      const p = () => pickPool[Math.floor(rand() * pickPool.length)];
      for (let m = 0; m < 7; m++) {
        rawBars.push([qd(p()), e(p()), q(p())]);
      }
      rawBars.push([h(4), qr()]);
      break;
    }
  }

  const measures: GeneratedMeasure[] = rawBars.map((notes, index) => ({
    index,
    notes,
  }));

  const stepInfo = LESSONS[14].steps.find((s) => s.step === step) ?? LESSONS[14].steps[0];
  const beatsPerBar = timeSignature === '2/4' ? 2 : timeSignature === '3/4' ? 3 : 4;

  return {
    id: `lesson15-${instrumentId}-step${step}-${seed}`,
    title: `${stepInfo.label}: Semínimas Pontuadas`,
    subtitle: stepInfo.focus,
    pedagogicalTip:
      'Mantenha o pulso constante mesmo nas mudanças de compasso (4/4, 3/4 e 2/4), sustentando o ponto de aumento por completo.',
    module: 'rhythm',
    level: 'intermediate',
    instrument,
    keySignature,
    timeSignature,
    recommendedBpm: 76,
    measures,
    totalBeats: measures.length * beatsPerBar,
    tonicConcertMidi: (keySignature === 'C' ? notes[4].writtenMidi : notes[0].writtenMidi) + t,
  };
}

function generateLesson16(
  instrumentId: InstrumentId,
  step: number,
  seed: number
): Exercise {
  const instrument = INSTRUMENTS[instrumentId];
  const t = instrument.transposeSemitones;
  const isBass = instrument.clef === 'bass';
  const clef = instrument.clef;

  const octShift = isBass ? -24 : 0;
  const octBase = isBass ? 2 : 4;
  const octHigh = isBass ? 3 : 5;
  const octTop = isBass ? 4 : 6;

  // 0:C4, 1:D4, 2:E4, 3:F4, 4:G4, 5:A4, 6:Bb4, 7:C5, 8:D5, 9:E5, 10:F5, 11:G5, 12:A5, 13:B5, 14:C6
  // 15:F#4 (in G), 16:B4 (in G), 17:F#5 (in G), 18:Bnat4_acc, 19:F#4_acc
  const notes: LessonNoteDef[] = [
    { vexKey: `c/${octBase}`, writtenMidi: 60 + octShift, ptName: 'Dó4' }, // 0
    { vexKey: `d/${octBase}`, writtenMidi: 62 + octShift, ptName: 'Ré4' }, // 1
    { vexKey: `e/${octBase}`, writtenMidi: 64 + octShift, ptName: 'Mi4' }, // 2
    { vexKey: `f/${octBase}`, writtenMidi: 65 + octShift, ptName: 'Fá4' }, // 3
    { vexKey: `g/${octBase}`, writtenMidi: 67 + octShift, ptName: 'Sol4' }, // 4
    { vexKey: `a/${octBase}`, writtenMidi: 69 + octShift, ptName: 'Lá4' }, // 5
    { vexKey: `b/${octBase}`, writtenMidi: 70 + octShift, ptName: 'Sib4' }, // 6
    { vexKey: `c/${octHigh}`, writtenMidi: 72 + octShift, ptName: 'Dó5' }, // 7
    { vexKey: `d/${octHigh}`, writtenMidi: 74 + octShift, ptName: 'Ré5' }, // 8
    { vexKey: `e/${octHigh}`, writtenMidi: 76 + octShift, ptName: 'Mi5' }, // 9
    { vexKey: `f/${octHigh}`, writtenMidi: 77 + octShift, ptName: 'Fá5' }, // 10
    { vexKey: `g/${octHigh}`, writtenMidi: 79 + octShift, ptName: 'Sol5' }, // 11
    { vexKey: `a/${octHigh}`, writtenMidi: 81 + octShift, ptName: 'Lá5' }, // 12
    { vexKey: `b/${octHigh}`, writtenMidi: 83 + octShift, ptName: 'Si5' }, // 13
    { vexKey: `c/${octTop}`, writtenMidi: 84 + octShift, ptName: 'Dó6' }, // 14
    { vexKey: `f/${octBase}`, writtenMidi: 66 + octShift, ptName: 'Fá#4' }, // 15
    { vexKey: `b/${octBase}`, writtenMidi: 71 + octShift, ptName: 'Si4' }, // 16
    { vexKey: `f/${octHigh}`, writtenMidi: 78 + octShift, ptName: 'Fá#5' }, // 17
    { vexKey: `b/${octBase}`, writtenMidi: 71 + octShift, ptName: 'Si♮4', accidental: 'n' }, // 18
    { vexKey: `f/${octBase}`, writtenMidi: 66 + octShift, ptName: 'Fá#4', accidental: '#' }, // 19
  ];

  const w = (idx: number) => makeLessonNote(notes[idx], 'w', 4, t);
  const hd = (idx: number) => makeLessonNote(notes[idx], 'hd', 3, t);
  const h = (idx: number, extra?: Partial<GeneratedNote>) => ({
    ...makeLessonNote(notes[idx], 'h', 2, t),
    ...extra,
  });
  const q = (idx: number, extra?: Partial<GeneratedNote>) => ({
    ...makeLessonNote(notes[idx], 'q', 1, t),
    ...extra,
  });
  const e = (idx: number, extra?: Partial<GeneratedNote>) => ({
    ...makeLessonNote(notes[idx], '8', 0.5, t),
    ...extra,
  });
  const qr = () => makeLessonRest(clef, 'q', 1);

  let rawBars: GeneratedNote[][] = [];
  let keySignature: 'F' | 'G' = 'F';
  let timeSignature: '4/4' | '2/4' = '4/4';

  switch (step) {
    case 1:
      keySignature = 'F';
      rawBars = [
        [h(3, { slurStart: true }), h(4, { slurEnd: true })],
        [h(5, { slurStart: true }), h(4, { slurEnd: true })],
        [h(4, { slurStart: true }), h(5, { slurEnd: true })],
        [w(6)],
        [h(5, { slurStart: true }), h(6, { slurEnd: true })],
        [h(7, { slurStart: true }), h(6, { slurEnd: true })],
        [h(5, { slurStart: true }), h(4, { slurEnd: true })],
        [w(3)],
        [h(4, { slurStart: true }), h(5, { slurEnd: true })],
        [h(6, { slurStart: true }), h(7, { slurEnd: true })],
        [h(5, { slurStart: true }), h(6, { slurEnd: true })],
        [w(7)],
        [h(8, { slurStart: true }), h(7, { slurEnd: true })],
        [h(9, { slurStart: true }), h(8, { slurEnd: true })],
        [h(10, { slurStart: true }), h(9, { slurEnd: true })],
        [w(10)],
      ];
      break;
    case 2:
      keySignature = 'G';
      rawBars = [
        [h(4, { slurStart: true }), h(5, { slurEnd: true })],
        [h(16, { slurStart: true }), h(5, { slurEnd: true })],
        [h(7, { slurStart: true }), h(16, { slurEnd: true })],
        [w(8)],
        [h(5, { slurStart: true }), h(16, { slurEnd: true })],
        [h(7, { slurStart: true }), h(8, { slurEnd: true })],
        [h(9, { slurStart: true }), h(17, { slurEnd: true })],
        [w(11)],
        [h(11, { slurStart: true }), h(17, { slurEnd: true })],
        [h(9, { slurStart: true }), h(8, { slurEnd: true })],
        [h(17, { slurStart: true }), h(9, { slurEnd: true })],
        [w(8)],
        [h(5, { slurStart: true }), h(4, { slurEnd: true })],
        [h(16, { slurStart: true }), h(5, { slurEnd: true })],
        [h(4, { slurStart: true }), h(15, { slurEnd: true })],
        [w(4)],
      ];
      break;
    case 3:
      keySignature = 'F';
      rawBars = [
        [q(3, { slurStart: true }), q(2), q(3), q(4, { slurEnd: true })], [hd(5), qr()],
        [q(5, { slurStart: true }), q(4), q(5), q(6, { slurEnd: true })], [hd(7), qr()],
        [q(7, { slurStart: true }), q(8), q(9), q(10, { slurEnd: true })], [hd(9), qr()],
        [q(8, { slurStart: true }), q(7), q(6), q(18, { slurEnd: true })], [hd(7), qr()],
        [q(3, { slurStart: true }), q(4), q(5), q(6, { slurEnd: true })], [hd(5), qr()],
        [q(4, { slurStart: true }), q(5), q(6), q(7, { slurEnd: true })], [hd(6), qr()],
        [q(5, { slurStart: true }), q(6), q(7), q(8, { slurEnd: true })], [hd(7), qr()],
        [q(8, { slurStart: true }), q(9), q(10), q(9, { slurEnd: true })], [hd(10), qr()],
      ];
      break;
    case 4:
      keySignature = 'F';
      timeSignature = '2/4';
      rawBars = [
        [e(3, { slurStart: true }), e(4, { slurEnd: true }), q(5)],
        [e(6, { slurStart: true }), e(5, { slurEnd: true }), q(4)],
        [e(5, { slurStart: true }), e(4, { slurEnd: true }), q(3)],
        [h(4)],
        [e(5, { slurStart: true }), e(4, { slurEnd: true }), q(3)],
        [e(4, { slurStart: true }), e(3, { slurEnd: true }), q(2)],
        [e(3, { slurStart: true }), e(2, { slurEnd: true }), q(1)],
        [h(0)],
        [e(0, { slurStart: true }), e(1, { slurEnd: true }), q(2)],
        [e(1, { slurStart: true }), e(19, { slurEnd: true }), q(4)],
        [e(2, { slurStart: true }), e(3, { slurEnd: true }), q(4)],
        [h(5)],
        [e(4, { slurStart: true }), e(5, { slurEnd: true }), q(6)],
        [h(7)],
        [e(8, { slurStart: true }), e(7, { slurEnd: true }), e(6, { slurStart: true }), e(5, { slurEnd: true })],
        [h(10)],
      ];
      break;
    case 5:
      keySignature = 'G';
      rawBars = [
        [e(4, { slurStart: true }), e(5, { slurEnd: true }), q(16), e(5, { slurStart: true }), e(16, { slurEnd: true }), q(7)],
        [e(16, { slurStart: true }), e(7, { slurEnd: true }), q(8), e(7, { slurStart: true }), e(8, { slurEnd: true }), q(9)],
        [e(8, { slurStart: true }), e(9, { slurEnd: true }), q(17), e(9, { slurStart: true }), e(17, { slurEnd: true }), q(11)],
        [e(17, { slurStart: true }), e(11, { slurEnd: true }), q(12), h(11)],
        [e(11, { slurStart: true }), e(17, { slurEnd: true }), q(9), e(17, { slurStart: true }), e(9, { slurEnd: true }), q(8)],
        [e(9, { slurStart: true }), e(8, { slurEnd: true }), q(7), e(8, { slurStart: true }), e(7, { slurEnd: true }), q(16)],
        [e(7, { slurStart: true }), e(16, { slurEnd: true }), q(5), e(16, { slurStart: true }), e(5, { slurEnd: true }), q(4)],
        [e(5, { slurStart: true }), e(4, { slurEnd: true }), q(15), h(4)],
      ];
      break;
    case 6:
      // Introduce B5 (index 13)
      keySignature = 'G';
      rawBars = [
        [h(11, { slurStart: true }), h(12, { slurEnd: true })],
        [h(13, { slurStart: true }), h(12, { slurEnd: true })],
        [q(11, { slurStart: true }), q(12), q(13), q(12, { slurEnd: true })],
        [hd(11), qr()],
        [q(11, { slurStart: true }), q(12), q(13), q(12, { slurEnd: true })],
        [q(11, { slurStart: true }), q(12), q(13), q(12, { slurEnd: true })],
        [q(11, { slurStart: true }), q(12), q(13), q(12, { slurEnd: true })],
        [hd(11), qr()],
      ];
      break;
    case 7:
      // Introduce C6 (index 14)
      keySignature = 'G';
      rawBars = [
        [h(8, { slurStart: true }), h(9, { slurEnd: true })],
        [h(17, { slurStart: true }), h(11, { slurEnd: true })],
        [h(12, { slurStart: true }), h(13, { slurEnd: true })],
        [h(14, { slurStart: true }), h(13, { slurEnd: true })],
        [q(12, { slurStart: true }), q(11, { slurEnd: true }), q(12, { slurStart: true }), q(13, { slurEnd: true })],
        [q(12, { slurStart: true }), q(11, { slurEnd: true }), q(17, { slurStart: true }), q(9, { slurEnd: true })],
        [q(8, { slurStart: true }), q(9, { slurEnd: true }), q(17, { slurStart: true }), q(8, { slurEnd: true })],
        [h(4, { slurStart: true }), h(11, { slurEnd: true })],
      ];
      break;
    default: {
      keySignature = 'G';
      let s = seed >>> 0;
      const rand = () => {
        s = (s * 1664525 + 1013904223) >>> 0;
        return s / 4294967296;
      };
      const pickPool = [4, 5, 16, 7, 8, 9, 17, 11];
      const p = () => pickPool[Math.floor(rand() * pickPool.length)];
      for (let m = 0; m < 7; m++) {
        if (rand() < 0.5) {
          rawBars.push([
            e(p(), { slurStart: true }),
            e(p(), { slurEnd: true }),
            q(p()),
            e(p(), { slurStart: true }),
            e(p(), { slurEnd: true }),
            q(p()),
          ]);
        } else {
          rawBars.push([
            h(p(), { slurStart: true }),
            h(p(), { slurEnd: true }),
          ]);
        }
      }
      rawBars.push([w(4)]);
      break;
    }
  }

  const measures: GeneratedMeasure[] = rawBars.map((notes, index) => ({
    index,
    notes,
  }));

  const stepInfo = LESSONS[15].steps.find((s) => s.step === step) ?? LESSONS[15].steps[0];
  const beatsPerBar = timeSignature === '2/4' ? 2 : 4;

  return {
    id: `lesson16-${instrumentId}-step${step}-${seed}`,
    title: `${stepInfo.label}: Ligaduras de Expressão`,
    subtitle: stepInfo.focus,
    pedagogicalTip:
      'Nas ligaduras de expressão (slurs), mova os dedos com precisão mantendo o fluxo de ar contínuo, articulando apenas a primeira nota do grupo.',
    module: 'intervals',
    level: 'intermediate',
    instrument,
    keySignature,
    timeSignature,
    recommendedBpm: 76,
    measures,
    totalBeats: measures.length * beatsPerBar,
    tonicConcertMidi: (keySignature === 'F' ? notes[3].writtenMidi : notes[4].writtenMidi) + t,
  };
}

function generateLesson17(
  instrumentId: InstrumentId,
  step: number,
  seed: number
): Exercise {
  const instrument = INSTRUMENTS[instrumentId];
  const t = instrument.transposeSemitones;
  const isBass = instrument.clef === 'bass';
  const clef = instrument.clef;

  const octShift = isBass ? -24 : 0;
  const octBase = isBass ? 2 : 4;
  const octHigh = isBass ? 3 : 5;

  // Bb major: 0:D4, 1:Eb4, 2:F4, 3:G4, 4:A4, 5:Bb4, 6:C5, 7:D5, 8:Eb5, 9:F5, 10:G5, 11:A5, 12:Bb5, 13:Enat4_acc
  const bbScale: LessonNoteDef[] = [
    { vexKey: `d/${octBase}`, writtenMidi: 62 + octShift, ptName: 'Ré4' }, // 0
    { vexKey: `e/${octBase}`, writtenMidi: 63 + octShift, ptName: 'Mib4' }, // 1
    { vexKey: `f/${octBase}`, writtenMidi: 65 + octShift, ptName: 'Fá4' }, // 2
    { vexKey: `g/${octBase}`, writtenMidi: 67 + octShift, ptName: 'Sol4' }, // 3
    { vexKey: `a/${octBase}`, writtenMidi: 69 + octShift, ptName: 'Lá4' }, // 4
    { vexKey: `b/${octBase}`, writtenMidi: 70 + octShift, ptName: 'Sib4' }, // 5
    { vexKey: `c/${octHigh}`, writtenMidi: 72 + octShift, ptName: 'Dó5' }, // 6
    { vexKey: `d/${octHigh}`, writtenMidi: 74 + octShift, ptName: 'Ré5' }, // 7
    { vexKey: `e/${octHigh}`, writtenMidi: 75 + octShift, ptName: 'Mib5' }, // 8
    { vexKey: `f/${octHigh}`, writtenMidi: 77 + octShift, ptName: 'Fá5' }, // 9
    { vexKey: `g/${octHigh}`, writtenMidi: 79 + octShift, ptName: 'Sol5' }, // 10
    { vexKey: `a/${octHigh}`, writtenMidi: 81 + octShift, ptName: 'Lá5' }, // 11
    { vexKey: `b/${octHigh}`, writtenMidi: 82 + octShift, ptName: 'Sib5' }, // 12
    { vexKey: `e/${octBase}`, writtenMidi: 64 + octShift, ptName: 'Mi♮4', accidental: 'n' }, // 13
  ];

  const w = (idx: number) => makeLessonNote(bbScale[idx], 'w', 4, t);
  const h = (idx: number, extra?: Partial<GeneratedNote>) => ({
    ...makeLessonNote(bbScale[idx], 'h', 2, t),
    ...extra,
  });
  const q = (idx: number, extra?: Partial<GeneratedNote>) => ({
    ...makeLessonNote(bbScale[idx], 'q', 1, t),
    ...extra,
  });
  const e = (idx: number, extra?: Partial<GeneratedNote>) => ({
    ...makeLessonNote(bbScale[idx], '8', 0.5, t),
    ...extra,
  });
  const qr = () => makeLessonRest(clef, 'q', 1);
  const er = () => makeLessonRest(clef, '8', 0.5);

  let rawBars: GeneratedNote[][] = [];
  let timeSignature: '4/4' | '2/4' = '4/4';

  switch (step) {
    case 1:
      rawBars = [
        [h(5), h(6)], [h(7), h(8)], [h(9), h(10)], [h(11), h(12)],
        [h(11), h(10)], [h(9), h(8)], [h(7), h(6)], [w(5)],
      ];
      break;
    case 2:
      rawBars = [
        [h(5, { slurStart: true }), h(6, { slurEnd: true })],
        [h(7, { slurStart: true }), h(6, { slurEnd: true })],
        [h(5, { slurStart: true }), h(6)], [h(7), h(5, { slurEnd: true })],
        [q(6, { slurStart: true }), q(7), q(8), q(6, { slurEnd: true })],
        [q(7, { slurStart: true }), q(8), q(9), q(7, { slurEnd: true })],
        [q(8, { slurStart: true }), q(7), q(6), q(5, { slurEnd: true })],
        [w(6)],
        [q(9, { slurStart: true }), q(8), q(7, { slurEnd: true }), q(6, { slurStart: true }), q(7)],
        [q(8, { slurEnd: true }), q(5, { slurStart: true }), q(6, { slurEnd: true })],
        [h(7, { slurStart: true }), h(8, { slurEnd: true })],
        [h(9, { slurStart: true }), h(7, { slurEnd: true })],
        [q(6, { slurStart: true }), q(7), q(8, { slurEnd: true }), q(5)],
        [h(6, { slurStart: true }), h(4, { slurEnd: true })],
        [q(5), q(6, { slurStart: true }), q(7, { slurEnd: true }), q(4)],
        [w(5)],
      ];
      break;
    case 3:
      rawBars = [
        [h(5), h(6)], [h(7), h(8)], [q(9), q(10), q(11), q(9)], [w(12)],
        [h(0), h(1)], [h(2), h(3)], [q(2), q(3), q(4), q(2)], [w(5)],
      ];
      break;
    case 4:
      rawBars = [
        [h(5, { slurStart: true }), h(6)], [h(7), h(5, { slurEnd: true })],
        [q(6, { slurStart: true }), q(7, { slurEnd: true }), q(8), q(6)], [w(7)],
        [h(6, { slurStart: true }), h(7)], [h(8), h(6, { slurEnd: true })],
        [q(7, { slurStart: true }), q(8, { slurEnd: true }), q(9), q(7)], [w(8)],
        [h(7, { slurStart: true }), h(8)], [h(9), h(7, { slurEnd: true })],
        [q(8, { slurStart: true }), q(9, { slurEnd: true }), q(10), q(8)], [w(9)],
        [h(8, { slurStart: true }), h(9)], [h(10), h(8, { slurEnd: true })],
        [q(9, { slurStart: true }), q(10, { slurEnd: true }), q(11), q(9)], [w(12)],
      ];
      break;
    case 5:
      // Trio to "Ambassador" March (2/4, 24 bars)
      timeSignature = '2/4';
      rawBars = [
        [h(5)],
        [e(5, { slurStart: true }), e(6), e(5), e(4, { slurEnd: true })],
        [h(7)], [h(5)],
        [q(7), q(6)], [q(2), q(3)],
        [h(4, { tieToNextBar: true })], [h(4, { tieFromPrevBar: true })],
        [e(13, { slurStart: true }), e(2), e(3), e(4, { slurEnd: true })],
        [h(7)], [h(6)],
        [q(7), q(6)], [q(2), q(3)],
        [h(4, { tieToNextBar: true })], [h(4, { tieFromPrevBar: true })], [h(6)],
        [e(5, { slurStart: true }), e(6), e(5), e(4, { slurEnd: true })],
        [h(7)], [h(5)],
        [q(8), q(7)], [q(6), q(5)],
        [h(4, { tieToNextBar: true })], [h(4, { tieFromPrevBar: true })], [h(6)],
        [e(6, { slurStart: true }), e(7), e(6), e(5, { slurEnd: true })],
        [q(4), q(3)], [q(2), q(4)],
        [h(5, { tieToNextBar: true })], [q(5, { tieFromPrevBar: true }), er(), qr()],
      ];
      break;
    case 6:
      // Bb major scale (memorize)
      rawBars = [
        [q(5), e(6), e(7), e(8), e(9), e(10), e(11)],
        [q(12), e(11), e(10), e(9), e(8), e(7), e(6)],
        [w(5)],
      ];
      break;
    default: {
      let s = seed >>> 0;
      const rand = () => {
        s = (s * 1664525 + 1013904223) >>> 0;
        return s / 4294967296;
      };
      const pickPool = [1, 2, 3, 4, 5, 6, 7, 8, 9];
      const p = () => pickPool[Math.floor(rand() * pickPool.length)];
      for (let m = 0; m < 7; m++) {
        if (rand() < 0.5) {
          rawBars.push([q(p()), q(p()), e(p()), e(p()), q(p())]);
        } else {
          rawBars.push([h(p()), q(p()), q(p())]);
        }
      }
      rawBars.push([w(5)]);
      break;
    }
  }

  const measures: GeneratedMeasure[] = rawBars.map((notes, index) => ({
    index,
    notes,
  }));

  const stepInfo = LESSONS[16].steps.find((s) => s.step === step) ?? LESSONS[16].steps[0];
  const beatsPerBar = timeSignature === '2/4' ? 2 : 4;

  return {
    id: `lesson17-${instrumentId}-step${step}-${seed}`,
    title: `${stepInfo.label}: Sib Maior (2 Bemóis)`,
    subtitle: stepInfo.focus,
    pedagogicalTip:
      'Na armadura de Sib Maior, todo Si e todo Mi são bemóis (Sib e Mib).',
    module: step === 6 ? 'scales' : 'rhythm',
    level: 'intermediate',
    instrument,
    keySignature: 'Bb',
    timeSignature,
    recommendedBpm: timeSignature === '2/4' ? 88 : 76,
    measures,
    totalBeats: measures.length * beatsPerBar,
    tonicConcertMidi: bbScale[5].writtenMidi + t,
  };
}

function generateLesson18(
  instrumentId: InstrumentId,
  step: number,
  seed: number
): Exercise {
  const instrument = INSTRUMENTS[instrumentId];
  const t = instrument.transposeSemitones;
  const isBass = instrument.clef === 'bass';
  const clef = instrument.clef;

  const octShift = isBass ? -24 : 0;
  const octBase = isBass ? 2 : 4;
  const octHigh = isBass ? 3 : 5;

  // 0:C4, 1:D4, 2:E4, 3:F4, 4:G4, 5:A4, 6:Bb4, 7:B4(in C), 8:C5, 9:D5, 10:Eb5(in Bb), 11:E5, 12:F5, 13:G5, 14:F#5_acc, 15:Bnat4_acc
  const notes: LessonNoteDef[] = [
    { vexKey: `c/${octBase}`, writtenMidi: 60 + octShift, ptName: 'Dó4' }, // 0
    { vexKey: `d/${octBase}`, writtenMidi: 62 + octShift, ptName: 'Ré4' }, // 1
    { vexKey: `e/${octBase}`, writtenMidi: 64 + octShift, ptName: 'Mi4' }, // 2
    { vexKey: `f/${octBase}`, writtenMidi: 65 + octShift, ptName: 'Fá4' }, // 3
    { vexKey: `g/${octBase}`, writtenMidi: 67 + octShift, ptName: 'Sol4' }, // 4
    { vexKey: `a/${octBase}`, writtenMidi: 69 + octShift, ptName: 'Lá4' }, // 5
    { vexKey: `b/${octBase}`, writtenMidi: 70 + octShift, ptName: 'Sib4' }, // 6
    { vexKey: `b/${octBase}`, writtenMidi: 71 + octShift, ptName: 'Si4' }, // 7
    { vexKey: `c/${octHigh}`, writtenMidi: 72 + octShift, ptName: 'Dó5' }, // 8
    { vexKey: `d/${octHigh}`, writtenMidi: 74 + octShift, ptName: 'Ré5' }, // 9
    { vexKey: `e/${octHigh}`, writtenMidi: 75 + octShift, ptName: 'Mib5' }, // 10
    { vexKey: `e/${octHigh}`, writtenMidi: 76 + octShift, ptName: 'Mi5' }, // 11
    { vexKey: `f/${octHigh}`, writtenMidi: 77 + octShift, ptName: 'Fá5' }, // 12
    { vexKey: `g/${octHigh}`, writtenMidi: 79 + octShift, ptName: 'Sol5' }, // 13
    { vexKey: `f/${octHigh}`, writtenMidi: 78 + octShift, ptName: 'Fá#5', accidental: '#' }, // 14
    { vexKey: `b/${octBase}`, writtenMidi: 71 + octShift, ptName: 'Si♮4', accidental: 'n' }, // 15
  ];

  const h = (idx: number) => makeLessonNote(notes[idx], 'h', 2, t);
  const qd = (idx: number) => makeLessonNote(notes[idx], 'qd', 1.5, t);
  const q = (idx: number) => makeLessonNote(notes[idx], 'q', 1, t);
  const e = (idx: number, extra?: Partial<GeneratedNote>) => ({
    ...makeLessonNote(notes[idx], '8', 0.5, t),
    ...extra,
  });
  const er = () => makeLessonRest(clef, '8', 0.5);

  let rawBars: GeneratedNote[][] = [];
  let keySignature: 'C' | 'F' | 'Bb' = 'C';
  let timeSignature: '2/4' | '4/4' = '2/4';

  switch (step) {
    case 1:
      // Rhythmic patterns a..j (mixed 2/4 and 4/4, rendered cleanly in 4/4 or 2/4 - here we use 2/4 for a..g and 4/4 note)
      keySignature = 'C';
      timeSignature = '2/4';
      rawBars = [
        [e(8), e(8), e(8), e(8)], [h(8)], // a
        [e(8), e(8), e(8), er()], [h(8)], // b
        [e(8), er(), e(8), e(8)], [h(8)], // c
        [er(), e(8), e(8), e(8)], [h(8)], // d
        [e(8), e(8), er(), e(8)], [h(8)], // e
        [e(8), er(), e(8), er()], [h(8)], // f
        [er(), e(8), er(), e(8)], [h(8)], // g
      ];
      break;
    case 2:
      keySignature = 'Bb';
      timeSignature = '2/4';
      rawBars = [
        [e(6), e(8), e(9), er()],
        [e(8), e(9), e(10), er()],
        [e(9), e(10), e(12), er()],
        [e(10), e(9), e(8), er()],
        [e(8), e(9), e(10), er()],
        [e(9), e(8), e(6), er()],
        [e(8), e(6), e(5), er()],
        [e(6, { slurStart: true }), e(8, { slurEnd: true }), e(6), er()],
        [e(12), e(10), e(9), er()],
        [e(12), e(10), e(9), er()],
        [e(10), e(9), e(8), er()],
        [e(9), e(8), e(6), er()],
        [e(8), e(6), e(5), er()],
        [e(6), e(5), e(4), er()],
        [e(3), e(4), e(5), er()],
        [e(6, { slurStart: true }), e(8, { slurEnd: true }), e(6), er()],
      ];
      break;
    case 3:
      keySignature = 'F';
      timeSignature = '2/4';
      rawBars = [
        [e(3), er(), e(4), e(5)],
        [e(3), er(), e(4), e(5)],
        [e(4), er(), e(5), e(6)],
        [q(3), q(5)],
        [e(8), er(), e(9), e(11)],
        [e(9), er(), e(11), e(12)],
        [e(8), er(), e(15), e(8)],
        [e(9, { slurStart: true }), e(8, { slurEnd: true }), e(6), er()],
        [e(8), er(), e(9), e(11)],
        [e(12), e(11), e(9), er()],
        [e(8), er(), e(9), e(11)],
        [q(8), q(5)],
        [e(3), er(), e(4), e(5)],
        [e(4), er(), e(5), e(6)],
        [e(8), e(9), e(11), e(12)],
        [e(12, { slurStart: true }), e(9, { slurEnd: true }), e(12), er()],
      ];
      break;
    case 4:
      keySignature = 'C';
      timeSignature = '2/4';
      rawBars = [
        [h(8)], [er(), e(8), e(9), e(11)], [q(12), q(11)], [q(8), q(9)], [h(4)],
        [er(), e(4), e(5), e(7)], [h(8)], [h(8)],
        [h(4)], [er(), e(4), e(5), e(7)], [q(8), q(9)], [q(11), q(8)],
        [er(), e(12), e(11), e(9)], [er(), e(11), e(9), e(8)],
        [er(), e(9), e(8), e(7)], [h(8)],
      ];
      break;
    case 5:
      keySignature = 'C';
      timeSignature = '2/4';
      rawBars = [
        [e(8), e(9), er(), e(8)], [q(11), q(8)],
        [e(8), e(9), er(), e(8)], [h(11)],
        [e(4), e(5), e(7), e(8)], [e(9), e(11), er(), e(9)],
        [q(12), q(11)], [h(9)],
        [e(9), e(11), er(), e(9)], [qd(12), e(11)],
        [e(9), e(8), er(), e(9)], [h(13)],
        [e(13), e(14), e(13), e(12)], [q(11), q(9)],
        [e(8), e(9), er(), e(8)], [h(8)],
      ];
      break;
    default: {
      keySignature = 'C';
      timeSignature = '2/4';
      let s = seed >>> 0;
      const rand = () => {
        s = (s * 1664525 + 1013904223) >>> 0;
        return s / 4294967296;
      };
      const pickPool = [4, 5, 7, 8, 9, 11, 12];
      const p = () => pickPool[Math.floor(rand() * pickPool.length)];
      for (let m = 0; m < 7; m++) {
        const roll = rand();
        if (roll < 0.35) {
          rawBars.push([e(p()), er(), e(p()), e(p())]);
        } else if (roll < 0.7) {
          rawBars.push([er(), e(p()), e(p()), e(p())]);
        } else {
          rawBars.push([e(p()), e(p()), e(p()), er()]);
        }
      }
      rawBars.push([h(8)]);
      break;
    }
  }

  const measures: GeneratedMeasure[] = rawBars.map((notes, index) => ({
    index,
    notes,
  }));

  const stepInfo = LESSONS[17].steps.find((s) => s.step === step) ?? LESSONS[17].steps[0];
  const beatsPerBar = timeSignature === '2/4' ? 2 : 4;

  return {
    id: `lesson18-${instrumentId}-step${step}-${seed}`,
    title: `${stepInfo.label}: Pausas de Colcheia`,
    subtitle: stepInfo.focus,
    pedagogicalTip:
      'Conte os contratempos com clareza ("1 e 2 e"), mantendo o pulso firme durante as pausas de colcheia.',
    module: 'rhythm',
    level: 'intermediate',
    instrument,
    keySignature,
    timeSignature,
    recommendedBpm: 72,
    measures,
    totalBeats: measures.length * beatsPerBar,
    tonicConcertMidi:
      (keySignature === 'Bb' ? notes[6].writtenMidi : keySignature === 'F' ? notes[3].writtenMidi : notes[8].writtenMidi) + t,
  };
}

function generateLesson19(
  instrumentId: InstrumentId,
  step: number,
  seed: number
): Exercise {
  const instrument = INSTRUMENTS[instrumentId];
  const t = instrument.transposeSemitones;
  const isBass = instrument.clef === 'bass';
  const clef = instrument.clef;

  const octShift = isBass ? -24 : 0;
  const octBase = isBass ? 2 : 4;
  const octHigh = isBass ? 3 : 5;
  const octTop = isBass ? 4 : 6;

  // 0:C4, 1:D4, 2:E4, 3:F4, 4:G4, 5:A4, 6:B4(in C/G), 7:Bb4(in F), 8:C5, 9:D5, 10:E5, 11:F5, 12:G5, 13:A5, 14:B5, 15:C6, 16:D6
  // 17:F#4(in G), 18:F#4_acc, 19:Bb4_acc
  const notes: LessonNoteDef[] = [
    { vexKey: `c/${octBase}`, writtenMidi: 60 + octShift, ptName: 'Dó4' }, // 0
    { vexKey: `d/${octBase}`, writtenMidi: 62 + octShift, ptName: 'Ré4' }, // 1
    { vexKey: `e/${octBase}`, writtenMidi: 64 + octShift, ptName: 'Mi4' }, // 2
    { vexKey: `f/${octBase}`, writtenMidi: 65 + octShift, ptName: 'Fá4' }, // 3
    { vexKey: `g/${octBase}`, writtenMidi: 67 + octShift, ptName: 'Sol4' }, // 4
    { vexKey: `a/${octBase}`, writtenMidi: 69 + octShift, ptName: 'Lá4' }, // 5
    { vexKey: `b/${octBase}`, writtenMidi: 71 + octShift, ptName: 'Si4' }, // 6
    { vexKey: `b/${octBase}`, writtenMidi: 70 + octShift, ptName: 'Sib4' }, // 7
    { vexKey: `c/${octHigh}`, writtenMidi: 72 + octShift, ptName: 'Dó5' }, // 8
    { vexKey: `d/${octHigh}`, writtenMidi: 74 + octShift, ptName: 'Ré5' }, // 9
    { vexKey: `e/${octHigh}`, writtenMidi: 76 + octShift, ptName: 'Mi5' }, // 10
    { vexKey: `f/${octHigh}`, writtenMidi: 77 + octShift, ptName: 'Fá5' }, // 11
    { vexKey: `g/${octHigh}`, writtenMidi: 79 + octShift, ptName: 'Sol5' }, // 12
    { vexKey: `a/${octHigh}`, writtenMidi: 81 + octShift, ptName: 'Lá5' }, // 13
    { vexKey: `b/${octHigh}`, writtenMidi: 83 + octShift, ptName: 'Si5' }, // 14
    { vexKey: `c/${octTop}`, writtenMidi: 84 + octShift, ptName: 'Dó6' }, // 15
    { vexKey: `d/${octTop}`, writtenMidi: 86 + octShift, ptName: 'Ré6' }, // 16
    { vexKey: `f/${octBase}`, writtenMidi: 66 + octShift, ptName: 'Fá#4' }, // 17
    { vexKey: `f/${octBase}`, writtenMidi: 66 + octShift, ptName: 'Fá#4', accidental: '#' }, // 18
    { vexKey: `b/${octBase}`, writtenMidi: 70 + octShift, ptName: 'Sib4', accidental: 'b' }, // 19
  ];

  const w = (idx: number) => makeLessonNote(notes[idx], 'w', 4, t);
  const h = (idx: number, extra?: Partial<GeneratedNote>) => ({
    ...makeLessonNote(notes[idx], 'h', 2, t),
    ...extra,
  });
  const q = (idx: number, extra?: Partial<GeneratedNote>) => ({
    ...makeLessonNote(notes[idx], 'q', 1, t),
    ...extra,
  });
  const e = (idx: number, extra?: Partial<GeneratedNote>) => ({
    ...makeLessonNote(notes[idx], '8', 0.5, t),
    ...extra,
  });
  const wr = () => makeLessonRest(clef, 'w', 4);
  const qr = () => makeLessonRest(clef, 'q', 1);
  const er = () => makeLessonRest(clef, '8', 0.5);

  let rawBars: GeneratedNote[][] = [];
  let keySignature: 'C' | 'F' | 'G' = 'C';
  let timeSignature: '4/4' | '3/4' = '4/4';

  switch (step) {
    case 1:
      keySignature = 'F';
      rawBars = [
        [q(3), er(), e(4), q(5), q(3)], [h(4), h(7)],
        [q(4), er(), e(5), q(7), q(4)], [h(5), h(8)],
        [q(8), er(), e(9), q(10), q(8)], [q(7), er(), e(8), q(9), q(5)],
        [q(4), er(), e(5), q(7), q(4)], [q(3), q(4), q(5), q(8)],
        [q(8), qr(), er(), e(7), q(5)], [q(8), qr(), er(), e(4), q(5)],
        [q(7), qr(), er(), e(4), q(3)], [q(4), qr(), er(), e(3), e(4), e(5)],
        [q(4), q(5), q(7), er(), e(8)], [q(9), q(10), q(11), q(12)],
        [q(9), q(7), q(8), q(5)], [h(3, { slurStart: true }), q(3, { slurEnd: true }), qr()],
      ];
      break;
    case 2:
      keySignature = 'G';
      timeSignature = '3/4';
      rawBars = [
        [q(4), er(), e(5), q(6)], [q(8), q(6), q(5)], [q(4), er(), e(17), q(4)], [q(5), q(4), q(1)],
        [q(17), er(), e(4), q(5)], [q(4), er(), e(5), q(6)], [q(4), er(), e(5), q(6)], [h(5), qr()],
        [q(4), er(), e(5), q(17)], [q(4), q(5), q(6)], [q(8), q(6), q(5)], [q(5), q(4), q(1)],
        [q(4), er(), e(17), q(4)], [q(5), q(4), q(1)], [q(17), er(), e(1), q(17)], [h(4), qr()],
      ];
      break;
    case 3:
      // Accents (>) after eighth rests
      keySignature = 'C';
      rawBars = [
        [q(8), er(), e(8), h(12, { articulation: 'accent' })],
        [q(13), er(), e(10), er(), e(12, { articulation: 'accent' })],
        [q(12), er(), e(10), er(), e(8), h(4, { articulation: 'accent' })],
        [q(5), er(), e(4), er(), e(2), h(0, { articulation: 'accent' })],
        [q(1), er(), e(4), er(), e(6), h(9, { articulation: 'accent' })],
        [q(9), er(), e(10), er(), e(11), h(12, { articulation: 'accent' })],
        [q(10), er(), e(8), er(), e(9), h(11, { articulation: 'accent' })],
        [q(12), er(), e(10), er(), e(8), h(12, { articulation: 'accent' })],
      ];
      break;
    case 4:
      // Slurred arpeggios starting on eighth rest + F#4 / Bb4
      keySignature = 'C';
      rawBars = [
        [er(), e(2, { slurStart: true }), e(4), e(8, { slurEnd: true }), er(), e(4, { slurStart: true }), e(8), e(10, { slurEnd: true })],
        [er(), e(2, { slurStart: true }), e(4), e(8, { slurEnd: true }), er(), e(4, { slurStart: true }), e(8), e(10, { slurEnd: true })],
        [er(), e(2, { slurStart: true }), e(4), e(6), e(9), e(11), e(10), e(8, { slurEnd: true })],
        [er(), e(1, { slurStart: true }), e(4), e(6, { slurEnd: true }), er(), e(4, { slurStart: true }), e(6), e(9, { slurEnd: true })],
        [er(), e(0, { slurStart: true }), e(2), e(4), e(10), e(8), e(4), e(2, { slurEnd: true })],
        [er(), e(1, { slurStart: true }), e(5), e(8), e(11), e(9), e(5), e(1, { slurEnd: true })],
        [er(), e(1, { slurStart: true }), e(18), e(5), e(9), e(8), e(5), e(1, { slurEnd: true })],
        [er(), e(4, { slurStart: true }), e(5), e(6), e(8), e(9, { slurEnd: true }), q(12), qr()],
        [er(), e(4, { slurStart: true }), e(5), e(6), e(8), e(9), e(12), e(10, { slurEnd: true })],
        [er(), e(4, { slurStart: true }), e(5), e(6), e(8), e(10), e(9), e(8, { slurEnd: true })],
        [er(), e(4, { slurStart: true }), e(5), e(6), e(8), e(9), e(10), e(12, { slurEnd: true })],
        [er(), e(6, { slurStart: true }), e(8), e(9), e(11), e(12), e(10), e(19, { slurEnd: true })],
        [er(), e(5, { slurStart: true }), e(8), e(10), e(11), e(13), e(12), e(10, { slurEnd: true })],
        [er(), e(4, { slurStart: true }), e(8), e(10), e(12), e(10), e(8), e(4, { slurEnd: true })],
        [er(), e(4, { slurStart: true }), e(6), e(9), e(11), e(9), e(6), e(4, { slurEnd: true })],
        [er(), e(2, { slurStart: true }), e(4), e(8), e(10, { slurEnd: true }), q(8), qr()],
      ];
      break;
    case 5:
      // Introduce high D6 (index 16)
      keySignature = 'C';
      rawBars = [
        [w(15)], [w(16)], [w(15)], [wr()],
        [h(15), h(16)], [w(15)], [wr()],
        [q(15, { slurStart: true }), q(16), q(15), q(14)],
        [q(15), q(16), h(14, { slurEnd: true })],
        [w(15)],
      ];
      break;
    default: {
      keySignature = 'C';
      let s = seed >>> 0;
      const rand = () => {
        s = (s * 1664525 + 1013904223) >>> 0;
        return s / 4294967296;
      };
      const pickPool = [4, 5, 6, 8, 9, 10, 11, 12];
      const p = () => pickPool[Math.floor(rand() * pickPool.length)];
      for (let m = 0; m < 7; m++) {
        if (rand() < 0.5) {
          rawBars.push([q(p()), er(), e(p()), h(p(), { articulation: 'accent' })]);
        } else {
          rawBars.push([er(), e(p()), e(p()), e(p()), er(), e(p()), e(p()), e(p())]);
        }
      }
      rawBars.push([h(8), qr(), qr()]);
      break;
    }
  }

  const measures: GeneratedMeasure[] = rawBars.map((notes, index) => ({
    index,
    notes,
  }));

  const stepInfo = LESSONS[18].steps.find((s) => s.step === step) ?? LESSONS[18].steps[0];
  const beatsPerBar = timeSignature === '3/4' ? 3 : 4;

  return {
    id: `lesson19-${instrumentId}-step${step}-${seed}`,
    title: `${stepInfo.label}: Pausas de Colcheia e Acentos`,
    subtitle: stepInfo.focus,
    pedagogicalTip:
      'Nas notas com acento (>), ataque com firmeza de língua e ar sem perder a qualidade do som.',
    module: step === 5 ? 'long_tones' : 'rhythm',
    level: 'intermediate',
    instrument,
    keySignature,
    timeSignature,
    recommendedBpm: 76,
    measures,
    totalBeats: measures.length * beatsPerBar,
    tonicConcertMidi: (keySignature === 'F' ? notes[3].writtenMidi : keySignature === 'G' ? notes[4].writtenMidi : notes[8].writtenMidi) + t,
  };
}

function generateLesson20(
  instrumentId: InstrumentId,
  step: number,
  seed: number
): Exercise {
  const instrument = INSTRUMENTS[instrumentId];
  const t = instrument.transposeSemitones;
  const isBass = instrument.clef === 'bass';
  const clef = instrument.clef;

  const octShift = isBass ? -24 : 0;
  const octBase = isBass ? 2 : 4;
  const octHigh = isBass ? 3 : 5;
  const octTop = isBass ? 4 : 6;

  // 0:E4, 1:F4, 2:G4, 3:A4, 4:Bb4(in F/Bb), 5:B4(in C/G), 6:C5, 7:D5, 8:Eb5(in Bb), 9:E5, 10:F5, 11:G5, 12:A5, 13:Bb5(in Bb), 14:C6
  // 15:F#4(in G), 16:Bnat4_acc, 17:C#5_acc, 18:Eb5_acc, 19:F#5_acc
  const notes: LessonNoteDef[] = [
    { vexKey: `e/${octBase}`, writtenMidi: 64 + octShift, ptName: 'Mi4' }, // 0
    { vexKey: `f/${octBase}`, writtenMidi: 65 + octShift, ptName: 'Fá4' }, // 1
    { vexKey: `g/${octBase}`, writtenMidi: 67 + octShift, ptName: 'Sol4' }, // 2
    { vexKey: `a/${octBase}`, writtenMidi: 69 + octShift, ptName: 'Lá4' }, // 3
    { vexKey: `b/${octBase}`, writtenMidi: 70 + octShift, ptName: 'Sib4' }, // 4
    { vexKey: `b/${octBase}`, writtenMidi: 71 + octShift, ptName: 'Si4' }, // 5
    { vexKey: `c/${octHigh}`, writtenMidi: 72 + octShift, ptName: 'Dó5' }, // 6
    { vexKey: `d/${octHigh}`, writtenMidi: 74 + octShift, ptName: 'Ré5' }, // 7
    { vexKey: `e/${octHigh}`, writtenMidi: 75 + octShift, ptName: 'Mib5' }, // 8
    { vexKey: `e/${octHigh}`, writtenMidi: 76 + octShift, ptName: 'Mi5' }, // 9
    { vexKey: `f/${octHigh}`, writtenMidi: 77 + octShift, ptName: 'Fá5' }, // 10
    { vexKey: `g/${octHigh}`, writtenMidi: 79 + octShift, ptName: 'Sol5' }, // 11
    { vexKey: `a/${octHigh}`, writtenMidi: 81 + octShift, ptName: 'Lá5' }, // 12
    { vexKey: `b/${octHigh}`, writtenMidi: 82 + octShift, ptName: 'Sib5' }, // 13
    { vexKey: `c/${octTop}`, writtenMidi: 84 + octShift, ptName: 'Dó6' }, // 14
    { vexKey: `f/${octBase}`, writtenMidi: 66 + octShift, ptName: 'Fá#4' }, // 15
    { vexKey: `b/${octBase}`, writtenMidi: 71 + octShift, ptName: 'Si♮4', accidental: 'n' }, // 16
    { vexKey: `c/${octHigh}`, writtenMidi: 73 + octShift, ptName: 'Dó#5', accidental: '#' }, // 17
    { vexKey: `e/${octHigh}`, writtenMidi: 75 + octShift, ptName: 'Mib5', accidental: 'b' }, // 18
    { vexKey: `f/${octHigh}`, writtenMidi: 78 + octShift, ptName: 'Fá#5', accidental: '#' }, // 19
  ];

  const w = (idx: number) => makeLessonNote(notes[idx], 'w', 4, t);
  const h = (idx: number, extra?: Partial<GeneratedNote>) => ({
    ...makeLessonNote(notes[idx], 'h', 2, t),
    ...extra,
  });
  const q = (idx: number, extra?: Partial<GeneratedNote>) => ({
    ...makeLessonNote(notes[idx], 'q', 1, t),
    ...extra,
  });
  const wr = () => makeLessonRest(clef, 'w', 4);
  const hr = () => makeLessonRest(clef, 'h', 2);

  let rawBars: GeneratedNote[][] = [];
  let keySignature: 'C' | 'F' | 'G' | 'Bb' = 'C';

  switch (step) {
    case 1:
      keySignature = 'C';
      rawBars = [
        [w(6)], [w(9)], [w(11)], [w(9)], [w(10)], [w(7)], [w(5)], [w(2)],
        [w(6)], [w(14)], [w(12)], [w(10)], [w(11)], [w(0)], [w(6)], [wr()],
      ];
      break;
    case 2:
      keySignature = 'F';
      rawBars = [
        [w(1)], [h(2), h(3)], [h(4), h(3)], [w(2)], [w(3)], [h(1), h(2)], [h(6), h(4)], [h(3), h(2)],
        [w(1)], [h(2), h(4)], [h(3), h(2)], [w(1)], [h(2), h(16)], [h(6), h(7)], [h(9), h(7)], [w(6)],
        [h(3), h(6)], [h(7), hr()], [h(7), h(10)], [h(11), hr()],
        [h(10), h(9)], [h(7), h(17)], [h(7), h(3)], [h(2), hr()],
        [h(6), h(18)], [h(7), hr()], [h(6), h(4)], [h(3), hr()],
        [h(11), h(10)], [h(9), h(7)], [h(6), h(9)], [h(10), hr()],
      ];
      break;
    case 3:
      keySignature = 'G';
      rawBars = [
        [h(2), hr()], [hr(), h(5)], [h(7), hr()], [hr(), h(5)],
        [h(6), hr()], [hr(), h(9)], [h(7), hr()], [hr(), h(5)],
        [h(6), hr()], [hr(), h(3)], [h(5), hr()], [hr(), h(2)],
        [h(3), hr()], [hr(), h(15)], [h(2), h(5)], [h(2), hr()],
      ];
      break;
    case 4:
      keySignature = 'Bb';
      rawBars = [
        [w(4)], [h(2), h(4)], [q(3, { slurStart: true }), q(6, { slurEnd: true }), q(4), q(3)], [w(11)],
        [w(10)], [h(7), h(10)], [q(8, { slurStart: true }), q(11, { slurEnd: true }), q(10), q(8)], [h(7), h(4)],
        [w(4)], [h(6), h(7)], [q(8), q(10), q(11, { slurStart: true }), q(12, { slurEnd: true })], [w(13)],
        [h(12), h(11)], [h(10), h(8)], [q(7), q(6, { slurStart: true }), q(4, { slurEnd: true }), q(3)], [w(4)],
      ];
      break;
    case 5:
      keySignature = 'F';
      rawBars = [
        [h(1), h(2)], [q(3, { slurStart: true }), q(4, { slurEnd: true }), q(16), q(6)], [h(7), h(10)], [h(6), hr()],
        [q(6, { slurStart: true }), q(16, { slurEnd: true }), q(6), q(3)], [w(4)], [q(2, { slurStart: true }), q(3, { slurEnd: true }), q(4), q(6)], [w(3)],
        [h(1), h(2)], [q(3, { slurStart: true }), q(4, { slurEnd: true }), q(16), q(6)], [h(7), h(10)], [h(12), hr()],
        [h(10), h(18)], [h(7), h(19)], [q(11, { slurStart: true }), q(10, { slurEnd: true }), q(9), q(7)], [w(10)],
      ];
      break;
    default: {
      keySignature = 'F';
      let s = seed >>> 0;
      const rand = () => {
        s = (s * 1664525 + 1013904223) >>> 0;
        return s / 4294967296;
      };
      const pickPool = [1, 2, 3, 4, 6, 7, 9, 10];
      const p = () => pickPool[Math.floor(rand() * pickPool.length)];
      for (let m = 0; m < 7; m++) {
        const roll = rand();
        if (roll < 0.35) {
          rawBars.push([h(p()), h(p())]);
        } else if (roll < 0.7) {
          rawBars.push([q(p()), q(p()), h(p())]);
        } else {
          rawBars.push([w(p())]);
        }
      }
      rawBars.push([h(1), hr()]);
      break;
    }
  }

  const measures: GeneratedMeasure[] = rawBars.map((notes, index) => ({
    index,
    notes,
  }));

  const stepInfo = LESSONS[19].steps.find((s) => s.step === step) ?? LESSONS[19].steps[0];

  return {
    id: `lesson20-${instrumentId}-step${step}-${seed}`,
    title: `${stepInfo.label}: Alla Breve (2/2)`,
    subtitle: stepInfo.focus,
    pedagogicalTip:
      'Em Alla Breve (compasso cortado 2/2), sinta 2 tempos por compasso — cada mínima vale 1 batida do metrônomo.',
    module: 'rhythm',
    level: 'intermediate',
    instrument,
    keySignature,
    timeSignature: '2/2',
    recommendedBpm: 120,
    measures,
    totalBeats: measures.length * 4,
    tonicConcertMidi:
      (keySignature === 'F'
        ? notes[1].writtenMidi
        : keySignature === 'G'
          ? notes[2].writtenMidi
          : keySignature === 'Bb'
            ? notes[4].writtenMidi
            : notes[6].writtenMidi) + t,
  };
}

function generateLesson21(
  instrumentId: InstrumentId,
  step: number,
  seed: number
): Exercise {
  const instrument = INSTRUMENTS[instrumentId];
  const t = instrument.transposeSemitones;
  const isBass = instrument.clef === 'bass';
  const clef = instrument.clef;

  const octShift = isBass ? -24 : 0;
  const octBase = isBass ? 2 : 4;
  const octHigh = isBass ? 3 : 5;

  // 0:F4, 1:G4, 2:A4, 3:Bb4(in F/Bb), 4:B4(in C/G), 5:C5, 6:D5, 7:Eb5(in Bb), 8:E5, 9:F5, 10:F#5(in G), 11:G5, 12:A5, 13:Bb5(in Bb)
  // 14:Bnat4_acc, 15:G#4_acc
  const notes: LessonNoteDef[] = [
    { vexKey: `f/${octBase}`, writtenMidi: 65 + octShift, ptName: 'Fá4' }, // 0
    { vexKey: `g/${octBase}`, writtenMidi: 67 + octShift, ptName: 'Sol4' }, // 1
    { vexKey: `a/${octBase}`, writtenMidi: 69 + octShift, ptName: 'Lá4' }, // 2
    { vexKey: `b/${octBase}`, writtenMidi: 70 + octShift, ptName: 'Sib4' }, // 3
    { vexKey: `b/${octBase}`, writtenMidi: 71 + octShift, ptName: 'Si4' }, // 4
    { vexKey: `c/${octHigh}`, writtenMidi: 72 + octShift, ptName: 'Dó5' }, // 5
    { vexKey: `d/${octHigh}`, writtenMidi: 74 + octShift, ptName: 'Ré5' }, // 6
    { vexKey: `e/${octHigh}`, writtenMidi: 75 + octShift, ptName: 'Mib5' }, // 7
    { vexKey: `e/${octHigh}`, writtenMidi: 76 + octShift, ptName: 'Mi5' }, // 8
    { vexKey: `f/${octHigh}`, writtenMidi: 77 + octShift, ptName: 'Fá5' }, // 9
    { vexKey: `f/${octHigh}`, writtenMidi: 78 + octShift, ptName: 'Fá#5' }, // 10
    { vexKey: `g/${octHigh}`, writtenMidi: 79 + octShift, ptName: 'Sol5' }, // 11
    { vexKey: `a/${octHigh}`, writtenMidi: 81 + octShift, ptName: 'Lá5' }, // 12
    { vexKey: `b/${octHigh}`, writtenMidi: 82 + octShift, ptName: 'Sib5' }, // 13
    { vexKey: `b/${octBase}`, writtenMidi: 71 + octShift, ptName: 'Si♮4', accidental: 'n' }, // 14
    { vexKey: `g/${octBase}`, writtenMidi: 68 + octShift, ptName: 'Sol#4', accidental: '#' }, // 15
  ];

  const w = (idx: number, extra?: Partial<GeneratedNote>) => ({
    ...makeLessonNote(notes[idx], 'w', 4, t),
    ...extra,
  });
  const hd = (idx: number) => makeLessonNote(notes[idx], 'hd', 3, t);
  const h = (idx: number, extra?: Partial<GeneratedNote>) => ({
    ...makeLessonNote(notes[idx], 'h', 2, t),
    ...extra,
  });
  const q = (idx: number, extra?: Partial<GeneratedNote>) => ({
    ...makeLessonNote(notes[idx], 'q', 1, t),
    ...extra,
  });
  const hr = () => makeLessonRest(clef, 'h', 2);
  const qr = () => makeLessonRest(clef, 'q', 1);

  let rawBars: GeneratedNote[][] = [];
  let keySignature: 'C' | 'F' | 'G' | 'Bb' = 'G';

  switch (step) {
    case 1:
      keySignature = 'G';
      rawBars = [
        [h(1, { articulation: 'accent' }), q(2, { articulation: 'staccato' }), q(4, { articulation: 'staccato' })],
        [h(5, { articulation: 'accent' }), q(4, { articulation: 'staccato' }), q(2, { articulation: 'staccato' })],
        [h(4, { articulation: 'accent' }), q(2, { articulation: 'staccato' }), q(1, { articulation: 'staccato' })],
        [w(6)],
        [h(12, { articulation: 'accent' }), q(11, { articulation: 'staccato' }), q(10, { articulation: 'staccato' })],
        [h(11, { articulation: 'accent' }), q(10, { articulation: 'staccato' }), q(8, { articulation: 'staccato' })],
        [h(10, { articulation: 'accent' }), q(8, { articulation: 'staccato' }), q(6, { articulation: 'staccato' })],
        [h(8, { articulation: 'accent' }), q(6, { articulation: 'staccato' }), q(5, { articulation: 'staccato' })],
        [h(4, { articulation: 'accent' }), q(5, { articulation: 'staccato' }), q(6, { articulation: 'staccato' })],
        [h(8, { articulation: 'accent' }), q(10, { articulation: 'staccato' }), q(11, { articulation: 'staccato' })],
        [h(10, { articulation: 'accent' }), q(8, { articulation: 'staccato' }), q(6, { articulation: 'staccato' })],
        [w(11, { breathAfter: true })],
        [h(12, { articulation: 'accent' }), q(11, { articulation: 'staccato' }), q(10, { articulation: 'staccato' })],
        [h(11, { articulation: 'accent' }), q(10, { articulation: 'staccato' }), q(8, { articulation: 'staccato' })],
        [h(10, { articulation: 'accent' }), q(8, { articulation: 'staccato' }), q(6, { articulation: 'staccato' })],
        [w(11)],
      ];
      break;
    case 2:
      keySignature = 'Bb';
      rawBars = [
        [q(3, { articulation: 'staccato' }), q(5, { articulation: 'staccato' }), h(6, { articulation: 'accent' })],
        [q(7, { articulation: 'staccato' }), q(6, { articulation: 'staccato' }), h(5, { articulation: 'accent' })],
        [q(6, { articulation: 'staccato' }), q(5, { articulation: 'staccato' }), h(3, { articulation: 'accent' })],
        [h(0, { articulation: 'accent' }), hr()],
        [q(6, { articulation: 'staccato' }), q(7, { articulation: 'staccato' }), h(9, { articulation: 'accent' })],
        [q(11, { articulation: 'staccato' }), q(9, { articulation: 'staccato' }), h(7, { articulation: 'accent' })],
        [q(9, { articulation: 'staccato' }), q(11, { articulation: 'staccato' }), h(12, { articulation: 'accent' })],
        [h(13, { articulation: 'accent' }), hr()],
        [q(13, { articulation: 'staccato' }), q(12, { articulation: 'staccato' }), h(11, { articulation: 'accent' })],
        [q(9, { articulation: 'staccato' }), q(11, { articulation: 'staccato' }), h(12, { articulation: 'accent' })],
        [q(11, { articulation: 'staccato' }), q(9, { articulation: 'staccato' }), h(7, { articulation: 'accent' })],
        [h(6, { articulation: 'accent' }), hr()],
        [q(7, { articulation: 'staccato' }), q(6, { articulation: 'staccato' }), h(5, { articulation: 'accent' })],
        [q(3, { articulation: 'staccato' }), q(5, { articulation: 'staccato' }), h(6, { articulation: 'accent' })],
        [q(5, { articulation: 'staccato' }), q(3, { articulation: 'staccato' }), h(2, { articulation: 'accent' })],
        [h(3), hr()],
      ];
      break;
    case 3:
      // Alla Breve March (32 bars in F)
      keySignature = 'F';
      rawBars = [
        [w(5, { tieToNextBar: true })], [q(5, { tieFromPrevBar: true }), q(14), q(5), q(6)], [w(5)], [w(2)],
        [w(1, { tieToNextBar: true })], [q(1, { tieFromPrevBar: true }), q(15), q(2), q(3)], [w(1, { tieToNextBar: true })], [h(1, { tieFromPrevBar: true }), hr()],
        [w(1, { tieToNextBar: true })], [q(1, { tieFromPrevBar: true }), q(2), q(3), q(1)], [w(5)], [w(2)],
        [w(6, { tieToNextBar: true })], [q(6, { tieFromPrevBar: true }), q(5), q(6), q(8)], [w(6, { tieToNextBar: true })], [h(6, { tieFromPrevBar: true }), hr()],
        [w(5, { tieToNextBar: true })], [q(5, { tieFromPrevBar: true }), q(14), q(5), q(6)], [w(5)], [w(2)],
        [w(6, { tieToNextBar: true })], [q(6, { tieFromPrevBar: true }), q(5), q(3), q(2)], [w(1, { tieToNextBar: true })], [h(1, { tieFromPrevBar: true }), hr()],
        [w(0, { tieToNextBar: true })], [q(0, { tieFromPrevBar: true }), q(1), q(2), q(1)], [w(5)], [w(2)],
        [w(6, { tieToNextBar: true })], [q(6, { tieFromPrevBar: true }), q(5), q(9), q(8)], [w(9, { tieToNextBar: true })], [h(9, { tieFromPrevBar: true }), hr()],
      ];
      break;
    case 4:
      // Key of C: tied half+quarter vs dotted half+quarter in 2/2
      keySignature = 'C';
      rawBars = [
        [h(8, { slurStart: true }), q(8, { slurEnd: true }), q(9)],
        [h(8, { slurStart: true }), q(8, { slurEnd: true }), q(6)],
        [h(5, { slurStart: true }), q(5, { slurEnd: true }), q(4)],
        [h(5, { slurStart: true }), q(5, { slurEnd: true }), qr()],
        [hd(8), q(9)], [hd(8), q(6)], [hd(5), q(4)], [hd(5), qr()],
        [hd(1), q(2)], [hd(4), q(5)], [hd(6), q(8)], [hd(9), qr()],
        [hd(8), q(6)], [hd(5), q(4)], [hd(2), q(1)], [hd(5), qr()],
      ];
      break;
    default: {
      keySignature = 'G';
      let s = seed >>> 0;
      const rand = () => {
        s = (s * 1664525 + 1013904223) >>> 0;
        return s / 4294967296;
      };
      const pickPool = [1, 2, 4, 5, 6, 8, 10, 11];
      const p = () => pickPool[Math.floor(rand() * pickPool.length)];
      for (let m = 0; m < 7; m++) {
        if (rand() < 0.5) {
          rawBars.push([
            h(p(), { articulation: 'accent' }),
            q(p(), { articulation: 'staccato' }),
            q(p(), { articulation: 'staccato' }),
          ]);
        } else {
          rawBars.push([
            q(p(), { articulation: 'staccato' }),
            q(p(), { articulation: 'staccato' }),
            h(p(), { articulation: 'accent' }),
          ]);
        }
      }
      rawBars.push([w(1)]);
      break;
    }
  }

  const measures: GeneratedMeasure[] = rawBars.map((notes, index) => ({
    index,
    notes,
  }));

  const stepInfo = LESSONS[20].steps.find((s) => s.step === step) ?? LESSONS[20].steps[0];

  return {
    id: `lesson21-${instrumentId}-step${step}-${seed}`,
    title: `${stepInfo.label}: Alla Breve (Staccato e Acentos)`,
    subtitle: stepInfo.focus,
    pedagogicalTip:
      'No staccato em Alla Breve, toque as semínimas leves e curtas (como colcheias seguidas de pausa) sem perder a clareza do acento (>).',
    module: 'rhythm',
    level: 'intermediate',
    instrument,
    keySignature,
    timeSignature: '2/2',
    recommendedBpm: 124,
    measures,
    totalBeats: measures.length * 4,
    tonicConcertMidi:
      (keySignature === 'G'
        ? notes[1].writtenMidi
        : keySignature === 'Bb'
          ? notes[3].writtenMidi
          : keySignature === 'F'
            ? notes[0].writtenMidi
            : notes[5].writtenMidi) + t,
  };
}

function generateLesson22(
  instrumentId: InstrumentId,
  step: number,
  seed: number
): Exercise {
  const instrument = INSTRUMENTS[instrumentId];
  const t = instrument.transposeSemitones;
  const isBass = instrument.clef === 'bass';
  const clef = instrument.clef;

  const octShift = isBass ? -24 : 0;
  const octBase = isBass ? 2 : 4;
  const octHigh = isBass ? 3 : 5;

  // 0:D4, 1:E4, 2:F4, 3:G4, 4:A4, 5:Bb4(in F/Bb), 6:B4(in C), 7:C5, 8:D5, 9:Eb5(in Bb), 10:E5, 11:F5, 12:G5, 13:A5, 14:Bb5(in Bb)
  // 15:F#4_acc, 16:Enat4_acc, 17:D#5_acc, 18:C#5_acc, 19:Dnat5_acc, 20:Cnat5_acc
  const notes: LessonNoteDef[] = [
    { vexKey: `d/${octBase}`, writtenMidi: 62 + octShift, ptName: 'Ré4' }, // 0
    { vexKey: `e/${octBase}`, writtenMidi: 64 + octShift, ptName: 'Mi4' }, // 1
    { vexKey: `f/${octBase}`, writtenMidi: 65 + octShift, ptName: 'Fá4' }, // 2
    { vexKey: `g/${octBase}`, writtenMidi: 67 + octShift, ptName: 'Sol4' }, // 3
    { vexKey: `a/${octBase}`, writtenMidi: 69 + octShift, ptName: 'Lá4' }, // 4
    { vexKey: `b/${octBase}`, writtenMidi: 70 + octShift, ptName: 'Sib4' }, // 5
    { vexKey: `b/${octBase}`, writtenMidi: 71 + octShift, ptName: 'Si4' }, // 6
    { vexKey: `c/${octHigh}`, writtenMidi: 72 + octShift, ptName: 'Dó5' }, // 7
    { vexKey: `d/${octHigh}`, writtenMidi: 74 + octShift, ptName: 'Ré5' }, // 8
    { vexKey: `e/${octHigh}`, writtenMidi: 75 + octShift, ptName: 'Mib5' }, // 9
    { vexKey: `e/${octHigh}`, writtenMidi: 76 + octShift, ptName: 'Mi5' }, // 10
    { vexKey: `f/${octHigh}`, writtenMidi: 77 + octShift, ptName: 'Fá5' }, // 11
    { vexKey: `g/${octHigh}`, writtenMidi: 79 + octShift, ptName: 'Sol5' }, // 12
    { vexKey: `a/${octHigh}`, writtenMidi: 81 + octShift, ptName: 'Lá5' }, // 13
    { vexKey: `b/${octHigh}`, writtenMidi: 82 + octShift, ptName: 'Sib5' }, // 14
    { vexKey: `f/${octBase}`, writtenMidi: 66 + octShift, ptName: 'Fá#4', accidental: '#' }, // 15
    { vexKey: `e/${octBase}`, writtenMidi: 64 + octShift, ptName: 'Mi♮4', accidental: 'n' }, // 16
    { vexKey: `d/${octHigh}`, writtenMidi: 75 + octShift, ptName: 'Ré#5', accidental: '#' }, // 17
    { vexKey: `c/${octHigh}`, writtenMidi: 73 + octShift, ptName: 'Dó#5', accidental: '#' }, // 18
    { vexKey: `d/${octHigh}`, writtenMidi: 74 + octShift, ptName: 'Ré♮5', accidental: 'n' }, // 19
    { vexKey: `c/${octHigh}`, writtenMidi: 72 + octShift, ptName: 'Dó♮5', accidental: 'n' }, // 20
  ];

  const w = (idx: number, extra?: Partial<GeneratedNote>) => ({
    ...makeLessonNote(notes[idx], 'w', 4, t),
    ...extra,
  });
  const h = (idx: number, extra?: Partial<GeneratedNote>) => ({
    ...makeLessonNote(notes[idx], 'h', 2, t),
    ...extra,
  });
  const q = (idx: number, extra?: Partial<GeneratedNote>) => ({
    ...makeLessonNote(notes[idx], 'q', 1, t),
    ...extra,
  });
  const hr = () => makeLessonRest(clef, 'h', 2);
  const qr = () => makeLessonRest(clef, 'q', 1);

  let rawBars: GeneratedNote[][] = [];
  let keySignature: 'C' | 'F' | 'Bb' = 'C';

  switch (step) {
    case 1:
      keySignature = 'C';
      rawBars = [
        [q(7), q(7), q(7), q(7)], [w(7)], // a
        [q(7), q(7), q(7), qr()], [w(7)], // b
        [q(7), qr(), q(7), q(7)], [w(7)], // c
        [qr(), q(7), q(7), q(7)], [w(7)], // d
        [q(7), q(7), qr(), q(7)], [w(7)], // e
        [q(7), qr(), q(7), qr()], [w(7)], // f
        [qr(), q(7), qr(), q(7)], [w(7)], // g
      ];
      break;
    case 2:
      keySignature = 'F';
      rawBars = [
        [q(2, { articulation: 'staccato' }), q(2, { articulation: 'staccato' }), q(2, { articulation: 'staccato' }), qr()],
        [q(2, { articulation: 'staccato' }), q(3, { articulation: 'staccato' }), q(4, { articulation: 'staccato' }), qr()],
        [q(3, { articulation: 'staccato' }), q(3, { articulation: 'staccato' }), q(3, { articulation: 'staccato' }), qr()],
        [q(3, { articulation: 'staccato' }), q(4, { articulation: 'staccato' }), q(5, { articulation: 'staccato' }), qr()],
        [q(4, { articulation: 'staccato' }), q(4, { articulation: 'staccato' }), q(4, { articulation: 'staccato' }), qr()],
        [q(4, { articulation: 'staccato' }), q(5, { articulation: 'staccato' }), q(7, { articulation: 'staccato' }), qr()],
        [q(5, { articulation: 'staccato' }), q(4, { articulation: 'staccato' }), q(3, { articulation: 'staccato' }), q(2, { articulation: 'staccato' })],
        [q(1, { articulation: 'staccato' }), q(3, { articulation: 'staccato' }), q(2, { articulation: 'staccato' }), qr()],
        [q(0, { articulation: 'staccato' }), q(1, { articulation: 'staccato' }), q(2, { articulation: 'staccato' }), q(3, { articulation: 'staccato' })],
        [q(2, { articulation: 'staccato' }), q(1, { articulation: 'staccato' }), q(0, { articulation: 'staccato' }), qr()],
        [q(3, { articulation: 'staccato' }), q(4, { articulation: 'staccato' }), q(5, { articulation: 'staccato' }), q(7, { articulation: 'staccato' })],
        [q(3, { articulation: 'staccato' }), q(15, { articulation: 'staccato' }), q(3, { articulation: 'staccato' }), q(4, { articulation: 'staccato' })],
        [q(5, { articulation: 'staccato' }), q(4, { articulation: 'staccato' }), q(3, { articulation: 'staccato' }), qr()],
        [q(4, { articulation: 'staccato' }), q(5, { articulation: 'staccato' }), q(7, { articulation: 'staccato' }), qr()],
        [q(5, { articulation: 'staccato' }), q(7, { articulation: 'staccato' }), q(8, { articulation: 'staccato' }), qr()],
        [q(7, { articulation: 'staccato' }), q(8, { articulation: 'staccato' }), q(10, { articulation: 'staccato' }), qr()],
        [q(11, { articulation: 'staccato' }), q(10, { articulation: 'staccato' }), q(8, { articulation: 'staccato' }), q(7, { articulation: 'staccato' })],
        [q(11, { articulation: 'staccato' }), qr(), qr(), qr()],
      ];
      break;
    case 3:
      keySignature = 'Bb';
      rawBars = [
        [q(5), qr(), q(7), q(8)], [q(3, { slurStart: true }), q(5, { slurEnd: true }), q(7), q(8)],
        [q(11), qr(), q(10), q(8)], [q(9), qr(), q(8), q(7)],
        [q(8), qr(), q(7), q(5)], [q(7), q(5), q(4), q(3)],
        [q(2), qr(), q(3), q(16)], [h(3, { slurStart: true }), q(3, { slurEnd: true }), qr()],
        [q(5), qr(), q(7), q(8)], [q(3), qr(), q(2), q(3)],
        [q(7), qr(), q(8), q(9)], [q(11), qr(), q(9), q(8)],
        [q(9), qr(), q(8), q(7)], [q(8), qr(), qr(), q(5)],
        [q(11, { slurStart: true }), q(12, { slurEnd: true }), q(11), q(9)],
        [h(8, { slurStart: true }), q(8, { slurEnd: true }), qr()],
      ];
      break;
    case 4:
      // Trio to "Airport" March (32 bars in C)
      keySignature = 'C';
      rawBars = [
        [w(10)],
        [h(11, { slurStart: true }), q(11, { slurEnd: true }), qr()],
        [q(8), q(12), h(12)],
        [w(10)],
        [w(7)],
        [h(8, { slurStart: true }), q(8, { slurEnd: true }), qr()],
        [q(7), q(8), q(10), q(8)],
        [w(7)],
        [w(10)],
        [h(11, { slurStart: true }), q(11, { slurEnd: true }), qr()],
        [q(8), q(7), h(6)],
        [h(17), h(17)],
        [w(10)],
        [h(11, { slurStart: true }), q(11, { slurEnd: true }), qr()],
        [q(13), q(12, { tieToNextBar: true })],
        [q(12, { tieFromPrevBar: true }), q(11), q(18), q(19)],
        [w(10)],
        [h(11, { slurStart: true }), q(11, { slurEnd: true }), qr()],
        [q(8), q(12), h(12)],
        [w(10)],
        [w(7)],
        [h(8, { slurStart: true }), q(8, { slurEnd: true }), qr()],
        [w(8, { tieToNextBar: true })],
        [w(8, { tieFromPrevBar: true })],
        [h(11, { slurStart: true }), q(11, { slurEnd: true }), qr()],
        [q(4), q(3), h(4)],
        [h(5), h(6)],
        [q(7), q(18), q(8), qr()],
        [h(10), h(8)],
        [w(7, { tieToNextBar: true })],
        [q(7, { tieFromPrevBar: true }), qr(), h(3)],
        [q(7), qr(), qr(), qr()],
      ];
      break;
    default: {
      keySignature = 'C';
      let s = seed >>> 0;
      const rand = () => {
        s = (s * 1664525 + 1013904223) >>> 0;
        return s / 4294967296;
      };
      const pickPool = [3, 4, 6, 7, 8, 10, 11, 12];
      const p = () => pickPool[Math.floor(rand() * pickPool.length)];
      for (let m = 0; m < 7; m++) {
        const roll = rand();
        if (roll < 0.4) {
          rawBars.push([q(p()), qr(), q(p()), q(p())]);
        } else if (roll < 0.75) {
          rawBars.push([q(p(), { articulation: 'staccato' }), q(p(), { articulation: 'staccato' }), q(p(), { articulation: 'staccato' }), qr()]);
        } else {
          rawBars.push([qr(), q(p()), q(p()), q(p())]);
        }
      }
      rawBars.push([h(7), hr()]);
      break;
    }
  }

  const measures: GeneratedMeasure[] = rawBars.map((notes, index) => ({
    index,
    notes,
  }));

  const stepInfo = LESSONS[21].steps.find((s) => s.step === step) ?? LESSONS[21].steps[0];

  return {
    id: `lesson22-${instrumentId}-step${step}-${seed}`,
    title: `${stepInfo.label}: Alla Breve (Padrões e Marcha)`,
    subtitle: stepInfo.focus,
    pedagogicalTip:
      'Dica do método: o Ré#5 (D#) usa exatamente o mesmo dedilhado do Mib5 (Eb). Mantenha o pulso firme em 2 tempos por compasso.',
    module: 'rhythm',
    level: 'intermediate',
    instrument,
    keySignature,
    timeSignature: '2/2',
    recommendedBpm: 126,
    measures,
    totalBeats: measures.length * 4,
    tonicConcertMidi:
      (keySignature === 'F' ? notes[2].writtenMidi : keySignature === 'Bb' ? notes[5].writtenMidi : notes[7].writtenMidi) + t,
  };
}

function generateLesson23(
  instrumentId: InstrumentId,
  step: number,
  seed: number
): Exercise {
  const instrument = INSTRUMENTS[instrumentId];
  const t = instrument.transposeSemitones;
  const isBass = instrument.clef === 'bass';
  const clef = instrument.clef;

  const octShift = isBass ? -24 : 0;
  const octBase = isBass ? 2 : 4;
  const octHigh = isBass ? 3 : 5;
  const octTop = isBass ? 4 : 6;

  // D Major: 0:C#4, 1:D4, 2:E4, 3:F#4, 4:G4, 5:A4, 6:B4, 7:C#5, 8:D5, 9:E5, 10:F#5, 11:G5, 12:A5, 13:B5, 14:C#6, 15:D6
  // 16:D#5_acc
  const dScale: LessonNoteDef[] = [
    { vexKey: `c/${octBase}`, writtenMidi: 61 + octShift, ptName: 'Dó#4' }, // 0
    { vexKey: `d/${octBase}`, writtenMidi: 62 + octShift, ptName: 'Ré4' }, // 1
    { vexKey: `e/${octBase}`, writtenMidi: 64 + octShift, ptName: 'Mi4' }, // 2
    { vexKey: `f/${octBase}`, writtenMidi: 66 + octShift, ptName: 'Fá#4' }, // 3
    { vexKey: `g/${octBase}`, writtenMidi: 67 + octShift, ptName: 'Sol4' }, // 4
    { vexKey: `a/${octBase}`, writtenMidi: 69 + octShift, ptName: 'Lá4' }, // 5
    { vexKey: `b/${octBase}`, writtenMidi: 71 + octShift, ptName: 'Si4' }, // 6
    { vexKey: `c/${octHigh}`, writtenMidi: 73 + octShift, ptName: 'Dó#5' }, // 7
    { vexKey: `d/${octHigh}`, writtenMidi: 74 + octShift, ptName: 'Ré5' }, // 8
    { vexKey: `e/${octHigh}`, writtenMidi: 76 + octShift, ptName: 'Mi5' }, // 9
    { vexKey: `f/${octHigh}`, writtenMidi: 78 + octShift, ptName: 'Fá#5' }, // 10
    { vexKey: `g/${octHigh}`, writtenMidi: 79 + octShift, ptName: 'Sol5' }, // 11
    { vexKey: `a/${octHigh}`, writtenMidi: 81 + octShift, ptName: 'Lá5' }, // 12
    { vexKey: `b/${octHigh}`, writtenMidi: 83 + octShift, ptName: 'Si5' }, // 13
    { vexKey: `c/${octTop}`, writtenMidi: 85 + octShift, ptName: 'Dó#6' }, // 14
    { vexKey: `d/${octTop}`, writtenMidi: 86 + octShift, ptName: 'Ré6' }, // 15
    { vexKey: `d/${octHigh}`, writtenMidi: 75 + octShift, ptName: 'Ré#5', accidental: '#' }, // 16
  ];

  const w = (idx: number) => makeLessonNote(dScale[idx], 'w', 4, t);
  const hd = (idx: number) => makeLessonNote(dScale[idx], 'hd', 3, t);
  const h = (idx: number) => makeLessonNote(dScale[idx], 'h', 2, t);
  const qd = (idx: number) => makeLessonNote(dScale[idx], 'qd', 1.5, t);
  const q = (idx: number, extra?: Partial<GeneratedNote>) => ({
    ...makeLessonNote(dScale[idx], 'q', 1, t),
    ...extra,
  });
  const e = (idx: number) => makeLessonNote(dScale[idx], '8', 0.5, t);
  const qr = () => makeLessonRest(clef, 'q', 1);

  let rawBars: GeneratedNote[][] = [];
  let timeSignature: '4/4' | '2/2' = '4/4';

  switch (step) {
    case 1:
      rawBars = [
        [h(1), h(2)], [h(3), h(4)], [h(5), h(6)], [h(7), h(8)],
        [h(9), h(10)], [h(11), h(12)], [h(13), h(14)], [w(15)],
        [h(14), h(13)], [h(12), h(11)], [h(10), h(9)], [h(8), h(7)],
        [h(6), h(5)], [h(4), h(3)], [h(2), h(0)], [w(1)],
      ];
      break;
    case 2:
      rawBars = [
        [h(8), h(5)], [h(8), h(5)], [q(8), q(7), q(6), q(5)], [w(6)],
        [h(1), h(0)], [h(1), h(0)], [q(1), q(2), q(0), q(2)], [w(1)],
      ];
      break;
    case 3:
      timeSignature = '2/2';
      rawBars = [
        [q(1, { slurStart: true }), q(2, { slurEnd: true }), q(3, { articulation: 'staccato' }), q(4, { articulation: 'staccato' })],
        [q(2, { slurStart: true }), q(3, { slurEnd: true }), q(4, { articulation: 'staccato' }), q(5, { articulation: 'staccato' })],
        [q(3, { slurStart: true }), q(4, { slurEnd: true }), q(5, { articulation: 'staccato' }), q(6, { articulation: 'staccato' })],
        [q(4, { slurStart: true }), q(5, { slurEnd: true }), q(6, { articulation: 'staccato' }), q(7, { articulation: 'staccato' })],
        [q(6, { slurStart: true }), q(7, { slurEnd: true }), q(8, { articulation: 'staccato' }), q(9, { articulation: 'staccato' })],
        [q(8, { slurStart: true }), q(9, { slurEnd: true }), q(10, { articulation: 'staccato' }), q(11, { articulation: 'staccato' })],
        [q(10, { slurStart: true }), q(11, { slurEnd: true }), q(12, { articulation: 'staccato' }), q(10, { articulation: 'staccato' })],
        [w(8)],
        [q(10, { slurStart: true }), q(9, { slurEnd: true }), q(8, { articulation: 'staccato' }), q(7, { articulation: 'staccato' })],
        [q(8, { slurStart: true }), q(7, { slurEnd: true }), q(6, { articulation: 'staccato' }), q(5, { articulation: 'staccato' })],
        [q(6, { slurStart: true }), q(5, { slurEnd: true }), q(4, { articulation: 'staccato' }), q(3, { articulation: 'staccato' })],
        [q(4, { slurStart: true }), q(3, { slurEnd: true }), q(2, { articulation: 'staccato' }), q(1, { articulation: 'staccato' })],
        [q(2, { slurStart: true }), q(1, { slurEnd: true }), q(0, { articulation: 'staccato' }), q(1, { articulation: 'staccato' })],
        [w(1)],
      ];
      break;
    case 4:
      timeSignature = '2/2';
      rawBars = [
        [q(1), q(2, { slurStart: true }), q(3, { slurEnd: true }), q(4)],
        [q(2), q(3, { slurStart: true }), q(4, { slurEnd: true }), q(5)],
        [q(3), q(4, { slurStart: true }), q(5, { slurEnd: true }), q(6)],
        [q(4), q(5, { slurStart: true }), q(6, { slurEnd: true }), q(7)],
        [q(5), q(6, { slurStart: true }), q(7, { slurEnd: true }), q(8)],
        [q(6), q(7, { slurStart: true }), q(8, { slurEnd: true }), q(9)],
        [q(7), q(8, { slurStart: true }), q(9, { slurEnd: true }), q(10)],
        [w(8)],
        [q(12), q(11, { slurStart: true }), q(10, { slurEnd: true }), q(9)],
        [q(11), q(10, { slurStart: true }), q(9, { slurEnd: true }), q(8)],
        [q(10), q(9, { slurStart: true }), q(8, { slurEnd: true }), q(7)],
        [q(9), q(8, { slurStart: true }), q(7, { slurEnd: true }), q(6)],
        [q(8), q(7, { slurStart: true }), q(6, { slurEnd: true }), q(5)],
        [q(7), q(6, { slurStart: true }), q(5, { slurEnd: true }), q(4)],
        [q(6), q(5, { slurStart: true }), q(4, { slurEnd: true }), q(3)],
        [q(5), q(3), q(2, { slurStart: true }), q(0, { slurEnd: true })],
        [w(1)],
      ];
      break;
    case 5:
      // America, the Beautiful (16 bars)
      rawBars = [
        [qr(), qr(), qr(), q(5)],
        [qd(5), e(3), q(3), q(5)],
        [qd(5), e(2), q(2), q(3)],
        [q(4), q(5), q(6), q(7)],
        [hd(5), q(5)],
        [qd(5), e(3), q(3), q(5)],
        [qd(5), e(2), q(2), q(9)],
        [q(16), q(9), q(6), q(7)],
        [hd(5), q(5)],
        [qd(5), e(10), q(10), q(9)],
        [qd(8), e(7), q(6), q(5)],
        [q(6), q(7), q(8), q(6)],
        [hd(5), q(5)],
        [qd(5), e(4), q(4), q(5)],
        [qd(5), e(3), q(3), q(5)],
        [q(6), q(8), q(7), q(6)],
        [hd(8)],
      ];
      break;
    default: {
      let s = seed >>> 0;
      const rand = () => {
        s = (s * 1664525 + 1013904223) >>> 0;
        return s / 4294967296;
      };
      const pickPool = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
      const p = () => pickPool[Math.floor(rand() * pickPool.length)];
      for (let m = 0; m < 7; m++) {
        if (rand() < 0.5) {
          rawBars.push([qd(p()), e(p()), q(p()), q(p())]);
        } else {
          rawBars.push([q(p()), q(p()), h(p())]);
        }
      }
      rawBars.push([w(1)]);
      break;
    }
  }

  const measures: GeneratedMeasure[] = rawBars.map((notes, index) => ({
    index,
    notes,
  }));

  const stepInfo = LESSONS[22].steps.find((s) => s.step === step) ?? LESSONS[22].steps[0];

  return {
    id: `lesson23-${instrumentId}-step${step}-${seed}`,
    title: `${stepInfo.label}: Ré Maior (2 Sustenidos)`,
    subtitle: stepInfo.focus,
    pedagogicalTip:
      'Na tonalidade de Ré Maior, lembre-se dos dois sustenidos da armadura: Fá# e Dó# (inclusive no Dó#4 grave e Dó#6 agudo).',
    module: step === 1 ? 'scales' : 'rhythm',
    level: 'intermediate',
    instrument,
    keySignature: 'D',
    timeSignature,
    recommendedBpm: timeSignature === '2/2' ? 116 : 76,
    measures,
    totalBeats: measures.length * 4,
    tonicConcertMidi: dScale[1].writtenMidi + t,
  };
}

function generateLesson24(
  instrumentId: InstrumentId,
  step: number,
  seed: number
): Exercise {
  const instrument = INSTRUMENTS[instrumentId];
  const t = instrument.transposeSemitones;
  const isBass = instrument.clef === 'bass';
  const clef = instrument.clef;

  const octShift = isBass ? -24 : 0;
  const octBase = isBass ? 2 : 4;
  const octHigh = isBass ? 3 : 5;

  // 0:E4, 1:F4, 2:F#4(in G), 3:G4, 4:A4, 5:Bb4(in F/Bb), 6:B4(in C/G), 7:C5, 8:D5, 9:Eb5(in Bb), 10:E5, 11:F5, 12:F#5(in G), 13:G5, 14:A5
  const notes: LessonNoteDef[] = [
    { vexKey: `e/${octBase}`, writtenMidi: 64 + octShift, ptName: 'Mi4' }, // 0
    { vexKey: `f/${octBase}`, writtenMidi: 65 + octShift, ptName: 'Fá4' }, // 1
    { vexKey: `f/${octBase}`, writtenMidi: 66 + octShift, ptName: 'Fá#4' }, // 2
    { vexKey: `g/${octBase}`, writtenMidi: 67 + octShift, ptName: 'Sol4' }, // 3
    { vexKey: `a/${octBase}`, writtenMidi: 69 + octShift, ptName: 'Lá4' }, // 4
    { vexKey: `b/${octBase}`, writtenMidi: 70 + octShift, ptName: 'Sib4' }, // 5
    { vexKey: `b/${octBase}`, writtenMidi: 71 + octShift, ptName: 'Si4' }, // 6
    { vexKey: `c/${octHigh}`, writtenMidi: 72 + octShift, ptName: 'Dó5' }, // 7
    { vexKey: `d/${octHigh}`, writtenMidi: 74 + octShift, ptName: 'Ré5' }, // 8
    { vexKey: `e/${octHigh}`, writtenMidi: 75 + octShift, ptName: 'Mib5' }, // 9
    { vexKey: `e/${octHigh}`, writtenMidi: 76 + octShift, ptName: 'Mi5' }, // 10
    { vexKey: `f/${octHigh}`, writtenMidi: 77 + octShift, ptName: 'Fá5' }, // 11
    { vexKey: `f/${octHigh}`, writtenMidi: 78 + octShift, ptName: 'Fá#5' }, // 12
    { vexKey: `g/${octHigh}`, writtenMidi: 79 + octShift, ptName: 'Sol5' }, // 13
    { vexKey: `a/${octHigh}`, writtenMidi: 81 + octShift, ptName: 'Lá5' }, // 14
  ];

  const hd = (idx: number) => makeLessonNote(notes[idx], 'hd', 3, t);
  const qd = (idx: number, extra?: Partial<GeneratedNote>) => ({
    ...makeLessonNote(notes[idx], 'qd', 1.5, t),
    ...extra,
  });
  const q = (idx: number) => makeLessonNote(notes[idx], 'q', 1, t);
  const e = (idx: number, extra?: Partial<GeneratedNote>) => ({
    ...makeLessonNote(notes[idx], '8', 0.5, t),
    ...extra,
  });
  const er = () => makeLessonRest(clef, '8', 0.5);

  let rawBars: GeneratedNote[][] = [];
  let keySignature: 'C' | 'F' | 'G' | 'Bb' = 'C';

  switch (step) {
    case 1:
      keySignature = 'C';
      rawBars = [
        [hd(7)], [hd(6)], [hd(4)], [hd(3)], [hd(4)], [hd(6)], [hd(7)], [hd(8)],
        [qd(7), qd(8)], [qd(10), qd(7)], [qd(8), qd(6)], [qd(7), qd(4)],
        [qd(6), qd(3)], [qd(7), qd(8)], [qd(10), qd(8)], [hd(7)],
      ];
      break;
    case 2:
      keySignature = 'F';
      rawBars = [
        [e(1), e(3), e(4), qd(1)],
        [e(3), e(4), e(5), qd(3)],
        [e(4), e(5), e(7), qd(4)],
        [e(5), e(7), e(8), qd(5)],
        [e(7), e(8), e(10), qd(7)],
        [e(8), e(10), e(11), qd(8)],
        [e(7), e(8), e(10), qd(7)],
        [e(8), e(10), e(11), qd(8)],
        [e(10), e(11), e(13), qd(10)],
        [e(11), e(10), e(8), qd(7)],
        [e(8), e(7), e(5), qd(4)],
        [e(7), e(5), e(4), qd(3)],
        [e(5), e(4), e(3), qd(1)],
        [e(3), e(4), e(5), qd(3)],
        [e(1), e(3), e(4), qd(1)],
      ];
      break;
    case 3:
      keySignature = 'G';
      rawBars = [
        [e(3), e(4), e(6), e(7), e(6), e(4)],
        [e(6), e(7), e(8), e(10), er(), er()],
        [e(4), e(6), e(7), e(8), e(7), e(6)],
        [e(7), e(8), e(10), e(12), er(), er()],
        [e(8), e(10), e(12), e(13), e(12), e(10)],
        [e(8), e(10), e(12), e(13), er(), er()],
        [e(10), e(12), e(13), e(14), e(13), e(12)],
        [qd(13, { slurStart: true }), e(13, { slurEnd: true }), er(), er()],
        [qd(13, { slurStart: true }), e(13, { slurEnd: true }), er(), er()],
        [e(12), e(10), e(8), e(7), er(), er()],
        [e(10), e(8), e(7), e(6), er(), er()],
        [e(8), e(7), e(6), e(4), er(), er()],
        [qd(6, { slurStart: true }), e(6, { slurEnd: true }), er(), er()],
        [qd(7, { slurStart: true }), e(7, { slurEnd: true }), er(), er()],
        [e(4), e(3), e(2), e(3), er(), er()],
        [qd(3, { slurStart: true }), e(3, { slurEnd: true }), er(), er()],
      ];
      break;
    case 4:
      keySignature = 'Bb';
      rawBars = [
        [q(8), e(9), q(11), e(8)],
        [q(7), e(8), q(9), er()],
        [q(8), e(9), q(11), e(8)],
        [q(7), e(8), q(9), er()],
        [q(11), e(9), q(8), e(7)],
        [q(5), e(7), q(8), er()],
        [q(7), e(8), q(9), er()],
        [q(8), e(9), q(11), e(13)],
        [q(14), e(13), q(11), e(9)],
        [q(11), e(9), q(8), er()],
        [e(9), e(11), e(13), e(11), e(9), e(8)],
        [q(7), e(8), q(9), er()],
        [q(8), er(), q(7), er()],
        [e(5), e(7), e(8), e(7), er(), er()],
        [q(1), er(), q(4), er()],
        [qd(5, { slurStart: true }), e(5, { slurEnd: true }), er(), er()],
      ];
      break;
    default: {
      keySignature = 'F';
      let s = seed >>> 0;
      const rand = () => {
        s = (s * 1664525 + 1013904223) >>> 0;
        return s / 4294967296;
      };
      const pickPool = [1, 3, 4, 5, 7, 8, 10, 11];
      const p = () => pickPool[Math.floor(rand() * pickPool.length)];
      for (let m = 0; m < 7; m++) {
        const roll = rand();
        if (roll < 0.35) {
          rawBars.push([e(p()), e(p()), e(p()), qd(p())]);
        } else if (roll < 0.7) {
          rawBars.push([q(p()), e(p()), q(p()), e(p())]);
        } else {
          rawBars.push([e(p()), e(p()), e(p()), e(p()), e(p()), e(p())]);
        }
      }
      rawBars.push([hd(1)]);
      break;
    }
  }

  const measures: GeneratedMeasure[] = rawBars.map((notes, index) => ({
    index,
    notes,
  }));

  const stepInfo = LESSONS[23].steps.find((s) => s.step === step) ?? LESSONS[23].steps[0];

  return {
    id: `lesson24-${instrumentId}-step${step}-${seed}`,
    title: `${stepInfo.label}: Compasso 6/8`,
    subtitle: stepInfo.focus,
    pedagogicalTip:
      'Pratique primeiro sentindo as 6 colcheias (acentuando 1 e 4) e depois sinta 2 pulsos principais por compasso (1-2-3, 4-5-6).',
    module: 'rhythm',
    level: 'intermediate',
    instrument,
    keySignature,
    timeSignature: '6/8',
    recommendedBpm: 96,
    measures,
    totalBeats: measures.length * 3,
    tonicConcertMidi:
      (keySignature === 'F'
        ? notes[1].writtenMidi
        : keySignature === 'G'
          ? notes[3].writtenMidi
          : keySignature === 'Bb'
            ? notes[5].writtenMidi
            : notes[7].writtenMidi) + t,
  };
}

function generateLesson25(
  instrumentId: InstrumentId,
  step: number,
  seed: number
): Exercise {
  const instrument = INSTRUMENTS[instrumentId];
  const t = instrument.transposeSemitones;
  const isBass = instrument.clef === 'bass';
  const clef = instrument.clef;

  const octShift = isBass ? -24 : 0;
  const octBase = isBass ? 2 : 4;
  const octHigh = isBass ? 3 : 5;

  // 0:C#4(in D), 1:D4, 2:E4, 3:F#4(in D/G), 4:G4, 5:A4, 6:Bb4(in Bb), 7:B4(in D/G), 8:C5(in G/Bb), 9:C#5(in D), 10:D5, 11:Eb5(in Bb), 12:E5, 13:F5(in Bb), 14:G5
  const notes: LessonNoteDef[] = [
    { vexKey: `c/${octBase}`, writtenMidi: 61 + octShift, ptName: 'Dó#4' }, // 0
    { vexKey: `d/${octBase}`, writtenMidi: 62 + octShift, ptName: 'Ré4' }, // 1
    { vexKey: `e/${octBase}`, writtenMidi: 64 + octShift, ptName: 'Mi4' }, // 2
    { vexKey: `f/${octBase}`, writtenMidi: 66 + octShift, ptName: 'Fá#4' }, // 3
    { vexKey: `g/${octBase}`, writtenMidi: 67 + octShift, ptName: 'Sol4' }, // 4
    { vexKey: `a/${octBase}`, writtenMidi: 69 + octShift, ptName: 'Lá4' }, // 5
    { vexKey: `b/${octBase}`, writtenMidi: 70 + octShift, ptName: 'Sib4' }, // 6
    { vexKey: `b/${octBase}`, writtenMidi: 71 + octShift, ptName: 'Si4' }, // 7
    { vexKey: `c/${octHigh}`, writtenMidi: 72 + octShift, ptName: 'Dó5' }, // 8
    { vexKey: `c/${octHigh}`, writtenMidi: 73 + octShift, ptName: 'Dó#5' }, // 9
    { vexKey: `d/${octHigh}`, writtenMidi: 74 + octShift, ptName: 'Ré5' }, // 10
    { vexKey: `e/${octHigh}`, writtenMidi: 75 + octShift, ptName: 'Mib5' }, // 11
    { vexKey: `e/${octHigh}`, writtenMidi: 76 + octShift, ptName: 'Mi5' }, // 12
    { vexKey: `f/${octHigh}`, writtenMidi: 77 + octShift, ptName: 'Fá5' }, // 13
    { vexKey: `g/${octHigh}`, writtenMidi: 79 + octShift, ptName: 'Sol5' }, // 14
    { vexKey: `a/${octHigh}`, writtenMidi: 81 + octShift, ptName: 'Lá5' }, // 15
    { vexKey: `b/${octHigh}`, writtenMidi: 82 + octShift, ptName: 'Sib5' }, // 16
  ];

  const qd = (idx: number, extra?: Partial<GeneratedNote>) => ({
    ...makeLessonNote(notes[idx], 'qd', 1.5, t),
    ...extra,
  });
  const q = (idx: number, extra?: Partial<GeneratedNote>) => ({
    ...makeLessonNote(notes[idx], 'q', 1, t),
    ...extra,
  });
  const e = (idx: number, extra?: Partial<GeneratedNote>) => ({
    ...makeLessonNote(notes[idx], '8', 0.5, t),
    ...extra,
  });
  const qr = () => makeLessonRest(clef, 'q', 1);
  const er = () => makeLessonRest(clef, '8', 0.5);

  let rawBars: GeneratedNote[][] = [];
  let keySignature: 'D' | 'Bb' | 'G' | 'F' = 'D';

  switch (step) {
    case 1:
      keySignature = 'D';
      rawBars = [
        [q(1), e(2), e(3), e(4), e(3)], [q(2), er(), qr(), er()],
        [q(2), e(3), e(4), e(5), e(4)], [q(3), er(), qr(), er()],
        [q(5), e(10), e(9), e(7), e(5)], [q(7), er(), qr(), er()],
        [q(7), e(10), e(9), e(7), e(5)], [q(10), er(), qr(), er()],
        [e(9), er(), e(7), e(5), e(7), e(9)], [e(7), er(), e(5), q(3), er()],
        [e(5), er(), e(4), e(3), e(4), e(5)], [e(4), er(), e(3), q(1), er()],
        [e(4), er(), e(3), q(2), er()], [e(3), er(), e(2), q(1), er()],
        [e(2), er(), e(1), e(0), e(1), e(2)], [qd(1, { slurStart: true }), e(1, { slurEnd: true }), er(), er()],
      ];
      break;
    case 2:
      // Duet - Drink to Me Only with Thine Eyes (Bb, 6/8)
      keySignature = 'Bb';
      rawBars = [
        [e(10), e(10), e(10), q(11), e(11)],
        [e(11, { slurStart: true }), e(13), e(11, { slurEnd: true }), e(10), e(8), e(10)],
        [e(11, { slurStart: true }), e(10, { slurEnd: true }), e(8), q(6), e(6)],
        [qd(6, { slurStart: true }), q(6, { slurEnd: true }), er()],
        [e(10), e(10), e(10), q(11), e(11)],
        [e(11, { slurStart: true }), e(13), e(11, { slurEnd: true }), e(10), e(8), e(10)],
        [e(11, { slurStart: true }), e(10, { slurEnd: true }), e(8), q(6), e(6)],
        [qd(6, { slurStart: true }), q(6, { slurEnd: true }), er()],
        [q(13), e(13), e(13, { slurStart: true }), e(14, { slurEnd: true }), e(13)],
        [q(13), e(11), q(10), e(8)],
        [qd(10, { slurStart: true }), q(10, { slurEnd: true }), er()],
        [q(13), e(10), q(8), e(6)],
        [e(10), e(10), e(10), q(11), e(11)],
        [e(11, { slurStart: true }), e(13), e(11, { slurEnd: true }), e(10), e(8), e(10)],
        [e(11, { slurStart: true }), e(10, { slurEnd: true }), e(8), q(6), e(6)],
        [qd(6, { slurStart: true }), q(6, { slurEnd: true }), er()],
      ];
      break;
    case 3:
      keySignature = 'G';
      rawBars = [
        [qd(7, { slurStart: true }), e(7, { slurEnd: true }), e(8), e(10)],
        [q(12), e(10), q(10), e(8)],
        [qd(7, { slurStart: true }), e(7, { slurEnd: true }), e(5), e(4)],
        [qd(5), qd(1)],
        [qd(4, { slurStart: true }), e(4, { slurEnd: true }), e(5), e(7)],
        [q(8), e(7), q(7), e(5)],
        [qd(4, { slurStart: true }), e(4, { slurEnd: true }), e(5), e(3)],
        [qd(4, { slurStart: true }), e(4, { slurEnd: true }), er(), er()],
        [q(1), e(4), e(4), e(5), e(7)],
        [q(5), e(10), q(10), e(8)],
        [qd(4, { slurStart: true }), e(4, { slurEnd: true }), e(5), e(7)],
        [qd(8), qd(10)],
        [q(12), e(14), q(10), er()],
        [q(8), e(12), q(7), er()],
        [qd(10, { slurStart: true }), e(10, { slurEnd: true }), e(8), e(5)],
        [qd(4, { slurStart: true }), e(4, { slurEnd: true }), er(), er()],
      ];
      break;
    case 4:
      // German Folk Song (F Major, 6/8)
      keySignature = 'F';
      rawBars = [
        [qr(), qr(), er(), e(8)],
        [q(8), e(8), q(8), e(8)],
        [q(8), e(15), q(13), e(10)],
        [q(8), e(8), q(8), e(8)],
        [q(8), e(16), q(14), e(12)],
        [q(12), e(10), e(10), e(12), e(13)],
        [qd(13), e(14, { slurStart: true }), e(13, { slurEnd: true }), e(12)],
        [q(10), e(10, { slurStart: true }), e(8, { slurEnd: true }), e(6), e(8)],
        [qd(8, { slurStart: true }), e(8, { slurEnd: true }), e(8), e(10)],
        [q(12), e(12), q(12), e(12)],
        [qd(15), q(14), e(12)],
        [q(13), e(13), e(13, { slurStart: true }), e(12, { slurEnd: true }), e(13)],
        [qd(13), q(10), e(10)],
        [q(13), e(13), q(13), e(13)],
        [qd(15), q(14), e(12)],
        [q(10), e(10), e(10), e(12), e(10)],
        [qd(8, { slurStart: true }), q(8, { slurEnd: true }), er()],
      ];
      break;
    default: {
      keySignature = 'G';
      let s = seed >>> 0;
      const rand = () => {
        s = (s * 1664525 + 1013904223) >>> 0;
        return s / 4294967296;
      };
      const pickPool = [3, 4, 5, 7, 8, 10, 12];
      const p = () => pickPool[Math.floor(rand() * pickPool.length)];
      for (let m = 0; m < 7; m++) {
        if (rand() < 0.5) {
          rawBars.push([q(p()), e(p()), e(p()), e(p()), e(p())]);
        } else {
          rawBars.push([qd(p(), { slurStart: true }), e(p(), { slurEnd: true }), e(p()), e(p())]);
        }
      }
      rawBars.push([qd(4, { slurStart: true }), e(4, { slurEnd: true }), er(), er()]);
      break;
    }
  }

  const measures: GeneratedMeasure[] = rawBars.map((notes, index) => ({
    index,
    notes,
  }));

  const stepInfo = LESSONS[24].steps.find((s) => s.step === step) ?? LESSONS[24].steps[0];

  return {
    id: `lesson25-${instrumentId}-step${step}-${seed}`,
    title: `${stepInfo.label}: Compasso 6/8 (Parte 2)`,
    subtitle: stepInfo.focus,
    pedagogicalTip:
      'Mantenha o balanço ternário dentro de cada tempo composto (1-2-3, 4-5-6), respirando com naturalidade nas pausas.',
    module: 'rhythm',
    level: 'intermediate',
    instrument,
    keySignature,
    timeSignature: '6/8',
    recommendedBpm: 88,
    measures,
    totalBeats: measures.length * 3,
    tonicConcertMidi:
      (keySignature === 'D' ? notes[1].writtenMidi : keySignature === 'Bb' ? notes[6].writtenMidi : notes[4].writtenMidi) + t,
  };
}

function generateLesson26(
  instrumentId: InstrumentId,
  step: number,
  seed: number
): Exercise {
  const instrument = INSTRUMENTS[instrumentId];
  const t = instrument.transposeSemitones;
  const isBass = instrument.clef === 'bass';
  const clef = instrument.clef;

  const octShift = isBass ? -24 : 0;
  const octBase = isBass ? 2 : 4;
  const octHigh = isBass ? 3 : 5;
  const octTop = isBass ? 4 : 6;

  // 0:D4, 1:E4, 2:F4, 3:F#4(in D/G), 4:G4, 5:A4, 6:Bb4(in F/Bb), 7:B4(in C/G/D), 8:C5, 9:C#5(in D), 10:D5, 11:Eb5(in Bb), 12:E5, 13:F5, 14:F#5(in D/G), 15:G5, 16:A5, 17:B5, 18:C6
  const notes: LessonNoteDef[] = [
    { vexKey: `d/${octBase}`, writtenMidi: 62 + octShift, ptName: 'Ré4' }, // 0
    { vexKey: `e/${octBase}`, writtenMidi: 64 + octShift, ptName: 'Mi4' }, // 1
    { vexKey: `f/${octBase}`, writtenMidi: 65 + octShift, ptName: 'Fá4' }, // 2
    { vexKey: `f/${octBase}`, writtenMidi: 66 + octShift, ptName: 'Fá#4' }, // 3
    { vexKey: `g/${octBase}`, writtenMidi: 67 + octShift, ptName: 'Sol4' }, // 4
    { vexKey: `a/${octBase}`, writtenMidi: 69 + octShift, ptName: 'Lá4' }, // 5
    { vexKey: `b/${octBase}`, writtenMidi: 70 + octShift, ptName: 'Sib4' }, // 6
    { vexKey: `b/${octBase}`, writtenMidi: 71 + octShift, ptName: 'Si4' }, // 7
    { vexKey: `c/${octHigh}`, writtenMidi: 72 + octShift, ptName: 'Dó5' }, // 8
    { vexKey: `c/${octHigh}`, writtenMidi: 73 + octShift, ptName: 'Dó#5' }, // 9
    { vexKey: `d/${octHigh}`, writtenMidi: 74 + octShift, ptName: 'Ré5' }, // 10
    { vexKey: `e/${octHigh}`, writtenMidi: 75 + octShift, ptName: 'Mib5' }, // 11
    { vexKey: `e/${octHigh}`, writtenMidi: 76 + octShift, ptName: 'Mi5' }, // 12
    { vexKey: `f/${octHigh}`, writtenMidi: 77 + octShift, ptName: 'Fá5' }, // 13
    { vexKey: `f/${octHigh}`, writtenMidi: 78 + octShift, ptName: 'Fá#5' }, // 14
    { vexKey: `g/${octHigh}`, writtenMidi: 79 + octShift, ptName: 'Sol5' }, // 15
    { vexKey: `a/${octHigh}`, writtenMidi: 81 + octShift, ptName: 'Lá5' }, // 16
    { vexKey: `b/${octHigh}`, writtenMidi: 83 + octShift, ptName: 'Si5' }, // 17
    { vexKey: `c/${octTop}`, writtenMidi: 84 + octShift, ptName: 'Dó6' }, // 18
  ];

  const qd = (idx: number, extra?: Partial<GeneratedNote>) => ({
    ...makeLessonNote(notes[idx], 'qd', 1.5, t),
    ...extra,
  });
  const q = (idx: number, extra?: Partial<GeneratedNote>) => ({
    ...makeLessonNote(notes[idx], 'q', 1, t),
    ...extra,
  });
  const ed = (idx: number) => makeLessonNote(notes[idx], '8d', 0.75, t);
  const e = (idx: number, extra?: Partial<GeneratedNote>) => ({
    ...makeLessonNote(notes[idx], '8', 0.5, t),
    ...extra,
  });
  const s16 = (idx: number, extra?: Partial<GeneratedNote>) => ({
    ...makeLessonNote(notes[idx], '16', 0.25, t),
    ...extra,
  });
  const qr = () => makeLessonRest(clef, 'q', 1);
  const er = () => makeLessonRest(clef, '8', 0.5);

  let rawBars: GeneratedNote[][] = [];
  let keySignature: 'C' | 'Bb' | 'D' | 'G' | 'F' = 'C';

  switch (step) {
    case 1:
      keySignature = 'C';
      rawBars = [
        [s16(8), s16(8), e(8), e(8), e(8), e(8), e(8)], [qd(8, { slurStart: true }), e(8, { slurEnd: true }), er(), er()], // a
        [ed(8), s16(8), e(8), e(8), e(8), e(8)], [qd(8, { slurStart: true }), e(8, { slurEnd: true }), er(), er()], // b
        [ed(8), s16(8), e(8), ed(8), s16(8), e(8)], [qd(8, { slurStart: true }), e(8, { slurEnd: true }), er(), er()], // c
      ];
      break;
    case 2:
      keySignature = 'Bb';
      rawBars = [
        [s16(6), s16(8), e(10), e(11), e(10), e(8), e(6)],
        [s16(8), s16(10), e(11), e(13), e(11), e(10), e(8)],
        [s16(10), s16(11), e(13), e(15), e(13), e(11), e(10)],
        [s16(11), s16(13), e(15), e(16), e(15), e(13), e(11)],
        [s16(10), s16(11), e(13), e(15), e(16), e(15), e(13)],
        [s16(11), s16(13), e(15), e(16), e(15), e(13), e(11)],
        [s16(10), s16(11), e(13), e(15), e(13), e(11), e(10)],
        [qd(13, { slurStart: true }), e(13, { slurEnd: true }), er(), er()],
        [s16(15), s16(13), e(11), e(10), e(8), e(10), e(11)],
        [s16(13), s16(11), e(10), e(8), e(6), e(8), e(10)],
        [s16(11), s16(10), e(8), e(6), e(5), e(6), e(8)],
        [s16(10), s16(8), e(6), e(5), e(4), e(5), e(6)],
        [s16(8), s16(10), e(11), e(10), e(8), e(6), e(5)],
        [s16(6), s16(8), e(10), e(8), e(6), e(5), e(4)],
        [s16(5), s16(6), e(8), e(6), e(5), e(4), e(3)],
        [qd(6, { slurStart: true }), e(6, { slurEnd: true }), er(), er()],
      ];
      break;
    case 3:
      keySignature = 'D';
      rawBars = [
        [ed(5), s16(4), e(3), ed(5), s16(4), e(3)],
        [ed(0), s16(3), e(5), qd(10)],
        [e(12), e(14), e(15), e(14), e(12), e(10)],
        [s16(9), s16(10), e(12), e(10), e(9), e(7), e(5)],
        [ed(5), s16(9), e(10), q(12), er()],
        [ed(5), s16(4), e(3), ed(5), s16(9), e(10)],
        [e(12), e(10), e(9), e(10), e(12), e(14)],
        [qd(15), e(14), e(12), e(10)],
        [ed(10), s16(9), e(7), ed(10), s16(9), e(7)],
        [e(5), e(7), e(9), q(10), er()],
      ];
      break;
    case 4:
      // Duet - Silent Night (Gruber, G Major, 6/8)
      keySignature = 'G';
      rawBars = [
        [ed(10), s16(12), e(10), qd(7)],
        [ed(10), s16(12), e(10), qd(7)],
        [q(16), e(16), qd(14)],
        [q(15), e(15), qd(10)],
        [q(12), e(12), ed(15), s16(14), e(12)],
        [ed(10), s16(12), e(10), qd(7)],
        [q(12), e(12), ed(15), s16(14), e(12)],
        [ed(10), s16(12), e(10), qd(7)],
        [q(16), e(16), ed(18), s16(16), e(14)],
        [qd(15, { slurStart: true }), q(15, { slurEnd: true }), er()],
        [ed(15), s16(10), e(7), ed(10), s16(8), e(5)],
        [qd(4, { slurStart: true }), q(4, { slurEnd: true }), er()],
      ];
      break;
    case 5:
      // Believe Me, If All Those Endearing Young Charms (Moore, F Major, 6/8)
      keySignature = 'F';
      rawBars = [
        [qr(), qr(), s16(5), s16(4)],
        [ed(2), s16(2), e(2), e(2), e(4), e(5)],
        [e(6), e(8), e(10), q(8), s16(6), s16(5)],
        [ed(4), s16(2), e(4), ed(5), s16(4), e(2)],
        [qd(1, { slurStart: true }), e(1, { slurEnd: true }), er(), s16(5), s16(4)],
        [ed(2), s16(2), e(2), e(2), e(4), e(5)],
        [e(6), e(8), e(10), q(8), e(10)],
        [e(8), e(6), e(5), qd(4)],
        [qd(2, { slurStart: true }), e(2, { slurEnd: true }), er(), s16(8), s16(10)],
        [e(13), e(12), e(10), q(10), s16(10), s16(12)],
        [e(13), e(12), e(10), q(8), e(6)],
        [ed(5), s16(4), e(2), q(4), s16(5), s16(6)],
        [qd(1, { slurStart: true }), e(1, { slurEnd: true }), er(), s16(5), s16(4)],
        [ed(2), s16(2), e(2), e(2), e(4), e(5)],
        [e(6), e(8), e(10), q(8), s16(10), s16(12)],
        [e(13), e(10), e(8), ed(6), s16(5), e(4)],
        [qd(2, { slurStart: true }), e(2, { slurEnd: true }), er(), er()],
      ];
      break;
    default: {
      keySignature = 'G';
      let s = seed >>> 0;
      const rand = () => {
        s = (s * 1664525 + 1013904223) >>> 0;
        return s / 4294967296;
      };
      const pickPool = [4, 5, 7, 8, 10, 12, 14, 15];
      const p = () => pickPool[Math.floor(rand() * pickPool.length)];
      for (let m = 0; m < 7; m++) {
        if (rand() < 0.5) {
          rawBars.push([ed(p()), s16(p()), e(p()), ed(p()), s16(p()), e(p())]);
        } else {
          rawBars.push([s16(p()), s16(p()), e(p()), e(p()), e(p()), e(p()), e(p())]);
        }
      }
      rawBars.push([qd(4, { slurStart: true }), e(4, { slurEnd: true }), er(), er()]);
      break;
    }
  }

  const measures: GeneratedMeasure[] = rawBars.map((notes, index) => ({
    index,
    notes,
  }));

  const stepInfo = LESSONS[25].steps.find((s) => s.step === step) ?? LESSONS[25].steps[0];

  return {
    id: `lesson26-${instrumentId}-step${step}-${seed}`,
    title: `${stepInfo.label}: Semicolcheias em 6/8`,
    subtitle: stepInfo.focus,
    pedagogicalTip:
      'Na figura colcheia pontuada + semicolcheia (♪. ♬), segure bem o ponto antes de passar rápido para a semicolcheia.',
    module: 'rhythm',
    level: 'advanced',
    instrument,
    keySignature,
    timeSignature: '6/8',
    recommendedBpm: 76,
    measures,
    totalBeats: measures.length * 3,
    tonicConcertMidi:
      (keySignature === 'Bb'
        ? notes[6].writtenMidi
        : keySignature === 'D'
          ? notes[0].writtenMidi
          : keySignature === 'G'
            ? notes[4].writtenMidi
            : keySignature === 'F'
              ? notes[2].writtenMidi
              : notes[8].writtenMidi) + t,
  };
}

function generateLesson27(
  instrumentId: InstrumentId,
  step: number,
  seed: number
): Exercise {
  const instrument = INSTRUMENTS[instrumentId];
  const t = instrument.transposeSemitones;
  const isBass = instrument.clef === 'bass';
  const clef = instrument.clef;

  const octShift = isBass ? -24 : 0;
  const octBase = isBass ? 2 : 4;
  const octHigh = isBass ? 3 : 5;

  // 0:D4, 1:E4, 2:F#4(in G/D), 3:G4, 4:A4, 5:Bb4(in Bb), 6:B4(in G/D), 7:C5(in G/Bb), 8:C#5(in D), 9:D5, 10:Eb5(in Bb), 11:E5(in G/D), 12:F5(in Bb), 13:F#5(in G/D), 14:G5, 15:A5, 16:B5(in G)
  // 17:F#5_acc, 18:Enat5_acc
  const notes: LessonNoteDef[] = [
    { vexKey: `d/${octBase}`, writtenMidi: 62 + octShift, ptName: 'Ré4' }, // 0
    { vexKey: `e/${octBase}`, writtenMidi: 64 + octShift, ptName: 'Mi4' }, // 1
    { vexKey: `f/${octBase}`, writtenMidi: 66 + octShift, ptName: 'Fá#4' }, // 2
    { vexKey: `g/${octBase}`, writtenMidi: 67 + octShift, ptName: 'Sol4' }, // 3
    { vexKey: `a/${octBase}`, writtenMidi: 69 + octShift, ptName: 'Lá4' }, // 4
    { vexKey: `b/${octBase}`, writtenMidi: 70 + octShift, ptName: 'Sib4' }, // 5
    { vexKey: `b/${octBase}`, writtenMidi: 71 + octShift, ptName: 'Si4' }, // 6
    { vexKey: `c/${octHigh}`, writtenMidi: 72 + octShift, ptName: 'Dó5' }, // 7
    { vexKey: `c/${octHigh}`, writtenMidi: 73 + octShift, ptName: 'Dó#5' }, // 8
    { vexKey: `d/${octHigh}`, writtenMidi: 74 + octShift, ptName: 'Ré5' }, // 9
    { vexKey: `e/${octHigh}`, writtenMidi: 75 + octShift, ptName: 'Mib5' }, // 10
    { vexKey: `e/${octHigh}`, writtenMidi: 76 + octShift, ptName: 'Mi5' }, // 11
    { vexKey: `f/${octHigh}`, writtenMidi: 77 + octShift, ptName: 'Fá5' }, // 12
    { vexKey: `f/${octHigh}`, writtenMidi: 78 + octShift, ptName: 'Fá#5' }, // 13
    { vexKey: `g/${octHigh}`, writtenMidi: 79 + octShift, ptName: 'Sol5' }, // 14
    { vexKey: `a/${octHigh}`, writtenMidi: 81 + octShift, ptName: 'Lá5' }, // 15
    { vexKey: `b/${octHigh}`, writtenMidi: 83 + octShift, ptName: 'Si5' }, // 16
    { vexKey: `f/${octHigh}`, writtenMidi: 78 + octShift, ptName: 'Fá#5', accidental: '#' }, // 17
    { vexKey: `e/${octHigh}`, writtenMidi: 76 + octShift, ptName: 'Mi♮5', accidental: 'n' }, // 18
  ];

  const qd = (idx: number, extra?: Partial<GeneratedNote>) => ({
    ...makeLessonNote(notes[idx], 'qd', 1.5, t),
    ...extra,
  });
  const q = (idx: number, extra?: Partial<GeneratedNote>) => ({
    ...makeLessonNote(notes[idx], 'q', 1, t),
    ...extra,
  });
  const e = (idx: number, extra?: Partial<GeneratedNote>) => ({
    ...makeLessonNote(notes[idx], '8', 0.5, t),
    ...extra,
  });
  const er = () => makeLessonRest(clef, '8', 0.5);

  let rawBars: GeneratedNote[][] = [];
  let keySignature: 'G' | 'Bb' | 'D' = 'G';

  switch (step) {
    case 1:
      keySignature = 'G';
      rawBars = [
        [e(3), e(4), e(6), e(7), e(9), e(11)],
        [e(13), e(11), e(9), e(7), e(6), e(4)],
        [e(3), e(4), e(6), e(7), e(9), e(11)],
        [e(14), e(13), e(11), e(9), e(7), e(6)],
        [e(4), e(6), e(7), e(9), e(11), e(13)],
        [e(14), e(15), e(14), e(13), e(11), e(9)],
        [e(11), e(13), e(14), e(15), e(16), e(14)],
        [e(15), e(16), e(14), q(15), er()],
        [e(14, { slurStart: true }), e(15), e(14, { slurEnd: true }), e(13, { slurStart: true }), e(14), e(13, { slurEnd: true })],
        [e(11, { slurStart: true }), e(13, { slurEnd: true }), q(11), er()],
        [e(15, { slurStart: true }), e(16), e(15, { slurEnd: true }), e(14, { slurStart: true }), e(15), e(14, { slurEnd: true })],
        [e(13, { slurStart: true }), e(14, { slurEnd: true }), q(9), er()],
        [e(14, { slurStart: true }), e(15), e(14, { slurEnd: true }), e(13, { slurStart: true }), e(14), e(13, { slurEnd: true })],
        [e(11, { slurStart: true }), e(13), e(11, { slurEnd: true }), q(9), er()],
        [e(3), e(6), e(9), e(14), e(11), e(9)],
        [e(6), e(4), e(2), q(3), er()],
      ];
      break;
    case 2:
      keySignature = 'Bb';
      rawBars = [
        [e(5, { slurStart: true }), e(7), e(9, { slurEnd: true }), e(10, { slurStart: true }), e(9), e(7, { slurEnd: true })],
        [e(9, { slurStart: true }), e(10), e(12, { slurEnd: true }), e(10, { slurStart: true }), e(9), e(7, { slurEnd: true })],
        [e(10, { slurStart: true }), e(12), e(14, { slurEnd: true }), e(15, { slurStart: true }), e(14), e(12, { slurEnd: true })],
        [e(14, { slurStart: true }), e(12), e(10, { slurEnd: true }), e(9, { slurStart: true }), e(7), e(5, { slurEnd: true })],
        [e(7), e(5), e(4, { slurStart: true }), e(5), e(17), e(14, { slurEnd: true })],
        [e(14, { slurStart: true }), e(18), e(14, { slurEnd: true }), q(12), er()],
        [e(12, { slurStart: true }), e(17), e(12, { slurEnd: true }), e(10, { slurStart: true }), e(18), e(12, { slurEnd: true })],
        [e(12, { slurStart: true }), e(14), e(15, { slurEnd: true }), q(14), er()],
        [e(14), e(12), e(10), e(12, { slurStart: true }), e(14), e(12, { slurEnd: true })],
        [e(10), e(9), e(7), e(9, { slurStart: true }), e(10), e(9, { slurEnd: true })],
        [e(7), e(5), e(4), e(5), e(7), e(9)],
        [e(10), e(12), q(14), er()],
        [e(12), e(10), e(9), e(10), e(12), e(14)],
        [e(15), e(14), q(12), er()],
        [e(14), e(10), e(7), e(9), e(5), e(4)],
        [qd(5, { slurStart: true }), e(5, { slurEnd: true }), er(), er()],
      ];
      break;
    case 3:
      keySignature = 'D';
      rawBars = [
        [e(0, { slurStart: true }), e(1), e(2), e(4), e(6), e(8, { slurEnd: true })],
        [e(9, { slurStart: true }), e(11), e(13), e(14), e(13), e(11, { slurEnd: true })],
        [e(13, { slurStart: true }), e(11), e(9), e(8), e(6), e(4, { slurEnd: true })],
        [e(2, { slurStart: true }), e(1), e(0), e(1), e(2), e(4, { slurEnd: true })],
        [e(6, { slurStart: true }), e(8), e(9), e(8), e(6), e(4, { slurEnd: true })],
        [e(2, { slurStart: true }), e(4), e(6), e(8), e(9), e(11, { slurEnd: true })],
        [e(13, { slurStart: true }), e(11), e(9), e(8), e(6), e(4, { slurEnd: true })],
        [e(2), e(4), e(6), q(9), er()],
        [e(9), e(11), e(13), e(14), e(13), e(11)],
        [e(9), e(13), e(8), q(9), er()],
        [e(4), e(6), e(8), e(9), e(11), e(13)],
        [e(14), e(15), q(14), er()],
        [e(13, { slurStart: true }), e(11, { slurEnd: true }), e(9, { slurStart: true }), e(8, { slurEnd: true }), e(6, { slurStart: true }), e(4, { slurEnd: true })],
        [e(2), e(4), e(6), e(9), e(13), e(14)],
        [e(15), e(13), e(9), e(6), e(4), e(2)],
        [e(0), e(2), e(4), q(0), er()],
      ];
      break;
    default: {
      keySignature = 'G';
      let s = seed >>> 0;
      const rand = () => {
        s = (s * 1664525 + 1013904223) >>> 0;
        return s / 4294967296;
      };
      const pickPool = [2, 3, 4, 6, 7, 9, 11, 13, 14];
      const p = () => pickPool[Math.floor(rand() * pickPool.length)];
      for (let m = 0; m < 7; m++) {
        rawBars.push([
          e(p(), { slurStart: true }),
          e(p()),
          e(p(), { slurEnd: true }),
          e(p(), { slurStart: true }),
          e(p()),
          e(p(), { slurEnd: true }),
        ]);
      }
      rawBars.push([e(3), e(6), e(9), q(3), er()]);
      break;
    }
  }

  const measures: GeneratedMeasure[] = rawBars.map((notes, index) => ({
    index,
    notes,
  }));

  const stepInfo = LESSONS[26].steps.find((s) => s.step === step) ?? LESSONS[26].steps[0];

  return {
    id: `lesson27-${instrumentId}-step${step}-${seed}`,
    title: `${stepInfo.label}: Revisão Técnica em 6/8`,
    subtitle: stepInfo.focus,
    pedagogicalTip:
      'Pratique cada estudo em andamento moderado focando na igualdade dos dedos, nas ligaduras limpas e na afinação das alterações.',
    module: 'scales',
    level: 'advanced',
    instrument,
    keySignature,
    timeSignature: '6/8',
    recommendedBpm: 76,
    measures,
    totalBeats: measures.length * 3,
    tonicConcertMidi:
      (keySignature === 'Bb' ? notes[5].writtenMidi : keySignature === 'D' ? notes[0].writtenMidi : notes[3].writtenMidi) + t,
  };
}

function generateLesson28(
  instrumentId: InstrumentId,
  step: number,
  seed: number
): Exercise {
  const instrument = INSTRUMENTS[instrumentId];
  const t = instrument.transposeSemitones;
  const isBass = instrument.clef === 'bass';
  const clef = instrument.clef;

  const octShift = isBass ? -24 : 0;
  const octBase = isBass ? 2 : 4;
  const octHigh = isBass ? 3 : 5;

  // Eb major diatonic: 0:Eb4, 1:F4, 2:G4, 3:Ab4, 4:Bb4, 5:C5, 6:D5, 7:Eb5, 8:F5, 9:G5, 10:Ab5
  // Chromatic accidentals in Eb key sig:
  // 11:E_nat4, 12:F#4, 13:A_nat4, 14:B_nat4, 15:C#5, 16:Db5, 17:Bb4_acc, 18:Ab4_acc
  const notes: LessonNoteDef[] = [
    { vexKey: `e/${octBase}`, writtenMidi: 63 + octShift, ptName: 'Mib4' }, // 0
    { vexKey: `f/${octBase}`, writtenMidi: 65 + octShift, ptName: 'Fá4' }, // 1
    { vexKey: `g/${octBase}`, writtenMidi: 67 + octShift, ptName: 'Sol4' }, // 2
    { vexKey: `a/${octBase}`, writtenMidi: 68 + octShift, ptName: 'Láb4' }, // 3
    { vexKey: `b/${octBase}`, writtenMidi: 70 + octShift, ptName: 'Sib4' }, // 4
    { vexKey: `c/${octHigh}`, writtenMidi: 72 + octShift, ptName: 'Dó5' }, // 5
    { vexKey: `d/${octHigh}`, writtenMidi: 74 + octShift, ptName: 'Ré5' }, // 6
    { vexKey: `e/${octHigh}`, writtenMidi: 75 + octShift, ptName: 'Mib5' }, // 7
    { vexKey: `f/${octHigh}`, writtenMidi: 77 + octShift, ptName: 'Fá5' }, // 8
    { vexKey: `g/${octHigh}`, writtenMidi: 79 + octShift, ptName: 'Sol5' }, // 9
    { vexKey: `a/${octHigh}`, writtenMidi: 80 + octShift, ptName: 'Láb5' }, // 10
    { vexKey: `e/${octBase}`, writtenMidi: 64 + octShift, ptName: 'Mi♮4', accidental: 'n' }, // 11
    { vexKey: `f/${octBase}`, writtenMidi: 66 + octShift, ptName: 'Fá#4', accidental: '#' }, // 12
    { vexKey: `a/${octBase}`, writtenMidi: 69 + octShift, ptName: 'Lá♮4', accidental: 'n' }, // 13
    { vexKey: `b/${octBase}`, writtenMidi: 71 + octShift, ptName: 'Si♮4', accidental: 'n' }, // 14
    { vexKey: `c/${octHigh}`, writtenMidi: 73 + octShift, ptName: 'Dó#5', accidental: '#' }, // 15
    { vexKey: `d/${octHigh}`, writtenMidi: 73 + octShift, ptName: 'Réb5', accidental: 'b' }, // 16
    { vexKey: `b/${octBase}`, writtenMidi: 70 + octShift, ptName: 'Sib4', accidental: 'b' }, // 17
    { vexKey: `a/${octBase}`, writtenMidi: 68 + octShift, ptName: 'Láb4', accidental: 'b' }, // 18
  ];

  const w = (idx: number) => makeLessonNote(notes[idx], 'w', 4, t);
  const h = (idx: number) => makeLessonNote(notes[idx], 'h', 2, t);
  const qd = (idx: number, extra?: Partial<GeneratedNote>) => ({
    ...makeLessonNote(notes[idx], 'qd', 1.5, t),
    ...extra,
  });
  const q = (idx: number, extra?: Partial<GeneratedNote>) => ({
    ...makeLessonNote(notes[idx], 'q', 1, t),
    ...extra,
  });
  const e = (idx: number) => makeLessonNote(notes[idx], '8', 0.5, t);
  const wr = () => makeLessonRest(clef, 'w', 4);
  const qr = () => makeLessonRest(clef, 'q', 1);
  const er = () => makeLessonRest(clef, '8', 0.5);

  let rawBars: GeneratedNote[][] = [];
  let timeSignature: '4/4' | '6/8' = '4/4';

  switch (step) {
    case 1:
      rawBars = [
        [h(0), h(1)], [h(2), h(3)], [h(4), h(5)], [h(6), h(7)],
        [h(6), h(5)], [h(4), h(3)], [h(2), h(1)], [w(0)],
      ];
      break;
    case 2:
      rawBars = [
        [h(0), h(1)], [h(2), h(3)], [q(2), q(1), q(0), q(1)], [w(2)],
        [h(2), h(3)], [h(4), h(5)], [q(4), q(3), q(2), q(1)], [h(2), h(0)],
        [h(7), h(10)], [h(9), h(8)], [q(7), q(8), q(9), q(7)], [w(6)],
        [h(7), h(8)], [h(9), h(10)], [q(9), q(8), q(7), q(6)], [w(7)],
      ];
      break;
    case 3:
      rawBars = [
        [q(0, { slurStart: true }), q(1), q(2), q(3, { slurEnd: true })],
        [q(4, { slurStart: true }), q(3), q(2), q(1, { slurEnd: true })],
        [q(0, { slurStart: true }), q(1), q(2, { slurEnd: true }), qr()],
        [q(2, { slurStart: true }), q(3), q(4, { slurEnd: true }), qr()],
        [q(4, { slurStart: true }), q(3), q(2), q(1, { slurEnd: true })],
        [q(0, { slurStart: true }), q(1), q(2), q(3, { slurEnd: true })],
        [q(4, { slurStart: true }), q(5), q(6), q(7, { slurEnd: true })],
        [q(7, { slurStart: true }), q(6), q(5, { slurEnd: true }), qr()],
        [q(4, { slurStart: true }), q(5), q(6), q(7, { slurEnd: true })],
        [q(8, { slurStart: true }), q(7), q(6), q(5, { slurEnd: true })],
        [q(4, { slurStart: true }), q(3), q(2), q(1, { slurEnd: true })],
        [q(0, { slurStart: true }), q(1), q(2), q(4, { slurEnd: true })],
        [q(3, { slurStart: true }), q(2), q(1), q(0, { slurEnd: true })],
        [q(1, { slurStart: true }), q(2), q(3), q(1, { slurEnd: true })],
        [q(2, { slurStart: true }), q(4), q(6), q(4, { slurEnd: true })],
        [q(7), qr(), qr(), qr()],
      ];
      break;
    case 4:
      // First Chromatic Exercise (Eb4 -> Eb5 -> Eb4)
      rawBars = [
        [h(0), h(11)], [h(1), h(12)], [h(2), h(3)], [h(13), h(4)],
        [h(14), h(5)], [h(15), h(6)], [w(7)], [wr()],
        [h(7), h(6)], [h(16), h(5)], [h(14), h(17)], [h(13), h(18)],
        [h(2), h(12)], [h(1), h(11)], [w(0)], [wr()],
      ];
      break;
    case 5:
      // There is a Green Hill (Stebbins, Eb Major, 6/8)
      timeSignature = '6/8';
      rawBars = [
        [qr(), qr(), er(), e(4)],
        [q(4), e(4), q(5), e(4)], [q(4), e(2), q(0), e(4)],
        [q(4), e(5), q(6), e(4)], [qd(2, { slurStart: true }), q(2, { slurEnd: true }), er()],
        [q(4), e(4), q(5), e(4)], [q(4), e(2), q(0), e(4)],
        [q(4), e(13), q(4), e(6)], [qd(4, { slurStart: true }), q(4, { slurEnd: true }), er()],
        [q(7), e(7), q(6), e(5)], [q(4), e(5), q(6), e(4)],
        [q(3), e(4), q(5), e(3)], [qd(2, { slurStart: true }), q(2, { slurEnd: true }), er()],
        [q(4), e(4), q(5), e(4)], [q(4), e(13), q(4), e(7)],
        [e(6), e(5), e(4), q(3), e(1)], [qd(0, { slurStart: true }), q(0, { slurEnd: true }), er()],
      ];
      break;
    case 6:
      // Eb major scale (memorize)
      rawBars = [
        [q(0), e(1), e(2), e(3), e(4), e(5), e(6)],
        [q(7), e(6), e(5), e(4), e(3), e(2), e(1)],
        [w(0)],
      ];
      break;
    default: {
      let s = seed >>> 0;
      const rand = () => {
        s = (s * 1664525 + 1013904223) >>> 0;
        return s / 4294967296;
      };
      const pickPool = [0, 1, 2, 3, 4, 5, 6, 7];
      const p = () => pickPool[Math.floor(rand() * pickPool.length)];
      for (let m = 0; m < 7; m++) {
        if (rand() < 0.5) {
          rawBars.push([q(p()), q(p()), e(p()), e(p()), q(p())]);
        } else {
          rawBars.push([h(p()), q(p()), q(p())]);
        }
      }
      rawBars.push([w(0)]);
      break;
    }
  }

  const measures: GeneratedMeasure[] = rawBars.map((notes, index) => ({
    index,
    notes,
  }));

  const stepInfo = LESSONS[27].steps.find((s) => s.step === step) ?? LESSONS[27].steps[0];
  const beatsPerBar = timeSignature === '6/8' ? 3 : 4;

  return {
    id: `lesson28-${instrumentId}-step${step}-${seed}`,
    title: `${stepInfo.label}: Mib Maior e Escala Cromática`,
    subtitle: stepInfo.focus,
    pedagogicalTip:
      step === 4
        ? 'No exercício cromático, avance de meio em meio tom mantendo a afinação precisa e dedilhado limpo.'
        : 'Na armadura de Mib Maior, lembre-se dos três bemóis: Sib, Mib e Láb.',
    module: step === 4 || step === 6 ? 'scales' : 'rhythm',
    level: 'advanced',
    instrument,
    keySignature: 'Eb',
    timeSignature,
    recommendedBpm: step === 4 ? 72 : 80,
    measures,
    totalBeats: measures.length * beatsPerBar,
    tonicConcertMidi: notes[0].writtenMidi + t,
  };
}

function generateLesson29(
  instrumentId: InstrumentId,
  step: number,
  seed: number
): Exercise {
  const instrument = INSTRUMENTS[instrumentId];
  const t = instrument.transposeSemitones;
  const isBass = instrument.clef === 'bass';
  const clef = instrument.clef;

  const octShift = isBass ? -24 : 0;
  const octBase = isBass ? 2 : 4;
  const octHigh = isBass ? 3 : 5;

  // 0:Eb4(in Eb), 1:E4(in C), 2:F4, 3:G4, 4:Ab4(in Eb), 5:A4(in C/Bb), 6:Bb4(in Eb/Bb), 7:B4(in C),
  // 8:C5, 9:D5, 10:Eb5(in Eb/Bb), 11:E5(in C), 12:F5, 13:G5, 14:A5, 15:Bb5(in Bb)
  // 16:Enat4_acc, 17:F#5_acc
  const notes: LessonNoteDef[] = [
    { vexKey: `e/${octBase}`, writtenMidi: 63 + octShift, ptName: 'Mib4' }, // 0
    { vexKey: `e/${octBase}`, writtenMidi: 64 + octShift, ptName: 'Mi4' }, // 1
    { vexKey: `f/${octBase}`, writtenMidi: 65 + octShift, ptName: 'Fá4' }, // 2
    { vexKey: `g/${octBase}`, writtenMidi: 67 + octShift, ptName: 'Sol4' }, // 3
    { vexKey: `a/${octBase}`, writtenMidi: 68 + octShift, ptName: 'Láb4' }, // 4
    { vexKey: `a/${octBase}`, writtenMidi: 69 + octShift, ptName: 'Lá4' }, // 5
    { vexKey: `b/${octBase}`, writtenMidi: 70 + octShift, ptName: 'Sib4' }, // 6
    { vexKey: `b/${octBase}`, writtenMidi: 71 + octShift, ptName: 'Si4' }, // 7
    { vexKey: `c/${octHigh}`, writtenMidi: 72 + octShift, ptName: 'Dó5' }, // 8
    { vexKey: `d/${octHigh}`, writtenMidi: 74 + octShift, ptName: 'Ré5' }, // 9
    { vexKey: `e/${octHigh}`, writtenMidi: 75 + octShift, ptName: 'Mib5' }, // 10
    { vexKey: `e/${octHigh}`, writtenMidi: 76 + octShift, ptName: 'Mi5' }, // 11
    { vexKey: `f/${octHigh}`, writtenMidi: 77 + octShift, ptName: 'Fá5' }, // 12
    { vexKey: `g/${octHigh}`, writtenMidi: 79 + octShift, ptName: 'Sol5' }, // 13
    { vexKey: `a/${octHigh}`, writtenMidi: 81 + octShift, ptName: 'Lá5' }, // 14
    { vexKey: `b/${octHigh}`, writtenMidi: 82 + octShift, ptName: 'Sib5' }, // 15
    { vexKey: `e/${octBase}`, writtenMidi: 64 + octShift, ptName: 'Mi♮4', accidental: 'n' }, // 16
    { vexKey: `f/${octHigh}`, writtenMidi: 78 + octShift, ptName: 'Fá#5', accidental: '#' }, // 17
  ];

  const h = (idx: number) => makeLessonNote(notes[idx], 'h', 2, t);
  const qd = (idx: number) => makeLessonNote(notes[idx], 'qd', 1.5, t);
  const q = (idx: number, extra?: Partial<GeneratedNote>) => ({
    ...makeLessonNote(notes[idx], 'q', 1, t),
    ...extra,
  });
  const e = (idx: number, extra?: Partial<GeneratedNote>) => ({
    ...makeLessonNote(notes[idx], '8', 0.5, t),
    ...extra,
  });
  const s16 = (idx: number, extra?: Partial<GeneratedNote>) => ({
    ...makeLessonNote(notes[idx], '16', 0.25, t),
    ...extra,
  });
  const er = () => makeLessonRest(clef, '8', 0.5);

  let rawBars: GeneratedNote[][] = [];
  let keySignature: 'C' | 'Eb' | 'Bb' | 'F' = 'C';

  switch (step) {
    case 1:
      keySignature = 'C';
      rawBars = [
        [e(8), s16(8), s16(8), e(8), s16(8), s16(8)], [h(8)],
        [s16(8), s16(8), e(8), s16(8), s16(8), e(8)], [h(8)],
        [s16(8), s16(8), s16(8), s16(8), s16(8), s16(8), s16(8), s16(8)], [h(8)],
      ];
      break;
    case 2:
      keySignature = 'Eb';
      rawBars = [
        [e(0), s16(0), s16(0), e(0), e(0)], [q(2), q(2)],
        [e(3), s16(3), s16(3), e(3), e(3)], [q(4), q(4)],
        [e(6), s16(6), s16(6), e(6), e(6)], [q(8), q(8)],
        [e(9), s16(9), s16(9), e(9), e(9)], [q(10, { slurStart: true }), e(10, { slurEnd: true }), er()],
        [e(10), s16(10), s16(10), e(9, { slurStart: true }), e(8, { slurEnd: true })],
        [e(9), s16(9), s16(9), e(8, { slurStart: true }), e(6, { slurEnd: true })],
        [e(8), s16(8), s16(8), e(6, { slurStart: true }), e(4, { slurEnd: true })],
        [e(6), s16(6), s16(6), e(4, { slurStart: true }), e(3, { slurEnd: true })],
        [e(4), s16(4), s16(4), e(3, { slurStart: true }), e(2, { slurEnd: true })],
        [e(3), s16(3), s16(3), e(2, { slurStart: true }), e(0, { slurEnd: true })],
        [e(2), s16(2), s16(2), e(3, { slurStart: true }), e(2, { slurEnd: true })],
        [q(0, { slurStart: true }), e(0, { slurEnd: true }), er()],
      ];
      break;
    case 3:
      keySignature = 'Bb';
      rawBars = [
        [s16(6), s16(8), e(9), e(10), e(12)], [qd(9), e(6)],
        [s16(10), s16(9), e(8), e(6), er()], [s16(8), s16(6), e(5), e(2), e(6)],
        [s16(6), s16(8), e(9), e(10), e(12)], [qd(9), e(15)],
        [s16(13), s16(12), e(10), e(9), e(16)], [q(12, { slurStart: true }), e(12, { slurEnd: true }), er()],
        [qd(9), e(15)], [s16(13), s16(10), e(8), e(9), e(10)],
        [s16(9), s16(8), e(6), e(8), e(9)], [s16(8), s16(6), e(5), e(2), e(6)],
        [s16(6), s16(8), e(9), e(10), e(12)], [qd(9), e(6)],
        [s16(10), s16(12), e(13), e(14), e(12)], [q(15, { slurStart: true }), e(15, { slurEnd: true }), er()],
      ];
      break;
    case 4:
      keySignature = 'C';
      rawBars = [
        [e(11), s16(11), s16(12), e(13), s16(13), s16(13)],
        [e(13), e(12), e(11), e(9)],
        [e(11), s16(9), s16(8), e(9), s16(8), s16(7)],
        [q(8, { slurStart: true }), e(8, { slurEnd: true }), er()],
        [s16(8), s16(9), e(11), e(12), e(3)],
        [s16(8), s16(9), e(11), e(12), e(11)],
        [s16(9), s16(11), e(17), e(13), e(9)],
        [q(13, { slurStart: true }), e(13, { slurEnd: true }), er()],
        [e(3), s16(5), s16(7), e(8), s16(7), s16(8)],
        [e(9), e(11), e(12), e(9)],
        [s16(8), s16(7), s16(8), s16(9), e(11), e(12)],
        [e(13), e(11), e(8), er()],
        [e(11), s16(12), s16(13), e(14), s16(13), s16(14)],
        [e(13), e(12), e(11), e(9)],
        [s16(11), s16(9), s16(8), s16(7), s16(8), s16(9), s16(11), s16(9)],
        [q(8, { slurStart: true }), e(8, { slurEnd: true }), er()],
      ];
      break;
    case 5:
      // Accompaniment Rhythms (F Major, 2/4)
      keySignature = 'F';
      rawBars = [
        [er(), s16(8), s16(8), e(8), e(8)],
        [er(), e(8), er(), e(8)],
        [er(), s16(6), s16(6), e(6), e(6)],
        [er(), e(6), e(8), e(9)],
        [er(), s16(8), s16(8), e(8), e(6)],
        [er(), s16(6), s16(6), e(6), e(6)],
        [er(), e(5), e(6), e(8)],
        [e(9), s16(8), s16(8), e(8), e(3)],
        [er(), e(5), er(), e(8)],
        [e(12), s16(8), s16(8), e(12), er()],
      ];
      break;
    default: {
      keySignature = 'C';
      let s = seed >>> 0;
      const rand = () => {
        s = (s * 1664525 + 1013904223) >>> 0;
        return s / 4294967296;
      };
      const pickPool = [3, 5, 7, 8, 9, 11, 12, 13];
      const p = () => pickPool[Math.floor(rand() * pickPool.length)];
      for (let m = 0; m < 7; m++) {
        const roll = rand();
        if (roll < 0.35) {
          rawBars.push([e(p()), s16(p()), s16(p()), e(p()), s16(p()), s16(p())]);
        } else if (roll < 0.7) {
          rawBars.push([s16(p()), s16(p()), e(p()), s16(p()), s16(p()), e(p())]);
        } else {
          rawBars.push([s16(p()), s16(p()), s16(p()), s16(p()), e(p()), e(p())]);
        }
      }
      rawBars.push([h(8)]);
      break;
    }
  }

  const measures: GeneratedMeasure[] = rawBars.map((notes, index) => ({
    index,
    notes,
  }));

  const stepInfo = LESSONS[28].steps.find((s) => s.step === step) ?? LESSONS[28].steps[0];

  return {
    id: `lesson29-${instrumentId}-step${step}-${seed}`,
    title: `${stepInfo.label}: Semicolcheias em 2/4`,
    subtitle: stepInfo.focus,
    pedagogicalTip:
      'Pratique as semicolcheias lentamente articulando com a ponta da língua ("ta-ka-ta-ka" ou "ta-ta-ta-ta" leve) antes de acelerar.',
    module: 'rhythm',
    level: 'advanced',
    instrument,
    keySignature,
    timeSignature: '2/4',
    recommendedBpm: 68,
    measures,
    totalBeats: measures.length * 2,
    tonicConcertMidi:
      (keySignature === 'Eb'
        ? notes[0].writtenMidi
        : keySignature === 'F'
          ? notes[2].writtenMidi
          : keySignature === 'Bb'
            ? notes[6].writtenMidi
            : notes[8].writtenMidi) + t,
  };
}

function generateLesson30(
  instrumentId: InstrumentId,
  step: number,
  seed: number
): Exercise {
  const instrument = INSTRUMENTS[instrumentId];
  const t = instrument.transposeSemitones;
  const isBass = instrument.clef === 'bass';
  const clef = instrument.clef;

  const octShift = isBass ? -24 : 0;
  const octBase = isBass ? 2 : 4;
  const octHigh = isBass ? 3 : 5;

  // 0:Eb4(in Eb), 1:E4(in C/F), 2:F4, 3:G4, 4:Ab4(in Eb), 5:A4(in C/F), 6:Bb4(in Eb/F), 7:B4(in C),
  // 8:C5, 9:D5, 10:Eb5(in Eb), 11:E5(in C/F), 12:F5, 13:G5, 14:Bnat4_acc
  const notes: LessonNoteDef[] = [
    { vexKey: `e/${octBase}`, writtenMidi: 63 + octShift, ptName: 'Mib4' }, // 0
    { vexKey: `e/${octBase}`, writtenMidi: 64 + octShift, ptName: 'Mi4' }, // 1
    { vexKey: `f/${octBase}`, writtenMidi: 65 + octShift, ptName: 'Fá4' }, // 2
    { vexKey: `g/${octBase}`, writtenMidi: 67 + octShift, ptName: 'Sol4' }, // 3
    { vexKey: `a/${octBase}`, writtenMidi: 68 + octShift, ptName: 'Láb4' }, // 4
    { vexKey: `a/${octBase}`, writtenMidi: 69 + octShift, ptName: 'Lá4' }, // 5
    { vexKey: `b/${octBase}`, writtenMidi: 70 + octShift, ptName: 'Sib4' }, // 6
    { vexKey: `b/${octBase}`, writtenMidi: 71 + octShift, ptName: 'Si4' }, // 7
    { vexKey: `c/${octHigh}`, writtenMidi: 72 + octShift, ptName: 'Dó5' }, // 8
    { vexKey: `d/${octHigh}`, writtenMidi: 74 + octShift, ptName: 'Ré5' }, // 9
    { vexKey: `e/${octHigh}`, writtenMidi: 75 + octShift, ptName: 'Mib5' }, // 10
    { vexKey: `e/${octHigh}`, writtenMidi: 76 + octShift, ptName: 'Mi5' }, // 11
    { vexKey: `f/${octHigh}`, writtenMidi: 77 + octShift, ptName: 'Fá5' }, // 12
    { vexKey: `g/${octHigh}`, writtenMidi: 79 + octShift, ptName: 'Sol5' }, // 13
    { vexKey: `b/${octBase}`, writtenMidi: 71 + octShift, ptName: 'Si♮4', accidental: 'n' }, // 14
  ];

  const hd = (idx: number) => makeLessonNote(notes[idx], 'hd', 3, t);
  const h = (idx: number) => makeLessonNote(notes[idx], 'h', 2, t);
  const qd = (idx: number) => makeLessonNote(notes[idx], 'qd', 1.5, t);
  const q = (idx: number, extra?: Partial<GeneratedNote>) => ({
    ...makeLessonNote(notes[idx], 'q', 1, t),
    ...extra,
  });
  const e = (idx: number, extra?: Partial<GeneratedNote>) => ({
    ...makeLessonNote(notes[idx], '8', 0.5, t),
    ...extra,
  });
  const s16 = (idx: number, extra?: Partial<GeneratedNote>) => ({
    ...makeLessonNote(notes[idx], '16', 0.25, t),
    ...extra,
  });
  const qr = () => makeLessonRest(clef, 'q', 1);
  const er = () => makeLessonRest(clef, '8', 0.5);

  let rawBars: GeneratedNote[][] = [];
  let keySignature: 'C' | 'F' | 'Eb' = 'F';
  let timeSignature: '2/4' | '3/4' = '2/4';

  switch (step) {
    case 1:
      keySignature = 'F';
      timeSignature = '2/4';
      rawBars = [
        [s16(5), s16(5), e(5), e(2), e(3)],
        [s16(6), s16(6), e(6), e(3), e(5)],
        [s16(8), s16(8), e(8), e(6), e(5)],
        [e(3), e(2), e(6), er()],
        [s16(6), s16(6), e(6), e(8), e(9)],
        [s16(8), s16(8), e(8), e(9), e(11)],
        [s16(9), s16(9), e(9), e(8), s16(6), s16(5)],
        [q(8, { slurStart: true }), e(8, { slurEnd: true }), er()],
        [s16(8), s16(8), e(8), e(9), e(11)],
        [s16(9), s16(9), e(9), e(11), e(12)],
        [s16(11), s16(11), e(11), e(9), e(8)],
        [s16(9), s16(9), e(9), e(8), e(6)],
        [s16(8), s16(8), e(8), e(6), e(5)],
        [s16(6), s16(6), e(6), e(5), e(3)],
        [s16(8), s16(8), e(8), e(8), e(6)],
        [q(8, { slurStart: true }), e(8, { slurEnd: true }), er()],
      ];
      break;
    case 2:
      keySignature = 'C';
      timeSignature = '2/4';
      rawBars = [
        [s16(3), s16(5), e(7), e(8), er()],
        [s16(5), s16(7), e(8), e(9), er()],
        [s16(7), s16(8), e(9), e(8), e(5)],
        [s16(3), s16(5), e(7), e(5), e(3)],
        [s16(8), s16(8), e(9), e(11), er()],
        [s16(7), s16(8), e(9), e(11), er()],
        [s16(8), s16(9), e(11), e(9), e(8)],
        [e(7), e(3), e(8), er()],
        [s16(8), s16(9), e(11), e(11), e(11)],
        [e(8), e(3), e(11), e(9)],
        [s16(7), s16(8), e(9), e(9), e(9)],
        [e(3), e(7), q(3)],
        [s16(3), s16(5), e(7), e(8), er()],
        [s16(5), s16(7), e(8), e(9), er()],
        [s16(7), s16(8), e(9), s16(11), s16(12), e(13)],
        [s16(11), s16(9), e(8), e(8), er()],
      ];
      break;
    case 3:
      keySignature = 'Eb';
      timeSignature = '2/4';
      rawBars = [
        [s16(6), s16(8), e(9), s16(10), s16(9), e(8)],
        [e(9), s16(8), s16(6), e(8), e(4)],
        [e(10), s16(9), s16(8), s16(9), s16(8), e(6)],
        [s16(8), s16(6), e(4), s16(6), s16(4), e(3)],
        [s16(3), s16(4), e(6), e(10), e(6)],
        [e(10), s16(9), s16(8), e(6), e(4)],
        [e(6), s16(4), s16(3), e(2), e(3)],
        [q(0, { slurStart: true }), e(0, { slurEnd: true }), er()],
        [s16(3), s16(4), e(6), e(6), e(8)],
        [e(6), s16(8), s16(9), s16(8), s16(6), e(8)],
        [s16(4), s16(6), e(8), e(8), e(9)],
        [e(12), s16(10), s16(9), s16(10), s16(9), e(8)],
        [e(9), e(12), s16(10), s16(9), e(8)],
        [s16(6), s16(6), e(6), e(6), e(4)],
        [s16(3), s16(4), e(6), e(12), e(3)],
        [s16(4), s16(6), e(8), e(6), er()],
      ];
      break;
    case 4:
      keySignature = 'F';
      timeSignature = '3/4';
      rawBars = [
        [hd(2)],
        [e(2), e(3), e(5), e(6), e(8), e(5)],
        [s16(3), s16(5), e(6), s16(5), s16(6), e(8), s16(6), s16(8), e(9)],
        [h(12), q(9)],
        [h(8), q(5)],
        [s16(3), s16(5), e(3), qd(2), e(2)],
        [s16(3), s16(5), e(6), e(14), e(8), e(9), e(11)],
        [h(8), qr()],
        [hd(12)],
        [e(11), e(8), e(9), e(6), e(8), e(5)],
        [q(3), q(8), q(9)],
        [s16(5), s16(3), e(2), s16(3), s16(2), e(3), q(5)],
        [qd(6), e(8), q(9)],
        [qd(3), e(5), q(6)],
        [s16(9), s16(8), e(6), qd(5), e(3)],
        [q(5), q(2), qr()],
      ];
      break;
    default: {
      keySignature = 'F';
      timeSignature = '2/4';
      let s = seed >>> 0;
      const rand = () => {
        s = (s * 1664525 + 1013904223) >>> 0;
        return s / 4294967296;
      };
      const pickPool = [2, 3, 5, 6, 8, 9, 11, 12];
      const p = () => pickPool[Math.floor(rand() * pickPool.length)];
      for (let m = 0; m < 7; m++) {
        if (rand() < 0.5) {
          rawBars.push([s16(p()), s16(p()), e(p()), e(p()), e(p())]);
        } else {
          rawBars.push([e(p()), s16(p()), s16(p()), s16(p()), s16(p()), e(p())]);
        }
      }
      rawBars.push([h(2)]);
      break;
    }
  }

  const measures: GeneratedMeasure[] = rawBars.map((notes, index) => ({
    index,
    notes,
  }));

  const stepInfo = LESSONS[29].steps.find((s) => s.step === step) ?? LESSONS[29].steps[0];

  return {
    id: `lesson30-${instrumentId}-step${step}-${seed}`,
    title: `${stepInfo.label}: Semicolcheias (Parte 2)`,
    subtitle: stepInfo.focus,
    pedagogicalTip:
      'Mantenha o pulso constante ao alternar entre semicolcheias, colcheias e pausas, sem apressar as células de 16.',
    module: 'rhythm',
    level: 'advanced',
    instrument,
    keySignature,
    timeSignature,
    recommendedBpm: 72,
    measures,
    totalBeats: measures.length * (timeSignature === '3/4' ? 3 : 2),
    tonicConcertMidi:
      (keySignature === 'Eb' ? notes[0].writtenMidi : keySignature === 'F' ? notes[2].writtenMidi : notes[8].writtenMidi) + t,
  };
}

function generateLesson31(
  instrumentId: InstrumentId,
  step: number,
  seed: number
): Exercise {
  const instrument = INSTRUMENTS[instrumentId];
  const t = instrument.transposeSemitones;
  const isBass = instrument.clef === 'bass';
  const clef = instrument.clef;

  const octShift = isBass ? -24 : 0;
  const octBase = isBass ? 2 : 4;
  const octHigh = isBass ? 3 : 5;
  const octTop = isBass ? 4 : 6;

  // 0:C4, 1:D4, 2:Eb4(in Eb), 3:E4(in C/F), 4:F4, 5:F#4(in G), 6:G4, 7:Ab4(in Eb), 8:A4,
  // 9:Bb4(in F/Eb), 10:B4(in C/G), 11:C5, 12:D5, 13:Eb5(in Eb), 14:E5(in C/F), 15:F5,
  // 16:F#5(in G), 17:G5, 18:A5, 19:B5, 20:C6
  const notes: LessonNoteDef[] = [
    { vexKey: `c/${octBase}`, writtenMidi: 60 + octShift, ptName: 'Dó4' }, // 0
    { vexKey: `d/${octBase}`, writtenMidi: 62 + octShift, ptName: 'Ré4' }, // 1
    { vexKey: `e/${octBase}`, writtenMidi: 63 + octShift, ptName: 'Mib4' }, // 2
    { vexKey: `e/${octBase}`, writtenMidi: 64 + octShift, ptName: 'Mi4' }, // 3
    { vexKey: `f/${octBase}`, writtenMidi: 65 + octShift, ptName: 'Fá4' }, // 4
    { vexKey: `f/${octBase}`, writtenMidi: 66 + octShift, ptName: 'Fá#4' }, // 5
    { vexKey: `g/${octBase}`, writtenMidi: 67 + octShift, ptName: 'Sol4' }, // 6
    { vexKey: `a/${octBase}`, writtenMidi: 68 + octShift, ptName: 'Láb4' }, // 7
    { vexKey: `a/${octBase}`, writtenMidi: 69 + octShift, ptName: 'Lá4' }, // 8
    { vexKey: `b/${octBase}`, writtenMidi: 70 + octShift, ptName: 'Sib4' }, // 9
    { vexKey: `b/${octBase}`, writtenMidi: 71 + octShift, ptName: 'Si4' }, // 10
    { vexKey: `c/${octHigh}`, writtenMidi: 72 + octShift, ptName: 'Dó5' }, // 11
    { vexKey: `d/${octHigh}`, writtenMidi: 74 + octShift, ptName: 'Ré5' }, // 12
    { vexKey: `e/${octHigh}`, writtenMidi: 75 + octShift, ptName: 'Mib5' }, // 13
    { vexKey: `e/${octHigh}`, writtenMidi: 76 + octShift, ptName: 'Mi5' }, // 14
    { vexKey: `f/${octHigh}`, writtenMidi: 77 + octShift, ptName: 'Fá5' }, // 15
    { vexKey: `f/${octHigh}`, writtenMidi: 78 + octShift, ptName: 'Fá#5' }, // 16
    { vexKey: `g/${octHigh}`, writtenMidi: 79 + octShift, ptName: 'Sol5' }, // 17
    { vexKey: `a/${octHigh}`, writtenMidi: 81 + octShift, ptName: 'Lá5' }, // 18
    { vexKey: `b/${octHigh}`, writtenMidi: 83 + octShift, ptName: 'Si5' }, // 19
    { vexKey: `c/${octTop}`, writtenMidi: 84 + octShift, ptName: 'Dó6' }, // 20
  ];

  const h = (idx: number) => makeLessonNote(notes[idx], 'h', 2, t);
  const q = (idx: number, extra?: Partial<GeneratedNote>) => ({
    ...makeLessonNote(notes[idx], 'q', 1, t),
    ...extra,
  });
  const e = (idx: number, extra?: Partial<GeneratedNote>) => ({
    ...makeLessonNote(notes[idx], '8', 0.5, t),
    ...extra,
  });
  const s16 = (idx: number, extra?: Partial<GeneratedNote>) => ({
    ...makeLessonNote(notes[idx], '16', 0.25, t),
    ...extra,
  });
  const er = () => makeLessonRest(clef, '8', 0.5);

  let rawBars: GeneratedNote[][] = [];
  let keySignature: 'C' | 'F' | 'G' | 'Eb' = 'F';
  let timeSignature: '2/4' | '3/4' = '2/4';

  switch (step) {
    case 1:
      keySignature = 'F';
      timeSignature = '2/4';
      rawBars = [
        [s16(4), s16(4), s16(4), s16(4), e(4), er()],
        [s16(6), s16(6), s16(6), s16(6), e(6), er()],
        [s16(8), s16(8), s16(8), s16(8), e(8), er()],
        [s16(9), s16(9), s16(9), s16(9), e(9), er()],
        [s16(11), s16(11), s16(11), s16(11), e(11), er()],
        [s16(11), s16(11), s16(11), s16(11), e(11), er()],
        [s16(12), s16(12), s16(12), s16(12), e(12), er()],
        [s16(14), s16(14), s16(14), s16(14), e(14), er()],
        [s16(12), s16(12), s16(12), s16(12), e(14), e(15)],
        [s16(17), s16(15), s16(14), s16(15), e(12), er()],
        [s16(11), s16(11), s16(11), s16(11), e(12), e(14)],
        [s16(11), s16(11), s16(11), s16(11), e(12), er()],
        [s16(14), s16(12), s16(11), s16(12), e(14), e(11)],
        [s16(12), s16(11), s16(9), s16(11), e(8), er()],
        [s16(9), s16(9), s16(9), s16(9), e(11), e(12)],
        [s16(11), s16(9), s16(8), s16(6), e(4), er()],
      ];
      break;
    case 2:
      keySignature = 'G';
      timeSignature = '2/4';
      rawBars = [
        [e(6), s16(8), s16(10), s16(11, { slurStart: true }), s16(10), s16(8), s16(6, { slurEnd: true })],
        [q(5), q(6)],
        [e(8), s16(10), s16(11), s16(12, { slurStart: true }), s16(11), s16(10), s16(8, { slurEnd: true })],
        [q(6), q(8)],
        [e(10), s16(11), s16(12), s16(14, { slurStart: true }), s16(12), s16(11), s16(10, { slurEnd: true })],
        [q(8), q(10)],
        [e(11), s16(12), s16(14), s16(16, { slurStart: true }), s16(14), s16(12), s16(11, { slurEnd: true })],
        [q(10), q(11)],
        [e(12), s16(14), s16(16), s16(17, { slurStart: true }), s16(16), s16(14), s16(12, { slurEnd: true })],
        [q(11), q(12)],
        [e(12), s16(14), s16(16), s16(17, { slurStart: true }), s16(16), s16(14), s16(12, { slurEnd: true })],
        [q(11), q(12)],
        [e(14), s16(16), s16(17), s16(18, { slurStart: true }), s16(17), s16(16), s16(14, { slurEnd: true })],
        [q(12), q(11)],
        [e(12), s16(11), s16(10), s16(11, { slurStart: true }), s16(10), s16(8), s16(5, { slurEnd: true })],
        [h(6)],
      ];
      break;
    case 3:
      keySignature = 'Eb';
      timeSignature = '3/4';
      rawBars = [
        [s16(2), s16(2), s16(2), s16(2), e(2), e(2), e(2), er()],
        [s16(4), s16(4), s16(4), s16(4), e(4), e(4), e(4), er()],
        [s16(6), s16(6), s16(6), s16(6), e(6), e(6), e(6), er()],
        [s16(7), s16(7), s16(7), s16(7), e(7), e(7), e(7), er()],
        [s16(9), s16(9), s16(9), s16(9), e(9), e(9), e(9), er()],
        [s16(11), s16(11), s16(11), s16(11), e(11), e(11), e(11), er()],
        [s16(12), s16(12), s16(12), s16(12), e(12), e(12), e(12), er()],
        [e(13), s16(12), s16(11), s16(9), s16(7), s16(6), s16(4), e(2), er()],
      ];
      break;
    case 4:
      keySignature = 'C';
      timeSignature = '2/4';
      rawBars = [
        [s16(0), s16(1), s16(3), s16(4), s16(6), s16(8), s16(10), s16(11)],
        [s16(10), s16(8), s16(6), s16(4), s16(3), s16(1), s16(0), s16(1)],
        [s16(1), s16(3), s16(4), s16(6), s16(8), s16(10), s16(11), s16(12)],
        [s16(11), s16(10), s16(8), s16(6), s16(4), s16(3), s16(1), s16(3)],
        [s16(3), s16(4), s16(6), s16(8), s16(10), s16(11), s16(12), s16(14)],
        [s16(12), s16(11), s16(10), s16(8), s16(6), s16(4), s16(3), s16(4)],
        [s16(4), s16(6), s16(8), s16(10), s16(11), s16(12), s16(14), s16(15)],
        [s16(14), s16(12), s16(11), s16(10), s16(8), s16(6), s16(4), s16(6)],
        [s16(6), s16(8), s16(10), s16(11), s16(12), s16(14), s16(15), s16(17)],
        [s16(15), s16(14), s16(12), s16(11), s16(10), s16(8), s16(6), s16(8)],
        [s16(8), s16(10), s16(11), s16(12), s16(14), s16(15), s16(17), s16(18)],
        [s16(17), s16(15), s16(14), s16(12), s16(11), s16(10), s16(8), s16(10)],
        [s16(10), s16(11), s16(12), s16(14), s16(15), s16(17), s16(18), s16(19)],
        [s16(18), s16(17), s16(15), s16(14), s16(12), s16(11), s16(10), s16(6)],
        [s16(11), s16(12), s16(14), s16(15), s16(17), s16(18), s16(19), s16(17)],
        [q(20, { slurStart: true }), e(20, { slurEnd: true }), er()],
      ];
      break;
    default: {
      keySignature = 'C';
      timeSignature = '2/4';
      let s = seed >>> 0;
      const rand = () => {
        s = (s * 1664525 + 1013904223) >>> 0;
        return s / 4294967296;
      };
      const pickPool = [4, 6, 8, 10, 11, 12, 14, 15];
      const p = () => pickPool[Math.floor(rand() * pickPool.length)];
      for (let m = 0; m < 7; m++) {
        if (rand() < 0.5) {
          const n = p();
          rawBars.push([s16(n), s16(n), s16(n), s16(n), e(p()), e(p())]);
        } else {
          rawBars.push([s16(p()), s16(p()), s16(p()), s16(p()), s16(p()), s16(p()), s16(p()), s16(p())]);
        }
      }
      rawBars.push([h(11)]);
      break;
    }
  }

  const measures: GeneratedMeasure[] = rawBars.map((notes, index) => ({
    index,
    notes,
  }));

  const stepInfo = LESSONS[30].steps.find((s) => s.step === step) ?? LESSONS[30].steps[0];

  return {
    id: `lesson31-${instrumentId}-step${step}-${seed}`,
    title: `${stepInfo.label}: Semicolcheias (Parte 3)`,
    subtitle: stepInfo.focus,
    pedagogicalTip:
      'Mantenha os dedos próximos às chaves e a coluna de ar firme durante os grupos contínuos de semicolcheias.',
    module: 'rhythm',
    level: 'advanced',
    instrument,
    keySignature,
    timeSignature,
    recommendedBpm: 68,
    measures,
    totalBeats: measures.length * (timeSignature === '3/4' ? 3 : 2),
    tonicConcertMidi:
      (keySignature === 'F'
        ? notes[4].writtenMidi
        : keySignature === 'G'
          ? notes[6].writtenMidi
          : keySignature === 'Eb'
            ? notes[2].writtenMidi
            : notes[11].writtenMidi) + t,
  };
}

function generateLesson32(
  instrumentId: InstrumentId,
  step: number,
  seed: number
): Exercise {
  const instrument = INSTRUMENTS[instrumentId];
  const t = instrument.transposeSemitones;
  const isBass = instrument.clef === 'bass';
  const clef = instrument.clef;

  const octShift = isBass ? -24 : 0;
  const octBase = isBass ? 2 : 4;
  const octHigh = isBass ? 3 : 5;

  // In Key of A (F#, C#, G#):
  // 0:E4, 1:G#4, 2:A4, 3:B4, 4:C#5, 5:D5, 6:E5, 7:F#5, 8:G#5, 9:A5
  // 10:A#4_acc, 11:Cnat5_acc
  const notes: LessonNoteDef[] = [
    { vexKey: `e/${octBase}`, writtenMidi: 64 + octShift, ptName: 'Mi4' }, // 0
    { vexKey: `g/${octBase}`, writtenMidi: 68 + octShift, ptName: 'Sol#4' }, // 1
    { vexKey: `a/${octBase}`, writtenMidi: 69 + octShift, ptName: 'Lá4' }, // 2
    { vexKey: `b/${octBase}`, writtenMidi: 71 + octShift, ptName: 'Si4' }, // 3
    { vexKey: `c/${octHigh}`, writtenMidi: 73 + octShift, ptName: 'Dó#5' }, // 4
    { vexKey: `d/${octHigh}`, writtenMidi: 74 + octShift, ptName: 'Ré5' }, // 5
    { vexKey: `e/${octHigh}`, writtenMidi: 76 + octShift, ptName: 'Mi5' }, // 6
    { vexKey: `f/${octHigh}`, writtenMidi: 78 + octShift, ptName: 'Fá#5' }, // 7
    { vexKey: `g/${octHigh}`, writtenMidi: 80 + octShift, ptName: 'Sol#5' }, // 8
    { vexKey: `a/${octHigh}`, writtenMidi: 81 + octShift, ptName: 'Lá5' }, // 9
    { vexKey: `a/${octBase}`, writtenMidi: 70 + octShift, ptName: 'Lá#4', accidental: '#' }, // 10
    { vexKey: `c/${octHigh}`, writtenMidi: 72 + octShift, ptName: 'Dó♮5', accidental: 'n' }, // 11
  ];

  const w = (idx: number) => makeLessonNote(notes[idx], 'w', 4, t);
  const h = (idx: number, extra?: Partial<GeneratedNote>) => ({
    ...makeLessonNote(notes[idx], 'h', 2, t),
    ...extra,
  });
  const qd = (idx: number, extra?: Partial<GeneratedNote>) => ({
    ...makeLessonNote(notes[idx], 'qd', 1.5, t),
    ...extra,
  });
  const q = (idx: number, extra?: Partial<GeneratedNote>) => ({
    ...makeLessonNote(notes[idx], 'q', 1, t),
    ...extra,
  });
  const ed = (idx: number) => makeLessonNote(notes[idx], '8d', 0.75, t);
  const e = (idx: number, extra?: Partial<GeneratedNote>) => ({
    ...makeLessonNote(notes[idx], '8', 0.5, t),
    ...extra,
  });
  const s16 = (idx: number, extra?: Partial<GeneratedNote>) => ({
    ...makeLessonNote(notes[idx], '16', 0.25, t),
    ...extra,
  });
  const er = () => makeLessonRest(clef, '8', 0.5);

  let rawBars: GeneratedNote[][] = [];
  let timeSignature: '4/4' | '2/4' | '6/8' = '4/4';

  switch (step) {
    case 1:
      timeSignature = '4/4';
      rawBars = [
        [h(2), h(3)],
        [h(4), h(5)],
        [h(6), h(7)],
        [h(8), h(9)],
        [h(8), h(7)],
        [h(6), h(5)],
        [h(4), h(3)],
        [w(2)],
      ];
      break;
    case 2:
      timeSignature = '4/4';
      rawBars = [
        [h(9, { slurStart: true }), h(6, { slurEnd: true })],
        [h(9, { slurStart: true }), h(6, { slurEnd: true })],
        [q(9, { slurStart: true }), q(6), q(4), q(6, { slurEnd: true })],
        [w(9)],
        [h(2, { slurStart: true }), h(1, { slurEnd: true })],
        [h(2, { slurStart: true }), h(1, { slurEnd: true })],
        [q(2, { slurStart: true }), q(1), q(2), q(3, { slurEnd: true })],
        [w(4)],
      ];
      break;
    case 3:
      timeSignature = '2/4';
      rawBars = [
        [e(2, { slurStart: true }), e(3), e(4), e(5)],
        [s16(6), s16(5), e(4), e(5), e(3, { slurEnd: true })],
        [e(4, { slurStart: true }), e(5), e(3), e(4)],
        [s16(2), s16(3), e(4), e(3), e(2, { slurEnd: true })],
        [s16(3, { slurStart: true }), s16(4), e(5), e(4), e(3)],
        [e(4), e(2), e(3), e(1, { slurEnd: true })],
        [e(2, { slurStart: true }), e(3), e(4), e(2)],
        [e(3), e(1), e(2), e(3, { slurEnd: true })],
        [e(4, { slurStart: true }), e(9), e(8), e(7)],
        [e(6), s16(7), s16(6), e(5), e(4, { slurEnd: true })],
        [e(5, { slurStart: true }), e(3), e(4), e(5)],
        [s16(6), s16(5), e(4), e(3), e(2, { slurEnd: true })],
        [e(3, { slurStart: true }), e(6), e(5), e(4)],
        [e(3), e(6), e(5), e(3, { slurEnd: true })],
        [e(2, { slurStart: true }), e(0), e(2), e(4)],
        [q(2, { slurStart: true }), e(2, { slurEnd: true }), er()],
      ];
      break;
    case 4:
      timeSignature = '2/4';
      rawBars = [
        [s16(2), s16(3), e(4), e(5), e(6)],
        [e(7), e(5), e(6), e(4)],
        [s16(5), s16(6), s16(5), s16(4), e(3), e(2)],
        [e(3), e(1), e(2), e(3)],
        [s16(4), s16(3), e(2), e(3), e(4)],
        [e(5), e(7), e(6), e(4)],
        [s16(5), s16(6), s16(5), s16(4), e(3), e(6)],
        [e(4), s16(5), s16(3), e(2), e(1)],
        [q(2), er(), e(0)],
        [s16(2), s16(3), e(4), e(5), e(3)],
        [e(4), e(2), e(3), e(1)],
        [s16(2), s16(3), e(2), e(0), e(2)],
        [e(3), e(1), e(0), s16(0), s16(1)],
        [e(2), e(6), e(5), e(3)],
        [s16(6), s16(5), s16(4), s16(5), e(6), e(4)],
        [s16(2), s16(3), s16(4), s16(5), s16(6), s16(7), e(8)],
        [q(9), er()],
      ];
      break;
    case 5:
      // Sweet and Low (Barnby, A Major, 6/8)
      timeSignature = '6/8';
      rawBars = [
        [q(4), e(4), qd(6)],
        [q(5), e(5), qd(7)],
        [e(6), e(5), e(4), q(3), e(10)],
        [qd(3, { slurStart: true }), q(3, { slurEnd: true }), er()],
        [q(4), e(4), qd(6)],
        [q(3), e(3), qd(5)],
        [e(7), e(6), e(5), q(4), e(3)],
        [qd(4, { slurStart: true }), q(4, { slurEnd: true }), er()],
        [e(4), e(5), e(6), e(6), e(6), e(6)],
        [e(4), e(5), e(7), e(6), e(5), e(4)],
        [e(3), e(4), e(5), e(5), e(5), e(5)],
        [e(3), e(6), e(10), qd(3)],
        [e(6), e(6), e(6), q(6), e(6)],
        [qd(4, { slurStart: true }), qd(11, { slurEnd: true })],
        [ed(3), s16(3), e(3), ed(3), s16(3), e(3)],
        [ed(3), s16(3), e(3), ed(3), s16(3), e(3)],
        [qd(9, { slurStart: true }), q(9, { slurEnd: true }), er()],
      ];
      break;
    case 6:
      // A major scale (memorize)
      timeSignature = '4/4';
      rawBars = [
        [q(2), e(3), e(4), e(5), e(6), e(7), e(8)],
        [q(9), e(8), e(7), e(6), e(5), e(4), e(3)],
        [w(2)],
      ];
      break;
    default: {
      timeSignature = '4/4';
      let s = seed >>> 0;
      const rand = () => {
        s = (s * 1664525 + 1013904223) >>> 0;
        return s / 4294967296;
      };
      const pickPool = [2, 3, 4, 5, 6, 7, 8, 9];
      const p = () => pickPool[Math.floor(rand() * pickPool.length)];
      for (let m = 0; m < 7; m++) {
        if (rand() < 0.5) {
          rawBars.push([q(p()), q(p()), e(p()), e(p()), q(p())]);
        } else {
          rawBars.push([h(p()), q(p()), q(p())]);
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

  const stepInfo = LESSONS[31].steps.find((s) => s.step === step) ?? LESSONS[31].steps[0];
  const beatsPerBar = timeSignature === '2/4' ? 2 : timeSignature === '6/8' ? 3 : 4;

  return {
    id: `lesson32-${instrumentId}-step${step}-${seed}`,
    title: `${stepInfo.label}: Tonalidade de Lá Maior`,
    subtitle: stepInfo.focus,
    pedagogicalTip:
      'Na armadura de Lá Maior, lembre-se dos três sustenidos: Fá#, Dó# e Sol#.',
    module: step === 1 || step === 6 ? 'scales' : 'rhythm',
    level: 'advanced',
    instrument,
    keySignature: 'A',
    timeSignature,
    recommendedBpm: timeSignature === '2/4' ? 68 : 76,
    measures,
    totalBeats: measures.length * beatsPerBar,
    tonicConcertMidi: notes[2].writtenMidi + t,
  };
}

function generateLesson33(
  instrumentId: InstrumentId,
  step: number,
  seed: number
): Exercise {
  const instrument = INSTRUMENTS[instrumentId];
  const t = instrument.transposeSemitones;
  const isBass = instrument.clef === 'bass';
  const clef = instrument.clef;

  const octShift = isBass ? -24 : 0;
  const octBase = isBass ? 2 : 4;
  const octHigh = isBass ? 3 : 5;

  // 0:D4, 1:Eb4(in Eb), 2:E4(in C/F/G), 3:F4(in F/Eb), 4:F#4(in G), 5:G4, 6:Ab4(in Eb), 7:A4,
  // 8:Bb4(in F/Eb), 9:B4(in G/A), 10:C5(in F/G/Eb), 11:C#5(in A), 12:D5, 13:Eb5(in Eb), 14:E5,
  // 15:F#5(in G/A), 16:G5, 17:A5, 18:Enat4_acc, 19:F#4_acc
  const notes: LessonNoteDef[] = [
    { vexKey: `d/${octBase}`, writtenMidi: 62 + octShift, ptName: 'Ré4' }, // 0
    { vexKey: `e/${octBase}`, writtenMidi: 63 + octShift, ptName: 'Mib4' }, // 1
    { vexKey: `e/${octBase}`, writtenMidi: 64 + octShift, ptName: 'Mi4' }, // 2
    { vexKey: `f/${octBase}`, writtenMidi: 65 + octShift, ptName: 'Fá4' }, // 3
    { vexKey: `f/${octBase}`, writtenMidi: 66 + octShift, ptName: 'Fá#4' }, // 4
    { vexKey: `g/${octBase}`, writtenMidi: 67 + octShift, ptName: 'Sol4' }, // 5
    { vexKey: `a/${octBase}`, writtenMidi: 68 + octShift, ptName: 'Láb4' }, // 6
    { vexKey: `a/${octBase}`, writtenMidi: 69 + octShift, ptName: 'Lá4' }, // 7
    { vexKey: `b/${octBase}`, writtenMidi: 70 + octShift, ptName: 'Sib4' }, // 8
    { vexKey: `b/${octBase}`, writtenMidi: 71 + octShift, ptName: 'Si4' }, // 9
    { vexKey: `c/${octHigh}`, writtenMidi: 72 + octShift, ptName: 'Dó5' }, // 10
    { vexKey: `c/${octHigh}`, writtenMidi: 73 + octShift, ptName: 'Dó#5' }, // 11
    { vexKey: `d/${octHigh}`, writtenMidi: 74 + octShift, ptName: 'Ré5' }, // 12
    { vexKey: `e/${octHigh}`, writtenMidi: 75 + octShift, ptName: 'Mib5' }, // 13
    { vexKey: `e/${octHigh}`, writtenMidi: 76 + octShift, ptName: 'Mi5' }, // 14
    { vexKey: `f/${octHigh}`, writtenMidi: 78 + octShift, ptName: 'Fá#5' }, // 15
    { vexKey: `g/${octHigh}`, writtenMidi: 79 + octShift, ptName: 'Sol5' }, // 16
    { vexKey: `a/${octHigh}`, writtenMidi: 81 + octShift, ptName: 'Lá5' }, // 17
    { vexKey: `e/${octBase}`, writtenMidi: 64 + octShift, ptName: 'Mi♮4', accidental: 'n' }, // 18
    { vexKey: `f/${octBase}`, writtenMidi: 66 + octShift, ptName: 'Fá#4', accidental: '#' }, // 19
  ];

  const hd = (idx: number) => makeLessonNote(notes[idx], 'hd', 3, t);
  const h = (idx: number, extra?: Partial<GeneratedNote>) => ({
    ...makeLessonNote(notes[idx], 'h', 2, t),
    ...extra,
  });
  const qd = (idx: number) => makeLessonNote(notes[idx], 'qd', 1.5, t);
  const q = (idx: number, extra?: Partial<GeneratedNote>) => ({
    ...makeLessonNote(notes[idx], 'q', 1, t),
    ...extra,
  });
  const ed = (idx: number) => makeLessonNote(notes[idx], '8d', 0.75, t);
  const e = (idx: number, extra?: Partial<GeneratedNote>) => ({
    ...makeLessonNote(notes[idx], '8', 0.5, t),
    ...extra,
  });
  const s16 = (idx: number, extra?: Partial<GeneratedNote>) => ({
    ...makeLessonNote(notes[idx], '16', 0.25, t),
    ...extra,
  });
  const hr = () => makeLessonRest(clef, 'h', 2);
  const qr = () => makeLessonRest(clef, 'q', 1);

  let rawBars: GeneratedNote[][] = [];
  let keySignature: 'F' | 'Eb' | 'A' | 'G' = 'F';
  let timeSignature: '2/4' | '4/4' = '2/4';

  switch (step) {
    case 1:
      keySignature = 'F';
      timeSignature = '2/4';
      rawBars = [
        [e(3), s16(3), s16(5), e(7), e(5)], [h(3)],
        [e(3, { slurStart: true }), s16(3, { slurEnd: true }), s16(5), e(7), e(5)], [h(3)],
        [ed(3), s16(5), e(7), e(5)], [h(3)],
      ];
      break;
    case 2:
      keySignature = 'F';
      timeSignature = '2/4';
      rawBars = [
        [ed(3), s16(5), e(7), e(5)],
        [ed(5), s16(3), e(2), e(3)],
        [ed(5), s16(7), e(8), e(10)],
        [h(10)],
        [ed(12), s16(10), e(14), e(12)],
        [ed(10), s16(8), e(7), e(5)],
        [ed(7), s16(5), e(3), e(2)],
        [h(0)],
        [ed(5), s16(7), e(8), e(5)],
        [ed(7), s16(8), e(10), e(7)],
        [ed(8), s16(10), e(12), e(8)],
        [ed(7), s16(8), q(10)],
        [ed(12), s16(10), e(8), e(8)],
        [ed(10), s16(8), e(7), e(7)],
        [ed(8), s16(7), e(5), e(5)],
        [h(3)],
      ];
      break;
    case 3:
      keySignature = 'Eb';
      timeSignature = '4/4';
      rawBars = [
        [q(1), ed(5), s16(8), q(5), q(5)],
        [ed(3), s16(18), ed(3), s16(5), q(6), qr()],
        [q(3), ed(6), s16(10), q(6), q(6)],
        [ed(5), s16(19), ed(5), s16(6), q(8), qr()],
        [ed(13), s16(12), ed(10), s16(12), q(13), q(5)],
        [ed(6), s16(5), ed(3), s16(8), q(5), qr()],
        [ed(8), s16(6), ed(5), s16(3), q(1), q(8)],
        [ed(5), s16(3), ed(1), s16(5), h(1)],
      ];
      break;
    case 4:
      keySignature = 'A';
      timeSignature = '4/4';
      rawBars = [
        [qd(7), e(9), ed(11), s16(9), ed(7), s16(4)],
        [q(7), q(11), q(14), qr()],
        [qd(17), e(14), ed(11), s16(12), ed(14), s16(15)],
        [q(14), q(14), q(14), qr()],
        [q(9), q(11), ed(12), s16(11), q(9)],
        [q(11), q(12), ed(14), s16(12), q(11)],
        [q(12), ed(14), s16(12), q(11), ed(12), s16(9)],
        [q(7), q(14), q(7), qr()],
      ];
      break;
    case 5:
      // Duet - Tramp, Tramp, Tramp (Root, G Major, 4/4)
      keySignature = 'G';
      timeSignature = '4/4';
      rawBars = [
        [hr(), qr(), ed(5), s16(7)],
        [ed(9), s16(10), q(12), ed(9), s16(7), q(5)],
        [ed(5), s16(7), q(9), ed(2), s16(4), q(5)],
        [ed(9), s16(10), q(12), ed(9), s16(7), q(5)],
        [hd(7), ed(5), s16(7)],
        [ed(9), s16(10), ed(12), s16(14), q(12), q(9)],
        [ed(9), s16(7), q(5), ed(7), s16(9), q(7)],
        [ed(12), s16(10), q(9), ed(7), s16(5), q(2)],
        [hd(5), qr()],
        [q(16), q(16), ed(16), s16(14), q(12)],
        [h(12), h(16)],
        [q(14), q(14), ed(14), s16(15), ed(16), s16(14)],
        [h(12, { slurStart: true }), q(12, { slurEnd: true }), ed(5), s16(7)],
        [ed(9), s16(10), q(12), ed(9), s16(7), q(5)],
        [ed(5), s16(7), q(9), ed(2), s16(4), q(5)],
        [ed(12), s16(10), q(9), ed(7), s16(5), q(4)],
        [hd(5), qr()],
      ];
      break;
    default: {
      keySignature = 'F';
      timeSignature = '2/4';
      let s = seed >>> 0;
      const rand = () => {
        s = (s * 1664525 + 1013904223) >>> 0;
        return s / 4294967296;
      };
      const pickPool = [3, 5, 7, 8, 10, 12];
      const p = () => pickPool[Math.floor(rand() * pickPool.length)];
      for (let m = 0; m < 7; m++) {
        if (rand() < 0.5) {
          rawBars.push([ed(p()), s16(p()), e(p()), e(p())]);
        } else {
          rawBars.push([ed(p()), s16(p()), ed(p()), s16(p())]);
        }
      }
      rawBars.push([h(3)]);
      break;
    }
  }

  const measures: GeneratedMeasure[] = rawBars.map((notes, index) => ({
    index,
    notes,
  }));

  const stepInfo = LESSONS[32].steps.find((s) => s.step === step) ?? LESSONS[32].steps[0];

  return {
    id: `lesson33-${instrumentId}-step${step}-${seed}`,
    title: `${stepInfo.label}: Colcheia Pontuada + Semicolcheia`,
    subtitle: stepInfo.focus,
    pedagogicalTip:
      'Sinta a subdivisão interna de 4 semicolcheias (1-2-3-4), sustentando os 3 primeiros quartos do tempo na colcheia pontuada antes de tocar a semicolcheia.',
    module: 'rhythm',
    level: 'advanced',
    instrument,
    keySignature,
    timeSignature,
    recommendedBpm: 72,
    measures,
    totalBeats: measures.length * (timeSignature === '4/4' ? 4 : 2),
    tonicConcertMidi:
      (keySignature === 'Eb'
        ? notes[1].writtenMidi
        : keySignature === 'A'
          ? notes[7].writtenMidi
          : keySignature === 'G'
            ? notes[5].writtenMidi
            : notes[3].writtenMidi) + t,
  };
}

function generateLesson34(
  instrumentId: InstrumentId,
  step: number,
  seed: number
): Exercise {
  const instrument = INSTRUMENTS[instrumentId];
  const t = instrument.transposeSemitones;
  const isBass = instrument.clef === 'bass';
  const clef = instrument.clef;

  const octShift = isBass ? -24 : 0;
  const octBase = isBass ? 2 : 4;
  const octHigh = isBass ? 3 : 5;

  // 0:D4, 1:Eb4(in Eb), 2:E4(in F/G), 3:F4(in F/Eb), 4:F#4(in G), 5:G4, 6:Ab4(in Eb), 7:A4,
  // 8:Bb4(in F/Eb), 9:B4(in G), 10:C5, 11:D5, 12:Eb5(in Eb), 13:E5(in F/G), 14:F5(in F/Eb),
  // 15:F#5(in G), 16:G5, 17:Ab5(in Eb), 18:A5, 19:Bb5(in F/Eb)
  const notes: LessonNoteDef[] = [
    { vexKey: `d/${octBase}`, writtenMidi: 62 + octShift, ptName: 'Ré4' }, // 0
    { vexKey: `e/${octBase}`, writtenMidi: 63 + octShift, ptName: 'Mib4' }, // 1
    { vexKey: `e/${octBase}`, writtenMidi: 64 + octShift, ptName: 'Mi4' }, // 2
    { vexKey: `f/${octBase}`, writtenMidi: 65 + octShift, ptName: 'Fá4' }, // 3
    { vexKey: `f/${octBase}`, writtenMidi: 66 + octShift, ptName: 'Fá#4' }, // 4
    { vexKey: `g/${octBase}`, writtenMidi: 67 + octShift, ptName: 'Sol4' }, // 5
    { vexKey: `a/${octBase}`, writtenMidi: 68 + octShift, ptName: 'Láb4' }, // 6
    { vexKey: `a/${octBase}`, writtenMidi: 69 + octShift, ptName: 'Lá4' }, // 7
    { vexKey: `b/${octBase}`, writtenMidi: 70 + octShift, ptName: 'Sib4' }, // 8
    { vexKey: `b/${octBase}`, writtenMidi: 71 + octShift, ptName: 'Si4' }, // 9
    { vexKey: `c/${octHigh}`, writtenMidi: 72 + octShift, ptName: 'Dó5' }, // 10
    { vexKey: `d/${octHigh}`, writtenMidi: 74 + octShift, ptName: 'Ré5' }, // 11
    { vexKey: `e/${octHigh}`, writtenMidi: 75 + octShift, ptName: 'Mib5' }, // 12
    { vexKey: `e/${octHigh}`, writtenMidi: 76 + octShift, ptName: 'Mi5' }, // 13
    { vexKey: `f/${octHigh}`, writtenMidi: 77 + octShift, ptName: 'Fá5' }, // 14
    { vexKey: `f/${octHigh}`, writtenMidi: 78 + octShift, ptName: 'Fá#5' }, // 15
    { vexKey: `g/${octHigh}`, writtenMidi: 79 + octShift, ptName: 'Sol5' }, // 16
    { vexKey: `a/${octHigh}`, writtenMidi: 80 + octShift, ptName: 'Láb5' }, // 17
    { vexKey: `a/${octHigh}`, writtenMidi: 81 + octShift, ptName: 'Lá5' }, // 18
    { vexKey: `b/${octHigh}`, writtenMidi: 82 + octShift, ptName: 'Sib5' }, // 19
  ];

  const hd = (idx: number) => makeLessonNote(notes[idx], 'hd', 3, t);
  const h = (idx: number) => makeLessonNote(notes[idx], 'h', 2, t);
  const qd = (idx: number) => makeLessonNote(notes[idx], 'qd', 1.5, t);
  const q = (idx: number) => makeLessonNote(notes[idx], 'q', 1, t);
  const ed = (idx: number) => makeLessonNote(notes[idx], '8d', 0.75, t);
  const e = (idx: number) => makeLessonNote(notes[idx], '8', 0.5, t);
  const s16 = (idx: number, extra?: Partial<GeneratedNote>) => ({
    ...makeLessonNote(notes[idx], '16', 0.25, t),
    ...extra,
  });
  const hr = () => makeLessonRest(clef, 'h', 2);
  const qr = () => makeLessonRest(clef, 'q', 1);
  const er = () => makeLessonRest(clef, '8', 0.5);

  let rawBars: GeneratedNote[][] = [];
  let keySignature: 'F' | 'G' | 'Eb' = 'F';
  let timeSignature: '4/4' | '2/4' | '3/4' = '4/4';

  switch (step) {
    case 1:
      keySignature = 'F';
      timeSignature = '4/4';
      rawBars = [
        [ed(3), s16(5), ed(7), s16(8), ed(10), s16(11), ed(13), s16(14)],
        [hd(14), qr()],
        [ed(5), s16(7), ed(8), s16(10), ed(11), s16(13), ed(14), s16(16)],
        [hd(16), qr()],
        [ed(7), s16(8), ed(10), s16(11), ed(13), s16(14), ed(16), s16(18)],
        [hd(18), qr()],
        [ed(8), s16(10), ed(11), s16(13), ed(14), s16(16), ed(18), s16(19)],
        [hd(19), qr()],
        [ed(18), s16(16), ed(14), s16(13), ed(11), s16(10), ed(8), s16(7)],
        [hd(10), qr()],
        [ed(16), s16(14), ed(13), s16(11), ed(10), s16(8), ed(7), s16(5)],
        [hd(7), qr()],
        [ed(14), s16(13), ed(11), s16(10), ed(8), s16(7), ed(5), s16(3)],
        [hd(5), qr()],
        [ed(13), s16(11), ed(10), s16(8), ed(7), s16(5), ed(3), s16(2)],
        [hd(3), qr()],
      ];
      break;
    case 2:
      keySignature = 'G';
      timeSignature = '2/4';
      rawBars = [
        [ed(0), s16(2), s16(4), s16(5), s16(7), s16(9)],
        [e(5), e(7), e(9), e(10)],
        [ed(11), s16(13), s16(15), s16(13), s16(11), s16(10)],
        [q(9), q(5)],
        [ed(7), s16(9), s16(10), s16(9), s16(7), s16(5)],
        [e(4), e(7), e(11), e(15)],
        [ed(13), s16(15), s16(16), s16(15), s16(13), s16(11)],
        [q(10), q(7)],
        [e(9), e(5), e(11), e(9)],
        [e(13), e(10), e(11), e(9)],
        [s16(10), s16(11), s16(13), s16(15), s16(16), s16(15), s16(13), s16(11)],
        [ed(10), s16(11), s16(13), s16(11), s16(10), s16(9)],
        [e(7), e(9), e(11), e(10)],
        [ed(13), s16(11), e(10), e(9)],
        [ed(7), s16(13), ed(15), s16(11)],
        [h(11)],
      ];
      break;
    case 3:
      // Trio - My Maryland (Eb Major, 3/4)
      keySignature = 'Eb';
      timeSignature = '3/4';
      rawBars = [
        [hr(), q(8)],
        [ed(12), s16(12), q(12), q(14)],
        [ed(16), s16(16), h(16)],
        [ed(16), s16(17), q(19), q(16)],
        [ed(14), s16(12), q(14), q(11)],
        [ed(12), s16(12), q(12), q(14)],
        [ed(16), s16(16), h(16)],
        [ed(16), s16(17), q(19), q(16)],
        [ed(14), s16(12), q(14), er(), e(16)],
        [ed(19), s16(19), qd(19), e(16)],
        [ed(17), s16(17), q(17), er(), e(16)],
        [ed(19), s16(19), qd(19), e(16)],
        [ed(17), s16(17), q(17), q(8)],
        [ed(12), s16(12), q(12), q(14)],
        [ed(16), s16(16), h(16)],
        [ed(16), s16(17), q(19), q(16)],
        [ed(14), s16(12), h(12)],
      ];
      break;
    default: {
      keySignature = 'Eb';
      timeSignature = '3/4';
      let s = seed >>> 0;
      const rand = () => {
        s = (s * 1664525 + 1013904223) >>> 0;
        return s / 4294967296;
      };
      const pickPool = [5, 6, 8, 10, 11, 12, 14, 16];
      const p = () => pickPool[Math.floor(rand() * pickPool.length)];
      for (let m = 0; m < 7; m++) {
        if (rand() < 0.5) {
          rawBars.push([ed(p()), s16(p()), q(p()), q(p())]);
        } else {
          rawBars.push([ed(p()), s16(p()), h(p())]);
        }
      }
      rawBars.push([hd(12)]);
      break;
    }
  }

  const measures: GeneratedMeasure[] = rawBars.map((notes, index) => ({
    index,
    notes,
  }));

  const stepInfo = LESSONS[33].steps.find((s) => s.step === step) ?? LESSONS[33].steps[0];
  const beatsPerBar = timeSignature === '4/4' ? 4 : timeSignature === '3/4' ? 3 : 2;

  return {
    id: `lesson34-${instrumentId}-step${step}-${seed}`,
    title: `${stepInfo.label}: Colcheia Pontuada + Semicolcheia`,
    subtitle: stepInfo.focus,
    pedagogicalTip:
      'Mantenha a precisão rítmica da semicolcheia após a colcheia pontuada, evitando transformá-la em tercina.',
    module: 'rhythm',
    level: 'advanced',
    instrument,
    keySignature,
    timeSignature,
    recommendedBpm: 72,
    measures,
    totalBeats: measures.length * beatsPerBar,
    tonicConcertMidi:
      (keySignature === 'G' ? notes[5].writtenMidi : keySignature === 'Eb' ? notes[1].writtenMidi : notes[3].writtenMidi) + t,
  };
}

function generateLesson35(
  instrumentId: InstrumentId,
  step: number,
  seed: number
): Exercise {
  const instrument = INSTRUMENTS[instrumentId];
  const t = instrument.transposeSemitones;
  const isBass = instrument.clef === 'bass';
  const clef = instrument.clef;

  const octShift = isBass ? -24 : 0;
  const octBase = isBass ? 2 : 4;
  const octHigh = isBass ? 3 : 5;

  // 0:D4, 1:E4, 2:F4, 3:F#4(in G), 4:G4, 5:A4, 6:Bb4(in F), 7:B4(in G), 8:C5, 9:D5, 10:E5, 11:F5, 12:F#5(in G), 13:G5
  // 14:F#4_acc, 15:G#4_acc, 16:Bnat4_acc, 17:C#5_acc
  const notes: LessonNoteDef[] = [
    { vexKey: `d/${octBase}`, writtenMidi: 62 + octShift, ptName: 'Ré4' }, // 0
    { vexKey: `e/${octBase}`, writtenMidi: 64 + octShift, ptName: 'Mi4' }, // 1
    { vexKey: `f/${octBase}`, writtenMidi: 65 + octShift, ptName: 'Fá4' }, // 2
    { vexKey: `f/${octBase}`, writtenMidi: 66 + octShift, ptName: 'Fá#4' }, // 3
    { vexKey: `g/${octBase}`, writtenMidi: 67 + octShift, ptName: 'Sol4' }, // 4
    { vexKey: `a/${octBase}`, writtenMidi: 69 + octShift, ptName: 'Lá4' }, // 5
    { vexKey: `b/${octBase}`, writtenMidi: 70 + octShift, ptName: 'Sib4' }, // 6
    { vexKey: `b/${octBase}`, writtenMidi: 71 + octShift, ptName: 'Si4' }, // 7
    { vexKey: `c/${octHigh}`, writtenMidi: 72 + octShift, ptName: 'Dó5' }, // 8
    { vexKey: `d/${octHigh}`, writtenMidi: 74 + octShift, ptName: 'Ré5' }, // 9
    { vexKey: `e/${octHigh}`, writtenMidi: 76 + octShift, ptName: 'Mi5' }, // 10
    { vexKey: `f/${octHigh}`, writtenMidi: 77 + octShift, ptName: 'Fá5' }, // 11
    { vexKey: `f/${octHigh}`, writtenMidi: 78 + octShift, ptName: 'Fá#5' }, // 12
    { vexKey: `g/${octHigh}`, writtenMidi: 79 + octShift, ptName: 'Sol5' }, // 13
    { vexKey: `f/${octBase}`, writtenMidi: 66 + octShift, ptName: 'Fá#4', accidental: '#' }, // 14
    { vexKey: `g/${octBase}`, writtenMidi: 68 + octShift, ptName: 'Sol#4', accidental: '#' }, // 15
    { vexKey: `b/${octBase}`, writtenMidi: 71 + octShift, ptName: 'Si♮4', accidental: 'n' }, // 16
    { vexKey: `c/${octHigh}`, writtenMidi: 73 + octShift, ptName: 'Dó#5', accidental: '#' }, // 17
  ];

  const w = (idx: number, extra?: Partial<GeneratedNote>) => ({
    ...makeLessonNote(notes[idx], 'w', 4, t),
    ...extra,
  });
  const hd = (idx: number) => makeLessonNote(notes[idx], 'hd', 3, t);
  const h = (idx: number, extra?: Partial<GeneratedNote>) => ({
    ...makeLessonNote(notes[idx], 'h', 2, t),
    ...extra,
  });
  const qd = (idx: number) => makeLessonNote(notes[idx], 'qd', 1.5, t);
  const q = (idx: number, extra?: Partial<GeneratedNote>) => ({
    ...makeLessonNote(notes[idx], 'q', 1, t),
    ...extra,
  });
  const ed = (idx: number) => makeLessonNote(notes[idx], '8d', 0.75, t);
  const e = (idx: number, extra?: Partial<GeneratedNote>) => ({
    ...makeLessonNote(notes[idx], '8', 0.5, t),
    ...extra,
  });
  const s16 = (idx: number, extra?: Partial<GeneratedNote>) => ({
    ...makeLessonNote(notes[idx], '16', 0.25, t),
    ...extra,
  });
  const qr = () => makeLessonRest(clef, 'q', 1);

  let rawBars: GeneratedNote[][] = [];
  let keySignature: 'C' | 'G' | 'F' = 'C';
  let timeSignature: '2/4' | '2/2' = '2/2';

  switch (step) {
    case 1:
      keySignature = 'C';
      timeSignature = '2/4';
      rawBars = [
        [e(8), s16(8), s16(8), e(8), s16(8), s16(8)], [h(8)],
        [e(8), s16(8), s16(8), s16(8), s16(8), s16(8), s16(8)], [h(8)],
        [ed(8), s16(8), e(8), s16(8), s16(8)], [h(8)],
      ];
      break;
    case 2:
      keySignature = 'C';
      timeSignature = '2/2';
      rawBars = [
        [q(8), e(8), e(8), q(8), e(8), e(8)], [w(8)],
        [q(8), e(8), e(8), e(8), e(8), e(8), e(8)], [w(8)],
        [qd(8), e(8), q(8), e(8), e(8)], [w(8)],
      ];
      break;
    case 3:
      keySignature = 'G';
      timeSignature = '2/2';
      rawBars = [
        [q(4), e(4), e(4), q(4), q(5)],
        [q(7), e(7), e(7), q(7), q(8)],
        [q(9), e(9), e(9), q(9), q(10)],
        [q(12), e(12), e(12), q(12), q(13)],
        [q(12), e(12), e(12), q(12), q(9)],
        [q(10), e(10), e(10), q(10), q(8)],
        [q(9), e(9), e(9), q(9), q(7)],
        [hd(8), qr()],
        [q(5), q(7), q(8), e(9), e(8)],
        [q(7), q(4), q(5), q(7)],
        [q(8), e(8), e(8), q(9), e(9), e(8)],
        [q(7), q(4), q(5), q(7)],
        [q(8), e(8), e(8), q(9), e(9), e(8)],
        [q(7), e(8), e(7), q(5), e(7), e(8)],
        [q(4), e(5), e(7), q(8), e(9), e(10)],
        [q(12), q(5), q(4), qr()],
        [hd(10), q(9)],
        [w(9)],
        [h(8), h(7)],
        [q(5), q(4), q(3), q(1)],
        [q(0), e(1), e(3), q(4), qr()],
        [q(4), e(5), e(7), q(8), qr()],
        [q(7), e(8), e(9), q(10), e(12), e(13)],
        [q(12), q(9), q(13), qr()],
      ];
      break;
    case 4:
      // March (F Major, 2/2)
      keySignature = 'F';
      timeSignature = '2/2';
      rawBars = [
        [qd(11), e(10), q(9), q(17)],
        [q(9), q(8), q(6), q(5)],
        [q(4), e(5, { slurStart: true }), e(16), q(8), q(9, { slurEnd: true })],
        [q(4), qr(), h(8, { articulation: 'accent' })],
        [qd(5), e(6), q(16), q(8)],
        [q(11), q(10), q(9), q(8)],
        [q(6, { articulation: 'staccato' }), qr(), q(6, { articulation: 'staccato' }), qr()],
        [w(10, { articulation: 'accent' })],
        [qd(4), e(5), q(6), q(8)],
        [q(10), q(9), q(8), q(6)],
        [q(5, { articulation: 'staccato' }), qr(), q(5, { articulation: 'staccato' }), qr()],
        [w(9, { articulation: 'accent' })],
        [qd(14), e(4), q(15), q(5)],
        [q(9), q(8), q(6), q(5)],
        [q(4, { articulation: 'staccato' }), qr(), q(4, { articulation: 'staccato' }), qr()],
        [w(10, { articulation: 'accent' })],
        [qd(16), e(8), q(17), q(9)],
        [q(10), q(11), q(10), q(9)],
        [q(11, { articulation: 'staccato' }), qr(), h(8, { articulation: 'accent' })],
        [h(17, { articulation: 'accent' }), h(9, { articulation: 'accent' })],
        [qd(5), e(6), q(16), q(8)],
        [q(11), q(10), q(9), q(8)],
        [q(6, { articulation: 'staccato' }), qr(), q(6, { articulation: 'staccato' }), qr()],
        [w(10, { articulation: 'accent' })],
        [qd(4), e(5), q(6), q(8)],
        [q(10), q(9), q(8), q(6)],
        [q(5, { articulation: 'staccato' }), qr(), q(5, { articulation: 'staccato' }), qr()],
        [w(9, { articulation: 'accent' })],
        [qd(9), e(10), q(11), q(9)],
        [q(8), q(15), q(5), q(6)],
        [qd(8), e(9), q(10), q(8)],
        [q(5), qr(), h(11, { articulation: 'accent' })],
        [qd(9), e(17), q(9), q(10)],
        [qd(9), e(17), q(9), q(10)],
        [q(11), e(5), e(5), q(5), q(5)],
        [q(5), qr(), h(8)],
        [w(11, { slurStart: true })],
        [q(11, { slurEnd: true }), qr(), qr(), qr()],
      ];
      break;
    default: {
      keySignature = 'G';
      timeSignature = '2/2';
      let s = seed >>> 0;
      const rand = () => {
        s = (s * 1664525 + 1013904223) >>> 0;
        return s / 4294967296;
      };
      const pickPool = [4, 5, 7, 8, 9, 10, 12, 13];
      const p = () => pickPool[Math.floor(rand() * pickPool.length)];
      for (let m = 0; m < 7; m++) {
        if (rand() < 0.5) {
          rawBars.push([q(p()), e(p()), e(p()), q(p()), q(p())]);
        } else {
          rawBars.push([qd(p()), e(p()), q(p()), e(p()), e(p())]);
        }
      }
      rawBars.push([w(4)]);
      break;
    }
  }

  const measures: GeneratedMeasure[] = rawBars.map((notes, index) => ({
    index,
    notes,
  }));

  const stepInfo = LESSONS[34].steps.find((s) => s.step === step) ?? LESSONS[34].steps[0];

  return {
    id: `lesson35-${instrumentId}-step${step}-${seed}`,
    title: `${stepInfo.label}: Ritmos em Alla Breve`,
    subtitle: stepInfo.focus,
    pedagogicalTip:
      'Em Alla Breve (2/2), sinta dois tempos largos por compasso (1 e 2 e), mantendo a leveza das colcheias e o destaque nos acentos da marcha.',
    module: 'rhythm',
    level: 'advanced',
    instrument,
    keySignature,
    timeSignature,
    recommendedBpm: timeSignature === '2/4' ? 76 : 92,
    measures,
    totalBeats: measures.length * (timeSignature === '2/4' ? 2 : 4),
    tonicConcertMidi:
      (keySignature === 'G' ? notes[4].writtenMidi : keySignature === 'F' ? notes[2].writtenMidi : notes[8].writtenMidi) + t,
  };
}

function generateLesson36(
  instrumentId: InstrumentId,
  step: number,
  seed: number
): Exercise {
  const instrument = INSTRUMENTS[instrumentId];
  const t = instrument.transposeSemitones;
  const isBass = instrument.clef === 'bass';
  const clef = instrument.clef;

  const octShift = isBass ? -24 : 0;
  const octBase = isBass ? 2 : 4;
  const octHigh = isBass ? 3 : 5;

  // 0:Eb4(in Eb), 1:F4(in Eb), 2:G4(in Eb), 3:G#4(in A), 4:Ab4(in Eb), 5:A4(in A),
  // 6:Bb4(in Eb), 7:B4(in A), 8:C5(in Eb), 9:C#5(in A), 10:D5, 11:Eb5(in Eb), 12:E5(in A),
  // 13:F5(in Eb), 14:F#5(in A), 15:G5(in Eb), 16:G#5(in A), 17:Ab5(in Eb), 18:A5(in A)
  // 19:F#4_acc, 20:Enat4_acc, 21:Bnat4_acc, 22:Dnat5_acc, 23:F#5_acc
  const notes: LessonNoteDef[] = [
    { vexKey: `e/${octBase}`, writtenMidi: 63 + octShift, ptName: 'Mib4' }, // 0
    { vexKey: `f/${octBase}`, writtenMidi: 65 + octShift, ptName: 'Fá4' }, // 1
    { vexKey: `g/${octBase}`, writtenMidi: 67 + octShift, ptName: 'Sol4' }, // 2
    { vexKey: `g/${octBase}`, writtenMidi: 68 + octShift, ptName: 'Sol#4' }, // 3
    { vexKey: `a/${octBase}`, writtenMidi: 68 + octShift, ptName: 'Láb4' }, // 4
    { vexKey: `a/${octBase}`, writtenMidi: 69 + octShift, ptName: 'Lá4' }, // 5
    { vexKey: `b/${octBase}`, writtenMidi: 70 + octShift, ptName: 'Sib4' }, // 6
    { vexKey: `b/${octBase}`, writtenMidi: 71 + octShift, ptName: 'Si4' }, // 7
    { vexKey: `c/${octHigh}`, writtenMidi: 72 + octShift, ptName: 'Dó5' }, // 8
    { vexKey: `c/${octHigh}`, writtenMidi: 73 + octShift, ptName: 'Dó#5' }, // 9
    { vexKey: `d/${octHigh}`, writtenMidi: 74 + octShift, ptName: 'Ré5' }, // 10
    { vexKey: `e/${octHigh}`, writtenMidi: 75 + octShift, ptName: 'Mib5' }, // 11
    { vexKey: `e/${octHigh}`, writtenMidi: 76 + octShift, ptName: 'Mi5' }, // 12
    { vexKey: `f/${octHigh}`, writtenMidi: 77 + octShift, ptName: 'Fá5' }, // 13
    { vexKey: `f/${octHigh}`, writtenMidi: 78 + octShift, ptName: 'Fá#5' }, // 14
    { vexKey: `g/${octHigh}`, writtenMidi: 79 + octShift, ptName: 'Sol5' }, // 15
    { vexKey: `g/${octHigh}`, writtenMidi: 80 + octShift, ptName: 'Sol#5' }, // 16
    { vexKey: `a/${octHigh}`, writtenMidi: 80 + octShift, ptName: 'Láb5' }, // 17
    { vexKey: `a/${octHigh}`, writtenMidi: 81 + octShift, ptName: 'Lá5' }, // 18
    { vexKey: `f/${octBase}`, writtenMidi: 66 + octShift, ptName: 'Fá#4', accidental: '#' }, // 19
    { vexKey: `e/${octBase}`, writtenMidi: 64 + octShift, ptName: 'Mi♮4', accidental: 'n' }, // 20
    { vexKey: `b/${octBase}`, writtenMidi: 71 + octShift, ptName: 'Si♮4', accidental: 'n' }, // 21
    { vexKey: `d/${octHigh}`, writtenMidi: 74 + octShift, ptName: 'Ré♮5', accidental: 'n' }, // 22
    { vexKey: `f/${octHigh}`, writtenMidi: 78 + octShift, ptName: 'Fá#5', accidental: '#' }, // 23
  ];

  const h = (idx: number, extra?: Partial<GeneratedNote>) => ({
    ...makeLessonNote(notes[idx], 'h', 2, t),
    ...extra,
  });
  const qd = (idx: number) => makeLessonNote(notes[idx], 'qd', 1.5, t);
  const q = (idx: number, extra?: Partial<GeneratedNote>) => ({
    ...makeLessonNote(notes[idx], 'q', 1, t),
    ...extra,
  });
  const ed = (idx: number, extra?: Partial<GeneratedNote>) => ({
    ...makeLessonNote(notes[idx], '8d', 0.75, t),
    ...extra,
  });
  const e = (idx: number, extra?: Partial<GeneratedNote>) => ({
    ...makeLessonNote(notes[idx], '8', 0.5, t),
    ...extra,
  });
  const s16 = (idx: number, extra?: Partial<GeneratedNote>) => ({
    ...makeLessonNote(notes[idx], '16', 0.25, t),
    ...extra,
  });
  const qr = () => makeLessonRest(clef, 'q', 1);
  const er = () => makeLessonRest(clef, '8', 0.5);

  let rawBars: GeneratedNote[][] = [];
  let keySignature: 'Eb' | 'A' = 'Eb';

  switch (step) {
    case 1:
      keySignature = 'Eb';
      rawBars = [
        [s16(0, { slurStart: true }), s16(1), s16(2), s16(4, { slurEnd: true }), s16(2), s16(4), s16(6), s16(8)],
        [s16(1, { slurStart: true }), s16(2), s16(4), s16(6, { slurEnd: true }), s16(4), s16(6), s16(8), s16(10)],
        [s16(2, { slurStart: true }), s16(4), s16(6), s16(8, { slurEnd: true }), s16(6), s16(8), s16(10), s16(11)],
        [s16(4, { slurStart: true }), s16(6), s16(8), s16(10, { slurEnd: true }), s16(8), s16(10), s16(11), s16(13)],
        [s16(15, { slurStart: true }), s16(13), s16(11), s16(10, { slurEnd: true }), s16(8), s16(6), s16(4), s16(2)],
        [s16(13, { slurStart: true }), s16(11), s16(10), s16(8, { slurEnd: true }), s16(6), s16(4), s16(2), s16(1)],
        [s16(11, { slurStart: true }), s16(10), s16(8), s16(6, { slurEnd: true }), s16(4), s16(2), s16(1), s16(0)],
        [s16(10, { slurStart: true }), s16(8), s16(6), s16(4, { slurEnd: true }), s16(2), s16(1), s16(0), s16(1)],
        [s16(0, { slurStart: true }), s16(2), s16(1), s16(4, { slurEnd: true }), s16(2), s16(6), s16(4), s16(8)],
        [s16(1, { slurStart: true }), s16(4), s16(2), s16(6, { slurEnd: true }), s16(4), s16(8), s16(6), s16(10)],
        [s16(2, { slurStart: true }), s16(6), s16(4), s16(8, { slurEnd: true }), s16(6), s16(10), s16(8), s16(11)],
        [s16(6, { slurStart: true }), s16(8), s16(6), s16(4, { slurEnd: true }), s16(6), s16(8), s16(10), s16(11)],
        [s16(8, { slurStart: true }), s16(10), s16(8), s16(6, { slurEnd: true }), s16(8), s16(10), s16(8), s16(6)],
        [s16(10, { slurStart: true }), s16(11), s16(10), s16(8, { slurEnd: true }), s16(10), s16(11), s16(10), s16(8)],
        [s16(11, { slurStart: true }), s16(13), s16(11), s16(10, { slurEnd: true }), s16(11), s16(13), s16(11), s16(10)],
        [s16(13, { slurStart: true }), s16(15), s16(13), s16(11, { slurEnd: true }), s16(13), s16(15), s16(13), s16(11)],
        [ed(15, { slurStart: true }), s16(13, { slurEnd: true }), s16(11), s16(10), s16(8), s16(6)],
        [ed(13, { slurStart: true }), s16(11, { slurEnd: true }), s16(10), s16(8), s16(6), s16(4)],
        [ed(11, { slurStart: true }), s16(10, { slurEnd: true }), s16(8), s16(6), s16(4), s16(2)],
        [ed(10, { slurStart: true }), s16(8, { slurEnd: true }), s16(6, { slurStart: true }), s16(4), s16(6), s16(8, { slurEnd: true })],
        [s16(11), s16(6), s16(13), s16(6)], // wait: let's make 2.0 beats!
        [s16(15), s16(11), s16(13), s16(10), s16(11), s16(8), s16(10), s16(6)],
        [ed(0, { slurStart: true }), s16(1, { slurEnd: true }), s16(2), s16(19), s16(2), s16(4)],
        [s16(4, { slurStart: true }), s16(6), s16(4), s16(2, { slurEnd: true }), s16(1), s16(2), s16(4), s16(6)],
        [s16(8, { slurStart: true }), s16(21), s16(8), s16(10, { slurEnd: true }), s16(11), s16(13), s16(15), s16(13)],
        [s16(10, { slurStart: true }), s16(21), s16(8), s16(10, { slurEnd: true }), s16(11), s16(13), s16(15), s16(13)],
        [s16(17, { slurStart: true }), s16(15), s16(23), s16(15, { slurEnd: true }), s16(13), s16(11), s16(10), s16(8)],
        [s16(0, { slurStart: true }), s16(2), s16(6), s16(11, { slurEnd: true }), s16(15), s16(11), s16(6), s16(2)],
        [s16(0, { slurStart: true }), s16(2), s16(6), s16(11, { slurEnd: true }), s16(15), s16(11), s16(6), s16(2)],
        [q(0, { slurStart: true }), e(0, { slurEnd: true }), er()],
      ];
      // Fix bar 20 (0-indexed) to sum to 2.0 beats
      rawBars[20] = [s16(11), s16(6), s16(13), s16(6), s16(15), s16(11), s16(13), s16(10)];
      break;
    case 2:
      keySignature = 'A';
      rawBars = [
        [h(5, { slurStart: true })],
        [s16(5), s16(7), s16(9), s16(7), e(5), e(3, { slurEnd: true })],
        [q(7), q(5)],
        [h(5, { slurStart: true })],
        [s16(5), s16(7), s16(9), s16(7), e(5), e(3, { slurEnd: true })],
        [qd(7), e(9)],
        [s16(5), s16(7), s16(9), s16(10), s16(12), s16(10), s16(9), s16(7)],
        [h(5)],
        [ed(5, { slurStart: true }), s16(7, { slurEnd: true }), e(9, { articulation: 'staccato' }), e(12, { articulation: 'accent' })],
        [ed(5, { slurStart: true }), s16(7, { slurEnd: true }), e(9, { articulation: 'staccato' }), e(12, { articulation: 'accent' })],
        [ed(5, { slurStart: true }), s16(7, { slurEnd: true }), e(9, { articulation: 'staccato' }), e(14, { articulation: 'accent' })],
        [ed(5, { slurStart: true }), s16(7, { slurEnd: true }), e(9), e(12)],
        [ed(9), s16(10), s16(12), s16(10), s16(9), s16(7)],
        [s16(5), s16(7), s16(9), s16(10), e(12), e(9)],
        [s16(5), s16(7), s16(9), s16(7), q(5)],
        [ed(9), s16(12), q(16, { articulation: 'accent' })],
        [ed(7, { slurStart: true }), s16(9, { slurEnd: true }), e(12), e(16, { articulation: 'accent' })],
        [ed(5, { slurStart: true }), s16(9, { slurEnd: true }), e(12), e(18, { articulation: 'accent' })],
        [ed(12, { slurStart: true }), s16(18, { slurEnd: true }), e(16, { articulation: 'staccato' }), e(12, { articulation: 'staccato' })],
        [ed(10, { slurStart: true }), s16(14, { slurEnd: true }), e(12, { articulation: 'staccato' }), e(9, { articulation: 'staccato' })],
        [ed(7, { slurStart: true }), s16(12, { slurEnd: true }), e(10, { articulation: 'staccato' }), e(7, { articulation: 'staccato' })],
        [e(5, { slurStart: true }), e(9, { slurEnd: true }), e(5), er()],
        [s16(5), s16(7), s16(9), s16(10), s16(12), s16(14), s16(16), s16(18)],
        [ed(12), s16(14), s16(16), s16(14), s16(12), s16(10)],
        [s16(5), s16(7), s16(9), s16(10), e(12), e(14)],
        [ed(10), s16(12), s16(14), s16(16), s16(18), s16(16)],
        [qd(18), e(12)],
        [e(18, { articulation: 'staccato' }), e(16, { articulation: 'staccato' }), e(14, { articulation: 'staccato' }), e(12, { articulation: 'staccato' })],
        [e(9, { articulation: 'staccato' }), e(7, { articulation: 'staccato' }), e(5, { articulation: 'staccato' }), e(3, { articulation: 'staccato' })],
        [q(5), qr()],
      ];
      break;
    default: {
      keySignature = 'Eb';
      let s = seed >>> 0;
      const rand = () => {
        s = (s * 1664525 + 1013904223) >>> 0;
        return s / 4294967296;
      };
      const pickPool = [0, 1, 2, 4, 6, 8, 10, 11];
      const p = () => pickPool[Math.floor(rand() * pickPool.length)];
      for (let m = 0; m < 7; m++) {
        if (rand() < 0.5) {
          rawBars.push([s16(p()), s16(p()), s16(p()), s16(p()), s16(p()), s16(p()), s16(p()), s16(p())]);
        } else {
          rawBars.push([ed(p()), s16(p()), e(p()), e(p())]);
        }
      }
      rawBars.push([h(0)]);
      break;
    }
  }

  const measures: GeneratedMeasure[] = rawBars.map((notes, index) => ({
    index,
    notes,
  }));

  const stepInfo = LESSONS[35].steps.find((s) => s.step === step) ?? LESSONS[35].steps[0];

  return {
    id: `lesson36-${instrumentId}-step${step}-${seed}`,
    title: `${stepInfo.label}: Revisão Técnica`,
    subtitle: stepInfo.focus,
    pedagogicalTip:
      'Estude cada seção lentamente com metrônomo, garantindo limpeza na passagem de dedos em Mib Maior e nos saltos articulados de Lá Maior.',
    module: 'rhythm',
    level: 'advanced',
    instrument,
    keySignature,
    timeSignature: '2/4',
    recommendedBpm: 66,
    measures,
    totalBeats: measures.length * 2,
    tonicConcertMidi: (keySignature === 'Eb' ? notes[0].writtenMidi : notes[5].writtenMidi) + t,
  };
}

function generateLesson37(
  instrumentId: InstrumentId,
  step: number,
  seed: number
): Exercise {
  const instrument = INSTRUMENTS[instrumentId];
  const t = instrument.transposeSemitones;
  const isBass = instrument.clef === 'bass';
  const clef = instrument.clef;

  const octShift = isBass ? -24 : 0;
  const octBase = isBass ? 2 : 4;
  const octHigh = isBass ? 3 : 5;

  // In Key of Ab (Bb, Eb, Ab, Db):
  // 0:C4, 1:Db4, 2:Eb4, 3:F4, 4:G4, 5:Ab4, 6:Bb4, 7:C5, 8:Db5, 9:Eb5, 10:F5, 11:G5, 12:Ab5
  const notes: LessonNoteDef[] = [
    { vexKey: `c/${octBase}`, writtenMidi: 60 + octShift, ptName: 'Dó4' }, // 0
    { vexKey: `d/${octBase}`, writtenMidi: 61 + octShift, ptName: 'Réb4' }, // 1
    { vexKey: `e/${octBase}`, writtenMidi: 63 + octShift, ptName: 'Mib4' }, // 2
    { vexKey: `f/${octBase}`, writtenMidi: 65 + octShift, ptName: 'Fá4' }, // 3
    { vexKey: `g/${octBase}`, writtenMidi: 67 + octShift, ptName: 'Sol4' }, // 4
    { vexKey: `a/${octBase}`, writtenMidi: 68 + octShift, ptName: 'Láb4' }, // 5
    { vexKey: `b/${octBase}`, writtenMidi: 70 + octShift, ptName: 'Sib4' }, // 6
    { vexKey: `c/${octHigh}`, writtenMidi: 72 + octShift, ptName: 'Dó5' }, // 7
    { vexKey: `d/${octHigh}`, writtenMidi: 73 + octShift, ptName: 'Réb5' }, // 8
    { vexKey: `e/${octHigh}`, writtenMidi: 75 + octShift, ptName: 'Mib5' }, // 9
    { vexKey: `f/${octHigh}`, writtenMidi: 77 + octShift, ptName: 'Fá5' }, // 10
    { vexKey: `g/${octHigh}`, writtenMidi: 79 + octShift, ptName: 'Sol5' }, // 11
    { vexKey: `a/${octHigh}`, writtenMidi: 80 + octShift, ptName: 'Láb5' }, // 12
  ];

  const w = (idx: number) => makeLessonNote(notes[idx], 'w', 4, t);
  const h = (idx: number) => makeLessonNote(notes[idx], 'h', 2, t);
  const qd = (idx: number) => makeLessonNote(notes[idx], 'qd', 1.5, t);
  const q = (idx: number, extra?: Partial<GeneratedNote>) => ({
    ...makeLessonNote(notes[idx], 'q', 1, t),
    ...extra,
  });
  const e = (idx: number, extra?: Partial<GeneratedNote>) => ({
    ...makeLessonNote(notes[idx], '8', 0.5, t),
    ...extra,
  });
  const qr = () => makeLessonRest(clef, 'q', 1);

  let rawBars: GeneratedNote[][] = [];
  let timeSignature: '4/4' | '2/2' = '4/4';

  switch (step) {
    case 1:
      timeSignature = '4/4';
      rawBars = [
        [h(5), h(6)],
        [h(7), h(8)],
        [h(9), h(10)],
        [h(11), h(12)],
        [h(11), h(10)],
        [h(9), h(8)],
        [h(7), h(6)],
        [w(5)],
      ];
      break;
    case 2:
      timeSignature = '4/4';
      rawBars = [
        [h(12), h(11)],
        [h(12), h(11)],
        [q(12), q(10), q(12), q(11)],
        [w(9)],
        [q(12), q(11), q(12), q(11)],
        [q(12), q(11), q(12), q(11)],
        [q(12), q(11), q(12), q(11)],
        [w(12)],
      ];
      break;
    case 3:
      timeSignature = '4/4';
      rawBars = [
        [h(7), h(8)],
        [h(7), h(8)],
        [q(7), q(8), q(7), q(8)],
        [w(7)],
        [q(7), q(8), q(7), q(8)],
        [q(7), q(8), q(7), q(8)],
        [q(7), q(8), q(7), q(8)],
        [w(7)],
      ];
      break;
    case 4:
      timeSignature = '4/4';
      rawBars = [
        [h(0), h(1)],
        [h(0), h(1)],
        [q(0), q(1), q(0), q(1)],
        [w(0)],
        [q(0), q(1), q(0), q(1)],
        [q(0), q(1), q(0), q(1)],
        [q(0), q(1), q(0), q(1)],
        [w(0)],
      ];
      break;
    case 5:
      timeSignature = '2/2';
      rawBars = [
        [q(5), q(6), q(7), q(8)],
        [q(9), q(8), q(7), q(6)],
        [q(5), qr(), q(6), qr()],
        [q(7), qr(), q(8), qr()],
        [q(7), q(8), q(9), q(10)],
        [q(11), q(10), q(9), q(8)],
        [q(7), qr(), q(8), qr()],
        [q(9), qr(), q(7), qr()],
        [q(5), q(6), q(7), q(8)],
        [q(9), q(10), q(11), q(12)],
        [q(10), qr(), q(9), qr()],
        [q(12), qr(), q(10), qr()],
        [q(9), q(8), q(7), q(6)],
        [q(5), q(4), q(3), q(2)],
        [q(5), q(6), q(7), q(8)],
        [q(9), q(10), q(11), qr()],
        [q(5), q(6), q(7), q(8)],
        [q(9), q(10), q(11), q(12)],
        [q(7), q(9), q(8), q(7)],
        [q(10), q(12), h(11)],
        [q(9), q(8), q(7), q(6)],
        [q(5), q(4), q(3), q(2)],
        [q(5), q(6), q(7), q(3)],
        [q(4), q(2), h(5)],
      ];
      break;
    case 6:
      // Melody - Schumann (Ab Major, 4/4)
      timeSignature = '4/4';
      rawBars = [
        [q(7, { slurStart: true }), e(6), e(5), q(6), q(5, { slurEnd: true })],
        [e(3, { slurStart: true }), e(5), e(4), e(5), q(6), q(4, { slurEnd: true })],
        [q(9, { slurStart: true }), e(8), e(7), q(8), q(7, { slurEnd: true })],
        [q(5, { slurStart: true }), q(6), q(4, { slurEnd: true }), qr()],
        [q(7, { slurStart: true }), e(6), e(5), q(6), q(5, { slurEnd: true })],
        [e(3, { slurStart: true }), e(5), e(4), e(5), q(6), q(4, { slurEnd: true })],
        [q(9, { slurStart: true }), e(8), e(7), q(6), q(7, { slurEnd: true })],
        [q(5, { slurStart: true }), q(4), q(5, { slurEnd: true }), qr()],
        [q(5, { slurStart: true }), q(6), q(7, { slurEnd: true }), qr()],
        [q(8, { slurStart: true }), e(7), e(6), q(7), q(6, { slurEnd: true })],
        [q(7, { slurStart: true }), e(8), e(9), q(10), q(9, { slurEnd: true })],
        [e(8, { slurStart: true }), e(9), e(10), e(8), qd(9), e(7, { slurEnd: true })],
        [q(7, { slurStart: true }), e(6), e(5), q(6), q(5, { slurEnd: true })],
        [e(3, { slurStart: true }), e(5), e(4), e(5), q(6), q(4, { slurEnd: true })],
        [q(9, { slurStart: true }), e(8), e(7), q(8), q(7, { slurEnd: true })],
        [e(5, { slurStart: true }), e(7), e(6), e(5), q(4, { slurEnd: true }), qr()],
        [q(5, { slurStart: true }), q(4), q(5, { slurEnd: true }), qr()],
        [q(8, { slurStart: true }), e(7), e(6), q(7, { slurEnd: true }), qr()],
        [q(9, { slurStart: true }), e(8), e(7), q(8), q(7, { slurEnd: true })],
        [e(5, { slurStart: true }), e(6), e(7), e(8), q(9), q(8, { slurEnd: true })],
        [q(7, { slurStart: true }), q(9), q(8), q(6, { slurEnd: true })],
        [e(5, { slurStart: true }), e(6), e(7), e(8), q(9), q(7, { slurEnd: true })],
        [q(9, { slurStart: true }), e(8), e(7), q(8), q(6, { slurEnd: true })],
        [e(5, { slurStart: true }), e(6), e(7), e(6), q(5, { slurEnd: true }), qr()],
      ];
      break;
    case 7:
      // Ab major scale (memorize)
      timeSignature = '4/4';
      rawBars = [
        [q(5), e(6), e(7), e(8), e(9), e(10), e(11)],
        [q(12), e(11), e(10), e(9), e(8), e(7), e(6)],
        [w(5)],
      ];
      break;
    default: {
      timeSignature = '4/4';
      let s = seed >>> 0;
      const rand = () => {
        s = (s * 1664525 + 1013904223) >>> 0;
        return s / 4294967296;
      };
      const pickPool = [5, 6, 7, 8, 9, 10, 11, 12];
      const p = () => pickPool[Math.floor(rand() * pickPool.length)];
      for (let m = 0; m < 7; m++) {
        if (rand() < 0.5) {
          rawBars.push([q(p()), q(p()), e(p()), e(p()), q(p())]);
        } else {
          rawBars.push([h(p()), q(p()), q(p())]);
        }
      }
      rawBars.push([w(5)]);
      break;
    }
  }

  const measures: GeneratedMeasure[] = rawBars.map((notes, index) => ({
    index,
    notes,
  }));

  const stepInfo = LESSONS[36].steps.find((s) => s.step === step) ?? LESSONS[36].steps[0];

  return {
    id: `lesson37-${instrumentId}-step${step}-${seed}`,
    title: `${stepInfo.label}: Tonalidade de Láb Maior`,
    subtitle: stepInfo.focus,
    pedagogicalTip:
      'Na armadura de Láb Maior, lembre-se dos quatro bemóis: Sib, Mib, Láb e Réb (o Réb tem o mesmo dedilhado do Dó#).',
    module: step === 1 || step === 7 ? 'scales' : 'rhythm',
    level: 'advanced',
    instrument,
    keySignature: 'Ab',
    timeSignature,
    recommendedBpm: timeSignature === '2/2' ? 92 : 76,
    measures,
    totalBeats: measures.length * 4,
    tonicConcertMidi: notes[5].writtenMidi + t,
  };
}

function generateLesson38(
  instrumentId: InstrumentId,
  step: number,
  seed: number
): Exercise {
  const instrument = INSTRUMENTS[instrumentId];
  const t = instrument.transposeSemitones;
  const isBass = instrument.clef === 'bass';
  const clef = instrument.clef;

  const octShift = isBass ? -24 : 0;
  const octBase = isBass ? 2 : 4;
  const octHigh = isBass ? 3 : 5;

  // 0:Eb4(in Eb), 1:F4(in Eb), 2:G4, 3:G#4(in A), 4:Ab4(in Eb), 5:A4, 6:Bb4(in Eb/Bb), 7:B4(in A/G),
  // 8:C5, 9:C#5(in A), 10:D5, 11:Eb5(in Eb/Bb), 12:E5(in A/G), 13:F5(in Bb), 14:F#5(in A/G),
  // 15:G5, 16:G#5(in A), 17:A5, 18:Bb5(in Bb), 19:C6
  const notes: LessonNoteDef[] = [
    { vexKey: `e/${octBase}`, writtenMidi: 63 + octShift, ptName: 'Mib4' }, // 0
    { vexKey: `f/${octBase}`, writtenMidi: 65 + octShift, ptName: 'Fá4' }, // 1
    { vexKey: `g/${octBase}`, writtenMidi: 67 + octShift, ptName: 'Sol4' }, // 2
    { vexKey: `g/${octBase}`, writtenMidi: 68 + octShift, ptName: 'Sol#4' }, // 3
    { vexKey: `a/${octBase}`, writtenMidi: 68 + octShift, ptName: 'Láb4' }, // 4
    { vexKey: `a/${octBase}`, writtenMidi: 69 + octShift, ptName: 'Lá4' }, // 5
    { vexKey: `b/${octBase}`, writtenMidi: 70 + octShift, ptName: 'Sib4' }, // 6
    { vexKey: `b/${octBase}`, writtenMidi: 71 + octShift, ptName: 'Si4' }, // 7
    { vexKey: `c/${octHigh}`, writtenMidi: 72 + octShift, ptName: 'Dó5' }, // 8
    { vexKey: `c/${octHigh}`, writtenMidi: 73 + octShift, ptName: 'Dó#5' }, // 9
    { vexKey: `d/${octHigh}`, writtenMidi: 74 + octShift, ptName: 'Ré5' }, // 10
    { vexKey: `e/${octHigh}`, writtenMidi: 75 + octShift, ptName: 'Mib5' }, // 11
    { vexKey: `e/${octHigh}`, writtenMidi: 76 + octShift, ptName: 'Mi5' }, // 12
    { vexKey: `f/${octHigh}`, writtenMidi: 77 + octShift, ptName: 'Fá5' }, // 13
    { vexKey: `f/${octHigh}`, writtenMidi: 78 + octShift, ptName: 'Fá#5' }, // 14
    { vexKey: `g/${octHigh}`, writtenMidi: 79 + octShift, ptName: 'Sol5' }, // 15
    { vexKey: `g/${octHigh}`, writtenMidi: 80 + octShift, ptName: 'Sol#5' }, // 16
    { vexKey: `a/${octHigh}`, writtenMidi: 81 + octShift, ptName: 'Lá5' }, // 17
    { vexKey: `b/${octHigh}`, writtenMidi: 82 + octShift, ptName: 'Sib5' }, // 18
    { vexKey: `c/${octBase + 2}`, writtenMidi: 84 + octShift, ptName: 'Dó6' }, // 19
  ];

  const hd = (idx: number) => makeLessonNote(notes[idx], 'hd', 3, t);
  const h = (idx: number, extra?: Partial<GeneratedNote>) => ({
    ...makeLessonNote(notes[idx], 'h', 2, t),
    ...extra,
  });
  const qd = (idx: number) => makeLessonNote(notes[idx], 'qd', 1.5, t);
  const q = (idx: number, extra?: Partial<GeneratedNote>) => ({
    ...makeLessonNote(notes[idx], 'q', 1, t),
    ...extra,
  });
  const ed = (idx: number) => makeLessonNote(notes[idx], '8d', 0.75, t);
  const e = (idx: number, extra?: Partial<GeneratedNote>) => ({
    ...makeLessonNote(notes[idx], '8', 0.5, t),
    ...extra,
  });
  const s16 = (idx: number, extra?: Partial<GeneratedNote>) => ({
    ...makeLessonNote(notes[idx], '16', 0.25, t),
    ...extra,
  });
  const hr = () => makeLessonRest(clef, 'h', 2);
  const qr = () => makeLessonRest(clef, 'q', 1);
  const er = () => makeLessonRest(clef, '8', 0.5);

  let rawBars: GeneratedNote[][] = [];
  let keySignature: 'Eb' | 'A' | 'Bb' | 'G' = 'Eb';
  let timeSignature: '2/4' | '4/4' = '2/4';

  switch (step) {
    case 1:
      keySignature = 'Eb';
      timeSignature = '2/4';
      rawBars = [
        [e(0), e(0, { slurStart: true }), e(0, { slurEnd: true }), e(0)],
        [e(1), e(1, { slurStart: true }), e(1, { slurEnd: true }), e(1)],
        [e(2), e(2, { slurStart: true }), e(2, { slurEnd: true }), e(2)],
        [q(4, { slurStart: true }), e(4, { slurEnd: true }), er()],
        [e(2), q(2, { articulation: 'accent' }), e(2)],
        [e(4), q(4, { articulation: 'accent' }), e(4)],
        [e(6), q(6, { articulation: 'accent' }), e(6)],
        [q(8, { slurStart: true }), e(8, { slurEnd: true }), er()],
        [e(11), q(10, { articulation: 'accent' }), e(8)],
        [e(10), q(8, { articulation: 'accent' }), e(6)],
        [e(8), q(6, { articulation: 'accent' }), e(4)],
        [q(2, { slurStart: true }), e(2, { slurEnd: true }), er()],
        [e(8), q(6, { articulation: 'accent' }), e(4)],
        [e(6), q(4, { articulation: 'accent' }), e(2)],
        [e(4), q(2, { articulation: 'accent' }), e(1)],
        [q(0, { slurStart: true }), e(0, { slurEnd: true }), er()],
      ];
      break;
    case 2:
      keySignature = 'A';
      timeSignature = '2/4';
      rawBars = [
        [e(5), e(7), e(9, { slurStart: true }), e(10, { slurEnd: true })],
        [e(7), e(9), e(10, { slurStart: true }), e(12, { slurEnd: true })],
        [e(9), e(10), e(12, { slurStart: true }), e(14, { slurEnd: true })],
        [e(10), e(12), e(14, { slurStart: true }), e(16, { slurEnd: true })],
        [e(17), qd(12)],
        [e(14), qd(9)],
        [e(10), q(7, { articulation: 'accent' }), e(12)],
        [h(9)],
        [e(14), e(10, { slurStart: true }), e(12, { slurEnd: true }), er()],
        [e(12), e(9, { slurStart: true }), e(10, { slurEnd: true }), er()],
        [e(10), e(7, { slurStart: true }), e(9, { slurEnd: true }), er()],
        [e(9), e(5, { slurStart: true }), e(5, { slurEnd: true }), er()],
        [e(3), q(5), er()],
        [e(5), q(7), er()],
        [e(7), q(9, { articulation: 'accent' }), e(10)],
        [h(5)],
      ];
      break;
    case 3:
      // Old Folks at Home (Foster, Bb Major, 4/4)
      keySignature = 'Bb';
      timeSignature = '4/4';
      rawBars = [
        [h(10), e(8, { slurStart: true }), e(6), e(10), e(8, { slurEnd: true })],
        [q(6), q(18), e(15), qd(18)],
        [h(13), q(10), q(6)],
        [h(8, { slurStart: true }), q(8, { slurEnd: true }), qr()],
        [h(10), e(8, { slurStart: true }), e(6), e(10), e(8, { slurEnd: true })],
        [q(6), q(18), e(15), qd(18)],
        [q(13), e(10, { slurStart: true }), e(6), e(10), e(8, { slurEnd: true })],
        [h(6, { slurStart: true }), q(6, { slurEnd: true }), qr()],
        [qd(17), e(18), q(19), q(13)],
        [q(13), qd(15), e(17, { slurStart: true }), q(18, { slurEnd: true })],
        [q(18), qd(15), e(11, { slurStart: true }), q(15, { slurEnd: true })],
        [h(13, { slurStart: true }), q(13, { slurEnd: true }), qr()],
        [h(10), e(8, { slurStart: true }), e(6), e(10), e(8, { slurEnd: true })],
        [q(6), q(18), e(15), qd(18)],
        [q(13), e(10), e(6), q(10), q(8)],
        [h(6, { slurStart: true }), q(6, { slurEnd: true }), qr()],
      ];
      break;
    case 4:
      // Annie Laurie (Scotch Melody, G Major, 4/4)
      keySignature = 'G';
      timeSignature = '4/4';
      rawBars = [
        [hr(), qr(), e(7, { slurStart: true }), e(5, { slurEnd: true })],
        [qd(2), e(2), q(15), q(15)],
        [h(14), h(12)],
        [qd(12), e(10), q(7), q(5)],
        [h(5), q(2), e(7, { slurStart: true }), e(5, { slurEnd: true })],
        [qd(2), e(2), q(15), q(15)],
        [h(14), h(12)],
        [qd(10), e(7), q(7), q(5)],
        [hd(2), q(10)],
        [qd(15), e(15), q(14), q(12)],
        [hd(12), q(10)],
        [qd(15), e(15), q(14), q(12)],
        [hd(15), e(14), e(12)],
        [q(10), q(7), q(7), e(5), e(2)],
        [h(12), q(8), ed(7), s16(5)],
        [q(2), qd(5), e(5), q(5)],
        [h(2), hr()],
      ];
      break;
    default: {
      keySignature = 'Eb';
      timeSignature = '2/4';
      let s = seed >>> 0;
      const rand = () => {
        s = (s * 1664525 + 1013904223) >>> 0;
        return s / 4294967296;
      };
      const pickPool = [0, 1, 2, 4, 6, 8, 10, 11];
      const p = () => pickPool[Math.floor(rand() * pickPool.length)];
      for (let m = 0; m < 7; m++) {
        if (rand() < 0.6) {
          rawBars.push([e(p()), q(p(), { articulation: 'accent' }), e(p())]);
        } else {
          rawBars.push([e(p()), qd(p())]);
        }
      }
      rawBars.push([h(0)]);
      break;
    }
  }

  const measures: GeneratedMeasure[] = rawBars.map((notes, index) => ({
    index,
    notes,
  }));

  const stepInfo = LESSONS[37].steps.find((s) => s.step === step) ?? LESSONS[37].steps[0];

  return {
    id: `lesson38-${instrumentId}-step${step}-${seed}`,
    title: `${stepInfo.label}: Síncopa`,
    subtitle: stepInfo.focus,
    pedagogicalTip:
      'Na síncopa (colcheia – semínima – colcheia), acentue suavemente a semínima no contratempo sem apressar a colcheia seguinte.',
    module: 'rhythm',
    level: 'advanced',
    instrument,
    keySignature,
    timeSignature,
    recommendedBpm: timeSignature === '2/4' ? 76 : 80,
    measures,
    totalBeats: measures.length * (timeSignature === '2/4' ? 2 : 4),
    tonicConcertMidi:
      (keySignature === 'A'
        ? notes[5].writtenMidi
        : keySignature === 'Bb'
          ? notes[6].writtenMidi
          : keySignature === 'G'
            ? notes[2].writtenMidi
            : notes[0].writtenMidi) + t,
  };
}

function generateLesson39(
  instrumentId: InstrumentId,
  step: number,
  seed: number
): Exercise {
  const instrument = INSTRUMENTS[instrumentId];
  const t = instrument.transposeSemitones;
  const isBass = instrument.clef === 'bass';
  const clef = instrument.clef;

  const octShift = isBass ? -24 : 0;
  const octBase = isBass ? 2 : 4;
  const octHigh = isBass ? 3 : 5;

  // 0:D4, 1:Eb4(in Ab), 2:E4, 3:F4(in F/Ab), 4:F#4(in G/D), 5:G4, 6:Ab4(in Ab), 7:A4,
  // 8:Bb4(in F/Ab), 9:B4(in G/D), 10:C5(in G/F/Ab), 11:C#5(in D), 12:Db5(in Ab), 13:D5,
  // 14:Eb5(in Ab), 15:E5, 16:F5(in F/Ab), 17:F#5(in G/D), 18:G5, 19:Ab5(in Ab), 20:A5
  // 21:A#4_acc, 22:Bnat4_acc, 23:Cnat5_acc, 24:C#5_acc
  const notes: LessonNoteDef[] = [
    { vexKey: `d/${octBase}`, writtenMidi: 62 + octShift, ptName: 'Ré4' }, // 0
    { vexKey: `e/${octBase}`, writtenMidi: 63 + octShift, ptName: 'Mib4' }, // 1
    { vexKey: `e/${octBase}`, writtenMidi: 64 + octShift, ptName: 'Mi4' }, // 2
    { vexKey: `f/${octBase}`, writtenMidi: 65 + octShift, ptName: 'Fá4' }, // 3
    { vexKey: `f/${octBase}`, writtenMidi: 66 + octShift, ptName: 'Fá#4' }, // 4
    { vexKey: `g/${octBase}`, writtenMidi: 67 + octShift, ptName: 'Sol4' }, // 5
    { vexKey: `a/${octBase}`, writtenMidi: 68 + octShift, ptName: 'Láb4' }, // 6
    { vexKey: `a/${octBase}`, writtenMidi: 69 + octShift, ptName: 'Lá4' }, // 7
    { vexKey: `b/${octBase}`, writtenMidi: 70 + octShift, ptName: 'Sib4' }, // 8
    { vexKey: `b/${octBase}`, writtenMidi: 71 + octShift, ptName: 'Si4' }, // 9
    { vexKey: `c/${octHigh}`, writtenMidi: 72 + octShift, ptName: 'Dó5' }, // 10
    { vexKey: `c/${octHigh}`, writtenMidi: 73 + octShift, ptName: 'Dó#5' }, // 11
    { vexKey: `d/${octHigh}`, writtenMidi: 73 + octShift, ptName: 'Réb5' }, // 12
    { vexKey: `d/${octHigh}`, writtenMidi: 74 + octShift, ptName: 'Ré5' }, // 13
    { vexKey: `e/${octHigh}`, writtenMidi: 75 + octShift, ptName: 'Mib5' }, // 14
    { vexKey: `e/${octHigh}`, writtenMidi: 76 + octShift, ptName: 'Mi5' }, // 15
    { vexKey: `f/${octHigh}`, writtenMidi: 77 + octShift, ptName: 'Fá5' }, // 16
    { vexKey: `f/${octHigh}`, writtenMidi: 78 + octShift, ptName: 'Fá#5' }, // 17
    { vexKey: `g/${octHigh}`, writtenMidi: 79 + octShift, ptName: 'Sol5' }, // 18
    { vexKey: `a/${octHigh}`, writtenMidi: 80 + octShift, ptName: 'Láb5' }, // 19
    { vexKey: `a/${octHigh}`, writtenMidi: 81 + octShift, ptName: 'Lá5' }, // 20
    { vexKey: `a/${octBase}`, writtenMidi: 70 + octShift, ptName: 'Lá#4', accidental: '#' }, // 21
    { vexKey: `b/${octBase}`, writtenMidi: 71 + octShift, ptName: 'Si♮4', accidental: 'n' }, // 22
    { vexKey: `c/${octHigh}`, writtenMidi: 72 + octShift, ptName: 'Dó♮5', accidental: 'n' }, // 23
    { vexKey: `c/${octHigh}`, writtenMidi: 73 + octShift, ptName: 'Dó#5', accidental: '#' }, // 24
  ];

  const h = (idx: number, extra?: Partial<GeneratedNote>) => ({
    ...makeLessonNote(notes[idx], 'h', 2, t),
    ...extra,
  });
  const qd = (idx: number) => makeLessonNote(notes[idx], 'qd', 1.5, t);
  const q = (idx: number, extra?: Partial<GeneratedNote>) => ({
    ...makeLessonNote(notes[idx], 'q', 1, t),
    ...extra,
  });
  const ed = (idx: number) => makeLessonNote(notes[idx], '8d', 0.75, t);
  const e = (idx: number, extra?: Partial<GeneratedNote>) => ({
    ...makeLessonNote(notes[idx], '8', 0.5, t),
    ...extra,
  });
  const s16 = (idx: number, extra?: Partial<GeneratedNote>) => ({
    ...makeLessonNote(notes[idx], '16', 0.25, t),
    ...extra,
  });
  const qr = () => makeLessonRest(clef, 'q', 1);
  const er = () => makeLessonRest(clef, '8', 0.5);

  let rawBars: GeneratedNote[][] = [];
  let keySignature: 'G' | 'F' | 'Ab' | 'D' = 'G';
  let timeSignature: '2/4' | '3/4' | '4/4' = '2/4';

  switch (step) {
    case 1:
      keySignature = 'G';
      timeSignature = '2/4';
      rawBars = [
        [ed(5), s16(7), e(9), e(10)],
        [e(13), q(18, { articulation: 'accent' }), e(17)],
        [qd(15), e(13)],
        [e(9, { slurStart: true }), e(13, { slurEnd: true }), e(7, { slurStart: true }), e(9, { slurEnd: true })],
        [ed(5), s16(7), e(9), e(7)],
        [e(9), q(13, { articulation: 'accent' }), e(18)],
        [e(13), e(9), e(10), e(15)],
        [e(13), er(), q(9, { articulation: 'accent' })],
        [e(18), q(17, { articulation: 'accent' }), s16(15), s16(13)],
        [e(15, { slurStart: true }), e(10, { slurEnd: true }), e(21), e(9)],
        [e(15), q(13, { articulation: 'accent' }), s16(10), s16(9)],
        [e(13, { slurStart: true }), e(9, { slurEnd: true }), e(7, { slurStart: true }), e(5, { slurEnd: true })],
        [ed(5), s16(7), e(9), e(10)],
        [e(13), q(18, { articulation: 'accent' }), e(17)],
        [e(13), q(10, { articulation: 'accent' }), e(7)],
        [q(5, { slurStart: true }), e(5, { slurEnd: true }), er()],
      ];
      break;
    case 2:
      keySignature = 'F';
      timeSignature = '3/4';
      rawBars = [
        [e(3), q(7, { articulation: 'accent' }), q(7, { articulation: 'accent' }), e(7)],
        [e(7), e(8), e(7), e(5), e(7), e(8)],
        [e(5), q(8, { articulation: 'accent' }), q(8, { articulation: 'accent' }), e(5)],
        [e(8), e(10), e(13), e(10), e(8), e(7)],
        [e(10), q(16, { articulation: 'accent' }), q(15, { articulation: 'accent' }), e(13)],
        [e(10), e(13), e(15), e(13), e(10), e(8)],
        [e(7), q(13, { articulation: 'accent' }), q(10, { articulation: 'accent' }), e(8)],
        [h(7), qr()],
        [e(10), q(16, { articulation: 'accent' }), q(18, { articulation: 'accent' }), e(16)],
        [e(15), e(13), e(10), e(13), e(15), e(10)],
        [e(8), q(15, { articulation: 'accent' }), q(16, { articulation: 'accent' }), e(15)],
        [e(13), e(10), e(22), e(10), e(13), e(8)],
        [e(7), q(10, { articulation: 'accent' }), q(13, { articulation: 'accent' }), e(10)],
        [e(8), q(15, { articulation: 'accent' }), q(18, { articulation: 'accent' }), e(15)],
        [e(10), q(16, { articulation: 'accent' }), q(20, { articulation: 'accent' }), e(15)],
        [h(16), qr()],
      ];
      break;
    case 3:
      keySignature = 'Ab';
      timeSignature = '4/4';
      rawBars = [
        [e(6), q(5, { articulation: 'accent' }), e(6), e(3), q(5, { articulation: 'accent' }), e(6)],
        [e(8), q(22, { articulation: 'accent' }), e(10), e(1), e(6), q(5)],
        [e(6), q(8, { articulation: 'accent' }), e(10), e(12), q(16, { articulation: 'accent' }), e(14)],
        [e(12), q(10, { articulation: 'accent' }), e(8), h(6)],
        [e(1), q(5, { articulation: 'accent' }), e(8), e(6), q(12, { articulation: 'accent' }), e(10)],
        [e(14), q(19, { articulation: 'accent' }), e(16), e(14), e(12), e(10), e(8)],
        [e(6), q(5, { articulation: 'accent' }), e(6), e(3), q(5, { articulation: 'accent' }), e(14)],
        [e(12), q(8, { articulation: 'accent' }), e(5), h(6)],
      ];
      break;
    case 4:
      keySignature = 'D';
      timeSignature = '2/4';
      rawBars = [
        [s16(0), s16(2), e(4), e(5), e(7)],
        [h(13, { tieToNextBar: true })],
        [e(13, { tieFromPrevBar: true }), q(15, { articulation: 'accent' }), e(13)],
        [e(11), q(13, { articulation: 'accent' }), e(15)],
        [s16(17), s16(15), e(13), e(11, { tieToNextBar: true })],
        [e(11, { tieFromPrevBar: true }), q(7, { articulation: 'accent' }), e(9)],
        [e(11), e(13), e(15), e(11)],
        [q(13), q(7)],
        [s16(0), s16(2), e(4), e(5), e(7)],
        [h(23, { tieToNextBar: true })],
        [e(23, { tieFromPrevBar: true }), q(13), e(22)],
        [e(9), e(5), e(15), e(13)],
        [s16(23, { slurStart: true }), s16(9), e(7, { slurEnd: true }), e(5), e(7)],
        [e(4), e(13), e(24), e(13)],
        [h(15)],
        [s16(2), s16(4), e(5), e(7), e(9)],
        [h(24, { tieToNextBar: true })],
        [e(24, { tieFromPrevBar: true }), q(13), e(11)],
        [e(9), q(11), e(13)],
        [e(15), q(18), e(15)],
        [e(13), q(11), e(9)],
        [q(7), q(7)],
        [s16(0), s16(2), e(4), e(5), e(7)],
        [e(13), e(17), s16(15), s16(13), e(11)],
        [e(13), s16(11), s16(9), e(7), e(15)],
        [e(13), e(5), q(4)],
        [h(0)],
      ];
      break;
    default: {
      keySignature = 'F';
      timeSignature = '3/4';
      let s = seed >>> 0;
      const rand = () => {
        s = (s * 1664525 + 1013904223) >>> 0;
        return s / 4294967296;
      };
      const pickPool = [3, 5, 7, 8, 10, 13, 15, 16];
      const p = () => pickPool[Math.floor(rand() * pickPool.length)];
      for (let m = 0; m < 7; m++) {
        if (rand() < 0.6) {
          rawBars.push([e(p()), q(p(), { articulation: 'accent' }), q(p(), { articulation: 'accent' }), e(p())]);
        } else {
          rawBars.push([e(p()), q(p(), { articulation: 'accent' }), e(p()), q(p())]);
        }
      }
      rawBars.push([h(3), qr()]);
      break;
    }
  }

  const measures: GeneratedMeasure[] = rawBars.map((notes, index) => ({
    index,
    notes,
  }));

  const stepInfo = LESSONS[38].steps.find((s) => s.step === step) ?? LESSONS[38].steps[0];
  const beatsPerBar = timeSignature === '2/4' ? 2 : timeSignature === '3/4' ? 3 : 4;

  return {
    id: `lesson39-${instrumentId}-step${step}-${seed}`,
    title: `${stepInfo.label}: Síncopa (Parte 2)`,
    subtitle: stepInfo.focus,
    pedagogicalTip:
      'Mantenha o pulso firme nas síncopas em 3/4 e nas ligaduras através da barra de compasso, evitando antecipar os tempos fortes.',
    module: 'rhythm',
    level: 'advanced',
    instrument,
    keySignature,
    timeSignature,
    recommendedBpm: 76,
    measures,
    totalBeats: measures.length * beatsPerBar,
    tonicConcertMidi:
      (keySignature === 'F'
        ? notes[3].writtenMidi
        : keySignature === 'Ab'
          ? notes[6].writtenMidi
          : keySignature === 'D'
            ? notes[0].writtenMidi
            : notes[5].writtenMidi) + t,
  };
}

function generateLesson40(
  instrumentId: InstrumentId,
  step: number,
  seed: number
): Exercise {
  const instrument = INSTRUMENTS[instrumentId];
  const t = instrument.transposeSemitones;
  const isBass = instrument.clef === 'bass';
  const clef = instrument.clef;

  const octShift = isBass ? -24 : 0;
  const octBase = isBass ? 2 : 4;
  const octHigh = isBass ? 3 : 5;
  const octTop = isBass ? 4 : 6;

  // In Key of Db (Bb, Eb, Ab, Db, Gb):
  // 0:Db4, 1:Eb4, 2:F4, 3:Gb4, 4:Ab4, 5:Bb4, 6:C5, 7:Db5, 8:Eb5, 9:F5, 10:Gb5, 11:Ab5, 12:Bb5, 13:C6, 14:Db6
  // 15:G5_nat(accidental)
  const notes: LessonNoteDef[] = [
    { vexKey: `d/${octBase}`, writtenMidi: 61 + octShift, ptName: 'Réb4' }, // 0
    { vexKey: `e/${octBase}`, writtenMidi: 63 + octShift, ptName: 'Mib4' }, // 1
    { vexKey: `f/${octBase}`, writtenMidi: 65 + octShift, ptName: 'Fá4' }, // 2
    { vexKey: `g/${octBase}`, writtenMidi: 66 + octShift, ptName: 'Solb4' }, // 3
    { vexKey: `a/${octBase}`, writtenMidi: 68 + octShift, ptName: 'Láb4' }, // 4
    { vexKey: `b/${octBase}`, writtenMidi: 70 + octShift, ptName: 'Sib4' }, // 5
    { vexKey: `c/${octHigh}`, writtenMidi: 72 + octShift, ptName: 'Dó5' }, // 6
    { vexKey: `d/${octHigh}`, writtenMidi: 73 + octShift, ptName: 'Réb5' }, // 7
    { vexKey: `e/${octHigh}`, writtenMidi: 75 + octShift, ptName: 'Mib5' }, // 8
    { vexKey: `f/${octHigh}`, writtenMidi: 77 + octShift, ptName: 'Fá5' }, // 9
    { vexKey: `g/${octHigh}`, writtenMidi: 78 + octShift, ptName: 'Solb5' }, // 10
    { vexKey: `a/${octHigh}`, writtenMidi: 80 + octShift, ptName: 'Láb5' }, // 11
    { vexKey: `b/${octHigh}`, writtenMidi: 82 + octShift, ptName: 'Sib5' }, // 12
    { vexKey: `c/${octTop}`, writtenMidi: 84 + octShift, ptName: 'Dó6' }, // 13
    { vexKey: `d/${octTop}`, writtenMidi: 85 + octShift, ptName: 'Réb6' }, // 14
    { vexKey: `g/${octHigh}`, writtenMidi: 79 + octShift, ptName: 'Sol♮5', accidental: 'n' }, // 15
  ];

  const w = (idx: number) => makeLessonNote(notes[idx], 'w', 4, t);
  const h = (idx: number) => makeLessonNote(notes[idx], 'h', 2, t);
  const q = (idx: number, extra?: Partial<GeneratedNote>) => ({
    ...makeLessonNote(notes[idx], 'q', 1, t),
    ...extra,
  });
  const e = (idx: number, extra?: Partial<GeneratedNote>) => ({
    ...makeLessonNote(notes[idx], '8', 0.5, t),
    ...extra,
  });
  const s16 = (idx: number, extra?: Partial<GeneratedNote>) => ({
    ...makeLessonNote(notes[idx], '16', 0.25, t),
    ...extra,
  });
  const qr = () => makeLessonRest(clef, 'q', 1);
  const er = () => makeLessonRest(clef, '8', 0.5);

  let rawBars: GeneratedNote[][] = [];
  let timeSignature: '4/4' | '2/4' = '4/4';

  switch (step) {
    case 1:
      timeSignature = '4/4';
      rawBars = [
        [h(0), h(1)],
        [h(2), h(3)],
        [h(4), h(5)],
        [h(6), h(7)],
        [h(8), h(9)],
        [h(10), h(11)],
        [h(12), h(13)],
        [w(14)],
        [h(13), h(12)],
        [h(11), h(10)],
        [h(9), h(8)],
        [h(7), h(6)],
        [h(5), h(4)],
        [h(3), h(2)],
        [h(1), h(2)],
        [w(0)],
      ];
      break;
    case 2:
      timeSignature = '4/4';
      rawBars = [
        [q(0, { slurStart: true }), q(1), q(2), q(3, { slurEnd: true })],
        [q(4, { slurStart: true }), q(3, { slurEnd: true }), q(2, { slurStart: true }), q(3, { slurEnd: true })],
        [q(4, { slurStart: true }), q(2), q(5, { slurEnd: true }), qr()],
        [q(5, { slurStart: true }), q(4), q(3, { slurEnd: true }), qr()],
        [q(4, { slurStart: true }), q(3), q(2), q(1, { slurEnd: true })],
        [q(2, { slurStart: true }), q(3), q(4), q(5, { slurEnd: true })],
        [q(6, { slurStart: true }), q(5), q(4), q(5, { slurEnd: true })],
        [q(4, { slurStart: true }), q(3), q(2, { slurEnd: true }), qr()],
        [q(0, { slurStart: true }), q(2, { slurEnd: true }), q(1, { slurStart: true }), q(3, { slurEnd: true })],
        [q(2, { slurStart: true }), q(4, { slurEnd: true }), q(3, { slurStart: true }), q(5, { slurEnd: true })],
        [q(4, { slurStart: true }), q(6, { slurEnd: true }), q(5, { slurStart: true }), q(7, { slurEnd: true })],
        [q(4, { slurStart: true }), q(2), q(3), q(1, { slurEnd: true })],
        [q(0, { slurStart: true }), q(2, { slurEnd: true }), q(4, { slurStart: true }), q(7, { slurEnd: true })],
        [q(5, { slurStart: true }), q(3), q(1), q(3, { slurEnd: true })],
        [q(4, { slurStart: true }), q(3), q(2), q(1, { slurEnd: true })],
        [q(2, { slurStart: true }), q(3), q(4), q(5, { slurEnd: true })],
        [q(4, { slurStart: true }), q(3), q(0, { slurEnd: true }), qr()],
      ];
      break;
    case 3:
      // Hunter's Chorus (Weber, Db Major, 2/4)
      timeSignature = '2/4';
      rawBars = [
        [qr(), er(), e(4)],
        [q(7), s16(7, { slurStart: true }), s16(8), s16(9), s16(10, { slurEnd: true })],
        [q(11), e(9), e(9)],
        [e(8, { slurStart: true }), e(10, { slurEnd: true }), e(7, { slurStart: true }), e(9, { slurEnd: true })],
        [s16(8, { slurStart: true }), s16(9), s16(8), s16(7, { slurEnd: true }), e(6), e(4)],
        [q(7), s16(7, { slurStart: true }), s16(8), s16(9), s16(10, { slurEnd: true })],
        [q(11), e(9), e(9)],
        [e(8, { slurStart: true }), e(11, { slurEnd: true }), e(12, { slurStart: true }), e(15, { slurEnd: true })],
        [q(11), er(), er()],
        [e(4), e(4, { articulation: 'staccato' }), e(4, { articulation: 'staccato' }), e(4, { articulation: 'staccato' })],
        [q(4), e(7, { articulation: 'staccato' }), e(7, { articulation: 'staccato' })],
        [q(7), e(8, { articulation: 'staccato' }), e(8, { articulation: 'staccato' })],
        [q(8), e(9, { articulation: 'staccato' }), e(9, { articulation: 'staccato' })],
        [q(9), e(8, { articulation: 'staccato' }), e(7, { articulation: 'staccato' })],
        [q(6), e(5, { articulation: 'staccato' }), e(4, { articulation: 'staccato' })],
        [q(4), e(10, { articulation: 'staccato' }), e(9, { articulation: 'staccato' })],
        [e(8), er(), er(), e(4)],
        [q(8), e(8, { articulation: 'staccato' }), e(8, { articulation: 'staccato' })],
        [q(8, { slurStart: true }), e(8, { slurEnd: true }), e(7)],
        [e(6, { slurStart: true }), e(7, { slurEnd: true }), e(8, { slurStart: true }), e(6, { slurEnd: true })],
        [q(4, { slurStart: true }), e(4, { slurEnd: true }), e(4)],
        [q(8), e(8, { articulation: 'staccato' }), e(8, { articulation: 'staccato' })],
        [q(8, { slurStart: true }), e(6, { slurEnd: true }), e(4)],
        [e(4), e(4), s16(4), s16(5), s16(6), s16(7)],
        [q(4), er(), e(4)],
        [e(4), s16(4), s16(4), e(4), s16(4), s16(4)],
        [e(4), s16(4), s16(4), e(4), s16(4), s16(4)],
        [q(7), s16(7, { slurStart: true }), s16(8), s16(9), s16(10, { slurEnd: true })],
        [q(11), e(9), e(9)],
        [e(8, { slurStart: true }), e(10, { slurEnd: true }), e(7, { slurStart: true }), e(9, { slurEnd: true })],
        [s16(8, { slurStart: true }), s16(9), s16(8), s16(7, { slurEnd: true }), e(6), e(4)],
        [q(7), s16(7, { slurStart: true }), s16(8), s16(9), s16(10, { slurEnd: true })],
        [q(11), e(9), e(9)],
        [e(8, { slurStart: true }), e(11, { slurEnd: true }), e(9, { slurStart: true }), e(11, { slurEnd: true })],
        [e(7, { slurStart: true }), e(9), e(8), e(7, { slurEnd: true })],
        [e(4, { slurStart: true }), e(10, { slurEnd: true }), e(9, { slurStart: true }), e(8, { slurEnd: true })],
        [s16(7), s16(8), s16(7), s16(6), e(7), e(9)],
        [e(7), er(), qr()],
        [h(7)],
      ];
      break;
    case 4:
      // Db major scale (memorize)
      timeSignature = '4/4';
      rawBars = [
        [q(0), e(1), e(2), e(3), e(4), e(5), e(6)],
        [q(7), e(8), e(9), e(10), e(11), e(12), e(13)],
        [q(14), e(13), e(12), e(11), e(10), e(9), e(8)],
        [q(7), e(6), e(5), e(4), e(3), e(2), e(1)],
        [w(0)],
      ];
      break;
    default: {
      timeSignature = '4/4';
      let s = seed >>> 0;
      const rand = () => {
        s = (s * 1664525 + 1013904223) >>> 0;
        return s / 4294967296;
      };
      const pickPool = [0, 1, 2, 3, 4, 5, 6, 7];
      const p = () => pickPool[Math.floor(rand() * pickPool.length)];
      for (let m = 0; m < 7; m++) {
        if (rand() < 0.5) {
          rawBars.push([q(p()), q(p()), e(p()), e(p()), q(p())]);
        } else {
          rawBars.push([h(p()), q(p()), q(p())]);
        }
      }
      rawBars.push([w(0)]);
      break;
    }
  }

  const measures: GeneratedMeasure[] = rawBars.map((notes, index) => ({
    index,
    notes,
  }));

  const stepInfo = LESSONS[39].steps.find((s) => s.step === step) ?? LESSONS[39].steps[0];

  return {
    id: `lesson40-${instrumentId}-step${step}-${seed}`,
    title: `${stepInfo.label}: Tonalidade de Réb Maior`,
    subtitle: stepInfo.focus,
    pedagogicalTip:
      'Na armadura de Réb Maior, lembre-se dos cinco bemóis: Sib, Mib, Láb, Réb e Solb (o Solb tem o mesmo dedilhado do Fá#).',
    module: step === 1 || step === 4 ? 'scales' : 'rhythm',
    level: 'advanced',
    instrument,
    keySignature: 'Db',
    timeSignature,
    recommendedBpm: timeSignature === '2/4' ? 84 : 76,
    measures,
    totalBeats: measures.length * (timeSignature === '2/4' ? 2 : 4),
    tonicConcertMidi: notes[0].writtenMidi + t,
  };
}

function generateLesson41(
  instrumentId: InstrumentId,
  step: number,
  seed: number
): Exercise {
  const instrument = INSTRUMENTS[instrumentId];
  const t = instrument.transposeSemitones;
  const isBass = instrument.clef === 'bass';
  const clef = instrument.clef;

  const octShift = isBass ? -24 : 0;
  const octBase = isBass ? 2 : 4;
  const octHigh = isBass ? 3 : 5;
  const octTop = isBass ? 4 : 6;

  // Chromatic table with sharp spelling (ascending) and flat spelling (descending)
  const sharpChr: LessonNoteDef[] = [
    { vexKey: `c/${octBase}`, writtenMidi: 60 + octShift, ptName: 'Dó4' }, // 0
    { vexKey: `c/${octBase}`, writtenMidi: 61 + octShift, ptName: 'Dó#4', accidental: '#' }, // 1
    { vexKey: `d/${octBase}`, writtenMidi: 62 + octShift, ptName: 'Ré4' }, // 2
    { vexKey: `d/${octBase}`, writtenMidi: 63 + octShift, ptName: 'Ré#4', accidental: '#' }, // 3
    { vexKey: `e/${octBase}`, writtenMidi: 64 + octShift, ptName: 'Mi4' }, // 4
    { vexKey: `f/${octBase}`, writtenMidi: 65 + octShift, ptName: 'Fá4' }, // 5
    { vexKey: `f/${octBase}`, writtenMidi: 66 + octShift, ptName: 'Fá#4', accidental: '#' }, // 6
    { vexKey: `g/${octBase}`, writtenMidi: 67 + octShift, ptName: 'Sol4' }, // 7
    { vexKey: `g/${octBase}`, writtenMidi: 68 + octShift, ptName: 'Sol#4', accidental: '#' }, // 8
    { vexKey: `a/${octBase}`, writtenMidi: 69 + octShift, ptName: 'Lá4' }, // 9
    { vexKey: `a/${octBase}`, writtenMidi: 70 + octShift, ptName: 'Lá#4', accidental: '#' }, // 10
    { vexKey: `b/${octBase}`, writtenMidi: 71 + octShift, ptName: 'Si4' }, // 11
    { vexKey: `c/${octHigh}`, writtenMidi: 72 + octShift, ptName: 'Dó5' }, // 12
    { vexKey: `c/${octHigh}`, writtenMidi: 73 + octShift, ptName: 'Dó#5', accidental: '#' }, // 13
    { vexKey: `d/${octHigh}`, writtenMidi: 74 + octShift, ptName: 'Ré5' }, // 14
    { vexKey: `d/${octHigh}`, writtenMidi: 75 + octShift, ptName: 'Ré#5', accidental: '#' }, // 15
    { vexKey: `e/${octHigh}`, writtenMidi: 76 + octShift, ptName: 'Mi5' }, // 16
    { vexKey: `f/${octHigh}`, writtenMidi: 77 + octShift, ptName: 'Fá5' }, // 17
    { vexKey: `f/${octHigh}`, writtenMidi: 78 + octShift, ptName: 'Fá#5', accidental: '#' }, // 18
    { vexKey: `g/${octHigh}`, writtenMidi: 79 + octShift, ptName: 'Sol5' }, // 19
    { vexKey: `g/${octHigh}`, writtenMidi: 80 + octShift, ptName: 'Sol#5', accidental: '#' }, // 20
    { vexKey: `a/${octHigh}`, writtenMidi: 81 + octShift, ptName: 'Lá5' }, // 21
    { vexKey: `a/${octHigh}`, writtenMidi: 82 + octShift, ptName: 'Lá#5', accidental: '#' }, // 22
    { vexKey: `b/${octHigh}`, writtenMidi: 83 + octShift, ptName: 'Si5' }, // 23
    { vexKey: `c/${octTop}`, writtenMidi: 84 + octShift, ptName: 'Dó6' }, // 24
  ];

  // Key of F chromatic notes (Bb is in key signature, so Bnat needs 'n' and Bb needs no accidental or 'b' if preceded by Bnat)
  const fAsc: LessonNoteDef[] = sharpChr.map((n, idx) => {
    if (idx === 10 || idx === 22) {
      const oct = idx === 10 ? octBase : octHigh;
      return { vexKey: `b/${oct}`, writtenMidi: n.writtenMidi, ptName: idx === 10 ? 'Sib4' : 'Sib5' };
    }
    if (idx === 11 || idx === 23) {
      return { ...n, ptName: idx === 11 ? 'Si♮4' : 'Si♮5', accidental: 'n' };
    }
    return n;
  });

  const fDesc: LessonNoteDef[] = sharpChr.map((n, idx) => {
    const oct = idx < 12 ? octBase : idx < 24 ? octHigh : octTop;
    const pc = idx % 12;
    if (pc === 1) return { vexKey: `d/${oct}`, writtenMidi: n.writtenMidi, ptName: idx < 12 ? 'Réb4' : 'Réb5', accidental: 'b' };
    if (pc === 3) return { vexKey: `e/${oct}`, writtenMidi: n.writtenMidi, ptName: idx < 12 ? 'Mib4' : 'Mib5', accidental: 'b' };
    if (pc === 8) return { vexKey: `a/${oct}`, writtenMidi: n.writtenMidi, ptName: idx < 12 ? 'Láb4' : 'Láb5', accidental: 'b' };
    if (pc === 10) return { vexKey: `b/${oct}`, writtenMidi: n.writtenMidi, ptName: idx < 12 ? 'Sib4' : 'Sib5', accidental: 'b' };
    if (pc === 11) return { vexKey: `b/${oct}`, writtenMidi: n.writtenMidi, ptName: idx < 12 ? 'Si♮4' : 'Si♮5', accidental: 'n' };
    if (pc === 6) return { vexKey: `f/${oct}`, writtenMidi: n.writtenMidi, ptName: idx < 12 ? 'Fá#4' : 'Fá#5', accidental: '#' };
    return n;
  });

  const wr = () => makeLessonRest(clef, 'w', 4);
  const qr = () => makeLessonRest(clef, 'q', 1);

  let rawBars: GeneratedNote[][] = [];
  let keySignature: 'C' | 'F' = 'C';

  switch (step) {
    case 1: {
      keySignature = 'C';
      const w = (idx: number) => makeLessonNote(sharpChr[idx], 'w', 4, t);
      const h = (idx: number) => makeLessonNote(sharpChr[idx], 'h', 2, t);
      const ranges: [number, number][] = [
        [0, 12],
        [4, 16],
        [7, 19],
        [12, 24],
      ];
      for (const [start, end] of ranges) {
        for (let i = start; i < end; i += 2) {
          rawBars.push([h(i), h(i + 1)]);
        }
        rawBars.push([w(end)], [wr()]);
      }
      break;
    }
    case 2: {
      keySignature = 'F';
      const eAsc = (idx: number) => makeLessonNote(fAsc[idx], '8', 0.5, t);
      const qAsc = (idx: number) => makeLessonNote(fAsc[idx], 'q', 1, t);
      const eDesc = (idx: number) => makeLessonNote(fDesc[idx], '8', 0.5, t);
      const qDesc = (idx: number) => makeLessonNote(fDesc[idx], 'q', 1, t);
      for (let start = 5; start <= 12; start++) {
        rawBars.push(
          [0, 1, 2, 3, 4, 5, 6, 7].map((o) => eAsc(start + o)),
          [eAsc(start + 8), eAsc(start + 9), eAsc(start + 10), eAsc(start + 11), qAsc(start + 12), qr()]
        );
      }
      for (let start = 24; start >= 17; start--) {
        rawBars.push(
          [0, 1, 2, 3, 4, 5, 6, 7].map((o) => eDesc(start - o)),
          [eDesc(start - 8), eDesc(start - 9), eDesc(start - 10), eDesc(start - 11), qDesc(start - 12), qr()]
        );
      }
      break;
    }
    default: {
      keySignature = 'C';
      let s = seed >>> 0;
      const rand = () => {
        s = (s * 1664525 + 1013904223) >>> 0;
        return s / 4294967296;
      };
      const q = (idx: number) => makeLessonNote(sharpChr[idx], 'q', 1, t);
      const e = (idx: number) => makeLessonNote(sharpChr[idx], '8', 0.5, t);
      const w = (idx: number) => makeLessonNote(sharpChr[idx], 'w', 4, t);
      for (let m = 0; m < 7; m++) {
        const base = 5 + Math.floor(rand() * 10);
        const dir = rand() < 0.5 ? 1 : -1;
        rawBars.push([
          e(base),
          e(base + dir),
          e(base + 2 * dir),
          e(base + 3 * dir),
          q(base + 4 * dir),
          qr(),
        ]);
      }
      rawBars.push([w(12)]);
      break;
    }
  }

  const measures: GeneratedMeasure[] = rawBars.map((notes, index) => ({
    index,
    notes,
  }));

  const stepInfo = LESSONS[40].steps.find((s) => s.step === step) ?? LESSONS[40].steps[0];

  return {
    id: `lesson41-${instrumentId}-step${step}-${seed}`,
    title: `${stepInfo.label}: Estudos Cromáticos`,
    subtitle: stepInfo.focus,
    pedagogicalTip:
      'Mantenha a afinação uniforme em cada semitom e use as chaves auxiliares adequadas para passagens cromáticas rápidas e limpas.',
    module: 'scales',
    level: 'advanced',
    instrument,
    keySignature,
    timeSignature: '4/4',
    recommendedBpm: step === 1 ? 84 : 76,
    measures,
    totalBeats: measures.length * 4,
    tonicConcertMidi: (keySignature === 'F' ? fAsc[5].writtenMidi : sharpChr[0].writtenMidi) + t,
  };
}

function generateLesson42(
  instrumentId: InstrumentId,
  step: number,
  seed: number
): Exercise {
  const instrument = INSTRUMENTS[instrumentId];
  const t = instrument.transposeSemitones;
  const isBass = instrument.clef === 'bass';
  const clef = instrument.clef;

  const octShift = isBass ? -24 : 0;
  const octBase = isBass ? 2 : 4;
  const octHigh = isBass ? 3 : 5;
  const octTop = isBass ? 4 : 6;

  // Helper to build LessonNoteDef concisely
  const nd = (
    stepLetter: string,
    oct: number,
    writtenMidi: number,
    ptName: string,
    accidental?: '#' | 'b' | 'n'
  ): LessonNoteDef => ({
    vexKey: `${stepLetter}/${oct}`,
    writtenMidi: writtenMidi + octShift,
    ptName,
    accidental,
  });

  const N = {
    D4s: nd('d', octBase, 63, 'Ré#4', '#'),
    E4: nd('e', octBase, 64, 'Mi4'),
    F4: nd('f', octBase, 65, 'Fá4'),
    F4s: nd('f', octBase, 66, 'Fá#4', '#'),
    F4sk: nd('f', octBase, 66, 'Fá#4'), // in G
    G4: nd('g', octBase, 67, 'Sol4'),
    G4s: nd('g', octBase, 68, 'Sol#4', '#'),
    A4b: nd('a', octBase, 68, 'Láb4', 'b'),
    A4: nd('a', octBase, 69, 'Lá4'),
    A4s: nd('a', octBase, 70, 'Lá#4', '#'),
    B4b: nd('b', octBase, 70, 'Sib4', 'b'),
    B4bk: nd('b', octBase, 70, 'Sib4'), // in Bb
    B4: nd('b', octBase, 71, 'Si4'),
    B4n: nd('b', octBase, 71, 'Si♮4', 'n'),
    C5: nd('c', octHigh, 72, 'Dó5'),
    C5n: nd('c', octHigh, 72, 'Dó♮5', 'n'),
    C5s: nd('c', octHigh, 73, 'Dó#5', '#'),
    D5: nd('d', octHigh, 74, 'Ré5'),
    D5n: nd('d', octHigh, 74, 'Ré♮5', 'n'),
    D5s: nd('d', octHigh, 75, 'Ré#5', '#'),
    E5b: nd('e', octHigh, 75, 'Mib5', 'b'),
    E5bk: nd('e', octHigh, 75, 'Mib5'), // in Bb
    E5: nd('e', octHigh, 76, 'Mi5'),
    E5n: nd('e', octHigh, 76, 'Mi♮5', 'n'),
    F5: nd('f', octHigh, 77, 'Fá5'),
    F5n: nd('f', octHigh, 77, 'Fá♮5', 'n'),
    F5s: nd('f', octHigh, 78, 'Fá#5', '#'),
    F5sk: nd('f', octHigh, 78, 'Fá#5'), // in G
    G5: nd('g', octHigh, 79, 'Sol5'),
    G5s: nd('g', octHigh, 80, 'Sol#5', '#'),
    A5: nd('a', octHigh, 81, 'Lá5'),
    A5s: nd('a', octHigh, 82, 'Lá#5', '#'),
    B5b: nd('b', octHigh, 82, 'Sib5', 'b'),
    B5: nd('b', octHigh, 83, 'Si5'),
    B5n: nd('b', octHigh, 83, 'Si♮5', 'n'),
    C6: nd('c', octTop, 84, 'Dó6'),
  };

  const hd = (def: LessonNoteDef) => makeLessonNote(def, 'hd', 3, t);
  const h = (def: LessonNoteDef) => makeLessonNote(def, 'h', 2, t);
  const qd = (def: LessonNoteDef) => makeLessonNote(def, 'qd', 1.5, t);
  const q = (def: LessonNoteDef) => makeLessonNote(def, 'q', 1, t);
  const e = (def: LessonNoteDef) => makeLessonNote(def, '8', 0.5, t);
  const s16 = (def: LessonNoteDef) => makeLessonNote(def, '16', 0.25, t);
  const er = () => makeLessonRest(clef, '8', 0.5);

  let rawBars: GeneratedNote[][] = [];
  let keySignature: 'C' | 'G' | 'Bb' = 'C';
  let timeSignature: '6/8' | '4/4' | '3/4' = '6/8';

  switch (step) {
    case 1:
      keySignature = 'C';
      timeSignature = '6/8';
      rawBars = [
        [e(N.E4), e(N.F4), e(N.F4s), e(N.G4), e(N.G4s), e(N.A4)],
        [e(N.B4b), e(N.B4n), e(N.C5), e(N.C5s), e(N.D5), e(N.D5s)],
        [e(N.E5), e(N.F5s), e(N.E5), e(N.D5), e(N.C5), e(N.D5)],
        [e(N.A4), e(N.G4s), e(N.A4), e(N.F4), e(N.D4s), e(N.E4)],
        [e(N.F4), e(N.F4s), e(N.G4), e(N.B4b), e(N.A4), e(N.G4s)],
        [e(N.C5s), e(N.D5), e(N.D5s), e(N.E5), e(N.F5), e(N.F5s)],
        [e(N.G5), e(N.F5s), e(N.G5), e(N.E5), e(N.D5s), e(N.E5)],
        [e(N.C5), e(N.B4), e(N.C5), e(N.A4), e(N.G4s), e(N.A4)],
        [e(N.B4), e(N.C5s), e(N.D5), e(N.D5s), e(N.E5), e(N.F5)],
        [e(N.F5s), e(N.G5), e(N.G5s), e(N.A5), e(N.B5b), e(N.B5n)],
        [e(N.C6), e(N.B5), e(N.C6), e(N.A5), e(N.G5s), e(N.A5)],
        [e(N.F5), e(N.F5s), e(N.F5), e(N.E5), e(N.D5), e(N.E5)],
        [e(N.E5), e(N.D5s), e(N.E5), e(N.D5n), e(N.C5), e(N.D5)],
        [e(N.C5), e(N.B4), e(N.C5), e(N.B4n), e(N.A4s), e(N.B4)],
        [e(N.C5), e(N.B4), e(N.C5), e(N.A4), e(N.G4s), e(N.A4)],
        [e(N.G4), e(N.C5), e(N.E5), q(N.C6), er()],
      ];
      break;
    case 2:
      keySignature = 'G';
      timeSignature = '4/4';
      rawBars = [
        [e(N.G4), e(N.A4), e(N.B4), e(N.C5), s16(N.D5), s16(N.C5s), s16(N.C5n), s16(N.B4), s16(N.B4b), s16(N.A4), s16(N.A4b), s16(N.G4)],
        [e(N.F4sk), e(N.A4), e(N.D5), e(N.C5), s16(N.E5b), s16(N.D5), s16(N.C5s), s16(N.C5n), s16(N.B4), s16(N.B4b), s16(N.A4), s16(N.A4b)],
        [e(N.G4), e(N.B4), e(N.D5), e(N.G5), s16(N.G5), s16(N.F5sk), s16(N.F5n), s16(N.E5), s16(N.E5b), s16(N.D5), s16(N.C5s), s16(N.C5n)],
        [e(N.B4), e(N.D5), e(N.G5), e(N.B4), e(N.D5), e(N.G4), e(N.B4), er()],
        [e(N.D5), e(N.C5s), e(N.D5), e(N.D5s), s16(N.E5), s16(N.D5s), s16(N.E5), s16(N.F5sk), s16(N.G5), s16(N.G5s), s16(N.A5), s16(N.A5s)],
        [e(N.B4), e(N.C5), e(N.C5s), e(N.D5), s16(N.D5s), s16(N.E5), s16(N.F5sk), s16(N.G5), s16(N.G5s), s16(N.A5), s16(N.B5), s16(N.G5)],
        [e(N.E5), e(N.D5s), e(N.E5), e(N.F5sk), s16(N.G5), s16(N.F5sk), s16(N.G5), s16(N.G5s), s16(N.A5), s16(N.G5s), s16(N.A5), s16(N.B5)],
        [e(N.G5), e(N.D5), e(N.B4), e(N.G4), s16(N.A4), s16(N.B4), s16(N.C5), s16(N.D5), e(N.G5), er()],
      ];
      break;
    case 3:
      // Waltz (Bb Major, 3/4)
      keySignature = 'Bb';
      timeSignature = '3/4';
      rawBars = [
        [qd(N.D5), e(N.C5s), e(N.D5), e(N.D5s)],
        [qd(N.E5n), e(N.F5s), q(N.G5)],
        [qd(N.F5), e(N.D5), e(N.C5), e(N.B4bk)],
        [hd(N.F4)],
        [qd(N.G4), e(N.A4), e(N.B4n), e(N.C5)],
        [h(N.D5), q(N.G5)],
        [qd(N.F5), e(N.E5n), e(N.E5bk), e(N.D5)],
        [hd(N.C5)],
        [qd(N.D5), e(N.E5n), e(N.F5s), e(N.G5)],
        [h(N.A5), q(N.D5)],
        [qd(N.C5), e(N.C5s), q(N.D5)],
        [h(N.G5), q(N.D5)],
        [h(N.F5), q(N.B4bk)],
        [qd(N.E5n), e(N.D5), e(N.C5), e(N.B4n)],
        [hd(N.C5)],
        [qd(N.C5), e(N.C5s), e(N.D5), e(N.D5s)],
        [qd(N.E5n), e(N.F5), q(N.F5s)],
        [h(N.G5), q(N.D5)],
        [qd(N.F5), e(N.D5), e(N.C5), e(N.B4bk)],
        [hd(N.F4)],
        [qd(N.G4), e(N.A4), e(N.B4n), e(N.C5)],
        [h(N.D5), q(N.G5)],
        [qd(N.F5), e(N.E5n), e(N.E5bk), e(N.D5)],
        [hd(N.C5)],
        [qd(N.F4s), e(N.G4), e(N.G4s), e(N.A4)],
        [qd(N.B4bk), e(N.C5), e(N.C5s), e(N.D5)],
        [qd(N.C5), e(N.B4n), e(N.C5), e(N.D5)],
        [h(N.F5), q(N.D5)],
        [qd(N.C5), e(N.B4n), e(N.B4bk), e(N.A4)],
        [h(N.A4b), q(N.G4)],
        [qd(N.F4), e(N.G4), e(N.A4), e(N.B4bk)],
        [hd(N.F5)],
      ];
      break;
    default: {
      keySignature = 'C';
      timeSignature = '6/8';
      let s = seed >>> 0;
      const rand = () => {
        s = (s * 1664525 + 1013904223) >>> 0;
        return s / 4294967296;
      };
      const pool = [N.E4, N.F4, N.F4s, N.G4, N.G4s, N.A4, N.B4b, N.B4n, N.C5, N.C5s, N.D5];
      const p = () => pool[Math.floor(rand() * pool.length)];
      for (let m = 0; m < 7; m++) {
        rawBars.push([e(p()), e(p()), e(p()), e(p()), e(p()), e(p())]);
      }
      rawBars.push([hd(N.C5)]);
      break;
    }
  }

  const measures: GeneratedMeasure[] = rawBars.map((notes, index) => ({
    index,
    notes,
  }));

  const stepInfo = LESSONS[41].steps.find((s) => s.step === step) ?? LESSONS[41].steps[0];
  const beatsPerBar = timeSignature === '4/4' ? 4 : 3;

  return {
    id: `lesson42-${instrumentId}-step${step}-${seed}`,
    title: `${stepInfo.label}: Estudos Cromáticos (Parte 2)`,
    subtitle: stepInfo.focus,
    pedagogicalTip:
      'Mantenha os dedos relaxados e observe atentamente os bequadros e sustenidos nas bordaduras cromáticas.',
    module: 'scales',
    level: 'advanced',
    instrument,
    keySignature,
    timeSignature,
    recommendedBpm: timeSignature === '6/8' ? 84 : 76,
    measures,
    totalBeats: measures.length * beatsPerBar,
    tonicConcertMidi:
      (keySignature === 'G' ? N.G4.writtenMidi : keySignature === 'Bb' ? N.B4bk.writtenMidi : N.C5.writtenMidi) + t,
  };
}

function generateLesson43(
  instrumentId: InstrumentId,
  step: number,
  seed: number
): Exercise {
  const instrument = INSTRUMENTS[instrumentId];
  const t = instrument.transposeSemitones;
  const isBass = instrument.clef === 'bass';
  const clef = instrument.clef;

  const octShift = isBass ? -24 : 0;
  const octBase = isBass ? 2 : 4;
  const octHigh = isBass ? 3 : 5;

  // 0:D4, 1:Eb4(in Eb), 2:E4(in C/G), 3:F4(in C/Bb/Eb), 4:F#4(in G), 5:G4, 6:Ab4(in Eb),
  // 7:A4, 8:Bb4(in Bb/Eb), 9:B4(in C/G), 10:C5, 11:D5, 12:Eb5(in Bb/Eb), 13:E5(in C/G), 14:F5, 15:F#5(in G), 16:G5
  const notes: LessonNoteDef[] = [
    { vexKey: `d/${octBase}`, writtenMidi: 62 + octShift, ptName: 'Ré4' }, // 0
    { vexKey: `e/${octBase}`, writtenMidi: 63 + octShift, ptName: 'Mib4' }, // 1
    { vexKey: `e/${octBase}`, writtenMidi: 64 + octShift, ptName: 'Mi4' }, // 2
    { vexKey: `f/${octBase}`, writtenMidi: 65 + octShift, ptName: 'Fá4' }, // 3
    { vexKey: `f/${octBase}`, writtenMidi: 66 + octShift, ptName: 'Fá#4' }, // 4
    { vexKey: `g/${octBase}`, writtenMidi: 67 + octShift, ptName: 'Sol4' }, // 5
    { vexKey: `a/${octBase}`, writtenMidi: 68 + octShift, ptName: 'Láb4' }, // 6
    { vexKey: `a/${octBase}`, writtenMidi: 69 + octShift, ptName: 'Lá4' }, // 7
    { vexKey: `b/${octBase}`, writtenMidi: 70 + octShift, ptName: 'Sib4' }, // 8
    { vexKey: `b/${octBase}`, writtenMidi: 71 + octShift, ptName: 'Si4' }, // 9
    { vexKey: `c/${octHigh}`, writtenMidi: 72 + octShift, ptName: 'Dó5' }, // 10
    { vexKey: `d/${octHigh}`, writtenMidi: 74 + octShift, ptName: 'Ré5' }, // 11
    { vexKey: `e/${octHigh}`, writtenMidi: 75 + octShift, ptName: 'Mib5' }, // 12
    { vexKey: `e/${octHigh}`, writtenMidi: 76 + octShift, ptName: 'Mi5' }, // 13
    { vexKey: `f/${octHigh}`, writtenMidi: 77 + octShift, ptName: 'Fá5' }, // 14
    { vexKey: `f/${octHigh}`, writtenMidi: 78 + octShift, ptName: 'Fá#5' }, // 15
    { vexKey: `g/${octHigh}`, writtenMidi: 79 + octShift, ptName: 'Sol5' }, // 16
  ];

  const h = (idx: number, extra?: Partial<GeneratedNote>) => ({
    ...makeLessonNote(notes[idx], 'h', 2, t),
    ...extra,
  });
  const qd = (idx: number) => makeLessonNote(notes[idx], 'qd', 1.5, t);
  const q = (idx: number, extra?: Partial<GeneratedNote>) => ({
    ...makeLessonNote(notes[idx], 'q', 1, t),
    ...extra,
  });
  const e = (idx: number, extra?: Partial<GeneratedNote>) => ({
    ...makeLessonNote(notes[idx], '8', 0.5, t),
    ...extra,
  });
  const s16 = (idx: number, extra?: Partial<GeneratedNote>) => ({
    ...makeLessonNote(notes[idx], '16', 0.25, t),
    ...extra,
  });
  const trip = (a: number, b: number, c: number): GeneratedNote[] => [
    { ...makeLessonNote(notes[a], '8', 1 / 3, t), triplet: 'start' },
    { ...makeLessonNote(notes[b], '8', 1 / 3, t), triplet: 'mid' },
    { ...makeLessonNote(notes[c], '8', 1 / 3, t), triplet: 'end' },
  ];
  const qr = () => makeLessonRest(clef, 'q', 1);
  const er = () => makeLessonRest(clef, '8', 0.5);

  let rawBars: GeneratedNote[][] = [];
  let keySignature: 'C' | 'Bb' | 'Eb' | 'G' = 'C';

  switch (step) {
    case 1:
      keySignature = 'C';
      rawBars = [
        [q(10), ...trip(10, 10, 10), q(10), q(10)],
        [q(10), ...trip(10, 10, 10), q(10), q(10)],
        [q(10), ...trip(10, 10, 10), q(10), ...trip(10, 10, 10)],
        [q(10), q(10), q(10), qr()],
      ];
      break;
    case 2:
      keySignature = 'C';
      rawBars = [
        [q(10), ...trip(10, 11, 13), q(11), q(10)],
        [q(9), ...trip(9, 10, 11), q(10), q(11)],
        [q(13), ...trip(10, 11, 13), q(14), ...trip(13, 11, 10)],
        [q(11), q(9), q(10), qr()],
      ];
      break;
    case 3:
      keySignature = 'Bb';
      rawBars = [
        [q(8), ...trip(10, 11, 8), h(12)],
        [q(10), ...trip(8, 7, 5), h(3)],
        [q(5), ...trip(7, 8, 10), qd(11), e(12)],
        [e(11), e(10), e(8), e(7), q(5), q(3)],
        [q(8), ...trip(5, 7, 8), h(14)],
        [q(11), ...trip(12, 11, 10), h(8)],
        [q(10), ...trip(11, 10, 8), qd(7), e(8)],
        [e(5), e(7), e(5), e(3), q(8), qr()],
      ];
      break;
    case 4:
      keySignature = 'Eb';
      rawBars = [
        [e(1), e(3), e(5), e(6), e(8), e(10), e(11), e(12)],
        [...trip(16, 14, 12), ...trip(14, 12, 11), ...trip(12, 11, 10), ...trip(11, 10, 8)],
        [e(1), e(3), e(5), e(6), e(8), e(10), e(11), e(12)],
        [...trip(12, 11, 10), ...trip(11, 10, 8), ...trip(10, 8, 6), ...trip(8, 6, 5)],
        [e(3), e(5), e(6), e(8), e(10), e(11), e(12), e(14)],
        [...trip(16, 14, 12), ...trip(14, 12, 11), ...trip(12, 11, 10), ...trip(11, 10, 8)],
        [e(6), e(8), e(10), e(11), s16(12), s16(11), s16(10), s16(8), s16(6), s16(5), s16(3), s16(1)],
        [...trip(3, 1, 0), ...trip(1, 5, 8), q(1), qr()],
      ];
      break;
    case 5:
      // Scenes that are Brightest (Wallace, G Major, 4/4)
      keySignature = 'G';
      rawBars = [
        [h(11), q(9), q(7)],
        [h(11), q(5), ...trip(2, 4, 5)],
        [h(9, { slurStart: true }), q(9, { slurEnd: true }), ...trip(2, 4, 5)],
        [h(7), q(7), qr()],
        [h(11), q(9), q(7)],
        [h(11, { slurStart: true }), q(11, { slurEnd: true }), ...trip(2, 4, 5)],
        [h(9, { slurStart: true }), q(9, { slurEnd: true }), ...trip(2, 4, 5)],
        [h(5, { slurStart: true }), e(5, { slurEnd: true }), er(), e(9)],
        [qd(10), e(11), q(13), q(13)],
        [h(11, { slurStart: true }), q(11, { slurEnd: true }), qr()],
        [qd(11), e(10), q(9), q(7)],
        [h(10, { slurStart: true }), e(10, { slurEnd: true }), er(), e(7)],
        [h(9, { slurStart: true }), q(9, { slurEnd: true }), q(11)],
        [h(5), q(2), ...trip(2, 4, 5)],
        [h(7, { slurStart: true }), q(7, { slurEnd: true }), ...trip(4, 5, 7)],
        [h(9, { slurStart: true }), e(9, { slurEnd: true }), er(), e(9)],
        [h(11, { slurStart: true }), q(11, { slurEnd: true }), q(13)],
        [h(9, { slurStart: true }), q(9, { slurEnd: true }), ...trip(2, 4, 5)],
        [h(7), qd(15), e(11)],
        [h(5, { slurStart: true }), q(5, { slurEnd: true }), qr()],
      ];
      break;
    default: {
      keySignature = 'C';
      let s = seed >>> 0;
      const rand = () => {
        s = (s * 1664525 + 1013904223) >>> 0;
        return s / 4294967296;
      };
      const pickPool = [2, 3, 5, 7, 9, 10, 11, 13];
      const p = () => pickPool[Math.floor(rand() * pickPool.length)];
      for (let m = 0; m < 7; m++) {
        if (rand() < 0.5) {
          rawBars.push([q(p()), ...trip(p(), p(), p()), q(p()), q(p())]);
        } else {
          rawBars.push([...trip(p(), p(), p()), q(p()), ...trip(p(), p(), p()), q(p())]);
        }
      }
      rawBars.push([h(10), qr(), qr()]);
      break;
    }
  }

  const measures: GeneratedMeasure[] = rawBars.map((notes, index) => ({
    index,
    notes,
  }));

  const stepInfo = LESSONS[42].steps.find((s) => s.step === step) ?? LESSONS[42].steps[0];

  return {
    id: `lesson43-${instrumentId}-step${step}-${seed}`,
    title: `${stepInfo.label}: Tercinas`,
    subtitle: stepInfo.focus,
    pedagogicalTip:
      'Toque as três notas da tercina com duração perfeitamente igual (1/3 de tempo cada), sem apressar as duas primeiras.',
    module: 'rhythm',
    level: 'advanced',
    instrument,
    keySignature,
    timeSignature: '4/4',
    recommendedBpm: 76,
    measures,
    totalBeats: measures.length * 4,
    tonicConcertMidi:
      (keySignature === 'Bb'
        ? notes[8].writtenMidi
        : keySignature === 'Eb'
          ? notes[1].writtenMidi
          : keySignature === 'G'
            ? notes[5].writtenMidi
            : notes[10].writtenMidi) + t,
  };
}

function generateLesson44(
  instrumentId: InstrumentId,
  step: number,
  seed: number
): Exercise {
  const instrument = INSTRUMENTS[instrumentId];
  const t = instrument.transposeSemitones;
  const isBass = instrument.clef === 'bass';

  const octShift = isBass ? -24 : 0;
  const octLow = isBass ? 1 : 3;
  const octBase = isBass ? 2 : 4;
  const octHigh = isBass ? 3 : 5;

  const nd = (
    stepLetter: string,
    oct: number,
    writtenMidi: number,
    ptName: string,
    accidental?: '#' | 'b' | 'n'
  ): LessonNoteDef => ({
    vexKey: `${stepLetter}/${oct}`,
    writtenMidi: writtenMidi + octShift,
    ptName,
    accidental,
  });

  const h = (def: LessonNoteDef) => makeLessonNote(def, 'h', 2, t);
  const w = (def: LessonNoteDef) => makeLessonNote(def, 'w', 4, t);

  const C4 = nd('c', octBase, 60, 'Dó4');
  const D4 = nd('d', octBase, 62, 'Ré4');
  const E4b = nd('e', octBase, 63, 'Mib4');
  const E4 = nd('e', octBase, 64, 'Mi4');
  const F4 = nd('f', octBase, 65, 'Fá4');
  const F4s = nd('f', octBase, 66, 'Fá#4');
  const F4sa = nd('f', octBase, 66, 'Fá#4', '#');
  const G4 = nd('g', octBase, 67, 'Sol4');
  const G4s = nd('g', octBase, 68, 'Sol#4', '#');
  const A4b = nd('a', octBase, 68, 'Láb4');
  const A4 = nd('a', octBase, 69, 'Lá4');
  const A4s = nd('a', octBase, 70, 'Lá#4', '#');
  const A4n = nd('a', octBase, 69, 'Lá♮4', 'n');
  const B3 = nd('b', octLow, 59, 'Si3');
  const C4s = nd('c', octBase, 61, 'Dó#4');
  const G4n = nd('g', octBase, 67, 'Sol♮4', 'n');
  const B4b = nd('b', octBase, 70, 'Sib4');
  const B4 = nd('b', octBase, 71, 'Si4');
  const B4n = nd('b', octBase, 71, 'Si♮4', 'n');
  const C5 = nd('c', octHigh, 72, 'Dó5');
  const C5n = nd('c', octHigh, 72, 'Dó♮5', 'n');
  const C5s = nd('c', octHigh, 73, 'Dó#5');
  const C5sa = nd('c', octHigh, 73, 'Dó#5', '#');
  const D5 = nd('d', octHigh, 74, 'Ré5');
  const D5n = nd('d', octHigh, 74, 'Ré♮5', 'n');
  const D5s = nd('d', octHigh, 75, 'Ré#5', '#');
  const E5b = nd('e', octHigh, 75, 'Mib5');
  const E5 = nd('e', octHigh, 76, 'Mi5');
  const E5n = nd('e', octHigh, 76, 'Mi♮5', 'n');
  const F5 = nd('f', octHigh, 77, 'Fá5');
  const F5n = nd('f', octHigh, 77, 'Fá♮5', 'n');
  const F5s = nd('f', octHigh, 78, 'Fá#5');
  const F5sa = nd('f', octHigh, 78, 'Fá#5', '#');
  const G5 = nd('g', octHigh, 79, 'Sol5');
  const G5n = nd('g', octHigh, 79, 'Sol♮5', 'n');
  const G5s = nd('g', octHigh, 80, 'Sol#5', '#');
  const A5 = nd('a', octHigh, 81, 'Lá5');
  const B5b = nd('b', octHigh, 82, 'Sib5');

  let rawBars: GeneratedNote[][] = [];
  let keySignature: 'C' | 'G' | 'D' | 'Bb' | 'Eb' | 'F' = 'C';

  switch (step) {
    case 1:
      keySignature = 'C';
      rawBars = [
        [h(C4), h(D4)],
        [h(E4), h(F4)],
        [h(G4), h(A4)],
        [h(B4), h(C5)],
        [h(B4), h(A4)],
        [h(G4), h(F4)],
        [h(E4), h(D4)],
        [w(C4)],
      ];
      break;
    case 2:
      // 4 Major Scales: G, D, Bb, Eb (displayed with explicit accidentals in C or G? Using C with explicit accidentals makes all 4 scales crystal clear in one exercise!)
      keySignature = 'C';
      rawBars = [
        // G Major
        [h(G4), h(A4)], [h(B4), h(C5)], [h(D5), h(E5)], [h(F5sa), h(G5)],
        // D Major
        [h(D4), h(E4)], [h(F4sa), h(G4)], [h(A4), h(B4)], [h(C5sa), h(D5)],
        // Bb Major
        [h(nd('b', octBase, 70, 'Sib4', 'b')), h(C5)],
        [h(D5), h(nd('e', octHigh, 75, 'Mib5', 'b'))],
        [h(F5), h(G5)],
        [h(A5), h(nd('b', octHigh, 82, 'Sib5', 'b'))],
        // Eb Major
        [h(nd('e', octBase, 63, 'Mib4', 'b')), h(F4)],
        [h(G4), h(nd('a', octBase, 68, 'Láb4', 'b'))],
        [h(nd('b', octBase, 70, 'Sib4', 'b')), h(C5)],
        [h(D5), h(nd('e', octHigh, 75, 'Mib5', 'b'))],
      ];
      break;
    case 3:
      // Example: A minor (melodic)
      keySignature = 'C';
      rawBars = [
        [h(A4), h(B4)],
        [h(C5), h(D5)],
        [h(E5), h(F5sa)],
        [h(G5s), h(A5)],
        [h(G5n), h(F5n)],
        [h(E5), h(D5)],
        [h(C5), h(B4)],
        [w(A4)],
      ];
      break;
    case 4:
      // 4 Melodic Minor Scales: Em, Gm, Dm, Bm
      keySignature = 'C';
      rawBars = [
        // E minor melodic
        [h(E4), h(F4sa)], [h(G4), h(A4)], [h(B4), h(C5sa)], [h(D5s), h(E5)],
        [h(D5n), h(C5n)], [h(B4), h(A4)], [h(G4), h(F4sa)], [w(E4)],
        // G minor melodic
        [h(G4), h(A4)], [h(nd('b', octBase, 70, 'Sib4', 'b')), h(C5)], [h(D5), h(E5n)], [h(F5sa), h(G5)],
        [h(F5n), h(nd('e', octHigh, 75, 'Mib5', 'b'))], [h(D5), h(C5)], [h(nd('b', octBase, 70, 'Sib4', 'b')), h(A4)], [w(G4)],
        // D minor melodic
        [h(D4), h(E4)], [h(F4), h(G4)], [h(A4), h(B4n)], [h(C5sa), h(D5)],
        [h(C5n), h(nd('b', octBase, 70, 'Sib4', 'b'))], [h(A4), h(G4)], [h(F4), h(E4)], [w(D4)],
        // B minor melodic
        [h(B3), h(nd('c', octBase, 61, 'Dó#4', '#'))], [h(D4), h(E4)], [h(F4sa), h(G4s)], [h(A4s), h(B4)],
        [h(A4n), h(G4n)], [h(F4sa), h(E4)], [h(D4), h(nd('c', octBase, 61, 'Dó#4', '#'))], [w(B3)],
      ];
      break;
    default: {
      keySignature = 'C';
      let s = seed >>> 0;
      const rand = () => {
        s = (s * 1664525 + 1013904223) >>> 0;
        return s / 4294967296;
      };
      const isMinor = rand() < 0.5;
      const scale = isMinor
        ? [A4, B4, C5, D5, E5, F5sa, G5s, A5, G5n, F5n, E5, D5, C5, B4]
        : [C4, D4, E4, F4, G4, A4, B4, C5, B4, A4, G4, F4, E4, D4];
      for (let i = 0; i < scale.length; i += 2) {
        rawBars.push([h(scale[i]), h(scale[i + 1])]);
      }
      rawBars.push([w(isMinor ? A4 : C4)]);
      break;
    }
  }

  // Silence unused-helper lint warnings if any
  void [E4b, F4s, A4b, C4s, B4b, C5s, E5b, F5s, B5b];

  const measures: GeneratedMeasure[] = rawBars.map((notes, index) => ({
    index,
    notes,
  }));

  const stepInfo = LESSONS[43].steps.find((s) => s.step === step) ?? LESSONS[43].steps[0];

  return {
    id: `lesson44-${instrumentId}-step${step}-${seed}`,
    title: `${stepInfo.label}: Escalas Maiores e Menores`,
    subtitle: stepInfo.focus,
    pedagogicalTip:
      'Na escala maior, os semitons ficam entre os graus 3–4 e 7–8. Na menor melódica, o 6º e o 7º graus sobem meio tom na subida e voltam à forma natural na descida.',
    module: 'scales',
    level: 'advanced',
    instrument,
    keySignature,
    timeSignature: '4/4',
    recommendedBpm: 76,
    measures,
    totalBeats: measures.length * 4,
    tonicConcertMidi: (step >= 3 ? A4.writtenMidi : C4.writtenMidi) + t,
  };
}

function generateMajorScalesRef(
  instrumentId: InstrumentId,
  step: number,
  seed: number
): Exercise {
  const instrument = INSTRUMENTS[instrumentId];
  const t = instrument.transposeSemitones;
  const octShift = instrument.clef === 'bass' ? -24 : 0;

  const LETTERS = ['c', 'd', 'e', 'f', 'g', 'a', 'b'] as const;
  const PT_NAMES = ['Dó', 'Ré', 'Mi', 'Fá', 'Sol', 'Lá', 'Si'] as const;
  const NATURAL_PC = [0, 2, 4, 5, 7, 9, 11];
  const MAJOR_STEPS = [0, 2, 4, 5, 7, 9, 11];

  interface ScaleSpec {
    key: KeySignatureId;
    startLetterIdx: number;
    startOctave: number;
    rootMidi: number;
    octaves: 1 | 2;
    accSymbol: string;
  }

  const SPECS: ScaleSpec[] = [
    { key: 'C', startLetterIdx: 0, startOctave: 4, rootMidi: 60, octaves: 2, accSymbol: '' },
    { key: 'F', startLetterIdx: 3, startOctave: 4, rootMidi: 65, octaves: 2, accSymbol: 'b' },
    { key: 'Bb', startLetterIdx: 6, startOctave: 3, rootMidi: 58, octaves: 2, accSymbol: 'b' },
    { key: 'Eb', startLetterIdx: 2, startOctave: 4, rootMidi: 63, octaves: 2, accSymbol: 'b' },
    { key: 'Ab', startLetterIdx: 5, startOctave: 4, rootMidi: 68, octaves: 1, accSymbol: 'b' },
    { key: 'Db', startLetterIdx: 1, startOctave: 4, rootMidi: 61, octaves: 2, accSymbol: 'b' },
    { key: 'Gb', startLetterIdx: 4, startOctave: 4, rootMidi: 66, octaves: 1, accSymbol: 'b' },
    { key: 'G', startLetterIdx: 4, startOctave: 4, rootMidi: 67, octaves: 1, accSymbol: '#' },
    { key: 'D', startLetterIdx: 1, startOctave: 4, rootMidi: 62, octaves: 2, accSymbol: '#' },
    { key: 'A', startLetterIdx: 5, startOctave: 4, rootMidi: 69, octaves: 1, accSymbol: '#' },
    { key: 'E', startLetterIdx: 2, startOctave: 4, rootMidi: 64, octaves: 2, accSymbol: '#' },
    { key: 'B', startLetterIdx: 6, startOctave: 3, rootMidi: 59, octaves: 2, accSymbol: '#' },
  ];

  const spec = SPECS[Math.max(0, Math.min(SPECS.length - 1, step - 1))];
  const bassOctOffset = instrument.clef === 'bass' ? -2 : 0;

  const deg = (degree: number): LessonNoteDef => {
    const totalSteps = spec.startLetterIdx + degree;
    const letterIdx = totalSteps % 7;
    const oct = spec.startOctave + Math.floor(totalSteps / 7) + bassOctOffset;
    const midi = spec.rootMidi + Math.floor(degree / 7) * 12 + MAJOR_STEPS[degree % 7] + octShift;
    const pc = ((midi % 12) + 12) % 12;
    const nat = NATURAL_PC[letterIdx];
    const diff = (pc - nat + 12) % 12;
    const suffix = diff === 1 ? '#' : diff === 11 ? 'b' : '';
    return {
      vexKey: `${LETTERS[letterIdx]}/${oct}`,
      writtenMidi: midi,
      ptName: `${PT_NAMES[letterIdx]}${suffix}${oct}`,
    };
  };

  const w = (d: number) => makeLessonNote(deg(d), 'w', 4, t);
  const q = (d: number) => makeLessonNote(deg(d), 'q', 1, t);
  const e = (d: number) => makeLessonNote(deg(d), '8', 0.5, t);

  const rawBars: GeneratedNote[][] =
    spec.octaves === 2
      ? [
        [q(0), e(1), e(2), e(3), e(4), e(5), e(6)],
        [q(7), e(8), e(9), e(10), e(11), e(12), e(13)],
        [q(14), e(13), e(12), e(11), e(10), e(9), e(8)],
        [q(7), e(6), e(5), e(4), e(3), e(2), e(1)],
        [w(0)],
      ]
      : [
        [q(0), e(1), e(2), e(3), e(4), e(5), e(6)],
        [q(7), e(6), e(5), e(4), e(3), e(2), e(1)],
        [w(0)],
      ];

  const measures: GeneratedMeasure[] = rawBars.map((notes, index) => ({
    index,
    notes,
  }));

  const stepInfo = LESSONS[44].steps.find((s) => s.step === step) ?? LESSONS[44].steps[0];

  return {
    id: `majorScalesRef-${instrumentId}-step${step}-${seed}`,
    title: `${stepInfo.label}: Escalas Maiores de Referência`,
    subtitle: stepInfo.focus,
    pedagogicalTip:
      'Memorize a armadura de clave e pratique cada escala maior ligada e articulada em andamento constante.',
    module: 'scales',
    level: 'advanced',
    instrument,
    keySignature: spec.key,
    timeSignature: '4/4',
    recommendedBpm: 76,
    measures,
    totalBeats: measures.length * 4,
    tonicConcertMidi: deg(0).writtenMidi + t,
  };
}

function generateMinorScalesRef(
  instrumentId: InstrumentId,
  step: number,
  seed: number
): Exercise {
  const instrument = INSTRUMENTS[instrumentId];
  const t = instrument.transposeSemitones;
  const octShift = instrument.clef === 'bass' ? -24 : 0;
  const bassOctOffset = instrument.clef === 'bass' ? -2 : 0;

  const LETTERS = ['c', 'd', 'e', 'f', 'g', 'a', 'b'] as const;
  const PT_NAMES = ['Dó', 'Ré', 'Mi', 'Fá', 'Sol', 'Lá', 'Si'] as const;
  const NATURAL_PC = [0, 2, 4, 5, 7, 9, 11];
  const MELODIC_ASC = [0, 2, 3, 5, 7, 9, 11];
  const NATURAL_DESC = [0, 2, 3, 5, 7, 8, 10];

  const KEY_SIG_OFFSETS: Record<string, number[]> = {
    C: [0, 0, 0, 0, 0, 0, 0],
    F: [0, 0, 0, 0, 0, 0, -1],
    Bb: [0, 0, -1, 0, 0, 0, -1],
    Eb: [0, 0, -1, 0, 0, -1, -1],
    Ab: [0, -1, -1, 0, 0, -1, -1],
    Db: [0, -1, -1, 0, -1, -1, -1],
    G: [0, 0, 0, 1, 0, 0, 0],
    D: [1, 0, 0, 1, 0, 0, 0],
    A: [1, 0, 0, 1, 1, 0, 0],
    E: [1, 1, 0, 1, 1, 0, 0],
  };

  if (step === 11) {
    // 2-octave Chromatic scale in 3/4 (16th notes)
    const nd = (l: string, o: number, m: number, pt: string, acc?: '#' | 'b' | 'n'): LessonNoteDef => ({
      vexKey: `${l}/${o}`,
      writtenMidi: m + octShift,
      ptName: pt,
      accidental: acc,
    });
    const o4 = 4 + bassOctOffset;
    const o5 = 5 + bassOctOffset;
    const o6 = 6 + bassOctOffset;
    const asc = [
      nd('c', o4, 60, 'Dó4'), nd('c', o4, 61, 'Dó#4', '#'), nd('d', o4, 62, 'Ré4'), nd('d', o4, 63, 'Ré#4', '#'),
      nd('e', o4, 64, 'Mi4'), nd('f', o4, 65, 'Fá4'), nd('f', o4, 66, 'Fá#4', '#'), nd('g', o4, 67, 'Sol4'),
      nd('g', o4, 68, 'Sol#4', '#'), nd('a', o4, 69, 'Lá4'), nd('b', o4, 70, 'Sib4', 'b'), nd('b', o4, 71, 'Si♮4', 'n'),
      nd('c', o5, 72, 'Dó5'), nd('c', o5, 73, 'Dó#5', '#'), nd('d', o5, 74, 'Ré5'), nd('d', o5, 75, 'Ré#5', '#'),
      nd('e', o5, 76, 'Mi5'), nd('f', o5, 77, 'Fá5'), nd('f', o5, 78, 'Fá#5', '#'), nd('g', o5, 79, 'Sol5'),
      nd('g', o5, 80, 'Sol#5', '#'), nd('a', o5, 81, 'Lá5'), nd('b', o5, 82, 'Sib5', 'b'), nd('b', o5, 83, 'Si♮5', 'n'),
    ];
    const desc = [
      nd('c', o6, 84, 'Dó6'), nd('b', o5, 83, 'Si5'), nd('b', o5, 82, 'Sib5', 'b'), nd('a', o5, 81, 'Lá5'),
      nd('a', o5, 80, 'Láb5', 'b'), nd('g', o5, 79, 'Sol5'), nd('f', o5, 78, 'Fá#5', '#'), nd('f', o5, 77, 'Fá♮5', 'n'),
      nd('e', o5, 76, 'Mi5'), nd('e', o5, 75, 'Mib5', 'b'), nd('d', o5, 74, 'Ré5'), nd('d', o5, 73, 'Réb5', 'b'),
      nd('c', o5, 72, 'Dó5'), nd('b', o4, 71, 'Si4'), nd('b', o4, 70, 'Sib4', 'b'), nd('a', o4, 69, 'Lá4'),
      nd('a', o4, 68, 'Láb4', 'b'), nd('g', o4, 67, 'Sol4'), nd('f', o4, 66, 'Fá#4', '#'), nd('f', o4, 65, 'Fá♮4', 'n'),
      nd('e', o4, 64, 'Mi4'), nd('e', o4, 63, 'Mib4', 'b'), nd('d', o4, 62, 'Ré4'), nd('d', o4, 61, 'Réb4', 'b'),
    ];
    const s16 = (d: LessonNoteDef) => makeLessonNote(d, '16', 0.25, t);
    const hd = (d: LessonNoteDef) => makeLessonNote(d, 'hd', 3, t);
    const measures: GeneratedMeasure[] = [
      { index: 0, notes: asc.slice(0, 12).map(s16) },
      { index: 1, notes: asc.slice(12, 24).map(s16) },
      { index: 2, notes: desc.slice(0, 12).map(s16) },
      { index: 3, notes: desc.slice(12, 24).map(s16) },
      { index: 4, notes: [hd(asc[0])] },
    ];
    const stepInfo = LESSONS[45].steps[10];
    return {
      id: `minorScalesRef-${instrumentId}-step${step}-${seed}`,
      title: `${stepInfo.label}: Escala Cromática`,
      subtitle: stepInfo.focus,
      pedagogicalTip:
        'Pratique a escala cromática de 2 oitavas lentamente em semicolcheias, mantendo a regularidade rítmica em grupos de 4.',
      module: 'scales',
      level: 'advanced',
      instrument,
      keySignature: 'C',
      timeSignature: '3/4',
      recommendedBpm: 60,
      measures,
      totalBeats: measures.length * 3,
      tonicConcertMidi: asc[0].writtenMidi + t,
    };
  }

  interface MinorSpec {
    keySig: KeySignatureId;
    startLetterIdx: number;
    startOctave: number;
    rootMidi: number;
    octaves: 1 | 2;
  }

  const SPECS: MinorSpec[] = [
    { keySig: 'C', startLetterIdx: 5, startOctave: 4, rootMidi: 69, octaves: 1 }, // Am
    { keySig: 'F', startLetterIdx: 1, startOctave: 4, rootMidi: 62, octaves: 2 }, // Dm
    { keySig: 'Bb', startLetterIdx: 4, startOctave: 4, rootMidi: 67, octaves: 1 }, // Gm
    { keySig: 'Eb', startLetterIdx: 0, startOctave: 4, rootMidi: 60, octaves: 2 }, // Cm
    { keySig: 'Ab', startLetterIdx: 3, startOctave: 4, rootMidi: 65, octaves: 2 }, // Fm
    { keySig: 'Db', startLetterIdx: 6, startOctave: 3, rootMidi: 58, octaves: 2 }, // Bbm
    { keySig: 'G', startLetterIdx: 2, startOctave: 4, rootMidi: 64, octaves: 2 }, // Em
    { keySig: 'D', startLetterIdx: 6, startOctave: 3, rootMidi: 59, octaves: 2 }, // Bm
    { keySig: 'A', startLetterIdx: 3, startOctave: 4, rootMidi: 66, octaves: 1 }, // F#m
    { keySig: 'E', startLetterIdx: 0, startOctave: 4, rootMidi: 61, octaves: 2 }, // C#m
  ];

  const spec = SPECS[Math.max(0, Math.min(SPECS.length - 1, step - 1))];
  const sigOffsets = KEY_SIG_OFFSETS[spec.keySig];

  const makeDeg = (degree: number, ascending: boolean, barState: Map<string, number>): LessonNoteDef => {
    const intervals = ascending ? MELODIC_ASC : NATURAL_DESC;
    const totalSteps = spec.startLetterIdx + degree;
    const letterIdx = totalSteps % 7;
    const oct = spec.startOctave + Math.floor(totalSteps / 7) + bassOctOffset;
    const midi = spec.rootMidi + Math.floor(degree / 7) * 12 + intervals[degree % 7] + octShift;
    const pc = ((midi % 12) + 12) % 12;
    const nat = NATURAL_PC[letterIdx];
    let offset = pc - nat;
    if (offset > 6) offset -= 12;
    if (offset < -6) offset += 12;

    const stateKey = `${letterIdx}/${oct}`;
    const currentOffset = barState.get(stateKey) ?? sigOffsets[letterIdx];
    let acc: '#' | 'b' | 'n' | undefined;
    if (offset !== currentOffset) {
      acc = offset === 1 ? '#' : offset === -1 ? 'b' : 'n';
      barState.set(stateKey, offset);
    }

    const sym = offset === 1 ? '#' : offset === -1 ? 'b' : '';
    return {
      vexKey: `${LETTERS[letterIdx]}/${oct}`,
      writtenMidi: midi,
      ptName: `${PT_NAMES[letterIdx]}${sym}${oct}`,
      accidental: acc,
    };
  };

  const buildBar = (items: { d: number; asc: boolean; dur: 'w' | 'q' | '8'; beats: number }[]): GeneratedNote[] => {
    const barState = new Map<string, number>();
    return items.map((it) => makeLessonNote(makeDeg(it.d, it.asc, barState), it.dur, it.beats, t));
  };

  const rawBars: GeneratedNote[][] =
    spec.octaves === 2
      ? [
        buildBar([
          { d: 0, asc: true, dur: 'q', beats: 1 },
          ...[1, 2, 3, 4, 5, 6].map((d) => ({ d, asc: true, dur: '8' as const, beats: 0.5 })),
        ]),
        buildBar([
          { d: 7, asc: true, dur: 'q', beats: 1 },
          ...[8, 9, 10, 11, 12, 13].map((d) => ({ d, asc: true, dur: '8' as const, beats: 0.5 })),
        ]),
        buildBar([
          { d: 14, asc: false, dur: 'q', beats: 1 },
          ...[13, 12, 11, 10, 9, 8].map((d) => ({ d, asc: false, dur: '8' as const, beats: 0.5 })),
        ]),
        buildBar([
          { d: 7, asc: false, dur: 'q', beats: 1 },
          ...[6, 5, 4, 3, 2, 1].map((d) => ({ d, asc: false, dur: '8' as const, beats: 0.5 })),
        ]),
        buildBar([{ d: 0, asc: false, dur: 'w', beats: 4 }]),
      ]
      : [
        buildBar([
          { d: 0, asc: true, dur: 'q', beats: 1 },
          ...[1, 2, 3, 4, 5, 6].map((d) => ({ d, asc: true, dur: '8' as const, beats: 0.5 })),
        ]),
        buildBar([
          { d: 7, asc: false, dur: 'q', beats: 1 },
          ...[6, 5, 4, 3, 2, 1].map((d) => ({ d, asc: false, dur: '8' as const, beats: 0.5 })),
        ]),
        buildBar([{ d: 0, asc: false, dur: 'w', beats: 4 }]),
      ];

  const measures: GeneratedMeasure[] = rawBars.map((notes, index) => ({
    index,
    notes,
  }));

  const stepInfo = LESSONS[45].steps.find((s) => s.step === step) ?? LESSONS[45].steps[0];

  return {
    id: `minorScalesRef-${instrumentId}-step${step}-${seed}`,
    title: `${stepInfo.label}: Escalas Menores Melódicas`,
    subtitle: stepInfo.focus,
    pedagogicalTip:
      'Na escala menor melódica, eleve o 6º e o 7º graus na subida e retorne à forma natural na descida, seguindo a armadura relativa.',
    module: 'scales',
    level: 'advanced',
    instrument,
    keySignature: spec.keySig,
    timeSignature: '4/4',
    recommendedBpm: 76,
    measures,
    totalBeats: measures.length * 4,
    tonicConcertMidi: spec.rootMidi + octShift + t,
  };
}

function generateChordStudies(
  instrumentId: InstrumentId,
  step: number,
  seed: number
): Exercise {
  const instrument = INSTRUMENTS[instrumentId];
  const t = instrument.transposeSemitones;
  const octShift = instrument.clef === 'bass' ? -24 : 0;
  const bassOctOffset = instrument.clef === 'bass' ? -2 : 0;

  const LETTERS = ['c', 'd', 'e', 'f', 'g', 'a', 'b'] as const;
  const PT_NAMES = ['Dó', 'Ré', 'Mi', 'Fá', 'Sol', 'Lá', 'Si'] as const;
  const NATURAL_PC = [0, 2, 4, 5, 7, 9, 11];

  interface ChordSpec {
    // Triad intervals in semitones & diatonic letter offsets: [root, 3rd, 5th, b7]
    rootLetterIdx: number;
    rootOct: number;
    rootMidi: number;
    preferFlats: boolean;
  }

  const FLATS_CYCLE: ChordSpec[] = [
    { rootLetterIdx: 0, rootOct: 4, rootMidi: 60, preferFlats: true }, // C
    { rootLetterIdx: 3, rootOct: 4, rootMidi: 65, preferFlats: true }, // F
    { rootLetterIdx: 6, rootOct: 3, rootMidi: 58, preferFlats: true }, // Bb
    { rootLetterIdx: 2, rootOct: 4, rootMidi: 63, preferFlats: true }, // Eb
    { rootLetterIdx: 5, rootOct: 4, rootMidi: 68, preferFlats: true }, // Ab
    { rootLetterIdx: 1, rootOct: 4, rootMidi: 61, preferFlats: true }, // Db
  ];

  const SHARPS_CYCLE: ChordSpec[] = [
    { rootLetterIdx: 3, rootOct: 4, rootMidi: 66, preferFlats: false }, // F#
    { rootLetterIdx: 6, rootOct: 3, rootMidi: 59, preferFlats: false }, // B
    { rootLetterIdx: 2, rootOct: 4, rootMidi: 64, preferFlats: false }, // E
    { rootLetterIdx: 5, rootOct: 3, rootMidi: 57, preferFlats: false }, // A
    { rootLetterIdx: 1, rootOct: 4, rootMidi: 62, preferFlats: false }, // D
    { rootLetterIdx: 4, rootOct: 4, rootMidi: 67, preferFlats: false }, // G
    { rootLetterIdx: 0, rootOct: 4, rootMidi: 60, preferFlats: false }, // C
  ];

  const makeChordTone = (
    spec: ChordSpec,
    degStep: number,
    semis: number,
    octPlus: number,
    barState: Map<string, number>
  ): LessonNoteDef => {
    const totalSteps = spec.rootLetterIdx + degStep;
    const letterIdx = totalSteps % 7;
    const oct = spec.rootOct + Math.floor(totalSteps / 7) + octPlus + bassOctOffset;
    const midi = spec.rootMidi + semis + octPlus * 12 + octShift;
    const pc = ((midi % 12) + 12) % 12;
    const nat = NATURAL_PC[letterIdx];
    let offset = pc - nat;
    if (offset > 6) offset -= 12;
    if (offset < -6) offset += 12;

    const stateKey = `${letterIdx}/${oct}`;
    const current = barState.get(stateKey) ?? 0;
    let acc: '#' | 'b' | 'n' | undefined;
    if (offset !== current) {
      acc = offset === 1 ? '#' : offset === -1 ? 'b' : 'n';
      barState.set(stateKey, offset);
    }
    const sym = offset === 1 ? '#' : offset === -1 ? 'b' : '';
    return {
      vexKey: `${LETTERS[letterIdx]}/${oct}`,
      writtenMidi: midi,
      ptName: `${PT_NAMES[letterIdx]}${sym}${oct}`,
      accidental: acc,
    };
  };

  const buildPair = (spec: ChordSpec): GeneratedNote[][] => {
    const bar1State = new Map<string, number>();
    const ascDefs = [
      // Beat 1: 1, 3, 5, 8
      [0, 0, 0], [2, 4, 0], [4, 7, 0], [0, 0, 1],
      // Beat 2: 3, 5, 8, 10
      [2, 4, 0], [4, 7, 0], [0, 0, 1], [2, 4, 1],
      // Beat 3: 5, 8, 10, 12
      [4, 7, 0], [0, 0, 1], [2, 4, 1], [4, 7, 1],
      // Beat 4: 8, 10, 12, 15
      [0, 0, 1], [2, 4, 1], [4, 7, 1], [0, 0, 2],
    ].map(([d, s, o]) => makeChordTone(spec, d, s, o, bar1State));

    const bar2State = new Map<string, number>();
    const descDefs = [
      // Beat 1: 15, b14, 12, 10
      [0, 0, 2], [6, 10, 1], [4, 7, 1], [2, 4, 1],
      // Beat 2: b14, 12, 10, 8
      [6, 10, 1], [4, 7, 1], [2, 4, 1], [0, 0, 1],
      // Beat 3: 12, 10, 8, b7
      [4, 7, 1], [2, 4, 1], [0, 0, 1], [6, 10, 0],
      // Beat 4: 10, 8, b7, 5
      [2, 4, 1], [0, 0, 1], [6, 10, 0], [4, 7, 0],
    ].map(([d, s, o]) => makeChordTone(spec, d, s, o, bar2State));

    const s16 = (d: LessonNoteDef) => makeLessonNote(d, '16', 0.25, t);
    return [ascDefs.map(s16), descDefs.map(s16)];
  };

  let specs: ChordSpec[] = [];
  let addFinalC = false;

  if (step === 1) {
    specs = FLATS_CYCLE;
  } else if (step === 2) {
    specs = SHARPS_CYCLE;
    addFinalC = true;
  } else if (step === 3) {
    specs = [...FLATS_CYCLE, ...SHARPS_CYCLE];
    addFinalC = true;
  } else {
    let s = seed >>> 0;
    const rand = () => {
      s = (s * 1664525 + 1013904223) >>> 0;
      return s / 4294967296;
    };
    const all = [...FLATS_CYCLE, ...SHARPS_CYCLE];
    specs = [0, 1, 2].map(() => all[Math.floor(rand() * all.length)]);
  }

  const rawBars: GeneratedNote[][] = [];
  for (const sp of specs) {
    rawBars.push(...buildPair(sp));
  }
  if (addFinalC) {
    const cRoot: LessonNoteDef = {
      vexKey: `c/${4 + bassOctOffset}`,
      writtenMidi: 60 + octShift,
      ptName: `Dó${4 + bassOctOffset}`,
    };
    rawBars.push([makeLessonNote(cRoot, 'w', 4, t)]);
  }

  const measures: GeneratedMeasure[] = rawBars.map((notes, index) => ({
    index,
    notes,
  }));

  const stepInfo = LESSONS[46].steps.find((s) => s.step === step) ?? LESSONS[46].steps[0];

  return {
    id: `chordStudies-${instrumentId}-step${step}-${seed}`,
    title: `${stepInfo.label}: Estudos de Acordes`,
    subtitle: stepInfo.focus,
    pedagogicalTip:
      'Ouça a mudança da tríade maior (Tônica) para a tétrade com sétima menor (Dominante 7ª), mantendo a clareza de cada semicolcheia.',
    module: 'intervals',
    level: 'advanced',
    instrument,
    keySignature: 'C',
    timeSignature: '4/4',
    recommendedBpm: 60,
    measures,
    totalBeats: measures.length * 4,
    tonicConcertMidi: 60 + octShift + t,
  };
}
