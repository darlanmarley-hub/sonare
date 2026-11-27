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
  Voice,
} from 'vexflow';
import { generateLessonExercise, LESSONS, type LessonId } from '../music/lessons';
import type { Exercise, InstrumentId } from '../music/types';

interface SingleLineSheetProps {
  exercise: Exercise;
  activeNote: { measureIdx: number; noteIdx: number } | null;
  showNoteNames: boolean;
  selectMode?: boolean;
  onMeasureSelect?: (measureIdx: number) => void;
}

const SingleLineSheet: React.FC<SingleLineSheetProps> = ({
  exercise,
  activeNote,
  showNoteNames,
  selectMode,
  onMeasureSelect,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const renderSheet = () => {
      container.innerHTML = '';

      const availableWidth = container.clientWidth > 0 ? container.clientWidth : 600;
      const isMobileWidth = availableWidth < 520;
      const measuresPerRow = showNoteNames
        ? isMobileWidth
          ? 2
          : 4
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
      const firstExtra = Math.min(48, Math.round(totalWidth * (isMobileWidth ? 0.14 : 0.08)));
      const rowHeight = showNoteNames
        ? isMobileWidth
          ? 106
          : 102
        : isMobileWidth
        ? 88
        : 84;
      const totalHeight = rows * rowHeight + 16;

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
        const y = 20 + r * rowHeight;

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
            stave.addTimeSignature(exercise.timeSignature);
          }
          if (isVeryLast) {
            stave.setEndBarType(3);
          }

          stave.setContext(context).draw();

          const vfNotes: StaveNote[] = [];
          const ties: StaveTie[] = [];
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

            if (showNoteNames && n.label && !n.isRest) {
              const labelAnn = new Annotation(n.label)
                .setFont('Inter', 9, '500')
                .setVerticalJustification(Annotation.VerticalJustify.BOTTOM);
              staveNote.addModifier(labelAnn);
            }

            if (
              activeNote &&
              activeNote.measureIdx === mIdx &&
              activeNote.noteIdx === nIdx
            ) {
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

            vfNotes.push(staveNote);
          });

          const voice = new Voice({ numBeats, beatValue });
          voice.setStrict(false);
          voice.addTickables(vfNotes);

          const beams = Beam.generateBeams(vfNotes, {
            beamRests: false,
            maintainStemDirections: true,
          });

          const noteStartOffset = isFirstInRow ? (isVeryFirst ? 68 : 44) : 8;
          new Formatter()
            .joinVoices([voice])
            .format([voice], Math.max(24, width - noteStartOffset - 8));

          voice.draw(context, stave);
          beams.forEach((b) => b.setContext(context).draw());
          ties.forEach((t) => t.setContext(context).draw());

          // Highlight around the active note/rest in app indigo color (#4f46e5)
          if (activeNote && activeNote.measureIdx === mIdx && svg) {
            const activeVfNote = vfNotes[activeNote.noteIdx];
            const activeData = measure.notes[activeNote.noteIdx];
            if (activeVfNote) {
              const ys = activeVfNote.getYs();
              const cy = activeData?.isRest || ys.length === 0 ? y + 34 : ys[0];
              const cx = activeVfNote.getAbsoluteX() + Math.max(8, activeVfNote.getWidth() / 2);

              const halo = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
              halo.setAttribute('cx', String(cx));
              halo.setAttribute('cy', String(cy));
              halo.setAttribute('r', '15');
              halo.setAttribute('fill', 'none');
              halo.setAttribute('stroke', '#4f46e5');
              halo.setAttribute('stroke-width', '2');
              svg.insertBefore(halo, svg.firstChild);
            }
          }

          if (selectMode && onMeasureSelect && svg) {
            const hit = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
            hit.setAttribute('x', String(x));
            hit.setAttribute('y', String(y - 4));
            hit.setAttribute('width', String(width));
            hit.setAttribute('height', String(rowHeight - 8));
            hit.setAttribute('rx', '6');
            hit.setAttribute('fill', 'rgba(99, 102, 241, 0.08)');
            hit.setAttribute('stroke', 'rgba(99, 102, 241, 0.5)');
            hit.setAttribute('stroke-width', '1.5');
            hit.setAttribute('stroke-dasharray', '4 3');
            hit.style.cursor = 'pointer';
            hit.addEventListener('click', (e) => {
              e.stopPropagation();
              onMeasureSelect(mIdx);
            });
            svg.appendChild(hit);
          }

          x += width;
        }
      }
    };

    renderSheet();
    const observer = new ResizeObserver(() => renderSheet());
    observer.observe(container);
    return () => observer.disconnect();
  }, [exercise, activeNote, showNoteNames, selectMode, onMeasureSelect]);

  return <div ref={containerRef} className="w-full select-none" />;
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
  showNoteNames: boolean;
  autoScroll: boolean;
  selectMode?: boolean;
  onMeasureSelect?: (exerciseIdx: number, measureIdx: number) => void;
}

export const FullLessonSheet: React.FC<FullLessonSheetProps> = ({
  lessonId,
  instrumentId,
  isPlaying,
  activeFullNote,
  showNoteNames,
  autoScroll,
  selectMode = false,
  onMeasureSelect,
}) => {
  const lessonMeta = LESSONS.find((l) => l.id === lessonId) ?? LESSONS[0];
  const activeRowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (autoScroll && activeFullNote && activeRowRef.current) {
      activeRowRef.current.scrollIntoView({
        behavior: 'smooth',
        block: 'center',
      });
    }
  }, [autoScroll, isPlaying, activeFullNote]);

  // Exclude the trailing "Variação" step from the fixed book page
  const bookExercises = useMemo(() => {
    const fixedSteps = lessonMeta.steps.slice(0, -1);
    return fixedSteps.map((st) => ({
      stepInfo: st,
      exercise: generateLessonExercise(lessonId, instrumentId, st.step, 1),
    }));
  }, [lessonId, instrumentId, lessonMeta]);

  return (
    <div className="space-y-0.5">
      {bookExercises.map(({ stepInfo, exercise }, exIdx) => {
        const isActiveExercise = activeFullNote?.exerciseIdx === exIdx;

        return (
          <div
            key={stepInfo.step}
            ref={isActiveExercise ? activeRowRef : undefined}
            className="relative px-0 sm:px-2 pt-1"
          >
            {/* Exercise number positioned above the start of the staff */}
            <div className="pl-1 sm:pl-2 -mb-3 relative z-10 pointer-events-none">
              <span
                className={`font-serif text-xs font-bold ${
                  isActiveExercise ? 'text-indigo-700' : 'text-slate-600'
                }`}
              >
                {stepInfo.step}.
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
                showNoteNames={showNoteNames}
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
