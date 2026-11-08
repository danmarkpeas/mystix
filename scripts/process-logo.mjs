import fs from 'node:fs';
import path from 'node:path';
import { PNG } from 'pngjs';

const inputPath = path.resolve('public/assets/mystix/mystix-brand-logo.png');
const outputPath = path.resolve('public/assets/mystix/mystix-brand-logo-clean.png');

const fileBuffer = fs.readFileSync(inputPath);
const png = PNG.sync.read(fileBuffer);
const { width, height, data } = png;

// Exterior connected flood fill to cleanly remove the outer gray/white vignetted cloud border
const total = width * height;
const visited = new Uint8Array(total);
const isBg = new Uint8Array(total);
const queue = new Int32Array(total);
let head = 0;
let tail = 0;

// The outer border cloud has brightness where r,g,b are roughly equal and high/moderate
// The true logo background inside is pure black / very dark (#000000 - #0B0418)
function isOuterCloudPixel(idx) {
  const p = idx << 2;
  const r = data[p];
  const g = data[p + 1];
  const b = data[p + 2];
  // Outer cloud is grayish / light or noisy border
  // If brightness > 30 and saturation is low, or any outer border pixel
  const maxC = Math.max(r, g, b);
  const minC = Math.min(r, g, b);
  const diff = maxC - minC;
  // If near border or gray cloudy noise
  return maxC > 28 && (diff < 35 || maxC > 85);
}

function enqueueIfBorder(x, y) {
  if (x < 0 || x >= width || y < 0 || y >= height) return;
  const idx = y * width + x;
  if (visited[idx]) return;
  visited[idx] = 1;
  // All border pixels start the cloud flood fill
  isBg[idx] = 1;
  queue[tail++] = idx;
}

// Seed the 4 image borders
for (let x = 0; x < width; x++) {
  enqueueIfBorder(x, 0);
  enqueueIfBorder(x, height - 1);
}
for (let y = 0; y < height; y++) {
  enqueueIfBorder(0, y);
  enqueueIfBorder(width - 1, y);
}

while (head < tail) {
  const curr = queue[head++];
  const cx = curr % width;
  const cy = (curr / width) | 0;

  const neighbors = [
    [cx + 1, cy],
    [cx - 1, cy],
    [cx, cy + 1],
    [cx, cy - 1]
  ];

  for (const [nx, ny] of neighbors) {
    if (nx < 0 || nx >= width || ny < 0 || ny >= height) continue;
    const nidx = ny * width + nx;
    if (visited[nidx]) continue;
    visited[nidx] = 1;

    // Follow the cloud/outer region until we hit the dark logo capsule
    const p = nidx << 2;
    const r = data[p];
    const g = data[p + 1];
    const b = data[p + 2];
    const maxC = Math.max(r, g, b);

    // If it's part of the outer smoky cloudy border (not deep black logo interior)
    if (maxC > 20) {
      isBg[nidx] = 1;
      queue[tail++] = nidx;
    }
  }
}

// Now make outer cloud transparent
for (let i = 0; i < total; i++) {
  if (isBg[i]) {
    data[(i << 2) + 3] = 0;
  }
}

// Crop to the bounding box of non-transparent logo content
let minX = width, minY = height, maxX = 0, maxY = 0;
for (let y = 0; y < height; y++) {
  for (let x = 0; x < width; x++) {
    const a = data[((y * width + x) << 2) + 3];
    if (a > 30) {
      if (x < minX) minX = x;
      if (x > maxX) maxX = x;
      if (y < minY) minY = y;
      if (y > maxY) maxY = y;
    }
  }
}

// Add 4px padding
minX = Math.max(0, minX - 4);
minY = Math.max(0, minY - 4);
maxX = Math.min(width - 1, maxX + 4);
maxY = Math.min(height - 1, maxY + 4);

const cropW = maxX - minX + 1;
const cropH = maxY - minY + 1;

const croppedPng = new PNG({ width: cropW, height: cropH });
PNG.bitblt(png, croppedPng, minX, minY, cropW, cropH, 0, 0);

const outBuffer = PNG.sync.write(croppedPng);
fs.writeFileSync(outputPath, outBuffer);
console.log(`Cropped and cleaned logo written to ${outputPath} (${cropW}x${cropH})`);
