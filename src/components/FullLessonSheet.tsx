import React, { useEffect, useMemo, useRef } from 'react';
import {
  Accidental,
  Annotation,
  Articulation,
  Beam,
  Dot,
  Formatter,
  Renderer,
  Stave,
  StaveNote,
  StaveTie,
  Tuplet,
  Voice,
} from 'vexflow';
import { generateLessonExercise, LESSONS, type LessonId } from '../music/lessons';
import type { Exercise, InstrumentId } from '../music/types';
import {
  collectRowNoteLabel,
  drawRowNoteLabels,
  scrollRowIntoSafeView,
  type RowNoteLabelItem,
} from './sheetLabelHelper';
import { translateStepLabel, type LanguageId } from '../i18n/translations';

interface SingleLineSheetProps {
  exercise: Exercise;
  activeNote: { measureIdx: number; noteIdx: number } | null;
  wrongNoteKeys?: Set<string>;
  showNoteNames: boolean;
  lang: LanguageId;
  autoScroll: boolean;
  selectMode?: boolean;
  onMeasureSelect?: (measureIdx: number) => void;
}

const SingleLineSheet: React.FC<SingleLineSheetProps> = ({
  exercise,
  activeNote,
  wrongNoteKeys,
  showNoteNames,
  lang,
  autoScroll,
  selectMode,
  onMeasureSelect,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const activeRowAnchorRef = useRef<HTMLDivElement>(null);
  const lastScrolledRowRef = useRef<number | null>(null);
  const rowMetricsRef = useRef<{ measuresPerRow: number; rowHeight: number }>({
    measuresPerRow: 1,
    rowHeight: 102,
  });

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const renderSheet = () => {
      container.innerHTML = '';
      if (overlayRef.current) {
        overlayRef.current.innerHTML = '';
      }

      const availableWidth = container.clientWidth > 0 ? container.clientWidth : 600;
      const isMobileWidth = availableWidth < 520;
      const maxNotesInBar = Math.max(
        1,
        ...exercise.measures.map((m) => m.notes.length)
      );
      const hasDenseBars = maxNotesInBar >= 3;

      const measuresPerRow = showNoteNames
        ? isMobileWidth || maxNotesInBar >= 6
          ? 1
          : Math.min(2, exercise.measures.length)
        : maxNotesInBar >= 10
        ? isMobileWidth
          ? 1
          : 2
        : maxNotesInBar >= 6
        ? isMobileWidth
          ? 1
          : 2
        : hasDenseBars
        ? isMobileWidth
          ? 2
          : Math.min(4, exercise.measures.length)
        : isMobileWidth
        ? Math.min(4, exercise.measures.length)
        : exercise.measures.length <= 10
        ? exercise.measures.length
        : 8;
      const rows = Math.ceil(exercise.measures.length / measuresPerRow);
      const totalWidth = availableWidth;
      const leftMargin = isMobileWidth ? 4 : 8;
      const rightPadding = isMobileWidth ? 4 : 8;
      const usableWidth = totalWidth - leftMargin - rightPadding;
      const hasKeySig = exercise.keySignature !== 'C';
      const firstExtra = Math.min(
        hasKeySig ? 64 : 52,
        Math.round(
          totalWidth * (isMobileWidth ? (hasDenseBars ? 0.16 : 0.14) : hasKeySig ? 0.1 : 0.08)
        )
      );
      const rowHeight = showNoteNames
        ? isMobileWidth
          ? 172
          : 164
        : isMobileWidth
        ? 102
        : 98;
      rowMetricsRef.current = { measuresPerRow, rowHeight };
      const totalHeight = rows * rowHeight + 20;

      const renderer = new Renderer(container, Renderer.Backends.SVG);
      renderer.resize(totalWidth, totalHeight);
      const context = renderer.getContext();

      const svg = container.querySelector('svg');
      if (svg) {
        svg.setAttribute('viewBox', `0 0 ${totalWidth} ${totalHeight}`);
        svg.removeAttribute('width');
        svg.removeAttribute('height');
        svg.style.width = '100%';
        svg.style.maxWidth = '100%';
        svg.style.height = 'auto';
        svg.style.display = 'block';
        svg.style.overflow = 'visible';
      }

      const [numStr, denStr] = exercise.timeSignature.split('/');
      const numBeats = parseInt(numStr, 10);
      const beatValue = parseInt(denStr, 10);

      for (let r = 0; r < rows; r++) {
        const startIdx = r * measuresPerRow;
        const endIdx = Math.min(exercise.measures.length, startIdx + measuresPerRow);
        const countInRow = endIdx - startIdx;
        const baseWidth = (usableWidth - firstExtra) / countInRow;

        let x = leftMargin;
        const y = 24 + r * rowHeight;
        let prevBarTieOut: StaveNote | null = null;
        const rowLabelItems: RowNoteLabelItem[] = [];
        const compactLabels = isMobileWidth || maxNotesInBar >= 6;

        for (let mIdx = startIdx; mIdx < endIdx; mIdx++) {
          const measure = exercise.measures[mIdx];
          const isFirstInRow = mIdx === startIdx;
          const isVeryFirst = mIdx === 0;
          const isVeryLast = mIdx === exercise.measures.length - 1;
          const width = isFirstInRow ? baseWidth + firstExtra : baseWidth;

          const stave = new Stave(x, y, width);
          if (isFirstInRow) {
            stave.addClef(exercise.instrument.clef);
            if (exercise.keySignature !== 'C') {
              stave.addKeySignature(exercise.keySignature);
            }
          }
          if (isVeryFirst) {
            stave.addTimeSignature(
              exercise.timeSignature === '2/2' ? 'C|' : exercise.timeSignature
            );
          }
          if (isVeryLast) {
            stave.setEndBarType(3);
          }

          stave.setContext(context).draw();

          const vfNotes: StaveNote[] = [];
          const ties: StaveTie[] = [];
          const tuplets: Tuplet[] = [];
          let tripletGroup: StaveNote[] = [];
          let pendingSlurStart: StaveNote | null = null;

          measure.notes.forEach((n, nIdx) => {
            const vfDur = n.isRest ? `${n.duration}r` : n.duration;
            const staveNote = new StaveNote({
              clef: exercise.instrument.clef,
              keys: [n.vexKey],
              duration: vfDur,
              autoStem: true,
            });

            if (n.duration.endsWith('d')) {
              Dot.buildAndAttach([staveNote], { all: true });
            }

            if (n.accidental && !n.isRest) {
              staveNote.addModifier(new Accidental(n.accidental));
            }

            if (n.articulation && n.articulation !== 'none' && !n.isRest) {
              const codeMap: Record<string, string> = {
                staccato: 'a.',
                tenuto: 'a-',
                accent: 'a>',
              };
              const code = codeMap[n.articulation];
              if (code) {
                staveNote.addModifier(new Articulation(code).setPosition(3));
              }
            }

            if (n.breathAfter && !n.isRest) {
              const breath = new Annotation("'")
                .setFont('Georgia', 14, 'bold')
                .setVerticalJustification(Annotation.VerticalJustify.TOP);
              staveNote.addModifier(breath);
            }

            const isThisWrong = wrongNoteKeys?.has(`${mIdx}-${nIdx}`) ?? false;
            const isThisActive =
              !!activeNote &&
              activeNote.measureIdx === mIdx &&
              activeNote.noteIdx === nIdx;

            if (isThisWrong) {
              staveNote.setStyle({
                fillStyle: '#ef4444',
                strokeStyle: '#ef4444',
              });
            } else if (isThisActive) {
              staveNote.setStyle({
                fillStyle: '#4f46e5',
                strokeStyle: '#4f46e5',
              });
            }

            if (n.slurStart) {
              pendingSlurStart = staveNote;
            } else if (n.slurEnd && pendingSlurStart) {
              ties.push(
                new StaveTie({
                  firstNote: pendingSlurStart,
                  lastNote: staveNote,
                  firstIndexes: [0],
                  lastIndexes: [0],
                })
              );
              pendingSlurStart = null;
            }

            if (n.tieFromPrevBar && prevBarTieOut) {
              ties.push(
                new StaveTie({
                  firstNote: prevBarTieOut,
                  lastNote: staveNote,
                  firstIndexes: [0],
                  lastIndexes: [0],
                })
              );
              prevBarTieOut = null;
            } else if (n.tieFromPrevBar) {
              ties.push(
                new StaveTie({
                  lastNote: staveNote,
                  lastIndexes: [0],
                })
              );
            }

            if (n.tieToNextBar) {
              prevBarTieOut = staveNote;
              if (mIdx === endIdx - 1) {
                ties.push(
                  new StaveTie({
                    firstNote: staveNote,
                    firstIndexes: [0],
                  })
                );
                prevBarTieOut = null;
              }
            }

            if (n.triplet === 'start') {
              tripletGroup = [staveNote];
            } else if (n.triplet === 'mid' && tripletGroup.length > 0) {
              tripletGroup.push(staveNote);
            } else if (n.triplet === 'end' && tripletGroup.length > 0) {
              tripletGroup.push(staveNote);
              tuplets.push(new Tuplet(tripletGroup));
              tripletGroup = [];
            }

            vfNotes.push(staveNote);
          });

          const voice = new Voice({ numBeats, beatValue });
          voice.setStrict(false);
          voice.addTickables(vfNotes);

          const beams = Beam.generateBeams(vfNotes, {
            beamRests: false,
            maintainStemDirections: true,
          });

          const noteStartOffset = Math.max(10, stave.getNoteStartX() - x);
          new Formatter()
            .joinVoices([voice])
            .format([voice], Math.max(24, width - noteStartOffset - 10));

          voice.draw(context, stave);
          beams.forEach((b) => b.setContext(context).draw());
          ties.forEach((t) => t.setContext(context).draw());
          tuplets.forEach((tp) => tp.setContext(context).draw());

          if (showNoteNames) {
            measure.notes.forEach((n, nIdx) => {
              if (n.label && !n.isRest && vfNotes[nIdx]) {
                const isThisActive =
                  !!activeNote &&
                  activeNote.measureIdx === mIdx &&
                  activeNote.noteIdx === nIdx;
                const isThisWrong = wrongNoteKeys?.has(`${mIdx}-${nIdx}`) ?? false;
                rowLabelItems.push(
                  collectRowNoteLabel(
                    vfNotes[nIdx],
                    n.label,
                    isThisActive,
                    compactLabels,
                    isThisWrong,
                    lang
                  )
                );
              }
            });
          }

          // Highlight around the active note/rest in app indigo color (#4f46e5)
          if (activeNote && activeNote.measureIdx === mIdx && svg) {
            const activeVfNote = vfNotes[activeNote.noteIdx];
            const activeData = measure.notes[activeNote.noteIdx];
            if (activeVfNote) {
              const ys = activeVfNote.getYs();
              const cy = activeData?.isRest || ys.length === 0 ? y + 34 : ys[0];
              const cx = activeVfNote.getAbsoluteX() + Math.max(8, activeVfNote.getWidth() / 2);

              const activeKey = `${mIdx}-${activeNote.noteIdx}`;
              const isWrongActive = wrongNoteKeys?.has(activeKey) ?? false;
              const halo = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
              halo.setAttribute('cx', String(cx));
              halo.setAttribute('cy', String(cy));
              halo.setAttribute('r', '15');
              halo.setAttribute('fill', 'none');
              halo.setAttribute('stroke', isWrongActive ? '#ef4444' : '#4f46e5');
              halo.setAttribute('stroke-width', '2');
              svg.insertBefore(halo, svg.firstChild);
            }
          }

          if (selectMode && onMeasureSelect && overlayRef.current) {
            const boxTop = Math.max(0, y - 4);
            const boxHeight = Math.max(40, rowHeight - 8);
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.style.position = 'absolute';
            btn.style.left = `${(x / totalWidth) * 100}%`;
            btn.style.top = `${(boxTop / totalHeight) * 100}%`;
            btn.style.width = `${(width / totalWidth) * 100}%`;
            btn.style.height = `${(boxHeight / totalHeight) * 100}%`;
            btn.className =
              'pointer-events-auto rounded-md border-[1.5px] border-dashed border-indigo-500/60 bg-indigo-500/10 hover:bg-indigo-500/20 active:bg-indigo-500/25 cursor-pointer flex items-start justify-start p-1 transition-colors';
            btn.title = `Tocar a partir do compasso ${mIdx + 1}`;
            const badge = document.createElement('span');
            badge.className = 'text-[9px] font-bold text-indigo-700 leading-none select-none';
            badge.textContent = `C.${mIdx + 1}`;
            btn.appendChild(badge);
            btn.addEventListener('click', (e) => {
              e.stopPropagation();
              onMeasureSelect(mIdx);
            });
            overlayRef.current.appendChild(btn);
          }

          x += width;
        }

        if (showNoteNames && svg) {
          drawRowNoteLabels(svg, rowLabelItems, y, isMobileWidth, maxNotesInBar);
        }
      }
    };

    renderSheet();
    const observer = new ResizeObserver(() => renderSheet());
    observer.observe(container);
    return () => observer.disconnect();
  }, [exercise, activeNote, wrongNoteKeys, showNoteNames, lang, selectMode, onMeasureSelect]);

  useEffect(() => {
    if (!autoScroll || !activeNote) {
      lastScrolledRowRef.current = null;
      return;
    }

    const { measuresPerRow, rowHeight } = rowMetricsRef.current;
    const activeRow = Math.floor(activeNote.measureIdx / Math.max(1, measuresPerRow));
    const anchor = activeRowAnchorRef.current;
    if (!anchor) return;

    anchor.style.top = `${24 + activeRow * rowHeight}px`;
    anchor.style.height = `${rowHeight}px`;

    const rowChanged = lastScrolledRowRef.current !== activeRow;
    lastScrolledRowRef.current = activeRow;
    scrollRowIntoSafeView(anchor, rowChanged);
  }, [autoScroll, activeNote]);

  return (
    <div className="relative w-full select-none">
      <div
        ref={activeRowAnchorRef}
        aria-hidden="true"
        className="pointer-events-none absolute left-0 w-full"
        style={{ top: 0, height: 100 }}
      />
      <div ref={containerRef} className="w-full" />
      <div
        ref={overlayRef}
        className="pointer-events-none absolute inset-0 z-20"
      />
    </div>
  );
};

interface FullLessonSheetProps {
  lessonId: LessonId;
  instrumentId: InstrumentId;
  isPlaying: boolean;
  activeFullNote: {
    exerciseIdx: number;
    measureIdx: number;
    noteIdx: number;
  } | null;
  wrongNoteKeys?: Set<string>;
  showNoteNames: boolean;
  lang?: LanguageId;
  autoScroll: boolean;
  selectMode?: boolean;
  onMeasureSelect?: (exerciseIdx: number, measureIdx: number) => void;
}

export const FullLessonSheet: React.FC<FullLessonSheetProps> = ({
  lessonId,
  instrumentId,
  activeFullNote,
  wrongNoteKeys,
  showNoteNames,
  lang = 'pt',
  autoScroll,
  selectMode = false,
  onMeasureSelect,
}) => {
  const lessonMeta = LESSONS.find((l) => l.id === lessonId) ?? LESSONS[0];

  // Exclude the trailing "Variação" step from the fixed book page
  const bookExercises = useMemo(() => {
    const fixedSteps = lessonMeta.steps.filter((st) => st.label !== 'Variação');
    return fixedSteps.map((st) => ({
      stepInfo: st,
      exercise: generateLessonExercise(lessonId, instrumentId, st.step, 1),
    }));
  }, [lessonId, instrumentId, lessonMeta]);

  const wrongByExercise = useMemo(() => {
    const map = new Map<number, Set<string>>();
    if (!wrongNoteKeys || wrongNoteKeys.size === 0) return map;
    wrongNoteKeys.forEach((k) => {
      const dash = k.indexOf('-');
      if (dash === -1) return;
      const exIdx = Number(k.slice(0, dash));
      const rest = k.slice(dash + 1);
      if (!Number.isFinite(exIdx)) return;
      let set = map.get(exIdx);
      if (!set) {
        set = new Set<string>();
        map.set(exIdx, set);
      }
      set.add(rest);
    });
    return map;
  }, [wrongNoteKeys]);

  return (
    <div className={showNoteNames ? 'space-y-5' : 'space-y-3'}>
      {bookExercises.map(({ stepInfo, exercise }, exIdx) => {
        const isActiveExercise = activeFullNote?.exerciseIdx === exIdx;
        const exWrongKeys = wrongByExercise.get(exIdx);

        return (
          <div
            key={stepInfo.step}
            className="relative px-0 sm:px-2 pt-1"
          >
            {/* Exercise number positioned cleanly above the staff */}
            <div className="pl-1 sm:pl-2 mb-0.5 relative z-10 pointer-events-none">
              <span
                className={`font-serif text-xs font-bold ${
                  isActiveExercise ? 'text-indigo-700' : 'text-slate-600'
                }`}
              >
                {stepInfo.step}. {translateStepLabel(stepInfo.label, lang)}
              </span>
            </div>

            {/* Staff line */}
            <div className="w-full">
              <SingleLineSheet
                exercise={exercise}
                activeNote={
                  isActiveExercise && activeFullNote
                    ? {
                        measureIdx: activeFullNote.measureIdx,
                        noteIdx: activeFullNote.noteIdx,
                      }
                    : null
                }
                wrongNoteKeys={exWrongKeys}
                showNoteNames={showNoteNames}
                lang={lang}
                autoScroll={autoScroll}
                selectMode={selectMode}
                onMeasureSelect={
                  onMeasureSelect
                    ? (mIdx) => onMeasureSelect(exIdx, mIdx)
                    : undefined
                }
              />
            </div>
          </div>
        );
      })}
    </div>
  );
};
