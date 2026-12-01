import type { AssetMap } from './assets';

export interface BuildingVariant {
  id: string;
  shopName: string;
  source: HTMLImageElement | HTMLCanvasElement;
  width: number;
  height: number;
  sideWallColor: string;
  trimColor: string;
  district: 'residential' | 'shopping' | 'bazaar' | 'square';
}

interface SignBox {
  xPct: number;
  yPct: number;
  wPct: number;
  hPct: number;
}

function drawSmartSignText(
  ctx: CanvasRenderingContext2D,
  text: string,
  cx: number,
  cy: number,
  maxW: number,
  boxH: number,
  color: string
): void {
  const isAssamese = /[\u0980-\u09FF]/.test(text);
  const isEnglish = /^[A-Za-z0-9\s·&'-]+$/.test(text);
  const fontSize = Math.round(boxH * (isEnglish ? 0.48 : isAssamese ? 0.5 : 0.56));
  ctx.fillStyle = color;
  ctx.font = isAssamese
    ? `700 ${fontSize}px "Noto Sans Bengali", sans-serif`
    : isEnglish
    ? `700 ${fontSize}px "Rozha One", Georgia, serif`
    : `400 ${fontSize}px "Rozha One", serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, cx, cy, maxW);
}

function makeTintedVariant(
  base: HTMLImageElement,
  tintColor: string,
  tintAlpha: number,
  shopName: string,
  signBox: SignBox | null,
  signBg = '#F6E9CF',
  signInk = '#3A1D12',
  flipX = false
): HTMLCanvasElement {
  const c = document.createElement('canvas');
  c.width = base.naturalWidth;
  c.height = base.naturalHeight;
  const ctx = c.getContext('2d')!;

  ctx.save();
  if (flipX) {
    ctx.translate(c.width, 0);
    ctx.scale(-1, 1);
  }
  ctx.drawImage(base, 0, 0);
  ctx.restore();

  if (tintAlpha > 0.01) {
    ctx.globalCompositeOperation = 'source-atop';
    ctx.globalAlpha = tintAlpha;
    ctx.fillStyle = tintColor;
    ctx.fillRect(0, 0, c.width, c.height);
    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = 'source-over';
  }

  if (signBox) {
    const sx = c.width * signBox.xPct;
    const sy = c.height * signBox.yPct;
    const sw = c.width * signBox.wPct;
    const sh = c.height * signBox.hPct;

    ctx.save();
    ctx.fillStyle = signBg;
    ctx.strokeStyle = '#3A1D12';
    ctx.lineWidth = Math.max(4, c.width * 0.007);
    ctx.beginPath();
    ctx.roundRect(sx, sy, sw, sh, 8);
    ctx.fill();
    ctx.stroke();

    ctx.strokeStyle = 'rgba(255, 240, 200, 0.5)';
    ctx.lineWidth = 2;
    ctx.strokeRect(sx + 6, sy + 6, sw - 12, sh - 12);

    drawSmartSignText(ctx, shopName, sx + sw * 0.5, sy + sh * 0.54, sw - 22, sh, signInk);
    ctx.restore();
  }

  return c;
}

/**
 * Pixel-exact signboard text swap for building-raju-tea.webp ONLY:
 * Preserves 100% of the building facade, wooden frame, dark hand-drawn border,
 * interior, balcony, and colors — replacing ONLY the inner cream text area.
 */
function makeRajuSignboardSwap(base: HTMLImageElement, shopName: string): HTMLCanvasElement {
  const c = document.createElement('canvas');
  c.width = base.naturalWidth;
  c.height = base.naturalHeight;
  const ctx = c.getContext('2d')!;
  ctx.drawImage(base, 0, 0);

  // Exact inner cream bounds inside the existing hand-drawn dark border (597x920 native)
  const sx = c.width * (132 / 597);
  const sy = c.height * (480 / 920);
  const sw = c.width * (349 / 597);
  const sh = c.height * (79 / 920);

  ctx.save();
  const bgGrad = ctx.createLinearGradient(sx, sy, sx, sy + sh);
  bgGrad.addColorStop(0, '#F9E6B2');
  bgGrad.addColorStop(0.5, '#F9E5B0');
  bgGrad.addColorStop(1, '#F7E3AC');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(sx, sy, sw, sh);

  // Hand-painted dark sepia-brown Devanagari lettering matching original signboard weight
  const fontSize = Math.round(sh * 0.68);
  ctx.font = `400 ${fontSize}px "Rozha One", serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.lineJoin = 'round';
  ctx.strokeStyle = '#2E0F05';
  ctx.lineWidth = Math.max(1.2, c.width * 0.0024);
  ctx.fillStyle = '#2E0F05';
  const tx = sx + sw * 0.5;
  const ty = sy + sh * 0.56;
  ctx.strokeText(shopName, tx, ty, sw - 26);
  ctx.fillText(shopName, tx, ty, sw - 26);
  ctx.restore();

  return c;
}

function makeV7HouseLeftMural(
  base: HTMLImageElement,
  line1: string,
  line2: string,
  col1 = '#B8291E',
  col2 = '#1D4E89',
  tintColor = '#FFFFFF',
  tintAlpha = 0
): HTMLCanvasElement {
  const c = document.createElement('canvas');
  c.width = base.naturalWidth;
  c.height = base.naturalHeight;
  const ctx = c.getContext('2d')!;
  ctx.drawImage(base, 0, 0);

  if (tintAlpha > 0.01) {
    ctx.globalCompositeOperation = 'source-atop';
    ctx.globalAlpha = tintAlpha;
    ctx.fillStyle = tintColor;
    ctx.fillRect(0, 0, c.width, c.height);
    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = 'source-over';
  }

  ctx.save();
  const px = c.width * 0.36;
  const py = c.height * 0.815;
  ctx.translate(px, py);
  ctx.transform(1, 0.09, 0, 1, 0, 0);
  drawSmartSignText(ctx, line1, 0, -c.height * 0.032, c.width * 0.36, c.height * 0.1, col1);
  drawSmartSignText(ctx, line2, 0, c.height * 0.032, c.width * 0.36, c.height * 0.092, col2);
  ctx.restore();
  return c;
}

function makeV7HouseRightMural(
  base: HTMLImageElement,
  headerText: string,
  boardLine1: string,
  boardLine2: string,
  tintColor = '#FFFFFF',
  tintAlpha = 0,
  borderCol = '#1E6B3A'
): HTMLCanvasElement {
  const c = document.createElement('canvas');
  c.width = base.naturalWidth;
  c.height = base.naturalHeight;
  const ctx = c.getContext('2d')!;
  ctx.drawImage(base, 0, 0);

  if (tintAlpha > 0.01) {
    ctx.globalCompositeOperation = 'source-atop';
    ctx.globalAlpha = tintAlpha;
    ctx.fillStyle = tintColor;
    ctx.fillRect(0, 0, c.width, c.height);
    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = 'source-over';
  }

  ctx.save();
  const bx = c.width * 0.595;
  const by = c.height * 0.66;
  drawSmartSignText(ctx, headerText, bx, by - c.height * 0.064, c.width * 0.3, c.height * 0.052, '#9E2218');

  const bw = c.width * 0.22;
  const bh = c.height * 0.09;
  ctx.translate(bx, by);
  ctx.transform(1, -0.04, 0, 1, 0, 0);
  ctx.fillStyle = 'rgba(247, 243, 227, 0.95)';
  ctx.strokeStyle = borderCol;
  ctx.lineWidth = Math.max(3, c.width * 0.005);
  ctx.fillRect(-bw * 0.5, -bh * 0.5, bw, bh);
  ctx.strokeRect(-bw * 0.5, -bh * 0.5, bw, bh);
  drawSmartSignText(ctx, boardLine1, 0, -bh * 0.2, bw - 14, bh * 0.62, borderCol);
  drawSmartSignText(ctx, boardLine2, 0, bh * 0.2, bw - 14, bh * 0.62, borderCol);
  ctx.restore();
  return c;
}

/**
 * Builds 28 COMPLETELY UNIQUE Indian residential & commercial buildings combining
 * 10 distinct hand-painted architectural silhouettes so NO adjacent or opposite
 * houses ever repeat across the entire 5-chapter journey.
 */
export function buildHandPaintedCityCatalog(assets: AssetMap): BuildingVariant[] {
  const raju = assets.bldgRajuTea;
  const kirana = assets.bldgKirana;
  const ice = assets.bldgIcecreamLassi;
  const paan = assets.bldgPaanMithai;
  const v7L = assets.v7HouseLeft;
  const v7R = assets.v7HouseRight;
  const ikra = assets.v7HouseIkra;
  const corner = assets.v7HouseCorner;
  const court = assets.v7HouseCourtyard;
  const shop = assets.v7HouseShophouse;

  const SINGLE_SIGN: SignBox = { xPct: 0.18, yPct: 0.5, wPct: 0.64, hPct: 0.11 };
  const DOUBLE_SIGN: SignBox = { xPct: 0.08, yPct: 0.51, wPct: 0.84, hPct: 0.105 };
  const CORNER_SIGN: SignBox = { xPct: 0.16, yPct: 0.49, wPct: 0.36, hPct: 0.095 };
  const SHOPHOUSE_SIGN: SignBox = { xPct: 0.34, yPct: 0.45, wPct: 0.52, hPct: 0.095 };

  const mk = (
    id: string,
    shopName: string,
    source: HTMLImageElement | HTMLCanvasElement,
    sideWallColor: string,
    trimColor: string,
    district: BuildingVariant['district']
  ): BuildingVariant => ({
    id,
    shopName,
    source,
    width: 'naturalWidth' in source ? source.naturalWidth : source.width,
    height: 'naturalHeight' in source ? source.naturalHeight : source.height,
    sideWallColor,
    trimColor,
    district,
  });

  return [
    // 0-9: All 10 Distinct Master Architectural Silhouettes First!
    mk('u01-ikra-assam', 'অসমীয়া কুটিৰ', ikra, '#5F7E52', '#F6E9CF', 'residential'),
    mk('u02-v7-swachh', 'स्वच्छ भारत · सुंदर भारत', makeV7HouseLeftMural(v7L, 'स्वच्छ भारत', 'सुंदर भारत'), '#C4A876', '#E4D1B1', 'residential'),
    mk('u03-courtyard-rose', 'কামাখ্যা নিৱাস', court, '#C8786C', '#F6E9CF', 'residential'),
    mk('u04-v7-panchayat', 'ग्राम पंचायत · स्वागत है', makeV7HouseRightMural(v7R, 'ॐ नमः शिवाय', 'ग्राम पंचायत', 'स्वागत है'), '#D9A83E', '#F6E9CF', 'residential'),
    mk('u05-corner-medical', 'জীৱন মেডিকেল', makeTintedVariant(corner, '#FFFFFF', 0, 'জীৱন মেডিকেল', CORNER_SIGN, '#145A32', '#FFF6DA'), '#7C9A76', '#F6E9CF', 'shopping'),
    mk('u06-shophouse-tea', 'ASSAM TEA HOUSE', makeTintedVariant(shop, '#FFFFFF', 0, 'ASSAM TEA HOUSE', SHOPHOUSE_SIGN, '#1F4E79', '#FFE699'), '#6B99B8', '#F6E9CF', 'shopping'),
    mk('u07-raju-tea', 'राजू टी स्टॉल', raju, '#B5633B', '#E4D1B1', 'shopping'),
    mk('u08-kirana', 'किराना स्टोर', kirana, '#4B8280', '#F2A516', 'bazaar'),
    mk('u09-ice-lassi', 'ICE CREAM · LASSI', makeTintedVariant(ice, '#F2C14E', 0.05, 'ICE CREAM · LASSI', DOUBLE_SIGN, '#1F4E79', '#FFF6DA'), '#C99B48', '#F6E9CF', 'bazaar'),
    mk('u10-paan-assam', 'অসমীয়া চাহ ঘৰ', makeTintedVariant(paan, '#E07A48', 0.06, 'অসমীয়া চাহ ঘৰ', DOUBLE_SIGN, '#A93226', '#FFF5D6'), '#C27E46', '#E4D1B1', 'bazaar'),

    // 10-19: Second Unique Wave (distinct silhouettes, tints, flips & English/Hindi/Assamese boards)
    mk('u11-ikra-ochre', 'পিঠা ঘৰ', makeTintedVariant(ikra, '#E6B84C', 0.16, 'পিঠা ঘৰ', null, '#FFF', '#000', true), '#B89242', '#F6E9CF', 'residential'),
    mk('u12-corner-bakery', 'GUPTA BAKERY', makeTintedVariant(corner, '#D98C62', 0.18, 'GUPTA BAKERY', CORNER_SIGN, '#F2A516', '#3A1D12'), '#B8724B', '#F6E9CF', 'shopping'),
    mk('u13-v7-assam-clean', 'স্বচ্ছ অসম · সুন্দৰ অসম', makeV7HouseLeftMural(v7L, 'স্বচ্ছ অসম', 'সুন্দৰ অসম', '#145A32', '#9E2218', '#8FBFD0', 0.14), '#7C9FA8', '#E4D1B1', 'residential'),
    mk('u14-courtyard-ochre', 'শৰ্মা নিৱাস', makeTintedVariant(court, '#E5B44B', 0.18, 'শৰ্মা নিৱাস', null, '#FFF', '#000', true), '#C4943A', '#F6E9CF', 'residential'),
    mk('u15-shophouse-silk', 'SUALKUCHI SILK', makeTintedVariant(shop, '#D47B8E', 0.18, 'SUALKUCHI SILK', SHOPHOUSE_SIGN, '#7B1E3A', '#FFE49E'), '#A85F72', '#F6E9CF', 'bazaar'),
    mk('u16-v7-beti', 'बेटी बचाओ · बेटी पढ़ाओ', makeV7HouseRightMural(v7R, 'जल ही जीवन है', 'बेटी बचाओ', 'बेटी पढ़ाओ', '#88B4C8', 0.16, '#1D4E89'), '#6B8FA3', '#F6E9CF', 'residential'),
    mk('u17-sharma-books', 'SHARMA BOOK HOUSE', makeTintedVariant(kirana, '#8FBFD0', 0.22, 'SHARMA BOOK HOUSE', SINGLE_SIGN, '#145A32', '#F8E7B5'), '#6C97A8', '#E4D1B1', 'shopping'),
    mk('u18-kamakhya-saree', 'কামাখ্যা শাৰী মহল', makeTintedVariant(raju, '#D88E99', 0.22, 'কামাখ্যা শাৰী মহল', SINGLE_SIGN, '#8E2457', '#FFF2CC'), '#AD6B75', '#F6E9CF', 'bazaar'),
    mk('u19-hariyali-fruits', 'हरियाली फल भंडार', makeTintedVariant(ice, '#8DA36A', 0.22, 'हरियाली फल भंडार', DOUBLE_SIGN, '#1E6B47', '#FFF8E0'), '#6F8550', '#E4D1B1', 'bazaar'),
    mk('u20-assam-silk', 'অসম চিল্ক হাউচ', makeTintedVariant(paan, '#D9A441', 0.2, 'অসম চিল্ক হাউচ', DOUBLE_SIGN, '#7B1E3A', '#FFE49E'), '#B88732', '#F6E9CF', 'bazaar'),

    // 20-27: Third Unique Wave (Bazaar & Gandhi Chowk Square landmarks)
    mk('u21-corner-mobile', 'CITY MOBILE CENTRE', makeTintedVariant(corner, '#4A75A8', 0.18, 'CITY MOBILE CENTRE', CORNER_SIGN, '#2A3F8F', '#FFF6DA'), '#45638C', '#F6E9CF', 'bazaar'),
    mk('u22-ikra-teal', 'আমাৰ গাঁও', makeTintedVariant(ikra, '#5DA399', 0.18, 'আমাৰ গাঁও', null), '#4B867D', '#F6E9CF', 'residential'),
    mk('u23-shophouse-tailor', 'MODERN TAILORS', makeTintedVariant(shop, '#88A662', 0.18, 'MODERN TAILORS', SHOPHOUSE_SIGN, '#1E5E3B', '#FFF5D6'), '#68854B', '#F6E9CF', 'bazaar'),
    mk('u24-courtyard-sand', 'MAA KAMAKHYA HOTEL', makeTintedVariant(court, '#6E9DB8', 0.16, 'MAA KAMAKHYA HOTEL', null), '#5A849E', '#F6E9CF', 'square'),
    mk('u25-bharat-textiles', 'BHARAT TEXTILES', makeTintedVariant(kirana, '#2A3F8F', 0.16, 'BHARAT TEXTILES', SINGLE_SIGN, '#2A3F8F', '#FFE699'), '#3E528C', '#E4D1B1', 'bazaar'),
    mk('u26-gandhi-flowers', 'गांधी फूल भंडार', makeTintedVariant(paan, '#C4512E', 0.18, 'गांधी फूल भंडार', DOUBLE_SIGN, '#E87A14', '#FFF9E8'), '#9E3E22', '#F2A516', 'square'),
    mk('u27-assam-handloom', 'অসম হেণ্ডলুম', makeTintedVariant(ice, '#579D9A', 0.2, 'অসম হেণ্ডলুম', DOUBLE_SIGN, '#136F63', '#FFF5D6'), '#417B78', '#F6E9CF', 'square'),
    mk('u28-friends-cafe', 'FRIENDS CAFÉ', makeTintedVariant(raju, '#E0A44B', 0.2, 'FRIENDS CAFÉ', SINGLE_SIGN, '#5C2C16', '#FFE49E'), '#B37B35', '#F6E9CF', 'square'),
    // 28: Right-side twin of u07-raju-tea with ONLY signboard text changed to मिठाई घर
    mk('u29-mithai-ghar', 'मिठाई घर', makeRajuSignboardSwap(raju, 'मिठाई घर'), '#B5633B', '#E4D1B1', 'shopping'),
  ];
}
