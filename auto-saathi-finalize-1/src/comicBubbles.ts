/**
 * Refined Organic Oval Comic Speech Bubbles (Dynamic Content-Sized SVG)
 *
 * - Thin, crisp #191919 outline (1.85px desktop, 1.4px mobile via non-scaling-stroke)
 * - Pure opaque white interior (#FFFFFF), genuinely transparent exterior, zero drop shadow
 * - Automatically sized from actual measured text lines (compact for short lines, natural wrapping for longer lines)
 * - Compact, seamlessly integrated curved pointed tail (bottom-left & bottom-right)
 * - Smooth 0.96 -> 1.00 (200ms) entrance, progressive typing reveal, 1 -> 0.98 (165ms) exit
 */

export type TailDirection = 'bottom-left' | 'bottom-right';

export interface ActiveDialogueSpec {
  id: string;
  text: string;
  /** Projected viewport pixel X of the speaker's head/mouth */
  anchorX: number;
  /** Projected viewport pixel Y of the top of the speaker's head/face */
  anchorY: number;
  /** Preferred tail direction; auto-flipped if near viewport edge */
  preferredTail?: TailDirection;
  /** Optional vertical lift above anchorY (px) */
  liftY?: number;
}

const SVG_NS = 'http://www.w3.org/2000/svg';

interface BubbleInstance {
  id: string;
  el: HTMLDivElement;
  svgEl: SVGSVGElement;
  pathEl: SVGPathElement;
  textWrapEl: HTMLDivElement;
  textEl: HTMLParagraphElement;
  fullText: string;
  wrappedText: string;
  shownAtMs: number;
  typedChars: number;
  tail: TailDirection;
  lastKey: string;
  exiting: boolean;
  exitTimer: number | null;
}

function clamp(v: number, lo: number, hi: number): number {
  return v < lo ? lo : v > hi ? hi : v;
}

let measureCtx: CanvasRenderingContext2D | null = null;
function getMeasureCtx(): CanvasRenderingContext2D {
  if (!measureCtx) {
    const c = document.createElement('canvas');
    measureCtx = c.getContext('2d')!;
  }
  return measureCtx;
}

/**
 * Wraps text naturally into balanced lines (no forced breaks for short dialogues;
 * balances 2-line splits cleanly for medium/long dialogues).
 */
function measureAndWrap(
  text: string,
  fontSize: number,
  maxTextWidth: number
): { wrapped: string; textW: number; lineCount: number } {
  const ctx = getMeasureCtx();
  ctx.font = `600 ${fontSize}px "Kalam", cursive`;

  const singleW = ctx.measureText(text).width;
  if (singleW <= maxTextWidth) {
    return { wrapped: text, textW: singleW, lineCount: 1 };
  }

  // Greedy natural word-wrap targeting a balanced width so lines look even inside an oval
  const words = text.split(/\s+/);
  const targetW =
    singleW <= maxTextWidth * 1.85 ? Math.min(maxTextWidth, singleW * 0.56 + 14) : maxTextWidth;

  const lines: string[] = [];
  let current = '';
  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (current && ctx.measureText(candidate).width > targetW) {
      lines.push(current);
      current = word;
    } else {
      current = candidate;
    }
  }
  if (current) lines.push(current);

  let maxW = 0;
  for (const ln of lines) {
    const w = ctx.measureText(ln).width;
    if (w > maxW) maxW = w;
  }

  return { wrapped: lines.join('\n'), textW: maxW, lineCount: lines.length };
}

/**
 * Generates a single seamless closed organic oval SVG path with a compact,
 * naturally curved pointed tail (bottom-left or bottom-right) in exact pixel units.
 */
function buildOvalBubblePath(
  w: number,
  ovalH: number,
  tailH: number,
  tail: TailDirection
): { d: string; tipX: number; tipY: number } {
  const pad = 2;
  const rx = (w - pad * 2) * 0.5;
  const ry = (ovalH - pad * 2) * 0.5;
  const cx = w * 0.5;
  const cy = pad + ry;

  // Kappa for smooth organic ellipse cubic Beziers
  const kx = rx * 0.552;
  const ky = ry * 0.552;

  const top = cy - ry;
  const bottom = cy + ry;
  const left = cx - rx;
  const right = cx + rx;

  const tipY = ovalH + tailH - pad;

  if (tail === 'bottom-left') {
    // Compact curved tail emerging seamlessly from lower-left curve
    const baseOuterX = cx - rx * 0.52;
    const baseOuterY = cy + ry * 0.855;
    const baseInnerX = cx - rx * 0.24;
    const baseInnerY = cy + ry * 0.97;
    const tipX = Math.max(pad + 6, cx - rx * 0.68);

    const d = [
      `M ${baseOuterX.toFixed(1)} ${baseOuterY.toFixed(1)}`,
      `C ${(left + rx * 0.14).toFixed(1)} ${(bottom - ry * 0.12).toFixed(1)}, ${left.toFixed(1)} ${(cy + ky * 0.72).toFixed(1)}, ${left.toFixed(1)} ${cy.toFixed(1)}`,
      `C ${left.toFixed(1)} ${(cy - ky).toFixed(1)}, ${(cx - kx).toFixed(1)} ${top.toFixed(1)}, ${cx.toFixed(1)} ${top.toFixed(1)}`,
      `C ${(cx + kx).toFixed(1)} ${top.toFixed(1)}, ${right.toFixed(1)} ${(cy - ky).toFixed(1)}, ${right.toFixed(1)} ${cy.toFixed(1)}`,
      `C ${right.toFixed(1)} ${(cy + ky).toFixed(1)}, ${(cx + kx).toFixed(1)} ${bottom.toFixed(1)}, ${cx.toFixed(1)} ${bottom.toFixed(1)}`,
      `C ${(cx - rx * 0.1).toFixed(1)} ${bottom.toFixed(1)}, ${(baseInnerX + 6).toFixed(1)} ${(baseInnerY + 1).toFixed(1)}, ${baseInnerX.toFixed(1)} ${baseInnerY.toFixed(1)}`,
      `C ${(baseInnerX - 6).toFixed(1)} ${(baseInnerY + tailH * 0.55).toFixed(1)}, ${(tipX + 12).toFixed(1)} ${(tipY - 3).toFixed(1)}, ${tipX.toFixed(1)} ${tipY.toFixed(1)}`,
      `C ${(tipX + 8).toFixed(1)} ${(tipY - tailH * 0.42).toFixed(1)}, ${(baseOuterX - 1).toFixed(1)} ${(baseOuterY + tailH * 0.42).toFixed(1)}, ${baseOuterX.toFixed(1)} ${baseOuterY.toFixed(1)}`,
      'Z',
    ].join(' ');
    return { d, tipX, tipY };
  }

  // Mirrored compact curved tail emerging seamlessly from lower-right curve
  const baseOuterX = cx + rx * 0.52;
  const baseOuterY = cy + ry * 0.855;
  const baseInnerX = cx + rx * 0.24;
  const baseInnerY = cy + ry * 0.97;
  const tipX = Math.min(w - pad - 6, cx + rx * 0.68);

  const d = [
    `M ${baseInnerX.toFixed(1)} ${baseInnerY.toFixed(1)}`,
    `C ${(baseInnerX - 6).toFixed(1)} ${(baseInnerY + 1).toFixed(1)}, ${(cx + rx * 0.1).toFixed(1)} ${bottom.toFixed(1)}, ${cx.toFixed(1)} ${bottom.toFixed(1)}`,
    `C ${(cx - kx).toFixed(1)} ${bottom.toFixed(1)}, ${left.toFixed(1)} ${(cy + ky).toFixed(1)}, ${left.toFixed(1)} ${cy.toFixed(1)}`,
    `C ${left.toFixed(1)} ${(cy - ky).toFixed(1)}, ${(cx - kx).toFixed(1)} ${top.toFixed(1)}, ${cx.toFixed(1)} ${top.toFixed(1)}`,
    `C ${(cx + kx).toFixed(1)} ${top.toFixed(1)}, ${right.toFixed(1)} ${(cy - ky).toFixed(1)}, ${right.toFixed(1)} ${cy.toFixed(1)}`,
    `C ${right.toFixed(1)} ${(cy + ky * 0.72).toFixed(1)}, ${(right - rx * 0.14).toFixed(1)} ${(bottom - ry * 0.12).toFixed(1)}, ${baseOuterX.toFixed(1)} ${baseOuterY.toFixed(1)}`,
    `C ${(baseOuterX + 1).toFixed(1)} ${(baseOuterY + tailH * 0.42).toFixed(1)}, ${(tipX - 8).toFixed(1)} ${(tipY - tailH * 0.42).toFixed(1)}, ${tipX.toFixed(1)} ${tipY.toFixed(1)}`,
    `C ${(tipX - 12).toFixed(1)} ${(tipY - 3).toFixed(1)}, ${(baseInnerX + 6).toFixed(1)} ${(baseInnerY + tailH * 0.55).toFixed(1)}, ${baseInnerX.toFixed(1)} ${baseInnerY.toFixed(1)}`,
    'Z',
  ].join(' ');
  return { d, tipX, tipY };
}

export class ComicBubbleManager {
  private container: HTMLElement;
  private instances = new Map<string, BubbleInstance>();

  constructor(container: HTMLElement) {
    this.container = container;
  }

  public update(
    activeSpecs: ActiveDialogueSpec[],
    vw: number,
    vh: number,
    nowMs: number,
    reducedMotion: boolean
  ): void {
    const activeIds = new Set<string>();
    const placedRects: Array<{ x: number; y: number; w: number; h: number }> = [];

    const isMobile = vw <= 640;
    const fontSize = isMobile ? 14.5 : 17;
    const lineHeightPx = fontSize * 1.32;
    const padX = isMobile ? 16 : 20;
    const padY = isMobile ? 11 : 13;
    const tailH = isMobile ? 14 : 18;
    const maxTextW = isMobile ? Math.min(185, vw - 108) : 225;

    const padLeft = isMobile ? 10 : 18;
    const padRight = isMobile ? 44 : 62;
    const minTop = isMobile ? 154 : 184;
    const maxBottom = vh - (isMobile ? 76 : 64);

    for (const spec of activeSpecs) {
      activeIds.add(spec.id);
      let inst = this.instances.get(spec.id);

      const { wrapped, textW, lineCount } = measureAndWrap(spec.text, fontSize, maxTextW);

      // Compute compact, content-driven oval dimensions with proper curve clearance
      const ovalW = Math.round(Math.max(124, textW + padX * 2 + (lineCount === 1 ? 14 : 22)));
      const ovalH = Math.round(lineCount * lineHeightPx + padY * 2 + (lineCount === 1 ? 6 : 12));
      const totalH = ovalH + tailH;

      // Dynamically choose tail direction based on speaker's screen position
      let tail: TailDirection =
        spec.preferredTail ?? (spec.anchorX < vw * 0.5 ? 'bottom-left' : 'bottom-right');

      const geomCandidate = buildOvalBubblePath(ovalW, ovalH, tailH, tail);
      if (tail === 'bottom-left') {
        const testLeft = spec.anchorX + 6 - geomCandidate.tipX;
        if (testLeft + ovalW > vw - padRight) {
          tail = 'bottom-right';
        }
      } else {
        const testLeft = spec.anchorX - 6 - geomCandidate.tipX;
        if (testLeft < padLeft) {
          tail = 'bottom-left';
        }
      }

      const geom =
        tail === (spec.preferredTail ?? (spec.anchorX < vw * 0.5 ? 'bottom-left' : 'bottom-right'))
          ? geomCandidate
          : buildOvalBubblePath(ovalW, ovalH, tailH, tail);

      // Anchor pointed tail tip directly toward speaker's head/mouth without covering face
      const aimOffsetX = tail === 'bottom-left' ? 8 : -8;
      const liftY = spec.liftY ?? 10;

      let left = spec.anchorX + aimOffsetX - geom.tipX;
      let top = spec.anchorY - liftY - geom.tipY;

      left = clamp(left, padLeft, Math.max(padLeft, vw - padRight - ovalW));
      top = clamp(top, minTop, Math.max(minTop, maxBottom - totalH));

      // Non-overlap resolution for simultaneous farewell bubbles
      for (const other of placedRects) {
        const overlapX = left < other.x + other.w + 10 && left + ovalW + 10 > other.x;
        const overlapY = top < other.y + other.h + 8 && top + totalH + 8 > other.y;
        if (overlapX && overlapY) {
          const liftedTop = other.y - totalH - 8;
          if (liftedTop >= minTop) {
            top = liftedTop;
          } else {
            const shiftRight = other.x + other.w + 12;
            const shiftLeft = other.x - ovalW - 12;
            if (shiftRight + ovalW <= vw - padRight) {
              left = shiftRight;
            } else if (shiftLeft >= padLeft) {
              left = shiftLeft;
            }
          }
        }
      }

      placedRects.push({ x: left, y: top, w: ovalW, h: totalH });

      const geomKey = `${ovalW}x${totalH}:${tail}`;

      if (!inst) {
        inst = this.createInstance(spec.id, spec.text, wrapped, tail, ovalW, ovalH, totalH, geom.d, geomKey, nowMs);
        this.instances.set(spec.id, inst);
        this.container.appendChild(inst.el);
      } else if (inst.exiting) {
        if (inst.exitTimer !== null) {
          window.clearTimeout(inst.exitTimer);
          inst.exitTimer = null;
        }
        inst.exiting = false;
        inst.el.classList.remove('is-exiting');
        inst.el.classList.add('is-visible');
      }

      if (inst.lastKey !== geomKey || inst.wrappedText !== wrapped) {
        inst.lastKey = geomKey;
        inst.tail = tail;
        inst.wrappedText = wrapped;
        inst.svgEl.setAttribute('viewBox', `0 0 ${ovalW} ${totalH}`);
        inst.pathEl.setAttribute('d', geom.d);
        inst.el.dataset.tail = tail;
        inst.textWrapEl.style.height = `${ovalH}px`;
      }

      // Progressive natural typing animation (stable bubble size — zero wobble or resize)
      const elapsedSinceShow = Math.max(0, nowMs - inst.shownAtMs);
      const typingDurationMs = Math.min(460, Math.max(220, inst.wrappedText.length * 12));
      const targetChars = reducedMotion
        ? inst.wrappedText.length
        : Math.min(
            inst.wrappedText.length,
            Math.max(1, Math.ceil((elapsedSinceShow / typingDurationMs) * inst.wrappedText.length))
          );
      if (targetChars !== inst.typedChars) {
        inst.typedChars = targetChars;
        inst.textEl.textContent = inst.wrappedText.slice(0, targetChars);
      }

      inst.el.style.width = `${ovalW}px`;
      inst.el.style.height = `${totalH}px`;
      inst.textEl.style.fontSize = `${fontSize}px`;

      const isVisible = inst.el.classList.contains('is-visible');
      const scaleVal = reducedMotion ? 1 : isVisible ? 1 : 0.96;
      inst.el.style.transform = `translate3d(${left.toFixed(1)}px, ${top.toFixed(1)}px, 0) scale(${scaleVal})`;

      if (!isVisible) {
        requestAnimationFrame(() => {
          if (inst && !inst.exiting) {
            inst.el.classList.add('is-visible');
          }
        });
      }
    }

    // Smoothly fade out any dialogues no longer active (165ms, scale 1 -> 0.98)
    for (const [id, inst] of this.instances.entries()) {
      if (!activeIds.has(id) && !inst.exiting) {
        inst.exiting = true;
        inst.el.classList.remove('is-visible');
        inst.el.classList.add('is-exiting');
        inst.el.style.transform = inst.el.style.transform.replace(/scale\([^)]+\)/, 'scale(0.98)');
        inst.exitTimer = window.setTimeout(() => {
          inst.el.remove();
          this.instances.delete(id);
        }, 180);
      }
    }
  }

  private createInstance(
    id: string,
    fullText: string,
    wrappedText: string,
    tail: TailDirection,
    ovalW: number,
    ovalH: number,
    totalH: number,
    pathD: string,
    geomKey: string,
    nowMs: number
  ): BubbleInstance {
    const el = document.createElement('div');
    el.className = 'comic-bubble';
    el.dataset.bubbleId = id;
    el.dataset.tail = tail;

    const svgEl = document.createElementNS(SVG_NS, 'svg');
    svgEl.setAttribute('viewBox', `0 0 ${ovalW} ${totalH}`);
    svgEl.setAttribute('class', 'comic-bubble-svg');
    svgEl.setAttribute('aria-hidden', 'true');

    const pathEl = document.createElementNS(SVG_NS, 'path');
    pathEl.setAttribute('class', 'comic-bubble-path');
    pathEl.setAttribute('d', pathD);
    svgEl.appendChild(pathEl);

    const textWrapEl = document.createElement('div');
    textWrapEl.className = 'comic-bubble-text-wrap';
    textWrapEl.style.height = `${ovalH}px`;

    const textEl = document.createElement('p');
    textEl.className = 'comic-bubble-text';
    textEl.textContent = wrappedText.slice(0, 1);

    textWrapEl.appendChild(textEl);
    el.appendChild(svgEl);
    el.appendChild(textWrapEl);

    return {
      id,
      el,
      svgEl,
      pathEl,
      textWrapEl,
      textEl,
      fullText,
      wrappedText,
      shownAtMs: nowMs,
      typedChars: 1,
      tail,
      lastKey: geomKey,
      exiting: false,
      exitTimer: null,
    };
  }
}
