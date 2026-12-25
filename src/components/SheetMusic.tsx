import React, { useEffect, useRef } from 'react';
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
import type { Exercise } from '../music/types';
import {
  collectRowNoteLabel,
  drawRowNoteLabels,
  scrollRowIntoSafeView,
  type RowNoteLabelItem,
} from './sheetLabelHelper';
import type { LanguageId } from '../i18n/translations';

interface SheetMusicProps {
  exercise: Exercise;
  activeNote: { measureIdx: number; noteIdx: number } | null;
  wrongNoteKeys?: Set<string>;
  showNoteNames: boolean;
  lang?: LanguageId;
  autoScroll?: boolean;
  selectMode?: boolean;
  onMeasureSelect?: (measureIdx: number) => void;
}

function mapDuration(dur: string, isRest?: boolean): string {
  return isRest ? `${dur}r` : dur;
}

interface SystemRowProps {
  exercise: Exercise;
  rowIndex: number;
  measuresPerRow: number;
  activeNote: { measureIdx: number; noteIdx: number } | null;
  wrongNoteKeys?: Set<string>;
  showNoteNames: boolean;
  lang: LanguageId;
  isActiveRow: boolean;
  autoScroll: boolean;
  selectMode?: boolean;
  onMeasureSelect?: (measureIdx: number) => void;
}

const SystemRow: React.FC<SystemRowProps> = ({
  exercise,
  rowIndex,
  measuresPerRow,
  activeNote,
  wrongNoteKeys,
  showNoteNames,
  lang,
  isActiveRow,
  autoScroll,
  selectMode,
  onMeasureSelect,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const rowWrapperRef = useRef<HTMLDivElement>(null);
  const wasActiveRowRef = useRef<boolean>(false);

  useEffect(() => {
    if (!autoScroll || !isActiveRow || !rowWrapperRef.current) {
      wasActiveRowRef.current = false;
      return;
    }

    const enteredNewRow = !wasActiveRowRef.current;
    wasActiveRowRef.current = true;
    scrollRowIntoSafeView(rowWrapperRef.current, enteredNewRow);
  }, [autoScroll, isActiveRow, activeNote]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const renderRow = () => {
      container.innerHTML = '';
      if (overlayRef.current) {
        overlayRef.current.innerHTML = '';
      }

      const startIdx = rowIndex * measuresPerRow;
      const endIdx = Math.min(exercise.measures.length, startIdx + measuresPerRow);
      const countInRow = endIdx - startIdx;
      const availableWidth = container.clientWidth > 0 ? container.clientWidth : 740;
      const isMobileWidth = availableWidth < 520;
      const leftMargin = isMobileWidth ? 4 : 8;
      const rightPadding = isMobileWidth ? 4 : 8;
      const usableWidth = availableWidth - leftMargin - rightPadding;
      const firstExtra = countInRow > 1 ? Math.min(64, Math.round(availableWidth * 0.09)) : 0;
      const baseWidth = (usableWidth - firstExtra) / countInRow;
      const totalWidth = availableWidth;
      const totalHeight = showNoteNames ? (isMobileWidth ? 180 : 172) : 126;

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

      let x = leftMargin;
      const y = 26;
      let prevBarTieOut: StaveNote | null = null;
      const rowLabelItems: RowNoteLabelItem[] = [];
      const maxNotesInRow = Math.max(
        1,
        ...exercise.measures.slice(startIdx, endIdx).map((m) => m.notes.length)
      );
      const compactLabels = isMobileWidth || maxNotesInRow >= 6;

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
          const vfDur = mapDuration(n.duration, n.isRest);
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
              .setFont('Georgia', 16, 'bold')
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

        const noteStartOffset = Math.max(12, stave.getNoteStartX() - x);
        new Formatter()
          .joinVoices([voice])
          .format([voice], Math.max(40, width - noteStartOffset - 12));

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

            const isWrongActive = wrongNoteKeys?.has(`${mIdx}-${activeNote.noteIdx}`) ?? false;
            const halo = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
            halo.setAttribute('cx', String(cx));
            halo.setAttribute('cy', String(cy));
            halo.setAttribute('r', '16');
            halo.setAttribute('fill', 'none');
            halo.setAttribute('stroke', isWrongActive ? '#ef4444' : '#4f46e5');
            halo.setAttribute('stroke-width', '2');
            svg.insertBefore(halo, svg.firstChild);
          }
        }

        if (selectMode && onMeasureSelect && overlayRef.current) {
          const boxTop = Math.max(0, y - 6);
          const boxHeight = 96;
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
        drawRowNoteLabels(svg, rowLabelItems, y, isMobileWidth, maxNotesInRow);
      }
    };

    renderRow();
    const observer = new ResizeObserver(() => renderRow());
    observer.observe(container);
    return () => observer.disconnect();
  }, [exercise, rowIndex, measuresPerRow, activeNote, wrongNoteKeys, showNoteNames, lang, selectMode, onMeasureSelect]);

  return (
    <div ref={rowWrapperRef} className="relative">
      <div ref={containerRef} className="w-full select-none" />
      <div
        ref={overlayRef}
        className="pointer-events-none absolute inset-0 z-20"
      />
    </div>
  );
};

export const SheetMusic: React.FC<SheetMusicProps> = ({
  exercise,
  activeNote,
  wrongNoteKeys,
  showNoteNames,
  lang = 'pt',
  autoScroll = true,
  selectMode = false,
  onMeasureSelect,
}) => {
  const [isMobile, setIsMobile] = React.useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < 640 : false
  );

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < 640);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const maxNotesInBar = Math.max(
    1,
    ...exercise.measures.map((m) => m.notes.length)
  );
  const measuresPerRow = showNoteNames
    ? isMobile || maxNotesInBar >= 6
      ? 1
      : Math.min(2, exercise.measures.length)
    : maxNotesInBar >= 10
    ? isMobile
      ? 1
      : 2
    : maxNotesInBar >= 6
    ? isMobile
      ? 1
      : 2
    : isMobile
    ? 2
    : 4;
  const rows = Math.ceil(exercise.measures.length / measuresPerRow);

  return (
    <div className={`w-full py-1 ${showNoteNames ? 'space-y-2' : 'space-y-1'}`}>
      {Array.from({ length: rows }).map((_, rIdx) => {
        const start = rIdx * measuresPerRow;
        const end = start + measuresPerRow;
        const isActiveRow =
          activeNote !== null &&
          activeNote.measureIdx >= start &&
          activeNote.measureIdx < end;

        return (
          <SystemRow
            key={`${exercise.id}-row-${rIdx}`}
            exercise={exercise}
            rowIndex={rIdx}
            measuresPerRow={measuresPerRow}
            activeNote={activeNote}
            wrongNoteKeys={wrongNoteKeys}
            showNoteNames={showNoteNames}
            lang={lang}
            isActiveRow={isActiveRow}
            autoScroll={autoScroll}
            selectMode={selectMode}
            onMeasureSelect={onMeasureSelect}
          />
        );
      })}
    </div>
  );
};
