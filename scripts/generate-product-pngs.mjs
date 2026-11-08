import fs from 'node:fs';
import path from 'node:path';
import { PNG } from 'pngjs';

const outDir = path.resolve('public/assets/mystix/products');
fs.mkdirSync(outDir, { recursive: true });

function clamp(v, min = 0, max = 255) {
  return Math.max(min, Math.min(max, Math.round(v)));
}

function setPixel(png, x, y, r, g, b, a = 255) {
  if (x < 0 || y < 0 || x >= png.width || y >= png.height) return;
  const idx = (png.width * y + x) << 2;
  const srcA = a / 255;
  const dstA = png.data[idx + 3] / 255;
  const outA = srcA + dstA * (1 - srcA);
  if (outA <= 0) return;
  png.data[idx] = clamp((r * srcA + png.data[idx] * dstA * (1 - srcA)) / outA);
  png.data[idx + 1] = clamp((g * srcA + png.data[idx + 1] * dstA * (1 - srcA)) / outA);
  png.data[idx + 2] = clamp((b * srcA + png.data[idx + 2] * dstA * (1 - srcA)) / outA);
  png.data[idx + 3] = clamp(outA * 255);
}

function sdRoundBox(px, py, cx, cy, bw, bh, r) {
  const qx = Math.abs(px - cx) - bw + r;
  const qy = Math.abs(py - cy) - bh + r;
  return Math.hypot(Math.max(qx, 0), Math.max(qy, 0)) + Math.min(Math.max(qx, qy), 0) - r;
}

function sdCircle(px, py, cx, cy, r) {
  return Math.hypot(px - cx, py - cy) - r;
}

function sdCapsule(px, py, ax, ay, bx, by, r) {
  const pax = px - ax;
  const pay = py - ay;
  const bax = bx - ax;
  const bay = by - ay;
  const h = Math.max(0, Math.min(1, (pax * bax + pay * bay) / (bax * bax + bay * bay)));
  return Math.hypot(pax - bax * h, pay - bay * h) - r;
}

function generateProductPng(filename, sdfFunc) {
  const size = 320;
  const png = new PNG({ width: size, height: size, filterType: -1 });
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const res = sdfFunc(x, y, size);
      if (res && res.a > 0) {
        setPixel(png, x, y, res.r, res.g, res.b, res.a);
      }
    }
  }
  const buffer = PNG.sync.write(png);
  fs.writeFileSync(path.join(outDir, filename), buffer);
}

// 1. Gaming Controller
generateProductPng('gaming-controller.png', (x, y) => {
  const dBody = sdRoundBox(x, y, 160, 148, 76, 44, 24);
  const dLeftGrip = sdCapsule(x, y, 96, 134, 72, 212, 30);
  const dRightGrip = sdCapsule(x, y, 224, 134, 248, 212, 30);
  const d = Math.min(dBody, dLeftGrip, dRightGrip);
  if (d > 1.5) return null;
  const alpha = d < 0 ? 255 : clamp((1.5 - d) / 1.5 * 255);
  const nx = (x - 160) / 110;
  const ny = (y - 155) / 85;
  const spec = Math.pow(Math.max(0, 1 - Math.hypot(nx + 0.25, ny + 0.35)), 3);
  const rim = Math.max(0, 1 - Math.abs(d) / 4);
  let r = 28 + spec * 75 + rim * 168;
  let g = 26 + spec * 68 + rim * 85;
  let b = 48 + spec * 110 + rim * 255;
  const dStickL = sdCircle(x, y, 114, 148, 18);
  const dStickR = sdCircle(x, y, 190, 170, 18);
  if (dStickL < 0 || dStickR < 0) {
    r = 16; g = 18; b = 30;
    if (Math.abs(dStickL + 3) < 2 || Math.abs(dStickR + 3) < 2) {
      r = 0; g = 223; b = 255;
    }
  }
  return { r, g, b, a: alpha };
});

// 2. Smartwatch
generateProductPng('smartwatch.png', (x, y) => {
  const dStrap = sdRoundBox(x, y, 160, 160, 34, 108, 12);
  const dCase = sdRoundBox(x, y, 160, 160, 58, 66, 24);
  const dScreen = sdRoundBox(x, y, 160, 160, 48, 56, 18);
  const d = Math.min(dStrap, dCase);
  if (d > 1.5) return null;
  const alpha = d < 0 ? 255 : clamp((1.5 - d) / 1.5 * 255);
  if (dScreen < 0) {
    const ring = Math.abs(sdCircle(x, y, 160, 156, 24)) < 3.5;
    return {
      r: ring ? 217 : 10,
      g: ring ? 70 : 12,
      b: ring ? 239 : 24,
      a: alpha,
    };
  }
  if (dCase < 0) {
    const rim = Math.max(0, 1 - Math.abs(dCase) / 4);
    return { r: 44 + rim * 120, g: 42 + rim * 140, b: 68 + rim * 185, a: alpha };
  }
  return { r: 24, g: 22, b: 38, a: alpha };
});

// 3. Wireless Earbuds
generateProductPng('wireless-earbuds.png', (x, y) => {
  const dCase = sdRoundBox(x, y, 160, 182, 68, 52, 34);
  const dBudL = sdCircle(x, y, 122, 114, 24);
  const dStemL = sdCapsule(x, y, 112, 114, 118, 156, 10);
  const dBudR = sdCircle(x, y, 198, 114, 24);
  const dStemR = sdCapsule(x, y, 208, 114, 202, 156, 10);
  const d = Math.min(dCase, dBudL, dStemL, dBudR, dStemR);
  if (d > 1.5) return null;
  const alpha = d < 0 ? 255 : clamp((1.5 - d) / 1.5 * 255);
  const rim = Math.max(0, 1 - Math.abs(d) / 3.5);
  const spec = Math.max(0, (190 - y) / 110) * 45;
  return {
    r: 32 + spec + rim * 110,
    g: 30 + spec + rim * 165,
    b: 54 + spec + rim * 245,
    a: alpha,
  };
});

// 4. Gaming Headphones
generateProductPng('gaming-headphones.png', (x, y) => {
  const dRing = Math.abs(sdCircle(x, y, 160, 148, 76)) - 10;
  const dArch = y < 152 ? dRing : 999;
  const dEarL = sdRoundBox(x, y, 82, 178, 22, 42, 16);
  const dEarR = sdRoundBox(x, y, 238, 178, 22, 42, 16);
  const d = Math.min(dArch, dEarL, dEarR);
  if (d > 1.5) return null;
  const alpha = d < 0 ? 255 : clamp((1.5 - d) / 1.5 * 255);
  const rim = Math.max(0, 1 - Math.abs(d) / 3.5);
  return {
    r: 34 + rim * 168,
    g: 28 + rim * 85,
    b: 56 + rim * 255,
    a: alpha,
  };
});

// 5. Smartphone
generateProductPng('smartphone.png', (x, y) => {
  const dBody = sdRoundBox(x, y, 160, 160, 56, 106, 20);
  const dScreen = sdRoundBox(x, y, 160, 160, 50, 100, 16);
  if (dBody > 1.5) return null;
  const alpha = dBody < 0 ? 255 : clamp((1.5 - dBody) / 1.5 * 255);
  if (dScreen < 0) {
    const gy = (y - 60) / 200;
    const wave = Math.sin((x - 110) * 0.06 + gy * 4) * 0.5 + 0.5;
    return {
      r: 18 + wave * 95 * (1 - gy * 0.5),
      g: 14 + (1 - wave) * 110 * gy,
      b: 42 + wave * 165,
      a: alpha,
    };
  }
  return { r: 120, g: 165, b: 235, a: alpha };
});

// 6. Gaming Mouse
generateProductPng('gaming-mouse.png', (x, y) => {
  const dBody = sdRoundBox(x, y, 160, 162, 48, 82, 42);
  if (dBody > 1.5) return null;
  const alpha = dBody < 0 ? 255 : clamp((1.5 - dBody) / 1.5 * 255);
  const dWheel = sdRoundBox(x, y, 160, 114, 6, 16, 4);
  if (dWheel < 0) {
    return { r: 0, g: 223, b: 255, a: alpha };
  }
  const rim = Math.max(0, 1 - Math.abs(dBody) / 4);
  const spec = Math.max(0, 1 - Math.hypot((x - 145) / 50, (y - 135) / 70)) * 55;
  return {
    r: 28 + spec + rim * 155,
    g: 26 + spec + rim * 75,
    b: 46 + spec + rim * 245,
    a: alpha,
  };
});

console.log('Generated 6 transparent product PNGs in public/assets/mystix/products/');
