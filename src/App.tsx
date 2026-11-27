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
  Home,
  MapPin,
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
import { INSTRUMENT_LIST, INSTRUMENTS } from './music/instruments';
import {
  generateLessonExercise,
  LESSONS,
  type LessonId,
} from './music/lessons';
import type { InstrumentId } from './music/types';

export function App() {
  const [view, setView] = useState<'folders' | 'sheet'>('folders');
  const [expandedFolder, setExpandedFolder] = useState<string | null>(null);
  const [lessonId, setLessonId] = useState<LessonId>('lesson1');
  const [lessonStep, setLessonStep] = useState<number>(1);
  const [fullPageView, setFullPageView] = useState<boolean>(false);

  const [instrumentId, setInstrumentId] = useState<InstrumentId>(() => {
    const saved = localStorage.getItem('soprolab_instrument');
    return saved && saved in INSTRUMENTS ? (saved as InstrumentId) : 'clarinet';
  });
  const [seed, setSeed] = useState<number>(() => Date.now());

  const [bpm, setBpm] = useState<number>(72);
  const [metronomeEnabled, setMetronomeEnabled] = useState<boolean>(true);
  const [playAudioNotes] = useState<boolean>(true);
  const [countIn] = useState<boolean>(true);
  const [showNoteNames, setShowNoteNames] = useState<boolean>(false);
  const [autoScroll] = useState<boolean>(true);

  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [droneOn] = useState<boolean>(false);
  const [currentBeat, setCurrentBeat] = useState<number>(0);
  const [measurePickerOpen, setMeasurePickerOpen] = useState<boolean>(false);
  const isSeekingRef = useRef<boolean>(false);
  const wasPlayingBeforeSeekRef = useRef<boolean>(false);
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
    () => generateLessonExercise(lessonId, instrumentId, lessonStep, seed),
    [lessonId, lessonStep, instrumentId, seed]
  );

  const bookExercises = useMemo(
    () =>
      fullPageView
        ? currentLesson.steps
            .slice(0, -1)
            .map((st) => generateLessonExercise(lessonId, instrumentId, st.step, 1))
        : [],
    [fullPageView, currentLesson, lessonId, instrumentId]
  );

  const totalPlaybackBeats = useMemo(
    () =>
      fullPageView
        ? bookExercises.reduce((sum, ex) => sum + ex.totalBeats, 0)
        : exercise.totalBeats,
    [fullPageView, bookExercises, exercise.totalBeats]
  );

  const measureGroups = useMemo(() => {
    let beatCursor = 0;
    const targetExercises = fullPageView ? bookExercises : [exercise];
    return targetExercises.map((ex, exIdx) => {
      const items = ex.measures.map((m, mIdx) => {
        const startBeat = beatCursor;
        const mBeats = m.notes.reduce((s, n) => s + n.beats, 0);
        beatCursor += mBeats;
        return {
          id: `${exIdx}-${mIdx}`,
          number: mIdx + 1,
          startBeat,
          endBeat: beatCursor,
        };
      });
      return {
        title: fullPageView ? `Ex. ${exIdx + 1}` : 'Compassos',
        items,
      };
    });
  }, [fullPageView, bookExercises, exercise]);

  useEffect(() => {
    localStorage.setItem('soprolab_instrument', instrumentId);
    void soundEngine.preloadInstrument(instrumentId);
  }, [instrumentId]);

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
    setCurrentBeat(0);
    setMeasurePickerOpen(false);
    setBpm(exercise.recommendedBpm);
    if (droneOn) {
      soundEngine.startDrone(exercise.tonicConcertMidi);
    }
  }, [exercise.id, fullPageView, stopAudio]);

  useEffect(() => {
    return () => {
      stopBpmHold();
      soundEngine.stopPlayback();
      soundEngine.stopDrone();
    };
  }, [stopBpmHold]);

  const handleInstrumentChange = (id: InstrumentId) => {
    setInstrumentId(id);
  };

  const handleRegenerate = useCallback(() => {
    setSeed(Date.now() + Math.floor(Math.random() * 10000));
  }, []);

  const highlightNoteAtBeat = useCallback(
    (beat: number) => {
      let cursor = 0;
      if (fullPageView) {
        for (let exIdx = 0; exIdx < bookExercises.length; exIdx++) {
          const ex = bookExercises[exIdx];
          for (let mIdx = 0; mIdx < ex.measures.length; mIdx++) {
            const notes = ex.measures[mIdx].notes;
            for (let nIdx = 0; nIdx < notes.length; nIdx++) {
              const nextCursor = cursor + notes[nIdx].beats;
              if (beat < nextCursor || (exIdx === bookExercises.length - 1 && mIdx === ex.measures.length - 1 && nIdx === notes.length - 1)) {
                setActiveFullNote({ exerciseIdx: exIdx, measureIdx: mIdx, noteIdx: nIdx });
                return;
              }
              cursor = nextCursor;
            }
          }
        }
        return;
      }

      for (let mIdx = 0; mIdx < exercise.measures.length; mIdx++) {
        const notes = exercise.measures[mIdx].notes;
        for (let nIdx = 0; nIdx < notes.length; nIdx++) {
          const nextCursor = cursor + notes[nIdx].beats;
          if (beat < nextCursor || (mIdx === exercise.measures.length - 1 && nIdx === notes.length - 1)) {
            setActiveNote({ measureIdx: mIdx, noteIdx: nIdx });
            return;
          }
          cursor = nextCursor;
        }
      }
    },
    [fullPageView, bookExercises, exercise]
  );

  const startPlaybackAt = useCallback(
    (startBeat: number) => {
      const clampedBeat = Math.max(
        0,
        startBeat >= totalPlaybackBeats - 0.05 ? 0 : startBeat
      );
      setCurrentBeat(clampedBeat);
      setIsPlaying(true);
      setActiveNote(null);
      setActiveFullNote(null);

      if (fullPageView) {
        soundEngine.startSequencePlayback(
          bookExercises,
          bpm,
          { metronomeEnabled, playAudioNotes, countIn, startAtBeat: clampedBeat },
          {
            onNoteActive: (exerciseIdx, measureIdx, noteIdx) => {
              setActiveFullNote({ exerciseIdx, measureIdx, noteIdx });
            },
            onProgress: (b) => {
              if (!isSeekingRef.current) {
                setCurrentBeat(b);
              }
            },
            onFinish: () => {
              setIsPlaying(false);
              setActiveFullNote(null);
              setCurrentBeat(0);
            },
          }
        );
        return;
      }

      soundEngine.startPlayback(
        exercise,
        bpm,
        { metronomeEnabled, playAudioNotes, countIn, startAtBeat: clampedBeat },
        {
          onNoteActive: (measureIdx, noteIdx) => {
            setActiveNote({ measureIdx, noteIdx });
          },
          onProgress: (b) => {
            if (!isSeekingRef.current) {
              setCurrentBeat(b);
            }
          },
          onFinish: () => {
            setIsPlaying(false);
            setActiveNote(null);
            setCurrentBeat(0);
          },
        }
      );
    },
    [
      totalPlaybackBeats,
      fullPageView,
      bookExercises,
      exercise,
      bpm,
      metronomeEnabled,
      playAudioNotes,
      countIn,
    ]
  );

  const handleTogglePlay = useCallback(() => {
    if (isPlaying) {
      stopAudio();
      return;
    }
    startPlaybackAt(currentBeat);
  }, [isPlaying, stopAudio, startPlaybackAt, currentBeat]);

  const currentItemKey = fullPageView
    ? `full-${lessonId}`
    : `${lessonId}-step${lessonStep}`;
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

                    {/* Barra de progresso dos exercícios */}
                    {(() => {
                      const totalSteps = ls.steps.length;
                      const completedSteps = ls.steps.filter((st) =>
                        doneKeys.includes(`${ls.id}-step${st.step}`)
                      ).length;
                      const pct =
                        totalSteps > 0
                          ? Math.round((completedSteps / totalSteps) * 100)
                          : 0;
                      return (
                        <div className="pt-2 border-t border-slate-800/70">
                          <div className="flex items-center justify-between text-xs text-slate-400 mb-1.5">
                            <span>Progresso dos exercícios</span>
                            <span className="font-mono font-semibold text-slate-300">
                              {completedSteps}/{totalSteps} ({pct}%)
                            </span>
                          </div>
                          <div className="h-2 w-full rounded-full bg-slate-800 overflow-hidden">
                            <div
                              className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-emerald-500 transition-all duration-300"
                              style={{ width: `${pct}%` }}
                            />
                          </div>
                        </div>
                      );
                    })()}
                  </div>
                )}
              </div>
            );
          })}
        </main>
      )}

      {/* VIEW 2: FOLHA INTEIRA DA PARTITURA */}
      {view === 'sheet' && (
        <main className="flex-1 max-w-5xl w-full mx-auto px-0 sm:px-6 py-2 sm:py-5 pb-24 space-y-2.5">
          {/* Top action above sheet: Compasso + Metrônomo + Notas + Imprimir + Concluir */}
          <div className="no-print max-w-[820px] mx-auto w-full px-3 sm:px-0 relative">
            <div className="flex flex-wrap justify-end gap-2">
              <button
                onClick={() => setMeasurePickerOpen((v) => !v)}
                title="Escolher compasso para iniciar"
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-semibold transition-colors cursor-pointer ${
                  measurePickerOpen
                    ? 'bg-indigo-600 border-indigo-500 text-white shadow-sm'
                    : 'bg-slate-900 border-slate-800 text-slate-300 hover:bg-slate-800'
                }`}
              >
                <MapPin className="w-3.5 h-3.5" />
                <span>Compasso</span>
              </button>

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

            {measurePickerOpen && (
              <div className="mt-2 p-3 rounded-2xl bg-slate-900/95 backdrop-blur-md border border-slate-700/80 shadow-2xl space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-slate-300">
                    Escolha o compasso para tocar a partir dele:
                  </span>
                  <button
                    onClick={() => setMeasurePickerOpen(false)}
                    className="text-xs text-slate-400 hover:text-white px-2 py-0.5 rounded-lg cursor-pointer"
                  >
                    Fechar
                  </button>
                </div>
                <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
                  {measureGroups.map((grp) => (
                    <div key={grp.title}>
                      {fullPageView && (
                        <div className="text-[11px] font-semibold text-indigo-400 mb-1">
                          {grp.title}
                        </div>
                      )}
                      <div className="flex flex-wrap gap-1.5">
                        {grp.items.map((item) => {
                          const isActive =
                            currentBeat >= item.startBeat &&
                            currentBeat < item.endBeat;
                          return (
                            <button
                              key={item.id}
                              onClick={() => {
                                setMeasurePickerOpen(false);
                                highlightNoteAtBeat(item.startBeat);
                                startPlaybackAt(item.startBeat);
                              }}
                              className={`min-w-[40px] px-2.5 py-1.5 rounded-lg text-xs font-mono font-bold border transition-colors cursor-pointer ${
                                isActive
                                  ? 'bg-indigo-600 border-indigo-400 text-white'
                                  : 'bg-slate-800/90 hover:bg-slate-700 border-slate-700 text-slate-200'
                              }`}
                            >
                              {item.number}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Full Sheet Paper */}
          <div
            onClick={handleTogglePlay}
            title={isPlaying ? 'Toque na partitura para parar' : 'Toque na partitura para tocar'}
            className={`print-sheet max-w-[820px] mx-auto w-full bg-[#fcfbf7] text-slate-900 rounded-none sm:rounded-2xl border-y sm:border border-slate-200/90 shadow-2xl px-1.5 py-4 sm:p-10 flex flex-col justify-between min-h-[85vh] sm:min-h-[960px] transition-shadow cursor-pointer ${
              isPlaying ? 'ring-2 ring-indigo-500/30' : ''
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
                    {fullPageView
                      ? currentLesson.title
                      : exercise.title}
                  </h2>
                  {!fullPageView && (
                    <p className="text-sm text-slate-600 mt-0.5">
                      {exercise.subtitle}
                    </p>
                  )}
                </div>
              </div>

              {fullPageView ? (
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

          {/* Fixed Bottom Menu (Barra Andante + Home + BPM + Tocar) for Mobile & Desktop */}
          <div className="no-print fixed bottom-0 inset-x-0 z-30 bg-slate-900/95 backdrop-blur-md border-t border-slate-800 px-3 sm:px-6 pt-2 pb-2.5 shadow-2xl">
            <div className="max-w-3xl mx-auto space-y-2">
              {/* Barra andante interativa */}
              {(() => {
                const pct =
                  totalPlaybackBeats > 0
                    ? Math.min(100, Math.max(0, (currentBeat / totalPlaybackBeats) * 100))
                    : 0;
                const commitSeek = (targetBeat: number) => {
                  isSeekingRef.current = false;
                  if (wasPlayingBeforeSeekRef.current) {
                    wasPlayingBeforeSeekRef.current = false;
                    startPlaybackAt(targetBeat);
                  }
                };
                return (
                  <div className="flex items-center gap-2.5">
                    <span className="font-mono text-[11px] text-slate-400 w-10 text-right shrink-0 select-none">
                      {Math.floor(currentBeat)}t
                    </span>
                    <input
                      type="range"
                      min={0}
                      max={Math.max(1, totalPlaybackBeats)}
                      step={0.1}
                      value={Math.min(currentBeat, totalPlaybackBeats)}
                      aria-label="Posição na partitura"
                      onPointerDown={() => {
                        isSeekingRef.current = true;
                        wasPlayingBeforeSeekRef.current = isPlaying;
                        if (isPlaying) {
                          soundEngine.stopPlayback();
                          setIsPlaying(false);
                        }
                      }}
                      onChange={(e) => {
                        const nextBeat = Number(e.target.value);
                        setCurrentBeat(nextBeat);
                        highlightNoteAtBeat(nextBeat);
                      }}
                      onPointerUp={(e) => {
                        commitSeek(Number((e.target as HTMLInputElement).value));
                      }}
                      onTouchEnd={(e) => {
                        commitSeek(Number((e.target as HTMLInputElement).value));
                      }}
                      style={{
                        background: `linear-gradient(to right, #6366f1 ${pct}%, #334155 ${pct}%)`,
                      }}
                      className="flex-1 h-2 rounded-full appearance-none cursor-pointer touch-none accent-indigo-400"
                    />
                    <span className="font-mono text-[11px] text-slate-400 w-10 shrink-0 select-none">
                      {totalPlaybackBeats}t
                    </span>
                  </div>
                );
              })()}

              <div className="flex items-center justify-between gap-2.5">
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
                <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider shrink-0 pl-0.5 select-none">
                  BPM
                </span>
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
                <span className="font-mono text-sm font-bold w-10 text-center text-white select-none">
                  {bpm}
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
          </div>
        </main>
      )}
    </div>
  );
}

export default App;
