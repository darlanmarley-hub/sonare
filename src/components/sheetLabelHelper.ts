import type { StaveNote } from 'vexflow';
import { translateNoteLabel, type LanguageId } from '../i18n/translations';

export interface RowNoteLabelItem {
  x: number;
  text: string;
  isActive: boolean;
  isWrong?: boolean;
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
  compact: boolean,
  isWrong = false,
  lang: LanguageId = 'pt'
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
    text: formatNoteLabel(translateNoteLabel(label, lang), compact),
    isActive,
    isWrong,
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
    textEl.setAttribute(
      'fill',
      item.isWrong ? '#ef4444' : item.isActive ? '#4f46e5' : '#64748b'
    );
    textEl.style.fontWeight = '400';
    textEl.textContent = item.text;
    svg.appendChild(textEl);
  }
}

let lastAutoScrollAt = 0;
let isScrubbingActive = false;

export function setScrubbingActive(active: boolean): void {
  isScrubbingActive = active;
}

/**
 * Smoothly scrolls `el` into the upper-middle reading zone (~26% from top,
 * clear of the sticky header and fixed bottom playback bar) so the musician
 * can see the active line and read upcoming measures below it.
 * During active scrubber dragging, scrolls immediately without cooldown.
 */
export function scrollRowIntoSafeView(el: HTMLElement, force = false): void {
  const rect = el.getBoundingClientRect();
  const topSafe = 84;
  const bottomSafe = window.innerHeight - 170;
  const isOutOfView = rect.top < topSafe || rect.bottom > bottomSafe;

  if (!force && !isOutOfView && !isScrubbingActive) return;

  const now = Date.now();
  if (!force && !isScrubbingActive && now - lastAutoScrollAt < 650) return;

  // Target ~26% from the top (or at least 92px below sticky header)
  const desiredTopInViewport = Math.max(92, Math.round(window.innerHeight * 0.26));
  const delta = rect.top - desiredTopInViewport;

  // Skip tiny micro-scrolls (< 24px) to keep reading steady
  if (Math.abs(delta) < 24 && !isOutOfView && !isScrubbingActive) return;

  lastAutoScrollAt = now;
  const targetScrollY = Math.max(0, window.scrollY + delta);
  window.scrollTo({
    top: targetScrollY,
    behavior: isScrubbingActive ? 'auto' : 'smooth',
  });
}
