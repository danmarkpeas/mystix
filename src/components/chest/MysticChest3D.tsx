import React, { useEffect, useRef, useState, useCallback } from 'react';
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import gsap from 'gsap';

/**
 * Exact Reference Color Palette from Section 2 Specification
 */
export const MYSTIC_CHEST_PALETTE = {
  mainDarkTitanium: '#171628',
  darkArmorShadows: '#0C0D1D',
  metallicGunmetal: '#37334C',
  primaryNeonViolet: '#BD25FF',
  electricPurple: '#8D20FF',
  brightMagentaGlow: '#E54DFF',
  neonCyan: '#13CFFF',
  electricBlue: '#1689FF',
  copperGoldAccents: '#D58B50',
  brightGoldHighlights: '#F5B96D',
  emblemGlow: '#D74BFF',
  websiteVoidBg: '#080A12',
} as const;

export interface MysticChestSubControls {
  /** Override lid open angle (0 = closed, 1 = fully open) */
  lidOpenProgress?: number;
  /** Multiplier for central purple crystal glow (0.2 to 2.5) */
  crystalBrightness?: number;
  /** Multiplier for purple & cyan neon strips (0.2 to 2.5) */
  neonStripBrightness?: number;
  /** Enable/disable hover lift & scale response */
  enableHoverLift?: boolean;
  /** Enable/disable selective bloom halos */
  enableBloom?: boolean;
}

export interface MysticChest3DProps {
  /** Gentle Y-axis idle oscillation (default: true) */
  autoRotate?: boolean;
  /** Continuous 4-6s vertical floating animation (default: true) */
  floating?: boolean;
  /** Master emissive & light glow multiplier (default: 1.0) */
  glowIntensity?: number;
  /** Floating violet sparks, dust & cyan particle density multiplier (default: 1.0) */
  particleIntensity?: number;
  /** Enable mouse rotational parallax & hover elevation/light sweep (default: true) */
  interactive?: boolean;
  /** Controlled open/close state for the 4.0s chest opening animation */
  isOpen?: boolean;
  /** Callback fired at 4.0s when the opening animation completes */
  onOpenComplete?: () => void;
  /** Callback fired when the closing animation completes */
  onCloseComplete?: () => void;
  /** Rendering quality preset (default: 'auto') */
  quality?: 'high' | 'medium' | 'low' | 'auto';
  /** Optional ground energy halo beneath the chest (default: true, transparent) */
  showGroundHalo?: boolean;
  /** Show interactive bottom control bar for opening/closing & fine-tuning (default: true) */
  showControls?: boolean;
  /** Granular sub-controls for lid, crystal, neon lights, particles, and hover */
  subControls?: MysticChestSubControls;
  /** Click callback on the 3D chest */
  onChestClick?: () => void;
  /** Additional wrapper className */
  className?: string;
}

/**
 * Generates a High-Contrast HDR-Style Studio Reflection Environment Texture
 * processed via PMREMGenerator so 24K brushed gold (#D4AF37), mirror-polished
 * champagne gold bevels (#FFE596), and deep burnished bronze (#593D10) exhibit
 * photorealistic studio softbox reflections, dark Fresnel contrast bands, and crisp highlights.
 */
function createMysticStudioEnvTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  // High-contrast dark studio horizon for realistic metallic Fresnel contrast
  const baseGrad = ctx.createLinearGradient(0, 0, 0, 512);
  baseGrad.addColorStop(0, '#1C1408');
  baseGrad.addColorStop(0.22, '#3D2B0E');
  baseGrad.addColorStop(0.46, '#090705');
  baseGrad.addColorStop(0.54, '#050403');
  baseGrad.addColorStop(0.78, '#2B1D09');
  baseGrad.addColorStop(1, '#120C04');
  ctx.fillStyle = baseGrad;
  ctx.fillRect(0, 0, 1024, 512);

  // Primary Overhead Warm White-Gold Studio Softbox (Creates crisp top-deck specular sheen)
  const topSoftbox = ctx.createRadialGradient(512, 76, 18, 512, 76, 360);
  topSoftbox.addColorStop(0, 'rgba(255, 250, 232, 1.0)');
  topSoftbox.addColorStop(0.35, 'rgba(255, 222, 138, 0.92)');
  topSoftbox.addColorStop(0.7, 'rgba(212, 160, 52, 0.35)');
  topSoftbox.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = topSoftbox;
  ctx.fillRect(0, 0, 1024, 320);

  // Sharp Studio Light Strips (Essential for hyper-realistic metallic bevel reflections on gold!)
  ctx.save();
  ctx.fillStyle = 'rgba(255, 248, 225, 0.92)';
  ctx.fillRect(140, 42, 260, 22);
  ctx.fillRect(620, 54, 280, 20);
  ctx.fillStyle = 'rgba(255, 214, 112, 0.85)';
  ctx.fillRect(80, 165, 340, 16);
  ctx.fillRect(610, 175, 330, 16);
  ctx.restore();

  // Left Warm Amber-Gold Key Reflector
  const leftGold = ctx.createRadialGradient(210, 230, 12, 210, 230, 210);
  leftGold.addColorStop(0, 'rgba(255, 228, 150, 0.95)');
  leftGold.addColorStop(0.5, 'rgba(212, 155, 42, 0.5)');
  leftGold.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = leftGold;
  ctx.fillRect(0, 40, 440, 380);

  // Right Champagne-Gold Rim Reflector
  const rightGold = ctx.createRadialGradient(810, 210, 12, 810, 210, 220);
  rightGold.addColorStop(0, 'rgba(255, 242, 195, 0.95)');
  rightGold.addColorStop(0.55, 'rgba(198, 142, 36, 0.48)');
  rightGold.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = rightGold;
  ctx.fillRect(560, 20, 464, 380);

  // Subtle Lower Bounce Reflection
  const bottomBounce = ctx.createRadialGradient(512, 430, 15, 512, 430, 260);
  bottomBounce.addColorStop(0, 'rgba(245, 185, 90, 0.55)');
  bottomBounce.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = bottomBounce;
  ctx.fillRect(180, 300, 664, 212);

  const envTex = new THREE.CanvasTexture(canvas);
  envTex.mapping = THREE.EquirectangularReflectionMapping;
  envTex.colorSpace = THREE.SRGBColorSpace;
  envTex.needsUpdate = true;
  return envTex;
}

/**
 * Creates a soft radial additive glow sprite texture for selective 3D bloom halos
 * that preserve 100% WebGL canvas transparency without washing out underlying geometry.
 * Uses a multi-stop Gaussian-like falloff so the glow has zero visible edge.
 */
function createAdditiveGlowTexture(innerHex: string, outerHex: string): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;

  const grad = ctx.createRadialGradient(128, 128, 0, 128, 128, 122);
  grad.addColorStop(0, innerHex);
  grad.addColorStop(0.22, outerHex);
  grad.addColorStop(0.52, 'rgba(212, 175, 55, 0.14)');
  grad.addColorStop(0.78, 'rgba(212, 175, 55, 0.03)');
  grad.addColorStop(1, 'rgba(0, 0, 0, 0)');

  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 256);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Creates an ultra-soft, edgeless atmospheric radial gradient texture for the
 * open-chest interior light so it blooms naturally with a seamless gradient fade.
 */
function createSoftAtmosphericGlowTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  const grad = ctx.createRadialGradient(256, 256, 0, 256, 256, 244);
  grad.addColorStop(0.0, 'rgba(255, 250, 224, 0.95)');
  grad.addColorStop(0.14, 'rgba(255, 228, 132, 0.72)');
  grad.addColorStop(0.32, 'rgba(255, 196, 61, 0.42)');
  grad.addColorStop(0.54, 'rgba(212, 160, 36, 0.18)');
  grad.addColorStop(0.76, 'rgba(184, 125, 20, 0.05)');
  grad.addColorStop(0.92, 'rgba(184, 125, 20, 0.01)');
  grad.addColorStop(1.0, 'rgba(0, 0, 0, 0)');

  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 512);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Creates a soft elliptical air-levitation contact shadow + warm golden aura texture
 * so the chest looks like it is genuinely floating in mid-air with a glowing shadow underneath.
 */
function createFloatingAirShadowTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  // 1. Outer soft warm golden levitation glow cushion
  const outerGlow = ctx.createRadialGradient(256, 256, 20, 256, 256, 248);
  outerGlow.addColorStop(0.0, 'rgba(255, 213, 79, 0.38)');
  outerGlow.addColorStop(0.32, 'rgba(212, 175, 55, 0.28)');
  outerGlow.addColorStop(0.58, 'rgba(184, 125, 20, 0.12)');
  outerGlow.addColorStop(0.82, 'rgba(184, 125, 20, 0.03)');
  outerGlow.addColorStop(1.0, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = outerGlow;
  ctx.fillRect(0, 0, 512, 512);

  // 2. Soft dark ambient occlusion shadow core right beneath the floating chest hull
  const innerShadow = ctx.createRadialGradient(256, 256, 0, 256, 256, 155);
  innerShadow.addColorStop(0.0, 'rgba(3, 3, 8, 0.78)');
  innerShadow.addColorStop(0.38, 'rgba(5, 4, 12, 0.58)');
  innerShadow.addColorStop(0.72, 'rgba(10, 8, 18, 0.22)');
  innerShadow.addColorStop(1.0, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = innerShadow;
  ctx.fillRect(0, 0, 512, 512);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Generates procedural Brushed Dark Titanium Bump & Roughness CanvasTextures
 * with fine micro-scratches, directional grain, and subtle industrial wear.
 */
function createBrushedTitaniumTextures(): {
  roughnessMap: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
} {
  const size = 512;
  const roughCanvas = document.createElement('canvas');
  roughCanvas.width = size;
  roughCanvas.height = size;
  const rCtx = roughCanvas.getContext('2d')!;

  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = size;
  bumpCanvas.height = size;
  const bCtx = bumpCanvas.getContext('2d')!;

  rCtx.fillStyle = '#4E4E5E';
  rCtx.fillRect(0, 0, size, size);

  bCtx.fillStyle = '#808080';
  bCtx.fillRect(0, 0, size, size);

  // Horizontal brushed titanium grain
  for (let i = 0; i < 1500; i++) {
    const x = (i * 73) % size;
    const y = (i * 19) % size;
    const len = 18 + (i % 45);
    const alpha = 0.04 + (i % 5) * 0.014;
    rCtx.fillStyle = i % 2 === 0 ? `rgba(255,255,255,${alpha})` : `rgba(20,20,30,${alpha})`;
    rCtx.fillRect(x, y, len, 1.2);

    bCtx.fillStyle = i % 2 === 0 ? `rgba(220,220,220,${alpha})` : `rgba(40,40,40,${alpha})`;
    bCtx.fillRect(x, y, len, 1);
  }

  // Fine diagonal micro-scratches & speckled metallic flakes
  bCtx.strokeStyle = 'rgba(235, 235, 245, 0.12)';
  rCtx.strokeStyle = 'rgba(200, 200, 215, 0.1)';
  for (let s = 0; s < 65; s++) {
    const sx = (s * 97) % size;
    const sy = (s * 61) % size;
    const dx = ((s * 31) % 28) - 14;
    const dy = ((s * 23) % 28) - 14;

    bCtx.beginPath();
    bCtx.moveTo(sx, sy);
    bCtx.lineTo(sx + dx, sy + dy);
    bCtx.stroke();

    rCtx.beginPath();
    rCtx.moveTo(sx, sy);
    rCtx.lineTo(sx + dx, sy + dy);
    rCtx.stroke();
  }

  const roughnessMap = new THREE.CanvasTexture(roughCanvas);
  roughnessMap.wrapS = THREE.RepeatWrapping;
  roughnessMap.wrapT = THREE.RepeatWrapping;
  roughnessMap.repeat.set(2, 2);

  const bumpMap = new THREE.CanvasTexture(bumpCanvas);
  bumpMap.wrapS = THREE.RepeatWrapping;
  bumpMap.wrapT = THREE.RepeatWrapping;
  bumpMap.repeat.set(2, 2);

  return { roughnessMap, bumpMap };
}

/**
 * Generates ultra-crisp 2048x2048 Hyper-Realistic Golden Front Shield Color + Emissive Textures:
 * - Brushed burnished bronze-gold recessed shield faceplate (#2A1C07 -> #140D03)
 * - Heavy 3D-beveled 24K Polished Gold Outer Shield Frame (#FFF0B8 -> #D4AF37 -> #8C6214) with corner hex bolts
 * - Golden 5-point Crown (#FFF0B8 / #D4AF37) directly above the hexagon
 * - Symmetrical 24K Golden Laurel Branches on left and right
 * - Glowing Golden Hexagon with molten amber-gold & champagne-gold border
 * - 3D-extruded 24K Gold Question Mark ('?') inside the hexagon
 * - Exact centered geometric typography:
 *     MYSTIC
 *     — MYSTERY BOX —
 */
function createFrontShieldTextures(): {
  map: THREE.CanvasTexture;
  emissiveMap: THREE.CanvasTexture;
} {
  const size = 2048;
  const colorCanvas = document.createElement('canvas');
  colorCanvas.width = size;
  colorCanvas.height = size;
  const ctx = colorCanvas.getContext('2d')!;

  const emCanvas = document.createElement('canvas');
  emCanvas.width = size;
  emCanvas.height = size;
  const emCtx = emCanvas.getContext('2d')!;

  // 1. Rich Burnished Bronze-Gold Recessed Shield Background (#38260B -> #140D03)
  const bgGrad = ctx.createRadialGradient(1024, 840, 110, 1024, 1024, 1080);
  bgGrad.addColorStop(0, '#4A3310');
  bgGrad.addColorStop(0.55, '#261906');
  bgGrad.addColorStop(1, '#120B02');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, size, size);

  emCtx.fillStyle = '#000000';
  emCtx.fillRect(0, 0, size, size);

  // Fine horizontal brushed gold grain on the shield plate
  for (let i = 0; i < 1100; i++) {
    const y = (i * 11) % size;
    ctx.fillStyle = i % 2 === 0 ? 'rgba(255, 224, 140, 0.035)' : 'rgba(0, 0, 0, 0.045)';
    ctx.fillRect(0, y, size, 2);
  }

  // Angular 24K Gold Outer Shield Bevel Frame
  ctx.save();
  const frameGrad = ctx.createLinearGradient(120, 80, 1928, 1960);
  frameGrad.addColorStop(0, '#FFF2C2');
  frameGrad.addColorStop(0.35, '#E5C158');
  frameGrad.addColorStop(0.7, '#C59B27');
  frameGrad.addColorStop(1, '#7D580E');
  ctx.strokeStyle = frameGrad;
  ctx.lineWidth = 42;
  ctx.beginPath();
  ctx.moveTo(520, 70);
  ctx.lineTo(1528, 70);
  ctx.lineTo(1940, 460);
  ctx.lineTo(1940, 1540);
  ctx.lineTo(1580, 1940);
  ctx.lineTo(468, 1940);
  ctx.lineTo(108, 1540);
  ctx.lineTo(108, 460);
  ctx.closePath();
  ctx.stroke();

  // Inner dark shadow groove inside the 24K gold frame
  ctx.strokeStyle = '#140D03';
  ctx.lineWidth = 14;
  ctx.stroke();

  // Precision-machined golden corner rivets on the shield plate
  const boltCoords = [
    [540, 130],
    [1508, 130],
    [1870, 490],
    [1870, 1510],
    [1540, 1870],
    [508, 1870],
    [178, 1510],
    [178, 490],
  ];
  boltCoords.forEach(([bx, by]) => {
    ctx.beginPath();
    ctx.arc(bx, by, 20, 0, Math.PI * 2);
    ctx.fillStyle = '#FFE596';
    ctx.fill();
    ctx.lineWidth = 5;
    ctx.strokeStyle = '#593C0B';
    ctx.stroke();
  });
  ctx.restore();

  // 2. Symmetrical 24K Golden Laurel Branches Left & Right of the Hexagon
  const drawLaurelSide = (side: -1 | 1) => {
    ctx.save();
    const cx = 1024;
    const cy = 790;
    const radius = 445;

    const goldGrad = ctx.createLinearGradient(cx - 460, cy - 330, cx + 460, cy + 330);
    goldGrad.addColorStop(0, '#FFF0B8');
    goldGrad.addColorStop(0.5, '#D4AF37');
    goldGrad.addColorStop(1, '#FFF0B8');

    ctx.strokeStyle = goldGrad;
    ctx.fillStyle = goldGrad;
    ctx.lineWidth = 14;
    ctx.lineCap = 'round';

    ctx.beginPath();
    if (side === -1) {
      ctx.arc(cx, cy, radius, Math.PI * 0.67, Math.PI * 1.18, false);
    } else {
      ctx.arc(cx, cy, radius, -Math.PI * 0.18, Math.PI * 0.33, false);
    }
    ctx.stroke();

    const leafCount = 8;
    for (let i = 0; i < leafCount; i++) {
      const t = i / (leafCount - 1);
      const angle =
        side === -1
          ? Math.PI * (0.71 + t * 0.44)
          : Math.PI * (0.29 - t * 0.44);

      const stemX = cx + Math.cos(angle) * radius;
      const stemY = cy + Math.sin(angle) * radius;
      const leafScale = 1 - t * 0.24;

      // Outer leaf
      ctx.save();
      ctx.translate(stemX, stemY);
      ctx.rotate(angle + side * 1.15);
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.quadraticCurveTo(24 * leafScale, -44 * leafScale, 0, -90 * leafScale);
      ctx.quadraticCurveTo(-24 * leafScale, -44 * leafScale, 0, 0);
      ctx.fill();
      ctx.restore();

      // Inner leaf
      ctx.save();
      ctx.translate(stemX, stemY);
      ctx.rotate(angle + side * 1.82);
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.quadraticCurveTo(19 * leafScale, -36 * leafScale, 0, -70 * leafScale);
      ctx.quadraticCurveTo(-19 * leafScale, -36 * leafScale, 0, 0);
      ctx.fill();
      ctx.restore();
    }

    ctx.beginPath();
    ctx.moveTo(cx, cy + radius - 22);
    ctx.quadraticCurveTo(cx + side * 65, cy + radius + 14, cx + side * 120, cy + radius + 48);
    ctx.stroke();

    ctx.restore();
  };

  drawLaurelSide(-1);
  drawLaurelSide(1);

  // 3. Golden 5-Point Crown Directly Above the Hexagon
  const drawCrown = (targetCtx: CanvasRenderingContext2D, isEmissive: boolean) => {
    targetCtx.save();
    const crownGrad = targetCtx.createLinearGradient(860, 210, 1188, 405);
    if (isEmissive) {
      crownGrad.addColorStop(0, '#B58320');
      crownGrad.addColorStop(1, '#5E400A');
    } else {
      crownGrad.addColorStop(0, '#FFF5CC');
      crownGrad.addColorStop(0.5, '#F5C451');
      crownGrad.addColorStop(1, '#B8860B');
    }
    targetCtx.fillStyle = crownGrad;

    targetCtx.beginPath();
    targetCtx.moveTo(895, 395);
    targetCtx.lineTo(852, 278);
    targetCtx.lineTo(935, 335);
    targetCtx.lineTo(955, 248);
    targetCtx.lineTo(1002, 315);
    targetCtx.lineTo(1024, 216);
    targetCtx.lineTo(1046, 315);
    targetCtx.lineTo(1093, 248);
    targetCtx.lineTo(1113, 335);
    targetCtx.lineTo(1196, 278);
    targetCtx.lineTo(1153, 395);
    targetCtx.closePath();
    targetCtx.fill();

    targetCtx.fillRect(895, 404, 258, 22);

    const tips = [
      [852, 266],
      [955, 238],
      [1024, 204],
      [1093, 238],
      [1196, 266],
    ];
    tips.forEach(([tx, ty]) => {
      targetCtx.beginPath();
      targetCtx.arc(tx, ty, 13, 0, Math.PI * 2);
      targetCtx.fill();
    });
    targetCtx.restore();
  };

  drawCrown(ctx, false);
  drawCrown(emCtx, true);

  // 4. Central Glowing 24K Gold Hexagon Emblem
  const hexCx = 1024;
  const hexCy = 790;
  const hexRadius = 335;

  const traceHexagon = (targetCtx: CanvasRenderingContext2D, r: number) => {
    targetCtx.beginPath();
    for (let i = 0; i < 6; i++) {
      const angle = (Math.PI / 3) * i - Math.PI / 2;
      const hx = hexCx + Math.cos(angle) * r;
      const hy = hexCy + Math.sin(angle) * r;
      if (i === 0) targetCtx.moveTo(hx, hy);
      else targetCtx.lineTo(hx, hy);
    }
    targetCtx.closePath();
  };

  ctx.save();
  traceHexagon(ctx, hexRadius);
  const hexInnerGrad = ctx.createRadialGradient(hexCx, hexCy, 30, hexCx, hexCy, hexRadius);
  hexInnerGrad.addColorStop(0, '#593C0B');
  hexInnerGrad.addColorStop(0.6, '#261804');
  hexInnerGrad.addColorStop(1, '#120B02');
  ctx.fillStyle = hexInnerGrad;
  ctx.fill();

  traceHexagon(ctx, hexRadius + 18);
  ctx.strokeStyle = '#C59B27';
  ctx.lineWidth = 14;
  ctx.stroke();

  const hexBorderGrad = ctx.createLinearGradient(
    hexCx - hexRadius,
    hexCy - hexRadius,
    hexCx + hexRadius,
    hexCy + hexRadius
  );
  hexBorderGrad.addColorStop(0, '#FFF2C2');
  hexBorderGrad.addColorStop(0.38, '#F5C451');
  hexBorderGrad.addColorStop(0.68, '#D4AF37');
  hexBorderGrad.addColorStop(1, '#FFF2C2');

  ctx.shadowColor = '#FFB82E';
  ctx.shadowBlur = 44;
  ctx.strokeStyle = hexBorderGrad;
  ctx.lineWidth = 22;
  traceHexagon(ctx, hexRadius);
  ctx.stroke();

  ctx.shadowBlur = 14;
  ctx.strokeStyle = '#FFF9E2';
  ctx.lineWidth = 7;
  traceHexagon(ctx, hexRadius - 4);
  ctx.stroke();
  ctx.restore();

  emCtx.save();
  emCtx.shadowColor = '#FFB82E';
  emCtx.shadowBlur = 50;
  emCtx.strokeStyle = hexBorderGrad;
  emCtx.lineWidth = 24;
  traceHexagon(emCtx, hexRadius);
  emCtx.stroke();
  emCtx.restore();

  // 5. 3D-Extruded 24K Gold Question Mark ('?') Inside the Hexagon
  const drawQuestionMark = (targetCtx: CanvasRenderingContext2D, isEmissive: boolean) => {
    targetCtx.save();
    targetCtx.font = '900 430px "Space Grotesk", "Orbitron", sans-serif';
    targetCtx.textAlign = 'center';
    targetCtx.textBaseline = 'middle';

    // 3D Deep Bronze-Gold Extruded Side Bevel
    targetCtx.fillStyle = isEmissive ? '#8C5E12' : '#734B0A';
    for (let d = 20; d >= 4; d -= 2) {
      targetCtx.fillText('?', hexCx - d * 1.15, hexCy + 22 + d * 0.45);
    }

    // Bright 24K Champagne-Gold Front Face
    targetCtx.shadowColor = '#FFB82E';
    targetCtx.shadowBlur = isEmissive ? 55 : 35;
    const qGrad = targetCtx.createLinearGradient(hexCx - 120, hexCy - 190, hexCx + 120, hexCy + 190);
    qGrad.addColorStop(0, '#FFFFFF');
    qGrad.addColorStop(0.3, '#FFF2C2');
    qGrad.addColorStop(0.7, '#F5C451');
    qGrad.addColorStop(1, '#C59B27');
    targetCtx.fillStyle = qGrad;
    targetCtx.fillText('?', hexCx, hexCy + 22);
    targetCtx.restore();
  };

  drawQuestionMark(ctx, false);
  drawQuestionMark(emCtx, true);

  // 6. Exact Typography Below the Emblem:
  //    MYSTIC
  //    — MYSTERY BOX —
  const drawBrandingText = (targetCtx: CanvasRenderingContext2D, isEmissive: boolean) => {
    targetCtx.save();
    targetCtx.textAlign = 'center';
    targetCtx.textBaseline = 'middle';

    targetCtx.font = '700 100px "Space Grotesk", "Orbitron", sans-serif';
    targetCtx.shadowColor = '#FFB82E';
    targetCtx.shadowBlur = isEmissive ? 26 : 16;
    targetCtx.fillStyle = isEmissive ? '#FFE596' : '#FFF8E2';
    (targetCtx as unknown as { letterSpacing?: string }).letterSpacing = '24px';
    targetCtx.fillText('MYSTIC', 1036, 1365);

    targetCtx.font = '700 88px "Space Grotesk", "Orbitron", sans-serif';
    targetCtx.fillStyle = isEmissive ? '#F5C451' : '#FFE8A3';
    (targetCtx as unknown as { letterSpacing?: string }).letterSpacing = '16px';
    targetCtx.fillText('MYSTERY BOX', 1032, 1485);

    targetCtx.strokeStyle = isEmissive ? '#C59B27' : '#FFE596';
    targetCtx.lineWidth = 7;
    targetCtx.beginPath();
    targetCtx.moveTo(455, 1485);
    targetCtx.lineTo(540, 1485);
    targetCtx.moveTo(1508, 1485);
    targetCtx.lineTo(1593, 1485);
    targetCtx.stroke();

    const ruleY = 1605;
    const ruleGrad = targetCtx.createLinearGradient(560, ruleY, 1488, ruleY);
    ruleGrad.addColorStop(0, 'rgba(212, 175, 55, 0)');
    ruleGrad.addColorStop(0.25, '#D4AF37');
    ruleGrad.addColorStop(0.5, '#FFF2C2');
    ruleGrad.addColorStop(0.75, '#D4AF37');
    ruleGrad.addColorStop(1, 'rgba(212, 175, 55, 0)');

    targetCtx.strokeStyle = ruleGrad;
    targetCtx.lineWidth = 8;
    targetCtx.beginPath();
    targetCtx.moveTo(560, ruleY);
    targetCtx.lineTo(1488, ruleY);
    targetCtx.stroke();

    targetCtx.fillStyle = '#FFF2C2';
    targetCtx.beginPath();
    targetCtx.moveTo(1024, ruleY - 20);
    targetCtx.lineTo(1044, ruleY);
    targetCtx.lineTo(1024, ruleY + 20);
    targetCtx.lineTo(1004, ruleY);
    targetCtx.closePath();
    targetCtx.fill();

    targetCtx.restore();
  };

  drawBrandingText(ctx, false);
  drawBrandingText(emCtx, true);

  const map = new THREE.CanvasTexture(colorCanvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 8;
  map.needsUpdate = true;

  const emissiveMap = new THREE.CanvasTexture(emCanvas);
  emissiveMap.colorSpace = THREE.SRGBColorSpace;
  emissiveMap.anisotropy = 8;
  emissiveMap.needsUpdate = true;

  return { map, emissiveMap };
}

/**
 * Reusable AAA 3D Asset Component: <MysticChest3D />
 * Implements the exact geometry, PBR materials, selective additive 3D bloom halos,
 * idle animation, mouse parallax, hover light-sweep, and 4.0s GSAP opening/closing timeline.
 */
export const MysticChest3D: React.FC<MysticChest3DProps> = ({
  autoRotate = true,
  floating = true,
  glowIntensity = 1.0,
  particleIntensity = 1.0,
  interactive = true,
  isOpen = false,
  onOpenComplete,
  onCloseComplete,
  quality = 'auto',
  showGroundHalo = true,
  subControls,
  onChestClick,
  className = '',
}) => {
  const mountRef = useRef<HTMLDivElement>(null);

  const [internalOpen, setInternalOpen] = useState<boolean>(isOpen);
  const [customLidAngle, setCustomLidAngle] = useState<number | null>(null);
  const customCrystalGlow = subControls?.crystalBrightness ?? 1.0;
  const customNeonGlow = subControls?.neonStripBrightness ?? 1.0;
  const customParticles = particleIntensity;
  const [webglReady, setWebglReady] = useState<boolean>(true);

  useEffect(() => {
    setInternalOpen(isOpen);
  }, [isOpen]);

  const animStateRef = useRef({
    lidAngle: 0,
    claspSlide: 0,
    emblemPulse: 1,
    crystalPulse: 1,
    seamExpansion: 1,
    interiorRayIntensity: 0,
    qMarkProgress: 0,
    hoverFactor: 0,
    lightSweepPos: -1.5,
    pointerX: 0,
    pointerY: 0,
    isHovered: false,
  });

  const gsapTimelineRef = useRef<gsap.core.Timeline | null>(null);

  // Smooth Open & Close Animation with 3D Question Mark Rising Out / Descending Inside
  const triggerOpenCloseSequence = useCallback(
    (targetOpen: boolean) => {
      if (gsapTimelineRef.current) {
        gsapTimelineRef.current.kill();
      }

      const state = animStateRef.current;
      const tl = gsap.timeline();
      gsapTimelineRef.current = tl;

      if (targetOpen) {
        tl.to(
          state,
          {
            emblemPulse: 1.7,
            crystalPulse: 1.8,
            claspSlide: 1,
            seamExpansion: 1.8,
            duration: 0.35,
            ease: 'power2.out',
          },
          0
        );

        tl.to(
          state,
          {
            lidAngle: 1.0,
            interiorRayIntensity: 1.35,
            duration: 1.15,
            ease: 'power3.inOut',
          },
          0.15
        );

        // 3D Question Mark rises smoothly out from inside the empty hollow box
        tl.to(
          state,
          {
            qMarkProgress: 1.0,
            duration: 1.25,
            ease: 'back.out(1.25)',
            onComplete: () => {
              onOpenComplete?.();
            },
          },
          0.32
        );
      } else {
        // 3D Question Mark descends smoothly back down inside the box first
        tl.to(
          state,
          {
            qMarkProgress: 0.0,
            interiorRayIntensity: 0,
            duration: 0.9,
            ease: 'power3.inOut',
          },
          0
        );

        // Lid closes smoothly over the hollow box
        tl.to(
          state,
          {
            lidAngle: 0,
            duration: 1.1,
            ease: 'power3.inOut',
          },
          0.25
        );

        tl.to(
          state,
          {
            claspSlide: 0,
            seamExpansion: 1.0,
            emblemPulse: 1.0,
            crystalPulse: 1.0,
            duration: 0.4,
            ease: 'power2.out',
            onComplete: () => {
              onCloseComplete?.();
            },
          },
          1.05
        );
      }
    },
    [onOpenComplete, onCloseComplete]
  );

  useEffect(() => {
    triggerOpenCloseSequence(internalOpen);
    return () => {
      gsapTimelineRef.current?.kill();
    };
  }, [internalOpen, triggerOpenCloseSequence]);

  const propsRef = useRef({
    autoRotate,
    floating,
    glowIntensity,
    interactive,
    showGroundHalo,
    customLidAngle,
    customCrystalGlow,
    customNeonGlow,
    customParticles,
    enableHoverLift: subControls?.enableHoverLift ?? true,
  });

  useEffect(() => {
    propsRef.current = {
      autoRotate,
      floating,
      glowIntensity,
      interactive,
      showGroundHalo,
      customLidAngle,
      customCrystalGlow,
      customNeonGlow,
      customParticles,
      enableHoverLift: subControls?.enableHoverLift ?? true,
    };
  }, [
    autoRotate,
    floating,
    glowIntensity,
    interactive,
    showGroundHalo,
    customLidAngle,
    customCrystalGlow,
    customNeonGlow,
    customParticles,
    subControls?.enableHoverLift,
  ]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglReady(false);
      return;
    }

    const isLowPower =
      quality === 'low' ||
      (quality === 'auto' &&
        typeof window !== 'undefined' &&
        window.innerWidth < 640 &&
        (navigator.hardwareConcurrency || 4) <= 4);

    const maxDpr = isLowPower ? 1.25 : quality === 'medium' ? 1.5 : 2.0;
    const width = container.clientWidth || 680;
    const height = container.clientHeight || 540;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, maxDpr));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0); // 100% Transparent WebGL background
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.28;
    renderer.outputColorSpace = THREE.SRGBColorSpace;

    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();

    // High-Dynamic-Range Pre-Filtered PMREM Gold Studio Environment Map
    const rawEnvTexture = createMysticStudioEnvTexture();
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    pmremGenerator.compileEquirectangularShader();
    const envRenderTarget = pmremGenerator.fromEquirectangular(rawEnvTexture);
    const envTexture = envRenderTarget.texture;
    scene.environment = envTexture;
    scene.environmentIntensity = 1.95;

    // Section 5: 3D View and Camera — Generous framing so open lid & rising 3D '?' never crop
    const camera = new THREE.PerspectiveCamera(37, width / height, 0.1, 100);
    camera.position.set(0.0, 2.25, width < 500 ? 9.65 : 8.85);
    camera.lookAt(0, 0.1, 0);

    // ============================================================================
    // SECTION 3: HYPER-REALISTIC 24K GOLD & BURNISHED BRONZE PBR MATERIALS
    // ============================================================================
    const { roughnessMap, bumpMap } = createBrushedTitaniumTextures();
    const { map: shieldMap, emissiveMap: shieldEmissiveMap } = createFrontShieldTextures();
    const violetGlowTex = createAdditiveGlowTexture('rgba(255, 215, 95, 0.82)', 'rgba(212, 155, 35, 0.26)');
    const cyanGlowTex = createAdditiveGlowTexture('rgba(255, 232, 145, 0.85)', 'rgba(218, 165, 32, 0.25)');

    // 1. Primary Brushed 24K Royal Gold Armor (#D4AF37)
    const darkTitaniumMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#D4AF37'),
      metalness: 0.96,
      roughness: 0.21,
      clearcoat: 0.42,
      clearcoatRoughness: 0.14,
      roughnessMap,
      bumpMap,
      bumpScale: 0.014,
    });

    // 2. Deep Burnished Antique Bronze-Gold Recessed Armor & Louvers (#3B270A)
    const darkShadowArmorMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color('#3B270A'),
      metalness: 0.88,
      roughness: 0.34,
      roughnessMap,
      bumpMap,
      bumpScale: 0.012,
    });

    // 3. Polished Imperial Gold Heavy Corner & Lid Armor (#E6C255)
    const gunmetalMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#E6C255'),
      metalness: 0.98,
      roughness: 0.15,
      clearcoat: 0.55,
      clearcoatRoughness: 0.1,
      roughnessMap,
      bumpMap,
      bumpScale: 0.01,
    });

    // 4. Mirror-Polished Champagne Gold Bevels & Trim (#FFE494)
    const copperGoldMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#FFE494'),
      emissive: new THREE.Color('#3D2604'),
      emissiveIntensity: 0.18,
      metalness: 0.99,
      roughness: 0.1,
      clearcoat: 0.7,
      clearcoatRoughness: 0.08,
      bumpMap,
      bumpScale: 0.005,
    });

    // 5. Specular White-Gold Highlights & Precision Bolts (#FFF3C4)
    const brightGoldMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color('#FFF3C4'),
      emissive: new THREE.Color('#593808'),
      emissiveIntensity: 0.24,
      metalness: 1.0,
      roughness: 0.08,
    });

    // 6. Warm Molten Amber-Gold Energy Seam (#FFBF3C)
    const neonVioletMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color('#FFE082'),
      emissive: new THREE.Color('#FFA726'),
      emissiveIntensity: 1.65,
      roughness: 0.15,
      metalness: 0.25,
    });

    // 7. Radiant Sun-Gold Accent Strips (#FFD54F)
    const neonCyanMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color('#FFF0A8'),
      emissive: new THREE.Color('#FFC107'),
      emissiveIntensity: 1.85,
      roughness: 0.14,
      metalness: 0.25,
    });

    // 8. Machined 24K Gold Vault Seal Medallion Materials (Replaces Pink Crystal!)
    const crystalOuterMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#E5C158'),
      emissive: new THREE.Color('#4A3006'),
      emissiveIntensity: 0.22,
      metalness: 0.98,
      roughness: 0.14,
      clearcoat: 0.6,
      clearcoatRoughness: 0.1,
      bumpMap,
      bumpScale: 0.008,
    });

    const crystalCoreMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color('#FFF3C4'),
      emissive: new THREE.Color('#FFB300'),
      emissiveIntensity: 1.4,
      metalness: 0.9,
      roughness: 0.12,
    });

    // 9. Front Shield Faceplate Material with 2048x2048 Golden Crown, Laurel, '?' & Branding
    const frontShieldMat = new THREE.MeshPhysicalMaterial({
      map: shieldMap,
      emissiveMap: shieldEmissiveMap,
      emissive: new THREE.Color('#FFE082'),
      emissiveIntensity: 1.15,
      metalness: 0.82,
      roughness: 0.2,
      clearcoat: 0.4,
      clearcoatRoughness: 0.15,
    });

    // ============================================================================
    // SECTION 1: EXACT CHEST GEOMETRY CONSTRUCTION
    // ============================================================================
    const chestRoot = new THREE.Group();
    const BASE_YAW = 0.52; // ~30 degrees so front panel & left side panel match reference
    const BASE_PITCH = 0.06;
    chestRoot.rotation.set(BASE_PITCH, BASE_YAW, 0);
    scene.add(chestRoot);

    const geometriesToDispose: THREE.BufferGeometry[] = [];
    const registerGeo = <T extends THREE.BufferGeometry>(g: T): T => {
      geometriesToDispose.push(g);
      return g;
    };

    // --- A. HOLLOW LOWER ARMORED BODY (4 Armored Walls + Recessed Empty Floor Cavity) ---
    const lowerBodyGroup = new THREE.Group();
    chestRoot.add(lowerBodyGroup);

    // Outer 4 Golden Armor Walls (Preserves exact 3.42 x 1.54 x 2.46 outer silhouette while keeping center 100% hollow)
    const fbWallGeo = registerGeo(new RoundedBoxGeometry(3.42, 1.54, 0.22, 4, 0.06));
    const frontWallMesh = new THREE.Mesh(fbWallGeo, darkTitaniumMat);
    frontWallMesh.position.set(0, -0.44, 1.12);
    lowerBodyGroup.add(frontWallMesh);

    const backWallMesh = new THREE.Mesh(fbWallGeo, darkTitaniumMat);
    backWallMesh.position.set(0, -0.44, -1.12);
    lowerBodyGroup.add(backWallMesh);

    const lrWallGeo = registerGeo(new RoundedBoxGeometry(0.22, 1.54, 2.04, 4, 0.06));
    const leftWallMesh = new THREE.Mesh(lrWallGeo, darkTitaniumMat);
    leftWallMesh.position.set(-1.6, -0.44, 0);
    lowerBodyGroup.add(leftWallMesh);

    const rightWallMesh = new THREE.Mesh(lrWallGeo, darkTitaniumMat);
    rightWallMesh.position.set(1.6, -0.44, 0);
    lowerBodyGroup.add(rightWallMesh);

    // Recessed Hollow Interior Floor & Dark Burnished Bronze Inner Wall Liners
    const bottomFloorGeo = registerGeo(new RoundedBoxGeometry(3.26, 0.16, 2.3, 3, 0.04));
    const bottomFloorMesh = new THREE.Mesh(bottomFloorGeo, darkShadowArmorMat);
    bottomFloorMesh.position.set(0, -1.13, 0);
    lowerBodyGroup.add(bottomFloorMesh);

    const innerFbLinerGeo = registerGeo(new THREE.BoxGeometry(2.96, 1.38, 0.05));
    const innerFrontLiner = new THREE.Mesh(innerFbLinerGeo, darkShadowArmorMat);
    innerFrontLiner.position.set(0, -0.44, 0.99);
    lowerBodyGroup.add(innerFrontLiner);

    const innerBackLiner = new THREE.Mesh(innerFbLinerGeo, darkShadowArmorMat);
    innerBackLiner.position.set(0, -0.44, -0.99);
    lowerBodyGroup.add(innerBackLiner);

    const innerLrLinerGeo = registerGeo(new THREE.BoxGeometry(0.05, 1.38, 1.98));
    const innerLeftLiner = new THREE.Mesh(innerLrLinerGeo, darkShadowArmorMat);
    innerLeftLiner.position.set(-1.47, -0.44, 0);
    lowerBodyGroup.add(innerLeftLiner);

    const innerRightLiner = new THREE.Mesh(innerLrLinerGeo, darkShadowArmorMat);
    innerRightLiner.position.set(1.47, -0.44, 0);
    lowerBodyGroup.add(innerRightLiner);

    const cornerPositions: [number, number][] = [
      [-1.66, 1.18], // Front-Left
      [1.66, 1.18],  // Front-Right
      [-1.66, -1.18], // Rear-Left
      [1.66, -1.18],  // Rear-Right
    ];

    cornerPositions.forEach(([cx, cz]) => {
      const colGeo = registerGeo(new RoundedBoxGeometry(0.36, 1.52, 0.36, 3, 0.05));
      const colMesh = new THREE.Mesh(colGeo, gunmetalMat);
      colMesh.position.set(cx, -0.44, cz);
      lowerBodyGroup.add(colMesh);

      const vStripGeo = registerGeo(new THREE.BoxGeometry(0.065, 1.42, 0.065));
      const vStripMesh = new THREE.Mesh(vStripGeo, neonVioletMat);
      vStripMesh.position.set(cx * 1.04, -0.44, cz * 1.04);
      lowerBodyGroup.add(vStripMesh);

      const footGeo = registerGeo(new RoundedBoxGeometry(0.46, 0.22, 0.46, 3, 0.04));
      const footMesh = new THREE.Mesh(footGeo, copperGoldMat);
      footMesh.position.set(cx, -1.15, cz);
      lowerBodyGroup.add(footMesh);

      const nodeGeo = registerGeo(new THREE.OctahedronGeometry(0.1, 0));
      const nodeMesh = new THREE.Mesh(nodeGeo, neonVioletMat);
      nodeMesh.position.set(cx * 1.02, -0.98, cz * 1.02);
      lowerBodyGroup.add(nodeMesh);
    });

    // Bottom Copper-Gold Perimeter Skirting Rails
    const frontBotRailGeo = registerGeo(new RoundedBoxGeometry(2.98, 0.13, 0.14, 2, 0.03));
    const frontBotRail = new THREE.Mesh(frontBotRailGeo, copperGoldMat);
    frontBotRail.position.set(0, -1.17, 1.21);
    lowerBodyGroup.add(frontBotRail);

    const sideBotRailGeo = registerGeo(new RoundedBoxGeometry(0.14, 0.13, 2.08, 2, 0.03));
    [-1.68, 1.68].forEach((sx) => {
      const sideRail = new THREE.Mesh(sideBotRailGeo, copperGoldMat);
      sideRail.position.set(sx, -1.17, 0);
      lowerBodyGroup.add(sideRail);
    });

    // --- B. FRONT PANEL: RECESSED SHIELD, CROWN, LAURELS, '?' & MYSTIC MYSTERY BOX ---
    const frontShieldGroup = new THREE.Group();
    frontShieldGroup.position.set(0, -0.43, 1.23);
    lowerBodyGroup.add(frontShieldGroup);

    // High-resolution 2048x2048 Front Shield Plate with integrated copper-gold hexagonal bevel frame
    const shieldPlateGeo = registerGeo(new RoundedBoxGeometry(1.76, 1.44, 0.06, 2, 0.02));
    const shieldPlateMesh = new THREE.Mesh(shieldPlateGeo, frontShieldMat);
    shieldPlateMesh.position.set(0, 0.0, 0.02);
    frontShieldGroup.add(shieldPlateMesh);

    // Angled dark titanium cheek armor panels flanking the shield
    [-1.24, 1.24].forEach((cheekX) => {
      const cheekGeo = registerGeo(new RoundedBoxGeometry(0.76, 1.4, 0.12, 3, 0.04));
      const cheekMesh = new THREE.Mesh(cheekGeo, darkTitaniumMat);
      cheekMesh.position.set(cheekX, 0.0, 0.03);
      frontShieldGroup.add(cheekMesh);

      // 3 Vertical recessed industrial louvers/vents on each front cheek panel
      for (let v = -1; v <= 1; v++) {
        const louverGeo = registerGeo(new THREE.BoxGeometry(0.07, 0.7, 0.05));
        const louverMesh = new THREE.Mesh(louverGeo, darkShadowArmorMat);
        louverMesh.position.set(cheekX + v * 0.14, -0.04, 0.07);
        frontShieldGroup.add(louverMesh);
      }
    });

    // --- C. SIDE PANELS (Vertical Armor Ribs, Cyan Neon Core & Purple Borders) ---
    [-1, 1].forEach((sideDir) => {
      const sideGroup = new THREE.Group();
      sideGroup.position.set(sideDir * 1.72, -0.43, 0);
      sideGroup.rotation.y = sideDir === -1 ? -Math.PI / 2 : Math.PI / 2;
      lowerBodyGroup.add(sideGroup);

      const sideFrameGeo = registerGeo(new RoundedBoxGeometry(1.88, 1.3, 0.14, 3, 0.04));
      const sideFrameMesh = new THREE.Mesh(sideFrameGeo, gunmetalMat);
      sideGroup.add(sideFrameMesh);

      const sideInnerGeo = registerGeo(new RoundedBoxGeometry(1.62, 1.06, 0.1, 2, 0.03));
      const sideInnerMesh = new THREE.Mesh(sideInnerGeo, darkShadowArmorMat);
      sideInnerMesh.position.z = 0.03;
      sideGroup.add(sideInnerMesh);

      const cyanFrameGeo = registerGeo(new RoundedBoxGeometry(0.54, 0.88, 0.09, 2, 0.02));
      const cyanFrameMesh = new THREE.Mesh(cyanFrameGeo, neonCyanMat);
      cyanFrameMesh.position.set(0, 0, 0.05);
      sideGroup.add(cyanFrameMesh);

      const cyanInnerCoreGeo = registerGeo(new RoundedBoxGeometry(0.42, 0.76, 0.08, 2, 0.02));
      const cyanInnerCoreMesh = new THREE.Mesh(cyanInnerCoreGeo, darkTitaniumMat);
      cyanInnerCoreMesh.position.set(0, 0, 0.07);
      sideGroup.add(cyanInnerCoreMesh);

      [-0.56, -0.4, 0.4, 0.56].forEach((ribX) => {
        const ribGeo = registerGeo(new RoundedBoxGeometry(0.08, 0.86, 0.12, 2, 0.02));
        const ribMesh = new THREE.Mesh(ribGeo, darkTitaniumMat);
        ribMesh.position.set(ribX, 0, 0.06);
        sideGroup.add(ribMesh);
      });

      const sideGoldBarGeo = registerGeo(new RoundedBoxGeometry(1.2, 0.06, 0.12, 2, 0.02));
      const topSideGold = new THREE.Mesh(sideGoldBarGeo, copperGoldMat);
      topSideGold.position.set(0, 0.58, 0.04);
      sideGroup.add(topSideGold);

      const botSideGold = new THREE.Mesh(sideGoldBarGeo, copperGoldMat);
      botSideGold.position.set(0, -0.58, 0.04);
      sideGroup.add(botSideGold);
    });

    // --- D. HOLLOW PERIMETER GOLDEN LID SEAM (Leaves interior opening 100% open & empty) ---
    const seamGroup = new THREE.Group();
    seamGroup.position.set(0, 0.34, 0);
    chestRoot.add(seamGroup);

    const fbSeamGeo = registerGeo(new RoundedBoxGeometry(3.46, 0.075, 0.2, 2, 0.02));
    const frontSeamBar = new THREE.Mesh(fbSeamGeo, neonVioletMat);
    frontSeamBar.position.set(0, 0, 1.15);
    seamGroup.add(frontSeamBar);

    const backSeamBar = new THREE.Mesh(fbSeamGeo, neonVioletMat);
    backSeamBar.position.set(0, 0, -1.15);
    seamGroup.add(backSeamBar);

    const lrSeamGeo = registerGeo(new RoundedBoxGeometry(0.2, 0.075, 2.1, 2, 0.02));
    const leftSeamBar = new THREE.Mesh(lrSeamGeo, neonVioletMat);
    leftSeamBar.position.set(-1.63, 0, 0);
    seamGroup.add(leftSeamBar);

    const rightSeamBar = new THREE.Mesh(lrSeamGeo, neonVioletMat);
    rightSeamBar.position.set(1.63, 0, 0);
    seamGroup.add(rightSeamBar);

    const frontCyanStripGeo = registerGeo(new RoundedBoxGeometry(0.74, 0.08, 0.08, 2, 0.02));
    const leftCyanSeam = new THREE.Mesh(frontCyanStripGeo, neonCyanMat);
    leftCyanSeam.position.set(-0.9, 0, 1.24);
    seamGroup.add(leftCyanSeam);

    const rightCyanSeam = new THREE.Mesh(frontCyanStripGeo, neonCyanMat);
    rightCyanSeam.position.set(0.9, 0, 1.24);
    seamGroup.add(rightCyanSeam);

    // --- E. EMPTY INTERIOR CAVITY + 3D ROTATING QUESTION MARK ('?') EMERGING ON OPEN ---
    const interiorGroup = new THREE.Group();
    interiorGroup.position.set(0, 0, 0);
    chestRoot.add(interiorGroup);

    // Sculpted 3D Beveled Question Mark ('?') that rises out of the empty chest & rotates continuously
    const questionMark3DGroup = new THREE.Group();
    questionMark3DGroup.position.set(0, -0.68, 0);
    questionMark3DGroup.scale.setScalar(0.001);
    interiorGroup.add(questionMark3DGroup);

    const qHookShape = new THREE.Shape();
    qHookShape.moveTo(-0.22, 0.25);
    qHookShape.lineTo(-0.4, 0.25);
    qHookShape.bezierCurveTo(-0.4, 0.64, 0.4, 0.64, 0.4, 0.25);
    qHookShape.bezierCurveTo(0.4, 0.03, 0.095, 0.0, 0.095, -0.17);
    qHookShape.lineTo(-0.095, -0.17);
    qHookShape.bezierCurveTo(-0.095, 0.07, 0.2, 0.1, 0.2, 0.25);
    qHookShape.bezierCurveTo(0.2, 0.44, -0.22, 0.44, -0.22, 0.25);
    qHookShape.closePath();

    const extrudeSettings: THREE.ExtrudeGeometryOptions = {
      depth: 0.18,
      bevelEnabled: true,
      bevelThickness: 0.04,
      bevelSize: 0.032,
      bevelSegments: 5,
      curveSegments: 28,
    };

    const qHookGeo = registerGeo(new THREE.ExtrudeGeometry(qHookShape, extrudeSettings));
    qHookGeo.translate(0, 0, -0.09);
    const qHookMesh = new THREE.Mesh(qHookGeo, copperGoldMat);
    questionMark3DGroup.add(qHookMesh);

    const qDotShape = new THREE.Shape();
    qDotShape.absarc(0, -0.39, 0.105, 0, Math.PI * 2, false);
    const qDotGeo = registerGeo(new THREE.ExtrudeGeometry(qDotShape, extrudeSettings));
    qDotGeo.translate(0, 0, -0.09);
    const qDotMesh = new THREE.Mesh(qDotGeo, copperGoldMat);
    questionMark3DGroup.add(qDotMesh);

    // Bright Specular 3D Edge Outlines on the Rotating Question Mark
    const qHookEdgesGeo = registerGeo(new THREE.EdgesGeometry(qHookGeo, 22));
    const qEdgesMat = new THREE.LineBasicMaterial({
      color: new THREE.Color('#FFF8DC'),
      transparent: true,
      opacity: 0.75,
    });
    const qHookEdges = new THREE.LineSegments(qHookEdgesGeo, qEdgesMat);
    questionMark3DGroup.add(qHookEdges);

    // Warm Golden Halo Sprite behind the 3D Question Mark (Edgeless Soft Gradient Fade)
    const softAtmosphericGlowTex = createSoftAtmosphericGlowTexture();
    const qHaloMat = new THREE.SpriteMaterial({
      map: softAtmosphericGlowTex,
      color: new THREE.Color('#FFD54F'),
      transparent: true,
      opacity: 0.42,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const qHaloSprite = new THREE.Sprite(qHaloMat);
    qHaloSprite.scale.set(2.35, 2.35, 1);
    qHaloSprite.position.set(0, 0.08, 0);
    questionMark3DGroup.add(qHaloSprite);

    // Edgeless Atmospheric Radial Gradient Glow Emerging from Open Hollow Chest (No Sharp Cone Edges)
    const interiorGlowCoreMat = new THREE.SpriteMaterial({
      map: softAtmosphericGlowTex,
      color: new THREE.Color('#FFE082'),
      transparent: true,
      opacity: 0.0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const interiorGlowCoreSprite = new THREE.Sprite(interiorGlowCoreMat);
    interiorGlowCoreSprite.scale.set(3.9, 2.4, 1);
    interiorGlowCoreSprite.position.set(0, 0.22, 0.05);
    interiorGroup.add(interiorGlowCoreSprite);

    const interiorGlowRisingMat = new THREE.SpriteMaterial({
      map: softAtmosphericGlowTex,
      color: new THREE.Color('#FFCA28'),
      transparent: true,
      opacity: 0.0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const interiorGlowRisingSprite = new THREE.Sprite(interiorGlowRisingMat);
    interiorGlowRisingSprite.scale.set(3.4, 3.2, 1);
    interiorGlowRisingSprite.position.set(0, 0.48, 0);
    interiorGroup.add(interiorGlowRisingSprite);

    const interiorVaultPointLight = new THREE.PointLight('#FFD54F', 0, 5.8, 1.6);
    interiorVaultPointLight.position.set(0, 0.2, 0.12);
    interiorGroup.add(interiorVaultPointLight);

    // --- F. REAR-HINGED MULTI-LAYERED TOP LID & CENTRAL CRYSTAL HOUSING ---
    const lidPivotGroup = new THREE.Group();
    lidPivotGroup.position.set(0, 0.38, -1.24);
    chestRoot.add(lidPivotGroup);

    const lidVisualGroup = new THREE.Group();
    lidVisualGroup.position.set(0, 0, 1.24);
    lidPivotGroup.add(lidVisualGroup);

    // 1. Primary Wide Sloped Titanium Lid Deck
    const lidBaseGeo = registerGeo(new RoundedBoxGeometry(3.44, 0.48, 2.48, 4, 0.08));
    const lidBaseMesh = new THREE.Mesh(lidBaseGeo, darkTitaniumMat);
    lidBaseMesh.position.set(0, 0.24, 0);
    lidVisualGroup.add(lidBaseMesh);

    // 2. Upper Tier Polygonal Armor Deck
    const lidUpperGeo = registerGeo(new RoundedBoxGeometry(2.96, 0.28, 2.04, 4, 0.07));
    const lidUpperMesh = new THREE.Mesh(lidUpperGeo, gunmetalMat);
    lidUpperMesh.position.set(0, 0.54, 0);
    lidVisualGroup.add(lidUpperMesh);

    // 3. Sloped Beveled Wing Plates on Left & Right of Upper Lid
    [-1.08, 1.08].forEach((wingX) => {
      const wingGeo = registerGeo(new RoundedBoxGeometry(0.74, 0.14, 1.68, 3, 0.04));
      const wingMesh = new THREE.Mesh(wingGeo, darkTitaniumMat);
      wingMesh.position.set(wingX, 0.68, 0);
      wingMesh.rotation.z = wingX < 0 ? 0.14 : -0.14;
      lidVisualGroup.add(wingMesh);

      const wingGlowGeo = registerGeo(new RoundedBoxGeometry(0.6, 0.05, 1.48, 2, 0.02));
      const wingGlowMesh = new THREE.Mesh(wingGlowGeo, neonVioletMat);
      wingGlowMesh.position.set(wingX * 0.9, 0.64, 0);
      lidVisualGroup.add(wingGlowMesh);
    });

    // 4. Sleek Chamfered Lid Corner Armor with Copper-Gold Edge Framing (Matching Reference!)
    cornerPositions.forEach(([cx, cz]) => {
      const lidCornerGeo = registerGeo(new RoundedBoxGeometry(0.48, 0.46, 0.48, 3, 0.06));
      const lidCornerMesh = new THREE.Mesh(lidCornerGeo, gunmetalMat);
      lidCornerMesh.position.set(cx * 0.97, 0.25, cz * 0.97);
      lidVisualGroup.add(lidCornerMesh);

      // Sleek Copper-Gold Beveled Edge Straps around each corner
      const goldTrimGeo = registerGeo(new RoundedBoxGeometry(0.5, 0.07, 0.5, 2, 0.02));
      const goldTrimMesh = new THREE.Mesh(goldTrimGeo, copperGoldMat);
      goldTrimMesh.position.set(cx * 0.97, 0.46, cz * 0.97);
      lidVisualGroup.add(goldTrimMesh);

      const goldVertStrapGeo = registerGeo(new RoundedBoxGeometry(0.07, 0.44, 0.5, 2, 0.02));
      const goldVertStrap = new THREE.Mesh(goldVertStrapGeo, copperGoldMat);
      goldVertStrap.position.set(cx * 0.84, 0.25, cz * 0.97);
      lidVisualGroup.add(goldVertStrap);

      // Small triangular copper-gold glyph on the sloped corner face
      const triBadgeGeo = registerGeo(new THREE.ConeGeometry(0.08, 0.025, 3));
      const triBadgeMesh = new THREE.Mesh(triBadgeGeo, brightGoldMat);
      triBadgeMesh.position.set(cx * 0.95, 0.5, cz * 0.95);
      lidVisualGroup.add(triBadgeMesh);
    });

    // 5. Central Circular Mechanical Housing & Concentric Rings on Top of Lid
    const crystalHousingGroup = new THREE.Group();
    crystalHousingGroup.position.set(0, 0.7, 0.04);
    lidVisualGroup.add(crystalHousingGroup);

    const outerCollarGeo = registerGeo(new THREE.CylinderGeometry(0.76, 0.88, 0.14, 32));
    const outerCollarMesh = new THREE.Mesh(outerCollarGeo, gunmetalMat);
    crystalHousingGroup.add(outerCollarMesh);

    const goldRingGeo = registerGeo(new THREE.TorusGeometry(0.68, 0.07, 16, 48));
    const goldRingMesh = new THREE.Mesh(goldRingGeo, copperGoldMat);
    goldRingMesh.rotation.x = Math.PI / 2;
    goldRingMesh.position.y = 0.06;
    crystalHousingGroup.add(goldRingMesh);

    const violetRingGeo = registerGeo(new THREE.TorusGeometry(0.54, 0.05, 16, 48));
    const violetRingMesh = new THREE.Mesh(violetRingGeo, neonVioletMat);
    violetRingMesh.rotation.x = Math.PI / 2;
    violetRingMesh.position.y = 0.08;
    crystalHousingGroup.add(violetRingMesh);

    const innerSocketGeo = registerGeo(new THREE.CylinderGeometry(0.48, 0.52, 0.12, 24));
    const innerSocketMesh = new THREE.Mesh(innerSocketGeo, darkShadowArmorMat);
    innerSocketMesh.position.y = 0.03;
    crystalHousingGroup.add(innerSocketMesh);

    const frontBridgeGeo = registerGeo(new RoundedBoxGeometry(0.28, 0.14, 0.74, 3, 0.03));
    const frontBridgeMesh = new THREE.Mesh(frontBridgeGeo, copperGoldMat);
    frontBridgeMesh.position.set(0, -0.06, 0.78);
    frontBridgeMesh.rotation.x = 0.28;
    crystalHousingGroup.add(frontBridgeMesh);

    const bridgeCoreGeo = registerGeo(new RoundedBoxGeometry(0.14, 0.15, 0.66, 2, 0.02));
    const bridgeCoreMesh = new THREE.Mesh(bridgeCoreGeo, gunmetalMat);
    bridgeCoreMesh.position.set(0, -0.05, 0.78);
    bridgeCoreMesh.rotation.x = 0.28;
    crystalHousingGroup.add(bridgeCoreMesh);

    // 6. Flush Machined 24K Golden Turbine Vault Seal Medallion (No Pink Crystal!)
    const crystalGroup = new THREE.Group();
    crystalGroup.position.set(0, 0.04, 0);
    crystalHousingGroup.add(crystalGroup);

    // Low-profile beveled octagonal 24K gold vault cap
    const crystalUpperGeo = registerGeo(new THREE.CylinderGeometry(0.38, 0.44, 0.055, 8));
    const crystalUpperMesh = new THREE.Mesh(crystalUpperGeo, crystalOuterMat);
    crystalUpperMesh.position.y = 0.04;
    crystalGroup.add(crystalUpperMesh);

    const crystalLowerGeo = registerGeo(new THREE.CylinderGeometry(0.45, 0.48, 0.04, 16));
    const crystalLowerMesh = new THREE.Mesh(crystalLowerGeo, copperGoldMat);
    crystalLowerMesh.position.y = 0.01;
    crystalGroup.add(crystalLowerMesh);

    // Central rotating golden turbine lock ring
    const crystalInnerGeo = registerGeo(new THREE.CylinderGeometry(0.22, 0.25, 0.07, 6));
    const crystalInnerMesh = new THREE.Mesh(crystalInnerGeo, crystalCoreMat);
    crystalInnerMesh.position.y = 0.055;
    crystalGroup.add(crystalInnerMesh);

    // 8 Precision-Machined Golden Hex Bolts around the top vault medallion
    for (let b = 0; b < 8; b++) {
      const ba = (b / 8) * Math.PI * 2;
      const boltGeo = registerGeo(new THREE.CylinderGeometry(0.028, 0.028, 0.065, 6));
      const boltMesh = new THREE.Mesh(boltGeo, brightGoldMat);
      boltMesh.position.set(Math.cos(ba) * 0.33, 0.05, Math.sin(ba) * 0.33);
      crystalGroup.add(boltMesh);
    }

    const crystalEdgesGeo = registerGeo(new THREE.EdgesGeometry(crystalUpperGeo));
    const crystalEdgesMat = new THREE.LineBasicMaterial({
      color: new THREE.Color('#FFF3C4'),
      transparent: true,
      opacity: 0.55,
    });
    const crystalEdgesLine = new THREE.LineSegments(crystalEdgesGeo, crystalEdgesMat);
    crystalEdgesLine.position.y = 0.04;
    crystalGroup.add(crystalEdgesLine);

    // Subtle Warm Golden Specular Halo Sprites
    const crystalBloomMat = new THREE.SpriteMaterial({
      map: violetGlowTex,
      color: new THREE.Color('#FFD54F'),
      transparent: true,
      opacity: 0.18,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const crystalBloomSprite = new THREE.Sprite(crystalBloomMat);
    crystalBloomSprite.scale.set(1.15, 0.45, 1);
    crystalBloomSprite.position.set(0, 0.06, 0);
    crystalGroup.add(crystalBloomSprite);

    const emblemBloomMat = new THREE.SpriteMaterial({
      map: violetGlowTex,
      color: new THREE.Color('#FFC107'),
      transparent: true,
      opacity: 0.24,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const emblemBloomSprite = new THREE.Sprite(emblemBloomMat);
    emblemBloomSprite.scale.set(1.45, 1.45, 1);
    emblemBloomSprite.position.set(0, 0.08, 0.08);
    frontShieldGroup.add(emblemBloomSprite);

    const cyanSeamBloomMat = new THREE.SpriteMaterial({
      map: cyanGlowTex,
      color: new THREE.Color('#FFD54F'),
      transparent: true,
      opacity: 0.32,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const leftCyanSprite = new THREE.Sprite(cyanSeamBloomMat);
    leftCyanSprite.scale.set(1.2, 0.42, 1);
    leftCyanSprite.position.set(-0.9, 0.34, 1.3);
    chestRoot.add(leftCyanSprite);

    const rightCyanSprite = new THREE.Sprite(cyanSeamBloomMat);
    rightCyanSprite.scale.set(1.2, 0.42, 1);
    rightCyanSprite.position.set(0.9, 0.34, 1.3);
    chestRoot.add(rightCyanSprite);

    // --- G. CENTRAL 24K GOLD LOCKING MECHANISM (Front Clasp) ---
    const frontClaspGroup = new THREE.Group();
    frontClaspGroup.position.set(0, 0.14, 1.28);
    lidVisualGroup.add(frontClaspGroup);

    const claspOuterGeo = registerGeo(new RoundedBoxGeometry(0.42, 0.36, 0.18, 3, 0.04));
    const claspOuterMesh = new THREE.Mesh(claspOuterGeo, copperGoldMat);
    frontClaspGroup.add(claspOuterMesh);

    const claspInnerGeo = registerGeo(new RoundedBoxGeometry(0.25, 0.2, 0.2, 2, 0.02));
    const claspInnerMesh = new THREE.Mesh(claspInnerGeo, brightGoldMat);
    claspInnerMesh.position.z = 0.02;
    frontClaspGroup.add(claspInnerMesh);

    const claspSlotGeo = registerGeo(new THREE.BoxGeometry(0.13, 0.055, 0.22));
    const claspSlotMesh = new THREE.Mesh(claspSlotGeo, darkShadowArmorMat);
    claspSlotMesh.position.z = 0.02;
    frontClaspGroup.add(claspSlotMesh);

    // Enable Real-Time Self-Shadowing on All Chest Armor Meshes
    chestRoot.traverse((obj) => {
      if ((obj as THREE.Mesh).isMesh) {
        obj.castShadow = true;
        obj.receiveShadow = true;
      }
    });

    // ============================================================================
    // SECTION 9: FLOATING AIR-LEVITATION GLOWING SHADOW (No Hard Circle Rings)
    // ============================================================================
    const groundHaloGroup = new THREE.Group();
    groundHaloGroup.position.set(0, -1.56, 0);
    scene.add(groundHaloGroup);

    const floatingAirShadowTex = createFloatingAirShadowTexture();
    const floatingShadowGeo = registerGeo(new THREE.PlaneGeometry(4.4, 2.5));
    const floatingShadowMat = new THREE.MeshBasicMaterial({
      map: floatingAirShadowTex,
      transparent: true,
      opacity: 0.88,
      depthWrite: false,
    });
    const floatingShadowPlane = new THREE.Mesh(floatingShadowGeo, floatingShadowMat);
    floatingShadowPlane.rotation.x = -Math.PI / 2;
    floatingShadowPlane.position.y = 0.02;
    groundHaloGroup.add(floatingShadowPlane);

    const underGlowPlaneGeo = registerGeo(new THREE.PlaneGeometry(4.2, 2.2));
    const underGlowPlaneMat = new THREE.MeshBasicMaterial({
      map: softAtmosphericGlowTex,
      color: new THREE.Color('#FFD54F'),
      transparent: true,
      opacity: 0.16,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const underGlowPlane = new THREE.Mesh(underGlowPlaneGeo, underGlowPlaneMat);
    underGlowPlane.rotation.x = -Math.PI / 2;
    underGlowPlane.position.y = -0.02;
    groundHaloGroup.add(underGlowPlane);

    // ============================================================================
    // SECTION 6: PARTICLE SYSTEM (24K Gold Dust, Amber Sparks & Champagne Shimmer)
    // ============================================================================
    const particleCount = isLowPower ? 55 : 120;
    const particlePositions = new Float32Array(particleCount * 3);
    const particleColors = new Float32Array(particleCount * 3);
    const particleSpeeds = new Float32Array(particleCount);

    const cViolet = new THREE.Color('#FFD54F');
    const cCyan = new THREE.Color('#FFF3C4');
    const cGold = new THREE.Color('#D4AF37');

    for (let i = 0; i < particleCount; i++) {
      const angle = (i / particleCount) * Math.PI * 2 * 3.7;
      const radius = 0.8 + ((i * 17) % 24) * 0.11;
      particlePositions[i * 3] = Math.cos(angle) * radius;
      particlePositions[i * 3 + 1] = -1.4 + ((i * 29) % 32) * 0.1;
      particlePositions[i * 3 + 2] = Math.sin(angle) * radius;
      particleSpeeds[i] = 0.25 + (i % 7) * 0.08;

      const chosen = i % 5 === 0 ? cCyan : i % 3 === 0 ? cGold : cViolet;
      particleColors[i * 3] = chosen.r;
      particleColors[i * 3 + 1] = chosen.g;
      particleColors[i * 3 + 2] = chosen.b;
    }

    const particlesGeo = registerGeo(new THREE.BufferGeometry());
    particlesGeo.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
    particlesGeo.setAttribute('color', new THREE.BufferAttribute(particleColors, 3));

    const particlesMat = new THREE.PointsMaterial({
      size: 0.062,
      vertexColors: true,
      transparent: true,
      opacity: 0.85,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const particlesPoints = new THREE.Points(particlesGeo, particlesMat);
    scene.add(particlesPoints);

    // ============================================================================
    // SECTION 4: HYPER-REALISTIC GOLDEN STUDIO LIGHTING SETUP
    // ============================================================================
    const ambientLight = new THREE.AmbientLight('#FFE8A3', 1.15);
    scene.add(ambientLight);

    const overheadPurpleLight = new THREE.SpotLight('#FFF4CC', 14.0, 22, Math.PI / 2.5, 0.45, 1.0);
    overheadPurpleLight.position.set(1.2, 5.8, 3.2);
    overheadPurpleLight.castShadow = true;
    overheadPurpleLight.shadow.mapSize.width = 1024;
    overheadPurpleLight.shadow.mapSize.height = 1024;
    overheadPurpleLight.shadow.bias = -0.0005;
    scene.add(overheadPurpleLight);

    const crystalPointLight = new THREE.PointLight('#FFCA28', 4.2, 6.5);
    crystalPointLight.position.set(0, 1.25, 0.2);
    chestRoot.add(crystalPointLight);

    const frontCyanLight = new THREE.PointLight('#FFE082', 6.8, 11);
    frontCyanLight.position.set(-2.8, 0.8, 3.2);
    scene.add(frontCyanLight);

    const rightCyanLight = new THREE.PointLight('#FFD54F', 6.2, 11);
    rightCyanLight.position.set(2.8, 0.9, 3.0);
    scene.add(rightCyanLight);

    const goldAccentLight = new THREE.DirectionalLight('#FFF8E1', 3.8);
    goldAccentLight.position.set(3.2, 4.0, 4.2);
    scene.add(goldAccentLight);

    const sweepLight = new THREE.PointLight('#FFF9E6', 6.0, 9.0);
    sweepLight.position.set(-2.2, 1.1, 2.8);
    scene.add(sweepLight);

    const rimPurpleLight = new THREE.SpotLight('#FFB300', 10.5, 18, Math.PI / 2.4, 0.5);
    rimPurpleLight.position.set(-3.4, 2.8, -2.8);
    scene.add(rimPurpleLight);

    const underVioletLight = new THREE.PointLight('#FFA000', 5.2, 7.5);
    underVioletLight.position.set(0, -1.55, 0.6);
    scene.add(underVioletLight);

    // ============================================================================
    // SECTION 7: MOUSE PARALLAX & HOVER INTERACTIONS
    // ============================================================================
    const onPointerMove = (e: PointerEvent) => {
      if (!propsRef.current.interactive) return;
      const rect = container.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
      animStateRef.current.pointerX = Math.max(-1, Math.min(1, nx));
      animStateRef.current.pointerY = Math.max(-1, Math.min(1, ny));
    };

    const onPointerEnter = () => {
      if (!propsRef.current.interactive) return;
      animStateRef.current.isHovered = true;
      gsap.to(animStateRef.current, {
        hoverFactor: 1,
        duration: 0.45,
        ease: 'power2.out',
      });
      animStateRef.current.lightSweepPos = -2.6;
      gsap.to(animStateRef.current, {
        lightSweepPos: 2.6,
        duration: 1.15,
        ease: 'sine.inOut',
      });
    };

    const onPointerLeave = () => {
      animStateRef.current.isHovered = false;
      animStateRef.current.pointerX = 0;
      animStateRef.current.pointerY = 0;
      gsap.to(animStateRef.current, {
        hoverFactor: 0,
        duration: 0.65,
        ease: 'power2.out',
      });
    };

    container.addEventListener('pointermove', onPointerMove, { passive: true });
    container.addEventListener('pointerenter', onPointerEnter);
    container.addEventListener('pointerleave', onPointerLeave);

    // ============================================================================
    // SECTION 6 & 7: REAL-TIME ANIMATION LOOP
    // ============================================================================
    const clock = new THREE.Clock();
    let frameId = 0;
    const BASE_Y_OFFSET = -0.32;
    let currentRotX = BASE_PITCH;
    let currentRotY = BASE_YAW;
    let currentPosY = BASE_Y_OFFSET;
    let currentScale = 1;

    const animate = () => {
      frameId = requestAnimationFrame(animate);

      const t = clock.getElapsedTime();
      const cfg = propsRef.current;
      const st = animStateRef.current;

      // 1. Continuous 4.8s smooth floating animation (~12-16px displacement) + hover lift
      const floatOffset = cfg.floating ? Math.sin((t * Math.PI * 2) / 4.8) * 0.085 : 0;
      const hoverLift = cfg.enableHoverLift ? st.hoverFactor * 0.08 : 0;
      const targetPosY = BASE_Y_OFFSET + floatOffset + hoverLift;
      currentPosY += (targetPosY - currentPosY) * 0.08;
      chestRoot.position.y = currentPosY;

      // 2. Hover scale to 1.03x
      const targetScale = cfg.enableHoverLift ? 1 + st.hoverFactor * 0.03 : 1;
      currentScale += (targetScale - currentScale) * 0.08;
      chestRoot.scale.setScalar(currentScale);

      // 3. Subtle Y-axis idle oscillation (±3.5 deg) + Damped Mouse Parallax (max ±6° horiz, ±4° vert)
      const idleYaw = cfg.autoRotate ? Math.sin((t * Math.PI * 2) / 7.5) * 0.06 : 0;
      const parallaxYaw = cfg.interactive ? st.pointerX * 0.105 : 0;
      const parallaxPitch = cfg.interactive ? st.pointerY * 0.07 : 0;

      const targetRotY = BASE_YAW + idleYaw + parallaxYaw;
      const targetRotX = BASE_PITCH + parallaxPitch;
      currentRotY += (targetRotY - currentRotY) * 0.06;
      currentRotX += (targetRotX - currentRotX) * 0.06;
      chestRoot.rotation.set(currentRotX, currentRotY, 0);

      // 4. Lid Opening Angle + 3D Rotating Question Mark ('?') Emerging from Hollow Box
      const effectiveLidProgress =
        cfg.customLidAngle !== null ? cfg.customLidAngle : st.lidAngle;
      lidPivotGroup.rotation.x = -effectiveLidProgress * 0.92;

      frontClaspGroup.position.y = 0.14 + st.claspSlide * 0.07;
      frontClaspGroup.rotation.x = -st.claspSlide * 0.28;

      const qProg = Math.max(0, st.qMarkProgress);
      const qFloatBob = qProg > 0.05 ? Math.sin(t * 2.8) * 0.055 * Math.min(1, qProg) : 0;
      questionMark3DGroup.visible = qProg > 0.01;
      questionMark3DGroup.position.y = -0.68 + st.qMarkProgress * 1.62 + qFloatBob;
      questionMark3DGroup.scale.setScalar(Math.max(0.001, Math.min(1.12, qProg)));
      questionMark3DGroup.rotation.y = t * 1.85;

      const openGlowPulse = 0.94 + Math.sin(t * 2.4) * 0.06;
      const openGlowFactor = Math.max(0, effectiveLidProgress) * st.interiorRayIntensity * openGlowPulse;
      interiorGlowCoreMat.opacity = Math.min(0.68, openGlowFactor * 0.44);
      interiorGlowRisingMat.opacity = Math.min(0.48, openGlowFactor * 0.28);
      interiorGlowRisingSprite.position.y = 0.26 + effectiveLidProgress * 0.44;
      interiorGlowRisingSprite.scale.set(
        3.2 + effectiveLidProgress * 0.65,
        2.6 + effectiveLidProgress * 0.95,
        1
      );
      interiorVaultPointLight.intensity = openGlowFactor * 3.8;

      // 5. Dynamic Emissive & Selective Bloom Sprite Pulsing
      const masterGlow = cfg.glowIntensity * (1 + st.hoverFactor * 0.22);
      const pulseWave = 0.92 + Math.sin(t * 2.6) * 0.08;
      const cyanWave = 0.92 + Math.cos(t * 2.1) * 0.08;

      neonVioletMat.emissiveIntensity =
        1.85 * masterGlow * cfg.customNeonGlow * pulseWave * st.seamExpansion;
      neonCyanMat.emissiveIntensity = 1.95 * masterGlow * cfg.customNeonGlow * cyanWave;

      crystalOuterMat.emissiveIntensity =
        0.24 * masterGlow * cfg.customCrystalGlow * st.crystalPulse * pulseWave;
      crystalCoreMat.emissiveIntensity =
        1.45 * masterGlow * cfg.customCrystalGlow * st.crystalPulse;
      frontShieldMat.emissiveIntensity = 1.15 * masterGlow * st.emblemPulse * pulseWave;

      crystalBloomMat.opacity = Math.min(
        0.38,
        0.18 * masterGlow * cfg.customCrystalGlow * st.crystalPulse * pulseWave
      );
      emblemBloomMat.opacity = Math.min(
        0.55,
        0.24 * masterGlow * st.emblemPulse * pulseWave
      );
      cyanSeamBloomMat.opacity = Math.min(
        0.55,
        0.32 * masterGlow * cfg.customNeonGlow * cyanWave
      );

      crystalInnerMesh.rotation.y = t * 0.65;
      crystalPointLight.intensity = 4.2 * masterGlow * cfg.customCrystalGlow * st.crystalPulse;

      const sweepX =
        st.hoverFactor > 0.05 ? st.lightSweepPos : Math.sin(t * 0.65) * 2.4;
      sweepLight.position.x = sweepX;

      // 6. Floating Air-Levitation Glowing Shadow (Breathes with Chest Float Height)
      groundHaloGroup.visible = cfg.showGroundHalo;
      if (cfg.showGroundHalo) {
        const elevationFactor = (floatOffset + hoverLift) / 0.16;
        const shadowScale = 1 + elevationFactor * 0.08;
        floatingShadowPlane.scale.set(shadowScale, shadowScale, 1);
        floatingShadowMat.opacity = Math.max(0.65, Math.min(0.96, 0.88 - elevationFactor * 0.14));
        underGlowPlane.scale.set(1 + elevationFactor * 0.12, 1 + elevationFactor * 0.12, 1);
        underGlowPlaneMat.opacity = Math.min(
          0.22,
          (0.14 + effectiveLidProgress * 0.06) * masterGlow * pulseWave
        );
      }

      // 7. Rising Golden Sparks & Dust Particles
      particlesPoints.visible = cfg.customParticles > 0.05;
      particlesMat.opacity = Math.min(0.95, 0.78 * cfg.customParticles);
      const posAttr = particlesGeo.getAttribute('position') as THREE.BufferAttribute;
      const speedMult = 1 + effectiveLidProgress * 1.4 + st.hoverFactor * 0.5;
      for (let i = 0; i < particleCount; i++) {
        let py = posAttr.getY(i) + 0.006 * particleSpeeds[i] * speedMult;
        if (py > 2.0) py = -1.4;
        posAttr.setY(i, py);
      }
      posAttr.needsUpdate = true;
      particlesPoints.rotation.y = t * 0.08;

      renderer.render(scene, camera);
    };

    animate();

    // Responsive Resize Handler
    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 680;
      const h = container.clientHeight || 540;
      camera.aspect = w / h;
      camera.position.z = w < 500 ? 8.25 : 8.85;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    handleResize();
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('resize', handleResize);
      container.removeEventListener('pointermove', onPointerMove);
      container.removeEventListener('pointerenter', onPointerEnter);
      container.removeEventListener('pointerleave', onPointerLeave);
      gsapTimelineRef.current?.kill();

      geometriesToDispose.forEach((g) => g.dispose());
      roughnessMap.dispose();
      bumpMap.dispose();
      shieldMap.dispose();
      shieldEmissiveMap.dispose();
      violetGlowTex.dispose();
      cyanGlowTex.dispose();
      softAtmosphericGlowTex.dispose();
      floatingAirShadowTex.dispose();
      rawEnvTexture.dispose();
      envRenderTarget.dispose();
      pmremGenerator.dispose();

      darkTitaniumMat.dispose();
      darkShadowArmorMat.dispose();
      gunmetalMat.dispose();
      copperGoldMat.dispose();
      brightGoldMat.dispose();
      neonVioletMat.dispose();
      neonCyanMat.dispose();
      crystalOuterMat.dispose();
      crystalCoreMat.dispose();
      frontShieldMat.dispose();
      crystalBloomMat.dispose();
      emblemBloomMat.dispose();
      cyanSeamBloomMat.dispose();
      qHaloMat.dispose();
      interiorGlowCoreMat.dispose();
      interiorGlowRisingMat.dispose();
      crystalEdgesMat.dispose();
      qEdgesMat.dispose();
      floatingShadowMat.dispose();
      underGlowPlaneMat.dispose();
      particlesMat.dispose();

      renderer.dispose();
    };
  }, [quality, subControls?.enableBloom]);

  const handleToggleOpen = () => {
    setCustomLidAngle(null);
    setInternalOpen((prev) => !prev);
  };

  return (
    <div className={`relative w-full select-none overflow-visible ${className}`}>
      {/* Transparent WebGL 3D Viewport (Click Chest to Smoothly Open / Close) */}
      <div
        ref={mountRef}
        onClick={() => {
          handleToggleOpen();
          onChestClick?.();
        }}
        role="region"
        aria-label="Interactive 3D MYSTIC MYSTERY BOX Chest — Click to open or close"
        className="relative w-full h-[250px] sm:h-[510px] lg:h-[560px] cursor-pointer overflow-visible"
      >
        {!webglReady && (
          <div className="w-full h-full flex items-center justify-center p-6">
            <img
              src="/assets/mystix/mystix-chest-reference.jpg"
              alt="MYSTIC MYSTERY BOX Fallback"
              className="max-h-full w-auto rounded-2xl border border-[#D58B50]/60 shadow-2xl"
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default MysticChest3D;
