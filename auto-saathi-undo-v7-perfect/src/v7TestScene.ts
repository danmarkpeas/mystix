/**
 * Auto Saathi V7 — Master Visual Quality Test Scene (Refined Pass 2)
 *
 * Implements ONE production-quality residential street scene modeled directly on the
 * uploaded Ghibli-Indian road master reference before expanding to all 5 chapters.
 *
 * Preserves locked original hero characters:
 * - Priya (priya-phone.webp)
 * - Raju Bhaiya + AS 01 auto (auto-empty.webp)
 */

const H = 1080;
const HORIZON_Y = H * 0.48; // 518.4 — generous upper cobalt sky + towering cumulus clouds!
const GROUND_Y = H * 0.97; // 1047.6
const F = 510;

interface V7Assets {
  skyHills: HTMLImageElement;
  roadStrip: HTMLImageElement;
  houseLeft: HTMLImageElement;
  houseRight: HTMLImageElement;
  gulmohar: HTMLImageElement;
  banyan: HTMLImageElement;
  postbox: HTMLImageElement;
  cowGrazing: HTMLImageElement;
  priyaPhone: HTMLImageElement;
  autoEmpty: HTMLImageElement;
}

function loadImg(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.decoding = 'async';
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error(`Failed to load ${src}`));
    img.src = src;
  });
}

function clamp(v: number, lo: number, hi: number): number {
  return v < lo ? lo : v > hi ? hi : v;
}

function project(centerX: number, wx: number, wz: number) {
  const sc = F / (wz + F);
  return {
    x: centerX + wx * sc,
    y: HORIZON_Y + (GROUND_Y - HORIZON_Y) * sc,
    sc,
  };
}

/**
 * Renders the hand-painted weathered Indian road + sandy shoulders + wild grass verges
 * in true 3D perspective, seamlessly blended into a warm dusty-earth & dappled-foliage ground plane.
 */
function drawPerspectiveRoad(
  ctx: CanvasRenderingContext2D,
  roadImg: HTMLImageElement,
  logicalW: number,
  centerX: number
): void {
  // Warm sunlit Indian earth & lush grass base (never a flat neon-green slab)
  const earthGrad = ctx.createLinearGradient(0, HORIZON_Y, 0, H);
  earthGrad.addColorStop(0, '#4E7A34');
  earthGrad.addColorStop(0.22, '#6A8346');
  earthGrad.addColorStop(0.55, '#9F8B65');
  earthGrad.addColorStop(1, '#B39972');
  ctx.fillStyle = earthGrad;
  ctx.fillRect(0, HORIZON_Y, logicalW, H - HORIZON_Y);

  // Subtle warm dappled sunlight & tree shadows across outer residential sandy yards
  ctx.save();
  for (let i = 0; i < 12; i++) {
    const side = i % 2 === 0 ? -1 : 1;
    const gx = centerX + side * (410 + ((i * 117) % 580));
    const gy = HORIZON_Y + 135 + ((i * 79) % 390);
    ctx.fillStyle = 'rgba(68, 50, 30, 0.12)';
    ctx.beginPath();
    ctx.ellipse(gx, gy, 130, 26, side * 0.06, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  const imgW = roadImg.naturalWidth;
  const imgH = roadImg.naturalHeight;
  const worldRoadHalfW = 435; // covers weathered asphalt + sandy shoulders + wild grass verges
  const zTile = 780;
  const yStart = Math.ceil(HORIZON_Y + 3);
  const sliceH = 2;

  for (let y = yStart; y < H; y += sliceH) {
    const sc = (y - HORIZON_Y) / (GROUND_Y - HORIZON_Y);
    if (sc <= 0.014) continue;
    const z = F / sc - F;
    const halfPx = worldRoadHalfW * sc;
    const vNorm = ((z / zTile) % 1 + 1) % 1;
    const triV = vNorm < 0.5 ? vNorm * 2 : (1 - vNorm) * 2;
    const srcY = Math.min(imgH - 2, Math.floor(triV * (imgH - 2)));
    ctx.drawImage(
      roadImg,
      0,
      srcY,
      imgW,
      2,
      centerX - halfPx,
      y,
      halfPx * 2,
      sliceH + 0.6
    );
  }

  // Soft sunlit atmospheric blend where the distant road meets the lush hillside town
  const distHaze = ctx.createLinearGradient(0, HORIZON_Y - 12, 0, HORIZON_Y + 54);
  distHaze.addColorStop(0, 'rgba(132, 186, 128, 0.55)');
  distHaze.addColorStop(0.45, 'rgba(196, 214, 188, 0.25)');
  distHaze.addColorStop(1, 'rgba(196, 214, 188, 0)');
  ctx.fillStyle = distHaze;
  ctx.fillRect(0, HORIZON_Y - 12, logicalW, 66);
}

/**
 * Draws the respectful 3:2 Indian National Flag (Tiranga) with 24-spoke Ashoka Chakra
 * gently waving in the breeze.
 */
function drawTiranga(
  ctx: CanvasRenderingContext2D,
  x: number,
  topY: number,
  bottomY: number,
  elapsedSec: number,
  reducedMotion: boolean
): void {
  ctx.save();
  ctx.strokeStyle = '#50565E';
  ctx.lineWidth = 3.6;
  ctx.beginPath();
  ctx.moveTo(x, topY - 10);
  ctx.lineTo(x, bottomY);
  ctx.stroke();

  ctx.fillStyle = '#E5B43B';
  ctx.beginPath();
  ctx.arc(x, topY - 12, 4.5, 0, Math.PI * 2);
  ctx.fill();

  const fw = 90;
  const fh = 60;
  const bandH = fh / 3;
  const wave = reducedMotion ? 0 : Math.sin(elapsedSec * 3.8) * 5;
  const wave2 = reducedMotion ? 0 : Math.cos(elapsedSec * 3.8) * 3;

  const colors = ['#FF7722', '#FFFFFF', '#138808'];
  for (let i = 0; i < 3; i++) {
    const y0 = topY + i * bandH;
    const y1 = y0 + bandH;
    ctx.fillStyle = colors[i];
    ctx.beginPath();
    ctx.moveTo(x + 2, y0);
    ctx.bezierCurveTo(x + fw * 0.35, y0 + wave, x + fw * 0.7, y0 - wave2, x + fw, y0 + wave * 0.5);
    ctx.lineTo(x + fw, y1 + wave * 0.5);
    ctx.bezierCurveTo(x + fw * 0.7, y1 - wave2, x + fw * 0.35, y1 + wave, x + 2, y1);
    ctx.closePath();
    ctx.fill();
  }

  const cx = x + fw * 0.5;
  const cy = topY + fh * 0.5 + wave * 0.35;
  const r = bandH * 0.42;
  ctx.strokeStyle = '#0A2E8A';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.stroke();
  ctx.lineWidth = 0.8;
  for (let s = 0; s < 24; s++) {
    const a = (s / 24) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r);
    ctx.stroke();
  }
  ctx.restore();
}

function drawGroundShadow(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  rx: number,
  ry: number,
  alpha: number
): void {
  ctx.save();
  ctx.fillStyle = `rgba(38, 28, 18, ${alpha})`;
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawSpeechBubble(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  text: string,
  centerX: number,
  visibleHalfW: number
): void {
  ctx.save();
  ctx.font = '700 21px "Kalam", cursive, sans-serif';
  const tw = ctx.measureText(text).width;
  const padX = 16;
  const bw = tw + padX * 2;
  const bh = 42;
  const minX = centerX - visibleHalfW + 14;
  const maxX = centerX + visibleHalfW - 14 - bw;
  const bx = clamp(x - bw * 0.5, minX, maxX);
  const by = y - bh;
  const tailX = clamp(x, bx + 20, bx + bw - 20);

  ctx.fillStyle = '#FFFDF5';
  ctx.strokeStyle = '#3A1D12';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.roundRect(bx, by, bw, bh, 17);
  ctx.fill();
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(tailX - 9, by + bh - 1);
  ctx.lineTo(tailX - 2, by + bh + 11);
  ctx.lineTo(tailX + 7, by + bh - 1);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#3A1D12';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, bx + bw * 0.5, by + bh * 0.54);
  ctx.restore();
}

async function init(): Promise<void> {
  const canvas = document.getElementById('v7-canvas') as HTMLCanvasElement;
  const ctx = canvas.getContext('2d')!;

  const [
    skyHills,
    roadStrip,
    houseLeft,
    houseRight,
    gulmohar,
    banyan,
    postbox,
    cowGrazing,
    priyaPhone,
    autoEmpty,
  ] = await Promise.all([
    loadImg('./assets/v7-sky-hills.webp'),
    loadImg('./assets/v7-road-strip.webp'),
    loadImg('./assets/v7-house-left.webp'),
    loadImg('./assets/v7-house-right.webp'),
    loadImg('./assets/v7-gulmohar-tree.webp'),
    loadImg('./assets/banyan-tree.webp'),
    loadImg('./assets/india-postbox.webp'),
    loadImg('./assets/cow-grazing.webp'),
    loadImg('./assets/priya-phone.webp'),
    loadImg('./assets/auto-empty.webp'),
  ]);

  if (document.fonts && document.fonts.ready) {
    await document.fonts.ready;
  }

  const assets: V7Assets = {
    skyHills,
    roadStrip,
    houseLeft,
    houseRight,
    gulmohar,
    banyan,
    postbox,
    cowGrazing,
    priyaPhone,
    autoEmpty,
  };

  let vw = window.innerWidth;
  let vh = window.innerHeight;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);

  const resize = () => {
    vw = window.innerWidth;
    vh = window.innerHeight;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(vw * dpr);
    canvas.height = Math.round(vh * dpr);
  };
  resize();
  window.addEventListener('resize', resize, { passive: true });

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const startMs = performance.now();
  let lastMs = startMs;
  let avgFrameMs = 16.6;

  const render = (now: number) => {
    const dt = Math.min(100, now - lastMs);
    lastMs = now;
    avgFrameMs = avgFrameMs * 0.92 + dt * 0.08;
    const elapsedSec = (now - startMs) * 0.001;

    ctx.save();
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const viewScale = vh / H;
    const logicalW = Math.max(1920, vw / viewScale);
    const offsetX = (vw - logicalW * viewScale) * 0.5;
    const centerX = logicalW * 0.5;
    const visibleHalfW = (vw / viewScale) * 0.5;

    ctx.translate(offsetX, 0);
    ctx.scale(viewScale, viewScale);

    // 1. MASTER SKY, TOWERING CUMULUS CLOUDS, HILLSIDE TOWN, HERITAGE FORT & TEMPLE SPIRE
    // Anchored from y=0 so the full towering Ghibli clouds and cobalt blue sky shine!
    {
      const targetH = HORIZON_Y + 56;
      const aspect = assets.skyHills.naturalWidth / Math.max(1, assets.skyHills.naturalHeight);
      const drawW = Math.max(logicalW, targetH * aspect);
      const drawH = Math.max(targetH, drawW / aspect);
      const drawX = (logicalW - drawW) * 0.5;
      // Bias slightly upward so clouds + fort + temple all sit crisply above the horizon line
      const drawY = Math.min(0, targetH - drawH) * 0.42;
      ctx.drawImage(assets.skyHills, drawX, drawY, drawW, drawH);
    }

    // 2. PERSPECTIVE-MAPPED WEATHERED INDIAN ROAD, SANDY SHOULDERS & WILD GRASS VERGES
    drawPerspectiveRoad(ctx, assets.roadStrip, logicalW, centerX);

    // 3. DEPTH-SORTED CONTINUOUS INDIAN NEIGHBORHOOD (ZERO EMPTY GREEN VOIDS)
    type DrawItem = { z: number; draw: () => void };
    const items: DrawItem[] = [];

    const pushSprite = (
      img: HTMLImageElement,
      wx: number,
      wz: number,
      worldH: number,
      opts?: {
        flip?: boolean;
        shadow?: boolean;
        houseFoundation?: boolean;
        sway?: number;
        breath?: number;
        postDraw?: (sx: number, sy: number, dw: number, dh: number, sc: number) => void;
      }
    ) => {
      const p = project(centerX, wx, wz);
      const aspect = img.naturalWidth / Math.max(1, img.naturalHeight);
      const dh = worldH * p.sc;
      const dw = dh * aspect;
      items.push({
        z: wz,
        draw: () => {
          ctx.save();
          if (opts?.houseFoundation) {
            // Grounded warm dusty-earth yard shadow & grass tufts rooting the house to the street
            drawGroundShadow(ctx, p.x, p.y - 6 * p.sc, dw * 0.49, 26 * p.sc, 0.34);
          } else if (opts?.shadow) {
            drawGroundShadow(ctx, p.x, p.y + 3 * p.sc, dw * 0.42, Math.max(4, 15 * p.sc), 0.3);
          }
          ctx.translate(p.x, p.y);
          if (opts?.sway && !reducedMotion) {
            ctx.transform(1, 0, opts.sway, 1, 0, 0);
          }
          if (opts?.breath && !reducedMotion) {
            ctx.scale(1, opts.breath);
          }
          if (opts?.flip) ctx.scale(-1, 1);
          ctx.drawImage(img, -dw * 0.5, -dh, dw, dh);
          ctx.restore();
          opts?.postDraw?.(p.x, p.y, dw, dh, p.sc);
        },
      });
    };

    // Far-horizon dense foliage filling full 1920px width (zero bare horizon strips)
    for (const [bx, bz, bh, flip] of [
      [-1550, 900, 680, false],
      [-1180, 1280, 640, true],
      [-760, 1420, 600, false],
      [-430, 1540, 520, true],
      [440, 1540, 520, false],
      [780, 1420, 600, true],
      [1180, 1280, 640, false],
      [1550, 900, 680, true],
    ] as const) {
      pushSprite(assets.banyan, bx, bz, bh, {
        flip,
        sway: Math.sin(elapsedSec * 0.9 + bx) * 0.012,
      });
    }

    // Receding continuous street houses on BOTH sides (hugging the road naturally!)
    pushSprite(assets.houseRight, -470, 1280, 590, { flip: true, houseFoundation: true });
    pushSprite(assets.houseLeft, 505, 1240, 530, { flip: true, houseFoundation: true });

    pushSprite(assets.houseLeft, -540, 820, 550, { houseFoundation: true });
    pushSprite(assets.houseRight, 480, 840, 620, { houseFoundation: true });

    // Lush Gulmohar & Banyan trees rising behind the mid-foreground houses
    pushSprite(assets.gulmohar, -530, 440, 740, {
      sway: Math.sin(elapsedSec * 1.35) * 0.02,
    });
    pushSprite(assets.banyan, 790, 560, 700, {
      flip: true,
      sway: Math.sin(elapsedSec * 1.15 + 1.2) * 0.016,
    });
    pushSprite(assets.banyan, -960, 540, 680, {
      sway: Math.sin(elapsedSec * 1.1 + 0.5) * 0.016,
    });

    // Connected desktop peripheral houses filling 1920px left & right foreground completely
    pushSprite(assets.houseRight, -990, 230, 760, { flip: true, houseFoundation: true });
    pushSprite(assets.houseLeft, 1020, 215, 650, { flip: true, houseFoundation: true });

    // FOREGROUND LEFT HOUSE: Hugging the left roadside with clean "स्वच्छ भारत · सुंदर भारत" on compound wall
    pushSprite(assets.houseLeft, -515, 195, 580, {
      houseFoundation: true,
      postDraw: (sx, sy, dw, dh, sc) => {
        ctx.save();
        // Placed cleanly inside the blank cream plaster rectangle BELOW the pink bougainvillea
        const panelX = sx - dw * 0.14;
        const panelY = sy - dh * 0.185;
        ctx.translate(panelX, panelY);
        ctx.transform(1, 0.09, 0, 1, 0, 0);
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = '#B8291E';
        ctx.font = `400 ${Math.round(31 * sc)}px "Rozha One", serif`;
        ctx.fillText('स्वच्छ भारत', 0, -16 * sc);
        ctx.fillStyle = '#1D4E89';
        ctx.font = `400 ${Math.round(29 * sc)}px "Rozha One", serif`;
        ctx.fillText('सुंदर भारत', 0, 16 * sc);
        ctx.restore();
      },
    });

    // FOREGROUND RIGHT HOUSE: Weathered mustard 2-storey house hugging right roadside
    pushSprite(assets.houseRight, 485, 200, 720, {
      houseFoundation: true,
      postDraw: (sx, sy, dw, dh, sc) => {
        ctx.save();
        // Crisp "ॐ नमः शिवाय" cleanly above the Panchayat board on yellow plaster
        const bx = sx + dw * 0.095;
        const by = sy - dh * 0.34;
        ctx.fillStyle = '#9E2218';
        ctx.font = `400 ${Math.round(21 * sc)}px "Rozha One", serif`;
        ctx.textAlign = 'center';
        ctx.fillText('ॐ नमः शिवाय', bx, by - 46 * sc);

        // Weathered green-bordered Panchayat board flush on the mustard wall
        const bw = 116 * sc;
        const bh = 62 * sc;
        ctx.translate(bx, by);
        ctx.transform(1, -0.04, 0, 1, 0, 0);
        ctx.fillStyle = 'rgba(247, 243, 227, 0.94)';
        ctx.strokeStyle = '#1E6B3A';
        ctx.lineWidth = Math.max(2, 3 * sc);
        ctx.fillRect(-bw * 0.5, -bh * 0.5, bw, bh);
        ctx.strokeRect(-bw * 0.5, -bh * 0.5, bw, bh);
        ctx.fillStyle = '#17572E';
        ctx.font = `400 ${Math.round(20 * sc)}px "Rozha One", serif`;
        ctx.textBaseline = 'middle';
        ctx.fillText('ग्राम पंचायत', 0, -12 * sc);
        ctx.fillText('स्वागत है', 0, 12 * sc);
        ctx.restore();
      },
    });

    // INDIAN NATIONAL FLAG (Tiranga) on tall pole rising cleanly above the right town house
    {
      const fp = project(centerX, 375, 240);
      items.push({
        z: 245,
        draw: () =>
          drawTiranga(ctx, fp.x, fp.y - 720 * fp.sc, fp.y - 470 * fp.sc, elapsedSec, reducedMotion),
      });
    }

    // AUTHENTIC RED INDIA POST BOX ("भारतीय डाक") proudly visible in front of left compound wall
    pushSprite(assets.postbox, -316, 142, 126, {
      shadow: true,
      postDraw: (sx, sy, dw, _dh, sc) => {
        ctx.save();
        ctx.fillStyle = '#9E9689';
        ctx.strokeStyle = '#4B443B';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.ellipse(sx, sy + 2 * sc, dw * 0.54, 6.5 * sc, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      },
    });

    // REAL GRAZING SPOTTED COW ON RIGHT GRASS VERGE (cleanly visible on both 1920x1080 and 390x844)
    pushSprite(assets.cowGrazing, 245, 205, 146, {
      shadow: true,
      breath: 1 + Math.sin(elapsedSec * 1.6) * 0.012,
    });

    // LOCKED ORIGINAL HERO 1: Raju Bhaiya & AS 01 Auto approaching on the weathered Indian road
    pushSprite(assets.autoEmpty, 32, 500, 268, {
      shadow: true,
      breath: 1 + Math.sin(elapsedSec * 9.5) * 0.005,
    });

    // LOCKED ORIGINAL HERO 2: Priya standing naturally on the left dusty-grassy roadside
    pushSprite(assets.priyaPhone, -196, 118, 232, {
      shadow: true,
      postDraw: (sx, sy, _dw, dh, sc) => {
        drawSpeechBubble(ctx, sx + 18 * sc, sy - dh - 14 * sc, 'Bhaiya, auto chahiye!', centerX, visibleHalfW);
      },
    });

    items.sort((a, b) => b.z - a.z);
    for (const item of items) item.draw();

    // 4. SAGGING OVERHEAD ELECTRICITY WIRES
    {
      const pL = project(centerX, -380, 240);
      const pR = project(centerX, 380, 260);
      const pL2 = project(centerX, -380, 740);
      const pR2 = project(centerX, 380, 760);
      ctx.save();
      ctx.strokeStyle = 'rgba(38, 28, 22, 0.38)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(pL.x, pL.y - 385 * pL.sc);
      ctx.quadraticCurveTo(centerX, pL.y - 340 * pL.sc, pR.x, pR.y - 385 * pR.sc);
      ctx.moveTo(pL2.x, pL2.y - 385 * pL2.sc);
      ctx.quadraticCurveTo(centerX, pL2.y - 355 * pL2.sc, pR2.x, pR2.y - 385 * pR2.sc);
      ctx.stroke();
      ctx.restore();
    }

    // 5. SUBTLE DRIFTING ORANGE GULMOHAR PETALS
    if (!reducedMotion) {
      ctx.save();
      for (let i = 0; i < 6; i++) {
        const p = (elapsedSec * 0.13 + i * 0.17) % 1;
        const px = centerX - 420 + i * 140 + Math.sin(p * Math.PI * 3 + i) * 32;
        const py = 180 + p * (H - 220);
        ctx.save();
        ctx.translate(px, py);
        ctx.rotate(p * 5 + i);
        ctx.fillStyle = i % 2 === 0 ? '#F05A13' : '#FF7F24';
        ctx.globalAlpha = Math.sin(p * Math.PI) * 0.78;
        ctx.beginPath();
        ctx.ellipse(0, 0, 5.5, 2.8, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      ctx.restore();
    }

    ctx.restore();

    document.body.dataset.fps = String(Math.round(1000 / Math.max(1, avgFrameMs)));
    document.body.dataset.frameMs = avgFrameMs.toFixed(1);
    requestAnimationFrame(render);
  };

  requestAnimationFrame(render);
}

init().catch((err) => {
  console.error('V7 test scene failed:', err);
});
