import React, { useEffect, useId, useRef, useState } from 'react';

export type HologramProductKind =
  | 'iphone16'
  | 'applewatch'
  | 'ps5'
  | 'earbuds'
  | 'keyboard'
  | 'headphone';

export interface FloatingHologramProductProps {
  src: string;
  alt: string;
  name: string;
  info?: string;
  productKind?: HologramProductKind;
  position: string;
  size?: {
    mobile?: number;
    tablet?: number;
    desktop?: number;
  };
  ringScale?: number;
  ringRotation?: number;
  floatDuration?: number;
  floatDelay?: number;
  glowIntensity?: number;
  reducedMotion?: boolean;
  hideOnMobile?: boolean;
  /** 'absolute' = positioned around the chest (tablet/desktop); 'inline' = in-flow mobile row item */
  layout?: 'absolute' | 'inline';
  onClick?: () => void;
}

const transparentPngCache = new Map<string, string>();

/**
 * Isolates a studio 3D product render on a pitch-black (#000000) background into a
 * 100% transparent-background RGBA PNG data URL using exterior-connected flood-fill
 * alpha matting, soft silhouette edge feathering, and automatic bounding-box framing.
 * Dark regions inside the product (screens, watch faces, earcups) remain 100% opaque.
 */
function isolateProductToTransparentPng(imageSrc: string): Promise<string> {
  if (transparentPngCache.has(imageSrc)) {
    return Promise.resolve(transparentPngCache.get(imageSrc)!);
  }

  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      try {
        const w = 420;
        const h = 420;
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d', { willReadFrequently: true });
        if (!ctx) {
          resolve(imageSrc);
          return;
        }

        ctx.drawImage(img, 0, 0, w, h);
        const imgData = ctx.getImageData(0, 0, w, h);
        const data = imgData.data;
        const total = w * h;

        // 1. Exterior-connected flood-fill from all 4 borders to identify background pixels
        const visited = new Uint8Array(total);
        const isBg = new Uint8Array(total);
        const queue = new Int32Array(total);
        let head = 0;
        let tail = 0;

        const isDarkBgPixel = (idx: number): boolean => {
          const p = idx << 2;
          const r = data[p];
          const g = data[p + 1];
          const b = data[p + 2];
          const maxC = Math.max(r, g, b);
          return maxC < 24;
        };

        const enqueueIfBg = (x: number, y: number) => {
          if (x < 0 || x >= w || y < 0 || y >= h) return;
          const idx = y * w + x;
          if (visited[idx]) return;
          visited[idx] = 1;
          if (isDarkBgPixel(idx)) {
            isBg[idx] = 1;
            queue[tail++] = idx;
          }
        };

        for (let x = 0; x < w; x++) {
          enqueueIfBg(x, 0);
          enqueueIfBg(x, h - 1);
        }
        for (let y = 0; y < h; y++) {
          enqueueIfBg(0, y);
          enqueueIfBg(w - 1, y);
        }

        while (head < tail) {
          const curr = queue[head++];
          const cx = curr % w;
          const cy = (curr / w) | 0;
          enqueueIfBg(cx + 1, cy);
          enqueueIfBg(cx - 1, cy);
          enqueueIfBg(cx, cy + 1);
          enqueueIfBg(cx, cy - 1);
        }

        // 2. Apply alpha = 0 to exterior background & smooth anti-aliased feather along the boundary
        let minX = w;
        let minY = h;
        let maxX = 0;
        let maxY = 0;

        for (let y = 0; y < h; y++) {
          for (let x = 0; x < w; x++) {
            const idx = y * w + x;
            const p = idx << 2;

            if (isBg[idx]) {
              data[p + 3] = 0;
              continue;
            }

            // Check 1-2px neighborhood for background boundary to feather silhouette smoothly
            let nearBgCount = 0;
            for (let dy = -2; dy <= 2; dy++) {
              const ny = y + dy;
              if (ny < 0 || ny >= h) continue;
              for (let dx = -2; dx <= 2; dx++) {
                const nx = x + dx;
                if (nx < 0 || nx >= w) continue;
                if (isBg[ny * w + nx]) nearBgCount++;
              }
            }

            if (nearBgCount > 0) {
              const maxC = Math.max(data[p], data[p + 1], data[p + 2]);
              const lumAlpha = Math.min(1, Math.max(0, (maxC - 12) / 38));
              const edgeFactor = Math.max(0.15, 1 - nearBgCount / 18);
              data[p + 3] = Math.round(255 * Math.min(1, Math.max(lumAlpha, edgeFactor * lumAlpha * 1.35)));
            } else {
              data[p + 3] = 255;
            }

            if (data[p + 3] > 25) {
              if (x < minX) minX = x;
              if (x > maxX) maxX = x;
              if (y < minY) minY = y;
              if (y > maxY) maxY = y;
            }
          }
        }

        ctx.putImageData(imgData, 0, 0);

        // 3. Auto-frame the isolated 3D object centered with clean breathing room
        if (maxX > minX && maxY > minY) {
          const outCanvas = document.createElement('canvas');
          const outSize = 380;
          outCanvas.width = outSize;
          outCanvas.height = outSize;
          const outCtx = outCanvas.getContext('2d')!;

          const bw = maxX - minX + 1;
          const bh = maxY - minY + 1;
          const targetSpan = outSize * 0.86;
          const scale = Math.min(targetSpan / bw, targetSpan / bh);
          const drawW = bw * scale;
          const drawH = bh * scale;
          const dx = (outSize - drawW) / 2;
          const dy = (outSize - drawH) / 2;

          outCtx.drawImage(canvas, minX, minY, bw, bh, dx, dy, drawW, drawH);
          const dataUrl = outCanvas.toDataURL('image/png');
          transparentPngCache.set(imageSrc, dataUrl);
          resolve(dataUrl);
          return;
        }

        const fallbackUrl = canvas.toDataURL('image/png');
        transparentPngCache.set(imageSrc, fallbackUrl);
        resolve(fallbackUrl);
      } catch {
        resolve(imageSrc);
      }
    };
    img.onerror = () => resolve(imageSrc);
    img.src = imageSrc;
  });
}

export const FloatingHologramProduct: React.FC<FloatingHologramProductProps> = ({
  src,
  alt,
  name,
  info,
  position,
  size = { mobile: 88, tablet: 112, desktop: 128 },
  ringScale = 1.3,
  ringRotation = -15,
  floatDuration = 5.4,
  floatDelay = 0,
  glowIntensity = 1,
  reducedMotion = false,
  hideOnMobile = false,
  layout = 'absolute',
  onClick,
}) => {
  const uid = useId().replace(/:/g, '');
  const [hovered, setHovered] = useState(false);
  const [pointerTilt, setPointerTilt] = useState({ x: 0, y: 0 });
  const [resolvedSrc, setResolvedSrc] = useState<string>(
    transparentPngCache.get(src) || src
  );
  const buttonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    let active = true;
    isolateProductToTransparentPng(src).then((isolatedUrl) => {
      if (active) setResolvedSrc(isolatedUrl);
    });
    return () => {
      active = false;
    };
  }, [src]);

  const handlePointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (reducedMotion || !buttonRef.current) return;
    const rect = buttonRef.current.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    setPointerTilt({
      x: Math.max(-1, Math.min(1, nx)) * 7,
      y: Math.max(-1, Math.min(1, -ny)) * 6,
    });
  };

  const handlePointerLeave = () => {
    setHovered(false);
    setPointerTilt({ x: 0, y: 0 });
  };

  // Silhouette-following CSS drop-shadow (No rectangular box shadow)
  const productFilter = hovered
    ? `drop-shadow(0 0 7px rgba(168, 85, 255, ${0.88 * glowIntensity})) drop-shadow(0 0 18px rgba(217, 70, 239, ${0.48 * glowIntensity})) drop-shadow(0 0 28px rgba(0, 223, 255, ${0.32 * glowIntensity}))`
    : `drop-shadow(0 0 5px rgba(168, 85, 255, ${0.65 * glowIntensity})) drop-shadow(0 0 14px rgba(139, 92, 246, ${0.3 * glowIntensity})) drop-shadow(0 0 22px rgba(0, 223, 255, ${0.15 * glowIntensity}))`;

  const desktopWidth = size.desktop ?? 128;
  const wrapperWidth = Math.round(desktopWidth * ringScale);

  // SVG coordinate space: 240 x 140
  // Elliptical orbit center: (120, 74), rx = 98, ry = 31
  const rearArcPath = 'M 22 74 A 98 31 0 0 1 218 74';
  const frontArcPath = 'M 218 74 A 98 31 0 0 1 22 74';

  return (
    <div
      className={`${
        layout === 'inline'
          ? 'relative block sm:hidden'
          : `absolute ${position} ${hideOnMobile ? 'hidden sm:block' : 'block'}`
      } z-30 select-none pointer-events-auto`}
      style={
        reducedMotion
          ? undefined
          : {
              animation: `mystixHoloProductFloat ${
                hovered ? floatDuration * 1.25 : floatDuration
              }s ease-in-out ${floatDelay}s infinite`,
            }
      }
    >
      <button
        ref={buttonRef}
        type="button"
        onClick={onClick}
        onPointerEnter={() => setHovered(true)}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        aria-label={`Inspect ${name}`}
        style={{
          width: `${wrapperWidth}px`,
          transform: `perspective(700px) rotateX(${pointerTilt.y}deg) rotateY(${pointerTilt.x}deg) scale(${
            hovered ? 1.08 : 1
          })`,
          transition: 'transform 320ms cubic-bezier(0.22, 1, 0.36, 1)',
        }}
        className="group relative flex items-center justify-center bg-transparent border-0 p-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00DFFF] rounded-full cursor-pointer max-w-[116px] sm:max-w-[148px] lg:max-w-none"
      >
        {/* Ambient Radial Energy Aura Behind Product (No rectangular boundary) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-full transition-opacity duration-300"
          style={{
            opacity: hovered ? 0.85 : 0.52,
            background:
              'radial-gradient(ellipse at 50% 54%, rgba(168, 85, 255, 0.24) 0%, rgba(0, 223, 255, 0.09) 42%, rgba(0, 0, 0, 0) 72%)',
          }}
        />

        {/* ===================================================================
            LAYER 1 (z-10): REAR HALF OF THE HOLOGRAPHIC ORBITAL GLOW
            Soft blurred energy mist passing BEHIND the product (No hard line)
           =================================================================== */}
        <svg
          viewBox="0 0 240 140"
          fill="none"
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-[-14%] top-1/2 -translate-y-1/2 w-[128%] h-auto z-10 overflow-visible blur-[2px]"
          style={{
            transform: `translateY(-44%) rotate(${ringRotation}deg)`,
            opacity: hovered ? 0.85 : 0.62,
            transition: 'opacity 300ms ease',
          }}
        >
          <defs>
            <linearGradient id={`rear-grad-${uid}`} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#00DFFF" stopOpacity="0.12" />
              <stop offset="22%" stopColor="#00DFFF" stopOpacity="0.55" />
              <stop offset="50%" stopColor="#A855FF" stopOpacity="0.65" />
              <stop offset="78%" stopColor="#00DFFF" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#00DFFF" stopOpacity="0.12" />
            </linearGradient>
            <filter id={`rear-blur-wide-${uid}`} x="-50%" y="-90%" width="200%" height="280%">
              <feGaussianBlur stdDeviation="9.5" />
            </filter>
            <filter id={`rear-blur-soft-${uid}`} x="-40%" y="-70%" width="180%" height="240%">
              <feGaussianBlur stdDeviation="3.8" />
            </filter>
          </defs>

          {/* Wide Diffused Outer Mist on Rear Arc */}
          <path
            d={rearArcPath}
            stroke={`url(#rear-grad-${uid})`}
            strokeWidth="16"
            strokeLinecap="round"
            filter={`url(#rear-blur-wide-${uid})`}
            opacity={hovered ? 0.72 : 0.52}
          />

          {/* Softly Blurred Inner Rear Glow (No distinct hard stroke edge) */}
          <path
            d={rearArcPath}
            stroke={`url(#rear-grad-${uid})`}
            strokeWidth="5.5"
            strokeLinecap="round"
            filter={`url(#rear-blur-soft-${uid})`}
            opacity={hovered ? 0.85 : 0.65}
          />
        </svg>

        {/* ===================================================================
            LAYER 2 (z-20): STANDALONE TRANSPARENT 3D PRODUCT RENDER IMAGE
            Positioned between Layer 1 and Layer 3 with silhouette rim glow
           =================================================================== */}
        <div
          className="relative z-20 flex items-center justify-center pointer-events-none"
          style={{
            width: `${desktopWidth}px`,
            height: `${desktopWidth}px`,
          }}
        >
          <img
            src={resolvedSrc}
            alt={alt}
            draggable={false}
            className="w-[84px] h-[84px] sm:w-[108px] sm:h-[108px] lg:w-full lg:h-full object-contain select-none transition-all duration-300"
            style={{
              filter: productFilter,
            }}
          />
        </div>

        {/* ===================================================================
            LAYER 3 (z-30): FRONT HALF OF THE ORBITAL ENERGY GLOW
            Soft, blurred-edge luminous aura crossing in front of the product
           =================================================================== */}
        <svg
          viewBox="0 0 240 140"
          fill="none"
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-[-14%] top-1/2 -translate-y-1/2 w-[128%] h-auto z-30 overflow-visible blur-[1.5px]"
          style={{
            transform: `translateY(-44%) rotate(${ringRotation}deg)`,
            filter: hovered ? 'brightness(1.2)' : 'brightness(1)',
            transition: 'filter 300ms ease',
          }}
        >
          <defs>
            <linearGradient id={`front-grad-${uid}`} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#00DFFF" stopOpacity="0.1" />
              <stop offset="20%" stopColor="#00DFFF" stopOpacity="0.68" />
              <stop offset="42%" stopColor="#A855FF" stopOpacity="0.82" />
              <stop offset="55%" stopColor="#D946EF" stopOpacity="0.85" />
              <stop offset="80%" stopColor="#A855FF" stopOpacity="0.68" />
              <stop offset="100%" stopColor="#00DFFF" stopOpacity="0.1" />
            </linearGradient>

            <linearGradient id={`streak-grad-${uid}`} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#00DFFF" stopOpacity="0" />
              <stop offset="50%" stopColor="#B8F6FF" stopOpacity="0.68" />
              <stop offset="100%" stopColor="#D946EF" stopOpacity="0" />
            </linearGradient>

            <filter id={`front-bloom-wide-${uid}`} x="-55%" y="-100%" width="210%" height="300%">
              <feGaussianBlur stdDeviation="11" />
            </filter>

            <filter id={`front-bloom-soft-${uid}`} x="-45%" y="-85%" width="190%" height="270%">
              <feGaussianBlur stdDeviation="4.2" />
            </filter>
          </defs>

          {/* Wide Atmospheric Outer Glow on Front Arc (Soft gradient diffusion) */}
          <path
            d={frontArcPath}
            stroke={`url(#front-grad-${uid})`}
            strokeWidth="18"
            strokeLinecap="round"
            filter={`url(#front-bloom-wide-${uid})`}
            opacity={hovered ? 0.72 : 0.52}
          />

          {/* Soft Blurred-Edge Inner Energy Glow Crossing in Front of Product */}
          <path
            d={frontArcPath}
            stroke={`url(#front-grad-${uid})`}
            strokeWidth="6.5"
            strokeLinecap="round"
            filter={`url(#front-bloom-soft-${uid})`}
            opacity={hovered ? 0.92 : 0.74}
          />

          {/* Slow, Softly Blurred Cyan Light Wave Gliding Along Front Glow */}
          {!reducedMotion && (
            <path
              d={frontArcPath}
              stroke={`url(#streak-grad-${uid})`}
              strokeWidth="7"
              strokeLinecap="round"
              strokeDasharray="65 210"
              filter={`url(#front-bloom-soft-${uid})`}
              opacity={hovered ? 0.85 : 0.55}
            >
              <animate
                attributeName="stroke-dashoffset"
                from="275"
                to="0"
                dur={hovered ? '4.5s' : '7.2s'}
                repeatCount="indefinite"
              />
            </path>
          )}
        </svg>

        {/* ===================================================================
            HOVER PRODUCT-INFO LABEL (Fades in cleanly on hover, hidden when idle)
           =================================================================== */}
        <div
          className={`pointer-events-none absolute left-1/2 -translate-x-1/2 -bottom-11 z-50 whitespace-nowrap px-3 py-1.5 rounded-xl bg-[#0B061A]/95 border border-[#00DFFF]/55 shadow-[0_10px_28px_rgba(0,0,0,0.9),0_0_18px_rgba(168,85,255,0.4)] transition-all duration-200 ${
            hovered
              ? 'opacity-100 translate-y-0 scale-100'
              : 'opacity-0 -translate-y-1 scale-95'
          }`}
        >
          <div className="font-display text-[11px] font-bold text-[#F9F6FF] tracking-wide leading-tight">
            {name}
          </div>
          {info && (
            <div className="font-mono text-[9px] text-[#B8A9D9] leading-tight mt-0.5">
              {info}
            </div>
          )}
          <div className="font-mono text-[9px] font-semibold text-[#00DFFF] mt-0.5">
            Inspect Product Details →
          </div>
        </div>
      </button>
    </div>
  );
};

export default FloatingHologramProduct;
