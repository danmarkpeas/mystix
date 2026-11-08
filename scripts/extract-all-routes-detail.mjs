import fs from 'fs';
import path from 'path';

const ROUTES_DIR = path.resolve('recon', 'routes');
const manifest = JSON.parse(fs.readFileSync('public/assets/manifest.json', 'utf8'));

// 1. Build font URL -> localPath map
const fontUrlMap = new Map();
for (const f of manifest.fonts) {
  if (f.localPath) {
    fontUrlMap.set(f.url, f.localPath);
  }
}

// 2. Build image basename -> localPath map
const imgBaseMap = new Map();
for (const img of manifest.images) {
  if (img.localPath) {
    const base = path.basename(new URL(img.cleanUrl).pathname);
    imgBaseMap.set(base, img.localPath);
  }
}

function resolveLocalImage(remoteUrl) {
  if (!remoteUrl) return '';
  try {
    const u = new URL(remoteUrl);
    const base = path.basename(u.pathname);
    return imgBaseMap.get(base) || remoteUrl;
  } catch {
    return remoteUrl;
  }
}

// 3. Generate fonts.css from home.json fontFaces
const home = JSON.parse(fs.readFileSync(path.join(ROUTES_DIR, 'home.json'), 'utf8'));
const cssFontRules = [];
const seenFontRules = new Set();

const routeFiles = fs.readdirSync(ROUTES_DIR).filter(f => f.endsWith('.json'));
for (const rf of routeFiles) {
  const rData = JSON.parse(fs.readFileSync(path.join(ROUTES_DIR, rf), 'utf8'));
  for (const ff of rData.fontFaces || []) {
    if (seenFontRules.has(ff)) continue;
    seenFontRules.add(ff);
    let updated = ff;
    for (const [remoteUrl, localPath] of fontUrlMap.entries()) {
      updated = updated.split(remoteUrl).join(localPath);
    }
    cssFontRules.push(updated);
  }
}

fs.mkdirSync('src/styles', { recursive: true });
fs.writeFileSync('src/styles/fonts.css', cssFontRules.join('\n\n'));
console.log(`Generated src/styles/fonts.css with ${cssFontRules.length} @font-face rules.`);

// 4. Extract structured summary of every route (headings, texts, images with localPath, links, svgs)
const routesSummary = {};
for (const rf of routeFiles) {
  const rData = JSON.parse(fs.readFileSync(path.join(ROUTES_DIR, rf), 'utf8'));
  routesSummary[rf.replace('.json', '')] = {
    route: rData.route,
    title: rData.title,
    scrollHeight: rData.scrollHeight,
    images: (rData.images || []).map(img => ({
      localPath: resolveLocalImage(img.src),
      alt: img.alt,
      width: img.width,
      height: img.height,
      x: img.x,
      y: img.y,
      borderRadius: img.borderRadius,
      parentBorderRadius: img.parentBorderRadius,
      framerName: img.framerName,
    })),
    headingsAndTexts: (rData.textElements || []).map(t => ({
      tag: t.tag,
      text: t.text,
      placeholder: t.placeholder,
      framerName: t.framerName,
      x: t.styles.x,
      y: t.styles.y,
      w: t.styles.width,
      h: t.styles.height,
      font: `${t.styles.fontFamily.split(',')[0]} ${t.styles.fontWeight} ${t.styles.fontSize}/${t.styles.lineHeight} ls:${t.styles.letterSpacing}`,
      color: t.styles.color,
      bg: t.styles.backgroundColor,
    })),
    svgsCount: (rData.svgs || []).length,
  };
}

fs.writeFileSync('recon/all-routes-structured.json', JSON.stringify(routesSummary, null, 2));
console.log('Saved recon/all-routes-structured.json');
