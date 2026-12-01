import type { AssetMap } from './assets';

export interface BuildingVariant {
  id: string;
  shopName: string;
  source: HTMLImageElement | HTMLCanvasElement;
  width: number;
  height: number;
  /** Shaded 3D side-wall plaster color matching this building's palette */
  sideWallColor: string;
  /** Warm cornice / roof trim color */
  trimColor: string;
  /** District suitability */
  district: 'residential' | 'shopping' | 'bazaar' | 'square';
}

interface SignBox {
  xPct: number;
  yPct: number;
  wPct: number;
  hPct: number;
}

/**
 * Creates a color-harmonized hand-painted variant from one of the 4 master
 * WebP buildings AND paints a unique hand-painted Devanagari signboard so
 * every building in the city has its own distinct Indian shop name.
 */
function makeTintedVariant(
  base: HTMLImageElement,
  tintColor: string,
  tintAlpha: number,
  shopName: string,
  signBox: SignBox,
  signBg = '#F6E9CF',
  signInk = '#3A1D12'
): HTMLCanvasElement {
  const c = document.createElement('canvas');
  c.width = base.naturalWidth;
  c.height = base.naturalHeight;
  const ctx = c.getContext('2d')!;

  ctx.drawImage(base, 0, 0);

  // Subtle color wash inside opaque pixels
  ctx.globalCompositeOperation = 'source-atop';
  ctx.globalAlpha = tintAlpha;
  ctx.fillStyle = tintColor;
  ctx.fillRect(0, 0, c.width, c.height);

  // Warm golden-hour rim highlight from top-right
  const rim = ctx.createLinearGradient(c.width, 0, 0, c.height * 0.7);
  rim.addColorStop(0, 'rgba(255, 226, 163, 0.14)');
  rim.addColorStop(1, 'rgba(58, 29, 18, 0.06)');
  ctx.globalAlpha = 1;
  ctx.fillStyle = rim;
  ctx.fillRect(0, 0, c.width, c.height);

  ctx.globalCompositeOperation = 'source-over';

  // Paint unique hand-painted Devanagari signboard cleanly over the template signboard
  const sx = c.width * signBox.xPct;
  const sy = c.height * signBox.yPct;
  const sw = c.width * signBox.wPct;
  const sh = c.height * signBox.hPct;

  ctx.save();
  ctx.fillStyle = signBg;
  ctx.strokeStyle = '#3A1D12';
  ctx.lineWidth = Math.max(4, c.width * 0.008);
  ctx.beginPath();
  ctx.roundRect(sx, sy, sw, sh, 8);
  ctx.fill();
  ctx.stroke();

  // Inner decorative border
  ctx.strokeStyle = 'rgba(255, 240, 200, 0.52)';
  ctx.lineWidth = 2.2;
  ctx.strokeRect(sx + 6, sy + 6, sw - 12, sh - 12);

  // Shop name supporting English, Hindi (Devanagari), and Assamese (Bengali-Assamese script)
  const isAssamese = /[\u0980-\u09FF]/.test(shopName);
  const isEnglish = /^[A-Za-z0-9\s·&'-]+$/.test(shopName);
  const fontSize = Math.round(sh * (isEnglish ? 0.48 : isAssamese ? 0.5 : 0.56));
  ctx.fillStyle = signInk;
  ctx.font = isAssamese
    ? `700 ${fontSize}px "Noto Sans Bengali", sans-serif`
    : isEnglish
    ? `700 ${fontSize}px "Rozha One", Georgia, serif`
    : `400 ${fontSize}px "Rozha One", serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(shopName, sx + sw * 0.5, sy + sh * 0.54, sw - 24);
  ctx.restore();

  return c;
}

export function buildHandPaintedCityCatalog(assets: AssetMap): BuildingVariant[] {
  const raju = assets.bldgRajuTea;
  const kirana = assets.bldgKirana;
  const ice = assets.bldgIcecreamLassi;
  const paan = assets.bldgPaanMithai;

  const SINGLE_SIGN: SignBox = { xPct: 0.18, yPct: 0.5, wPct: 0.64, hPct: 0.11 };
  const DOUBLE_SIGN: SignBox = { xPct: 0.08, yPct: 0.51, wPct: 0.84, hPct: 0.105 };

  return [
    // 4 Master Hand-Painted Facades with Vibrant Colorful English / Hindi / Assamese Signboards
    {
      id: 'raju-orig',
      shopName: 'राजू टी स्टॉल',
      source: raju,
      width: raju.naturalWidth,
      height: raju.naturalHeight,
      sideWallColor: '#B5633B',
      trimColor: '#E4D1B1',
      district: 'shopping',
    },
    {
      id: 'kirana-orig',
      shopName: 'किराना स्टोर',
      source: kirana,
      width: kirana.naturalWidth,
      height: kirana.naturalHeight,
      sideWallColor: '#4B8280',
      trimColor: '#F2A516',
      district: 'bazaar',
    },
    {
      id: 'ice-orig',
      shopName: 'ICE CREAM · LASSI',
      source: makeTintedVariant(ice, '#F2C14E', 0.06, 'ICE CREAM · LASSI', DOUBLE_SIGN, '#1F4E79', '#FFF6DA'),
      width: ice.naturalWidth,
      height: ice.naturalHeight,
      sideWallColor: '#C99B48',
      trimColor: '#F6E9CF',
      district: 'bazaar',
    },
    {
      id: 'paan-orig',
      shopName: 'অসমীয়া চাহ ঘৰ',
      source: makeTintedVariant(paan, '#E07A48', 0.08, 'অসমীয়া চাহ ঘৰ', DOUBLE_SIGN, '#A93226', '#FFF5D6'),
      width: paan.naturalWidth,
      height: paan.naturalHeight,
      sideWallColor: '#C27E46',
      trimColor: '#E4D1B1',
      district: 'bazaar',
    },

    // 8 Unique Colorful Variants — Authentic Mix of English, Hindi & Assamese Shop Boards
    {
      id: 'res-pastel-blue',
      shopName: 'SHARMA BOOK HOUSE',
      source: makeTintedVariant(kirana, '#8FBFD0', 0.24, 'SHARMA BOOK HOUSE', SINGLE_SIGN, '#145A32', '#F8E7B5'),
      width: kirana.naturalWidth,
      height: kirana.naturalHeight,
      sideWallColor: '#6C97A8',
      trimColor: '#E4D1B1',
      district: 'residential',
    },
    {
      id: 'res-mustard',
      shopName: 'অসম চিল্ক হাউচ',
      source: makeTintedVariant(paan, '#D9A441', 0.2, 'অসম চিল্ক হাউচ', DOUBLE_SIGN, '#7B1E3A', '#FFE49E'),
      width: paan.naturalWidth,
      height: paan.naturalHeight,
      sideWallColor: '#B88732',
      trimColor: '#F6E9CF',
      district: 'residential',
    },
    {
      id: 'res-coral',
      shopName: 'GUPTA BAKERY',
      source: makeTintedVariant(raju, '#D97860', 0.22, 'GUPTA BAKERY', SINGLE_SIGN, '#F2A516', '#3A1D12'),
      width: raju.naturalWidth,
      height: raju.naturalHeight,
      sideWallColor: '#B35D49',
      trimColor: '#F6E9CF',
      district: 'residential',
    },
    {
      id: 'res-sage',
      shopName: 'हरियाली फल भंडार',
      source: makeTintedVariant(ice, '#8DA36A', 0.22, 'हरियाली फल भंडार', DOUBLE_SIGN, '#1E6B47', '#FFF8E0'),
      width: ice.naturalWidth,
      height: ice.naturalHeight,
      sideWallColor: '#6F8550',
      trimColor: '#E4D1B1',
      district: 'residential',
    },
    {
      id: 'shop-dusty-pink',
      shopName: 'কামাখ্যা শাৰী মহল',
      source: makeTintedVariant(raju, '#D88E99', 0.22, 'কামাখ্যা শাৰী মহল', SINGLE_SIGN, '#8E2457', '#FFF2CC'),
      width: raju.naturalWidth,
      height: raju.naturalHeight,
      sideWallColor: '#AD6B75',
      trimColor: '#F6E9CF',
      district: 'shopping',
    },
    {
      id: 'shop-indigo-wash',
      shopName: 'BHARAT TEXTILES',
      source: makeTintedVariant(kirana, '#2A3F8F', 0.16, 'BHARAT TEXTILES', SINGLE_SIGN, '#2A3F8F', '#FFE699'),
      width: kirana.naturalWidth,
      height: kirana.naturalHeight,
      sideWallColor: '#3E528C',
      trimColor: '#E4D1B1',
      district: 'shopping',
    },
    {
      id: 'sq-terracotta',
      shopName: 'गांधी फूल भंडार',
      source: makeTintedVariant(paan, '#C4512E', 0.18, 'गांधी फूल भंडार', DOUBLE_SIGN, '#E87A14', '#FFF9E8'),
      width: paan.naturalWidth,
      height: paan.naturalHeight,
      sideWallColor: '#9E3E22',
      trimColor: '#F2A516',
      district: 'square',
    },
    {
      id: 'sq-turquoise',
      shopName: 'অসম হেণ্ডলুম',
      source: makeTintedVariant(ice, '#579D9A', 0.2, 'অসম হেণ্ডলুম', DOUBLE_SIGN, '#136F63', '#FFF5D6'),
      width: ice.naturalWidth,
      height: ice.naturalHeight,
      sideWallColor: '#417B78',
      trimColor: '#F6E9CF',
      district: 'square',
    },
  ];
}
