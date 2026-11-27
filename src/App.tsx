import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  ChevronRight,
  Eye,
  FileMusic,
  Flame,
  Folder,
  FolderOpen,
  Gauge,
  Home,
  Play,
  Printer,
  Sparkles,
  Square,
  Volume2,
  VolumeX,
  Wind,
} from 'lucide-react';
import { soundEngine } from './audio/soundEngine';
import { FullLessonSheet } from './components/FullLessonSheet';
import { SheetMusic } from './components/SheetMusic';
import { generateExercise } from './music/generator';
import { INSTRUMENT_LIST, INSTRUMENTS } from './music/instruments';
import {
  generateLessonExercise,
  LESSONS,
  type LessonId,
} from './music/lessons';
import { KEY_LIST } from './music/scales';
import type {
  DifficultyLevel,
  InstrumentId,
  KeySignatureId,
  RubankModule,
  TimeSignatureId,
} from './music/types';

const MODULES: { id: RubankModule; label: string; desc: string }[] = [
  { id: 'long_tones', label: 'Notas Longas', desc: 'Sonoridade e afinação' },
  { id: 'scales', label: 'Escalas & Arpejos', desc: 'Mecanismo e fluência' },
  { id: 'rhythm', label: 'Rítmica & Articulação', desc: 'Staccato, tenuto e ligaduras' },
  { id: 'intervals', label: 'Intervalos', desc: 'Saltos e flexibilidade' },
  { id: 'sight_reading', label: 'Leitura à 1ª Vista', desc: 'Estudo melódico inédito' },
];

const LEVELS: { id: DifficultyLevel; label: string }[] = [
  { id: 'elementary', label: 'Iniciante' },
  { id: 'intermediate', label: 'Intermediário' },
  { id: 'advanced', label: 'Avançado' },
];

const TIME_SIGNATURES: TimeSignatureId[] = ['4/4', '3/4', '2/4', '6/8'];

export function App() {
  const [view, setView] = useState<'folders' | 'sheet'>('folders');
  const [expandedFolder, setExpandedFolder] = useState<string | null>(null);
  const [studyMode, setStudyMode] = useState<'lessons' | 'free'>('lessons');
  const [lessonId, setLessonId] = useState<LessonId>('lesson1');
  const [lessonStep, setLessonStep] = useState<number>(1);
  const [fullPageView, setFullPageView] = useState<boolean>(false);

  const [instrumentId, setInstrumentId] = useState<InstrumentId>(() => {
    const saved = localStorage.getItem('soprolab_instrument');
    return saved && saved in INSTRUMENTS ? (saved as InstrumentId) : 'clarinet';
  });
  const [module, setModule] = useState<RubankModule>('long_tones');
  const [level, setLevel] = useState<DifficultyLevel>(() => {
    const saved = localStorage.getItem('soprolab_level');
    return saved === 'elementary' || saved === 'intermediate' || saved === 'advanced'
      ? saved
      : 'elementary';
  });
  const [keySignature, setKeySignature] = useState<KeySignatureId>('C');
  const [timeSignature, setTimeSignature] = useState<TimeSignatureId>('4/4');
  const [measureCount, setMeasureCount] = useState<4 | 8>(8);
  const [seed, setSeed] = useState<number>(() => Date.now());

  const [bpm, setBpm] = useState<number>(72);
  const [metronomeEnabled, setMetronomeEnabled] = useState<boolean>(true);
  const [playAudioNotes] = useState<boolean>(true);
  const [countIn] = useState<boolean>(true);
  const [showNoteNames, setShowNoteNames] = useState<boolean>(false);
  const [autoScroll] = useState<boolean>(true);

  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [droneOn] = useState<boolean>(false);
  const [activeNote, setActiveNote] = useState<{
    measureIdx: number;
    noteIdx: number;
  } | null>(null);
  const [activeFullNote, setActiveFullNote] = useState<{
    exerciseIdx: number;
    measureIdx: number;
    noteIdx: number;
  } | null>(null);

  const [doneKeys, setDoneKeys] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('soprolab_done_keys');
      return saved ? (JSON.parse(saved) as string[]) : [];
    } catch {
      return [];
    }
  });
  const completedCount = doneKeys.length;

  const bpmHoldTimerRef = useRef<number | null>(null);
  const skipNextStopRef = useRef<boolean>(false);

  const stopBpmHold = useCallback(() => {
    if (bpmHoldTimerRef.current !== null) {
      window.clearTimeout(bpmHoldTimerRef.current);
      bpmHoldTimerRef.current = null;
    }
  }, []);

  const startBpmHold = useCallback(
    (delta: 1 | -1) => {
      stopBpmHold();
      const stepBpm = () => {
        soundEngine.playBip(delta > 0);
        setBpm((b) => Math.min(180, Math.max(40, b + delta)));
      };

      stepBpm();
      let delay = 340;
      const scheduleNext = () => {
        bpmHoldTimerRef.current = window.setTimeout(() => {
          stepBpm();
          delay = Math.max(45, Math.round(delay * 0.78));
          scheduleNext();
        }, delay);
      };
      scheduleNext();
    },
    [stopBpmHold]
  );

  const currentLesson = useMemo(
    () => LESSONS.find((l) => l.id === lessonId) ?? LESSONS[0],
    [lessonId]
  );

  const exercise = useMemo(
    () =>
      studyMode === 'lessons'
        ? generateLessonExercise(lessonId, instrumentId, lessonStep, seed)
        : generateExercise({
            instrumentId,
            module,
            level,
            keySignature,
            timeSignature,
            measureCount,
            seed,
          }),
    [
      studyMode,
      lessonId,
      lessonStep,
      instrumentId,
      module,
      level,
      keySignature,
      timeSignature,
      measureCount,
      seed,
    ]
  );

  useEffect(() => {
    localStorage.setItem('soprolab_instrument', instrumentId);
  }, [instrumentId]);

  useEffect(() => {
    localStorage.setItem('soprolab_level', level);
  }, [level]);

  const stopAudio = useCallback(() => {
    soundEngine.stopPlayback();
    setIsPlaying(false);
    setActiveNote(null);
    setActiveFullNote(null);
  }, []);

  useEffect(() => {
    if (skipNextStopRef.current) {
      skipNextStopRef.current = false;
      return;
    }
    stopAudio();
    setBpm(exercise.recommendedBpm);
    if (droneOn) {
      soundEngine.startDrone(exercise.tonicConcertMidi);
    }
  }, [exercise.id, stopAudio]);

  useEffect(() => {
    return () => {
      stopBpmHold();
      soundEngine.stopPlayback();
      soundEngine.stopDrone();
    };
  }, [stopBpmHold]);

  const handleInstrumentChange = (id: InstrumentId) => {
    setInstrumentId(id);
    setKeySignature(INSTRUMENTS[id].defaultKey);
  };

  const handleRegenerate = useCallback(() => {
    setSeed(Date.now() + Math.floor(Math.random() * 10000));
  }, []);

  const handleTogglePlay = useCallback(() => {
    if (isPlaying) {
      stopAudio();
      return;
    }

    setIsPlaying(true);
    setActiveNote(null);
    setActiveFullNote(null);

    if (studyMode === 'lessons' && fullPageView) {
      const bookExercises = currentLesson.steps
        .slice(0, -1)
        .map((st) => generateLessonExercise(lessonId, instrumentId, st.step, 1));

      soundEngine.startSequencePlayback(
        bookExercises,
        bpm,
        { metronomeEnabled, playAudioNotes, countIn },
        {
          onNoteActive: (exerciseIdx, measureIdx, noteIdx) => {
            setActiveFullNote({ exerciseIdx, measureIdx, noteIdx });
          },
          onFinish: () => {
            setIsPlaying(false);
            setActiveFullNote(null);
          },
        }
      );
      return;
    }

    soundEngine.startPlayback(
      exercise,
      bpm,
      { metronomeEnabled, playAudioNotes, countIn },
      {
        onNoteActive: (measureIdx, noteIdx) => {
          setActiveNote({ measureIdx, noteIdx });
        },
        onFinish: () => {
          setIsPlaying(false);
          setActiveNote(null);
        },
      }
    );
  }, [
    isPlaying,
    stopAudio,
    studyMode,
    fullPageView,
    currentLesson,
    lessonId,
    instrumentId,
    exercise,
    bpm,
    metronomeEnabled,
    playAudioNotes,
    countIn,
  ]);

  const currentItemKey =
    studyMode === 'lessons'
      ? fullPageView
        ? `full-${lessonId}`
        : `${lessonId}-step${lessonStep}`
      : exercise.id;
  const markedDone = doneKeys.includes(currentItemKey);

  const handleMarkDone = () => {
    setDoneKeys((prev) => {
      const next = prev.includes(currentItemKey)
        ? prev.filter((k) => k !== currentItemKey)
        : [...prev, currentItemKey];
      localStorage.setItem('soprolab_done_keys', JSON.stringify(next));
      return next;
    });
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLSelectElement ||
        e.target instanceof HTMLTextAreaElement
      ) {
        return;
      }
      if (view === 'sheet' && e.code === 'Space') {
        e.preventDefault();
        handleTogglePlay();
      } else if (view === 'sheet' && (e.key === 'g' || e.key === 'G')) {
        e.preventDefault();
        handleRegenerate();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [view, handleTogglePlay, handleRegenerate]);

  const openExerciseSheet = (targetLessonId: LessonId, step: number, fullPage = false) => {
    stopAudio();
    setStudyMode('lessons');
    setLessonId(targetLessonId);
    setLessonStep(step);
    setFullPageView(fullPage);
    const targetLesson = LESSONS.find((l) => l.id === targetLessonId) ?? LESSONS[0];
    if (step === targetLesson.steps[targetLesson.steps.length - 1].step) {
      handleRegenerate();
    }
    setView('sheet');
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col">
      {/* Top Bar */}
      <header className="no-print border-b border-slate-800/80 bg-slate-900/70 backdrop-blur-md sticky top-0 z-20 pt-3 pb-1 sm:py-0">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 min-h-16 flex items-center justify-between gap-4">
          <div
            onClick={() => {
              stopAudio();
              setView('folders');
            }}
            className="flex items-center gap-3 cursor-pointer"
          >
            <div className="w-9 h-9 rounded-xl bg-indigo-600 flex items-center justify-center shadow-lg shadow-indigo-600/25">
              <Wind className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-base font-bold tracking-tight text-white leading-none">
                Sonare
              </h1>
              <p className="text-xs text-slate-400 mt-0.5">
                Sua prática. Sua evolução. Sua música
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-800/90 border border-slate-700/70 text-xs font-medium text-amber-300">
              <Flame className="w-3.5 h-3.5 text-amber-400" />
              <span>{completedCount} concluídos</span>
            </div>

            <select
              aria-label="Instrumento"
              value={instrumentId}
              onChange={(e) => handleInstrumentChange(e.target.value as InstrumentId)}
              className="bg-slate-800 border border-slate-700 text-slate-100 text-sm rounded-lg px-3 py-1.5 font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              {INSTRUMENT_LIST.map((inst) => (
                <option key={inst.id} value={inst.id}>
                  {inst.shortName}
                </option>
              ))}
            </select>

            {view === 'sheet' && (
              <button
                onClick={() => window.print()}
                title="Imprimir ou salvar PDF"
                className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 transition-colors cursor-pointer"
              >
                <Printer className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </header>

      {/* VIEW 1: PASTAS EXPANSÍVEIS */}
      {view === 'folders' && (
        <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 py-8 space-y-3">
          {LESSONS.map((ls) => {
            const isOpen = expandedFolder === ls.id;
            return (
              <div
                key={ls.id}
                className="bg-slate-900/80 border border-slate-800 rounded-2xl overflow-hidden transition-all"
              >
                <button
                  onClick={() => setExpandedFolder(isOpen ? null : ls.id)}
                  className="w-full text-left px-5 py-4 flex items-center justify-between gap-4 hover:bg-slate-900 transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="w-10 h-10 rounded-xl bg-indigo-500/15 border border-indigo-500/30 flex items-center justify-center text-indigo-400 shrink-0">
                      {isOpen ? (
                        <FolderOpen className="w-5 h-5" />
                      ) : (
                        <Folder className="w-5 h-5" />
                      )}
                    </div>
                    <div className="min-w-0">
                      <h2 className="text-lg sm:text-xl font-bold text-white truncate">
                        {ls.title}
                      </h2>
                      <p className="text-sm text-slate-400 mt-0.5">
                        {ls.steps.length - 1} exercícios + variação
                      </p>
                    </div>
                  </div>
                  <ChevronRight
                    className={`w-5 h-5 text-slate-400 transition-transform shrink-0 ${
                      isOpen ? 'rotate-90 text-indigo-400' : ''
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="border-t border-slate-800/80 bg-slate-950/40 p-4 space-y-3">
                    {/* Botão principal: Partitura Completa */}
                    {(() => {
                      const isFullDone = doneKeys.includes(`full-${ls.id}`);
                      return (
                        <button
                          onClick={() => openExerciseSheet(ls.id, 1, true)}
                          className={`w-full flex items-center justify-between gap-3 px-4 py-3.5 rounded-xl font-semibold text-base transition-colors cursor-pointer border ${
                            isFullDone
                              ? 'bg-emerald-500/20 hover:bg-emerald-500/30 border-emerald-500/45 text-emerald-200'
                              : 'bg-indigo-500/15 hover:bg-indigo-500/25 border-indigo-500/35 text-indigo-200'
                          }`}
                        >
                          <span className="flex items-center gap-2.5">
                            {isFullDone ? (
                              <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                            ) : (
                              <BookOpen className="w-5 h-5 text-indigo-400" />
                            )}
                            Partitura Completa (Todos os Exercícios)
                          </span>
                          <ChevronRight className="w-5 h-5" />
                        </button>
                      );
                    })()}

                    {/* Lista de exercícios individuais */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                      {ls.steps.map((st, idx) => {
                        const isVariation = idx === ls.steps.length - 1;
                        const isStepDone = doneKeys.includes(`${ls.id}-step${st.step}`);
                        return (
                          <button
                            key={st.step}
                            onClick={() => openExerciseSheet(ls.id, st.step, false)}
                            className={`text-left px-3.5 py-2.5 rounded-xl border transition-all cursor-pointer flex items-center gap-2.5 ${
                              isStepDone
                                ? 'bg-emerald-600/25 hover:bg-emerald-600/35 border-emerald-500/70 text-emerald-100'
                                : isVariation
                                ? 'bg-emerald-950/30 hover:bg-emerald-950/50 border-emerald-700/50 text-emerald-200'
                                : 'bg-slate-900/70 hover:bg-slate-800 border-slate-800 text-slate-200'
                            }`}
                          >
                            {isStepDone ? (
                              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                            ) : isVariation ? (
                              <Sparkles className="w-4 h-4 text-emerald-400 shrink-0" />
                            ) : (
                              <FileMusic className="w-4 h-4 text-indigo-400 shrink-0" />
                            )}
                            <div className="min-w-0">
                              <div className="text-base font-bold">{st.label}</div>
                              <div className="text-sm text-slate-300 leading-snug mt-0.5">
                                {st.focus}
                              </div>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            );
          })}

          {/* Pasta: Gerador Automático */}
          <div className="bg-slate-900/80 border border-slate-800 rounded-2xl overflow-hidden">
            <button
              onClick={() =>
                setExpandedFolder(expandedFolder === 'free' ? null : 'free')
              }
              className="w-full text-left px-5 py-4 flex items-center justify-between gap-4 hover:bg-slate-900 transition-colors cursor-pointer"
            >
              <div className="flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shrink-0">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-lg sm:text-xl font-bold text-white">
                    Gerador Automático
                  </h2>
                  <p className="text-sm text-slate-400 mt-0.5">
                    Notas longas, escalas, rítmica, intervalos e leitura à 1ª vista
                  </p>
                </div>
              </div>
              <ChevronRight
                className={`w-5 h-5 text-slate-400 transition-transform shrink-0 ${
                  expandedFolder === 'free' ? 'rotate-90 text-emerald-400' : ''
                }`}
              />
            </button>

            {expandedFolder === 'free' && (
              <div className="border-t border-slate-800/80 bg-slate-950/40 p-5 grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
                    Módulo
                  </label>
                  <div className="space-y-1.5">
                    {MODULES.map((m) => (
                      <button
                        key={m.id}
                        onClick={() => setModule(m.id)}
                        className={`w-full text-left px-3 py-2 rounded-xl border transition-all cursor-pointer ${
                          module === m.id
                            ? 'bg-indigo-600/20 border-indigo-500/60 text-white'
                            : 'bg-slate-900/50 border-slate-800 hover:bg-slate-800 text-slate-300'
                        }`}
                      >
                        <div className="text-xs font-semibold">{m.label}</div>
                        <div className="text-[11px] text-slate-400">{m.desc}</div>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-3.5">
                  <div>
                    <label className="block text-xs font-medium text-slate-400 mb-1">
                      Nível
                    </label>
                    <div className="grid grid-cols-3 gap-1.5">
                      {LEVELS.map((lv) => (
                        <button
                          key={lv.id}
                          onClick={() => setLevel(lv.id)}
                          className={`py-1.5 px-2 rounded-lg text-xs font-semibold border cursor-pointer ${
                            level === lv.id
                              ? 'bg-indigo-600 border-indigo-500 text-white'
                              : 'bg-slate-800/80 border-slate-700 text-slate-300'
                          }`}
                        >
                          {lv.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-400 mb-1">
                      Tonalidade
                    </label>
                    <div className="grid grid-cols-4 gap-1.5">
                      {KEY_LIST.map((k) => (
                        <button
                          key={k.id}
                          onClick={() => setKeySignature(k.id)}
                          className={`py-1.5 rounded-lg text-xs font-mono font-semibold border cursor-pointer ${
                            keySignature === k.id
                              ? 'bg-indigo-600 border-indigo-500 text-white'
                              : 'bg-slate-800/80 border-slate-700 text-slate-300'
                          }`}
                        >
                          {k.id}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2.5">
                    <div>
                      <label className="block text-xs font-medium text-slate-400 mb-1">
                        Compasso
                      </label>
                      <div className="grid grid-cols-2 gap-1">
                        {TIME_SIGNATURES.map((ts) => (
                          <button
                            key={ts}
                            onClick={() => setTimeSignature(ts)}
                            className={`py-1.5 rounded-lg text-xs font-mono font-semibold border cursor-pointer ${
                              timeSignature === ts
                                ? 'bg-indigo-600 border-indigo-500 text-white'
                                : 'bg-slate-800/80 border-slate-700 text-slate-300'
                            }`}
                          >
                            {ts}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-slate-400 mb-1">
                        Extensão
                      </label>
                      <div className="grid grid-cols-2 gap-1">
                        {([4, 8] as const).map((cnt) => (
                          <button
                            key={cnt}
                            onClick={() => setMeasureCount(cnt)}
                            className={`py-1.5 rounded-lg text-xs font-semibold border cursor-pointer ${
                              measureCount === cnt
                                ? 'bg-indigo-600 border-indigo-500 text-white'
                                : 'bg-slate-800/80 border-slate-700 text-slate-300'
                            }`}
                          >
                            {cnt} comp.
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      setStudyMode('free');
                      handleRegenerate();
                      setFullPageView(false);
                      setView('sheet');
                    }}
                    className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-sm transition-colors cursor-pointer"
                  >
                    Gerar e Abrir Partitura
                  </button>
                </div>
              </div>
            )}
          </div>
        </main>
      )}

      {/* VIEW 2: FOLHA INTEIRA DA PARTITURA */}
      {view === 'sheet' && (
        <main className="flex-1 max-w-5xl w-full mx-auto px-0 sm:px-6 py-2 sm:py-5 pb-24 space-y-2.5">
          {/* Top action above sheet: Metrônomo + Notas */}
          <div className="no-print max-w-[820px] mx-auto w-full px-3 sm:px-0 flex justify-end gap-2">
            <button
              onClick={() => setMetronomeEnabled((v) => !v)}
              title={metronomeEnabled ? 'Mutar metrônomo' : 'Ativar metrônomo'}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-semibold transition-colors cursor-pointer ${
                metronomeEnabled
                  ? 'bg-indigo-600 border-indigo-500 text-white shadow-sm'
                  : 'bg-slate-900 border-slate-800 text-slate-400 hover:bg-slate-800'
              }`}
            >
              {metronomeEnabled ? (
                <Volume2 className="w-3.5 h-3.5" />
              ) : (
                <VolumeX className="w-3.5 h-3.5" />
              )}
              <span>Metrônomo</span>
            </button>

            <button
              onClick={() => setShowNoteNames((v) => !v)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-semibold transition-colors cursor-pointer ${
                showNoteNames
                  ? 'bg-indigo-600 border-indigo-500 text-white shadow-sm'
                  : 'bg-slate-900 border-slate-800 text-slate-300 hover:bg-slate-800'
              }`}
            >
              <Eye className="w-3.5 h-3.5" />
              <span>Notas</span>
            </button>

            <button
              onClick={handleMarkDone}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-semibold transition-colors cursor-pointer ${
                markedDone
                  ? 'bg-emerald-600 border-emerald-500 text-white shadow-sm'
                  : 'bg-slate-900 border-slate-800 text-slate-300 hover:bg-slate-800'
              }`}
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>{markedDone ? 'Praticado!' : 'Concluir'}</span>
            </button>
          </div>

          {/* Full Sheet Paper */}
          <div
            onClick={() => {
              if (isPlaying) {
                stopAudio();
              }
            }}
            title={isPlaying ? 'Toque na partitura para parar' : undefined}
            className={`print-sheet max-w-[820px] mx-auto w-full bg-[#fcfbf7] text-slate-900 rounded-none sm:rounded-2xl border-y sm:border border-slate-200/90 shadow-2xl px-1.5 py-4 sm:p-10 flex flex-col justify-between min-h-[85vh] sm:min-h-[960px] transition-shadow ${
              isPlaying ? 'cursor-pointer ring-2 ring-indigo-500/30' : ''
            }`}
          >
            <div>
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 pb-4 mb-4 px-2 sm:px-0">
                <div>
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-indigo-700">
                    <span>{exercise.instrument.name}</span>
                    <span>•</span>
                    <span>{exercise.instrument.transpositionLabel}</span>
                  </div>
                  <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mt-1">
                    {fullPageView && studyMode === 'lessons'
                      ? currentLesson.title
                      : exercise.title}
                  </h2>
                  {!(fullPageView && studyMode === 'lessons') && (
                    <p className="text-sm text-slate-600 mt-0.5">
                      {exercise.subtitle}
                    </p>
                  )}
                </div>
              </div>

              {studyMode === 'lessons' && fullPageView ? (
                <FullLessonSheet
                  lessonId={lessonId}
                  instrumentId={instrumentId}
                  isPlaying={isPlaying}
                  activeFullNote={activeFullNote}
                  showNoteNames={showNoteNames}
                  autoScroll={autoScroll}
                />
              ) : (
                <SheetMusic
                  exercise={exercise}
                  activeNote={activeNote}
                  showNoteNames={showNoteNames}
                  autoScroll={autoScroll}
                />
              )}
            </div>
          </div>

          <div className="no-print text-center text-xs text-slate-500 pb-4">
            Atalhos: <kbd className="px-1.5 py-0.5 bg-slate-800 rounded text-slate-300 font-mono">Espaço</kbd> Tocar/Parar •{' '}
            <kbd className="px-1.5 py-0.5 bg-slate-800 rounded text-slate-300 font-mono">G</kbd> Gerar Novo •{' '}
            Toque na partitura para parar
          </div>

          {/* Fixed Bottom Menu (Home + BPM + Tocar) for Mobile & Desktop */}
          <div className="no-print fixed bottom-0 inset-x-0 z-30 bg-slate-900/95 backdrop-blur-md border-t border-slate-800 px-3 sm:px-6 py-2.5 shadow-2xl">
            <div className="max-w-3xl mx-auto flex items-center justify-between gap-2.5">
              <button
                onClick={() => {
                  stopAudio();
                  setView('folders');
                }}
                title="Início"
                aria-label="Voltar para o início"
                className="w-11 h-11 shrink-0 rounded-xl bg-slate-800 hover:bg-slate-700 active:bg-slate-600 border border-slate-700 flex items-center justify-center text-slate-200 cursor-pointer transition-colors"
              >
                <Home className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-1.5 bg-slate-800/90 border border-slate-700 rounded-xl px-2.5 py-1.5">
                <Gauge className="w-4 h-4 text-slate-400 shrink-0" />
                <button
                  onPointerDown={(e) => {
                    e.preventDefault();
                    startBpmHold(-1);
                  }}
                  onPointerUp={stopBpmHold}
                  onPointerLeave={stopBpmHold}
                  onPointerCancel={stopBpmHold}
                  onContextMenu={(e) => e.preventDefault()}
                  aria-label="Diminuir BPM"
                  className="w-8 h-8 rounded-lg bg-slate-700/80 hover:bg-slate-700 active:bg-slate-600 text-white text-sm font-bold cursor-pointer select-none touch-none"
                >
                  -
                </button>
                <span className="font-mono text-sm font-bold w-16 text-center text-white select-none">
                  {bpm} <span className="text-[10px] font-normal text-slate-400">BPM</span>
                </span>
                <button
                  onPointerDown={(e) => {
                    e.preventDefault();
                    startBpmHold(1);
                  }}
                  onPointerUp={stopBpmHold}
                  onPointerLeave={stopBpmHold}
                  onPointerCancel={stopBpmHold}
                  onContextMenu={(e) => e.preventDefault()}
                  aria-label="Aumentar BPM"
                  className="w-8 h-8 rounded-lg bg-slate-700/80 hover:bg-slate-700 active:bg-slate-600 text-white text-sm font-bold cursor-pointer select-none touch-none"
                >
                  +
                </button>
              </div>

              <button
                onClick={handleTogglePlay}
                className={`flex-1 sm:flex-none sm:min-w-[160px] flex items-center justify-center gap-2 py-2.5 px-5 rounded-xl font-semibold text-sm transition-all cursor-pointer shadow-md ${
                  isPlaying
                    ? 'bg-rose-600 hover:bg-rose-500 active:bg-rose-500 text-white'
                    : 'bg-indigo-600 hover:bg-indigo-500 active:bg-indigo-500 text-white'
                }`}
              >
                {isPlaying ? (
                  <>
                    <Square className="w-4 h-4 fill-current" />
                    <span>Parar</span>
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4 fill-current" />
                    <span>Tocar</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </main>
      )}
    </div>
  );
}

export default App;
