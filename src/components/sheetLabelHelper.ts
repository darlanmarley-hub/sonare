import type { StaveNote } from 'vexflow';

export interface RowNoteLabelItem {
  x: number;
  text: string;
  isActive: boolean;
  bottomY: number;
}

/**
 * Formats a note label, stripping the trailing octave digit when compact
 * mode is active (mobile or dense measures) to prevent horizontal crowding.
 */
export function formatNoteLabel(label: string, compact: boolean): string {
  return compact ? label.replace(/\d+$/, '') : label;
}

/**
 * Extracts horizontal center, bottom Y bound, and formatted text for a drawn StaveNote.
 */
export function collectRowNoteLabel(
  vfNote: StaveNote,
  label: string,
  isActive: boolean,
  compact: boolean
): RowNoteLabelItem {
  const headX = vfNote.getNoteHeadBeginX();
  const x = Number.isFinite(headX) ? headX + 5 : vfNote.getAbsoluteX() + 6;
  const ys = vfNote.getYs();
  const maxHeadY = ys.length > 0 ? Math.max(...ys) : 0;
  const bb = vfNote.getBoundingBox();
  const bbBottom = bb ? bb.getY() + bb.getH() : maxHeadY;
  const bottomY = Math.max(maxHeadY + 10, bbBottom);

  return {
    x,
    text: formatNoteLabel(label, compact),
    isActive,
    bottomY,
  };
}

/**
 * Draws note labels on a uniform baseline below the staff, automatically
 * staggering overlapping adjacent labels onto up to 3 vertical tiers so
 * dense mobile measures stay readable.
 */
export function drawRowNoteLabels(
  svg: SVGSVGElement,
  items: RowNoteLabelItem[],
  staveY: number,
  isMobileWidth: boolean,
  maxNotesInBar: number
): void {
  if (items.length === 0) return;

  const compact = isMobileWidth || maxNotesInBar >= 6;
  const fontSize = isMobileWidth
    ? maxNotesInBar >= 10
      ? 12.5
      : 13.5
    : compact
    ? 12
    : 13;
  const tierStep = isMobileWidth ? 15 : compact ? 13.5 : 15;

  const maxNoteBottom = Math.max(...items.map((it) => it.bottomY));
  const baseY = Math.max(staveY + 84, maxNoteBottom + 11);

  const tierRightEdges = [-Infinity, -Infinity];
  const sorted = [...items].sort((a, b) => a.x - b.x);

  for (const item of sorted) {
    const estWidth = item.text.length * (fontSize * 0.56) + 2;
    const left = item.x - estWidth / 2;
    const right = item.x + estWidth / 2;

    let tier = tierRightEdges.findIndex((edge) => left >= edge);
    if (tier === -1) {
      tier = tierRightEdges.indexOf(Math.min(...tierRightEdges));
    }
    tierRightEdges[tier] = right;

    const textEl = document.createElementNS('http://www.w3.org/2000/svg', 'text');
    textEl.setAttribute('x', String(item.x));
    textEl.setAttribute('y', String(baseY + tier * tierStep));
    textEl.setAttribute('text-anchor', 'middle');
    textEl.setAttribute('font-family', 'Inter, system-ui, sans-serif');
    textEl.setAttribute('font-size', String(fontSize));
    textEl.setAttribute('font-weight', 'normal');
    textEl.setAttribute('stroke', 'none');
    textEl.setAttribute('fill', item.isActive ? '#4f46e5' : '#64748b');
    textEl.style.fontWeight = '400';
    textEl.textContent = item.text;
    svg.appendChild(textEl);
  }
}

/**
 * Smoothly scrolls `el` into the comfortable viewport zone (above the fixed
 * bottom playback bar and below the top header) when `force` is true or when
 * the element is outside the visible safe area.
 */
export function scrollRowIntoSafeView(el: HTMLElement, force = false): void {
  const rect = el.getBoundingClientRect();
  const topSafe = 72;
  const bottomSafe = window.innerHeight - 160;
  const isOutOfView = rect.top < topSafe || rect.bottom > bottomSafe;

  if (force || isOutOfView) {
    el.scrollIntoView({
      behavior: 'smooth',
      block: 'center',
    });
  }
}
