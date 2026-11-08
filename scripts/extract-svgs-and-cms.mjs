import fs from 'fs';
import path from 'path';

const ROUTES_DIR = path.resolve('recon', 'routes');
const manifest = JSON.parse(fs.readFileSync('public/assets/manifest.json', 'utf8'));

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

// 1. Extract all SVGs per route with context
const svgCatalog = {};
for (const rf of ['home.json', 'home-2.json', 'home-3.json', 'contact.json', 'projects__the-big-shake.json', 'home-tablet-768.json']) {
  const p = path.join(ROUTES_DIR, rf);
  if (!fs.existsSync(p)) continue;
  const d = JSON.parse(fs.readFileSync(p, 'utf8'));
  svgCatalog[rf.replace('.json', '')] = (d.svgs || []).map((s, i) => ({
    idx: i,
    x: s.x,
    y: s.y,
    w: s.width,
    h: s.height,
    framerName: s.framerName,
    viewBox: s.viewBox,
    outerHTML: s.outerHTML,
  }));
}
fs.writeFileSync('recon/svg-catalog.json', JSON.stringify(svgCatalog, null, 2));

// 2. Extract all 6 project detail pages & all 6 blog detail pages
const projectPages = {};
const blogPages = {};
for (const rf of fs.readdirSync(ROUTES_DIR)) {
  if (rf.startsWith('projects__') && rf.endsWith('.json')) {
    const slug = rf.replace('projects__', '').replace('.json', '');
    const d = JSON.parse(fs.readFileSync(path.join(ROUTES_DIR, rf), 'utf8'));
    projectPages[slug] = {
      route: d.route,
      title: d.title,
      images: (d.images || []).map(img => ({
        localPath: resolveLocalImage(img.src),
        w: img.width,
        h: img.height,
        x: img.x,
        y: img.y,
        framerName: img.framerName,
      })),
      texts: (d.textElements || []).filter(t => t.text && !['Home', 'Home II', 'Home III', 'Work I', 'Work II', 'Blog', 'Contact', 'Portfolio', 'About Me', 'Use For Free'].includes(t.text)).map(t => ({
        tag: t.tag,
        text: t.text,
        framerName: t.framerName,
        y: t.styles.y,
      })),
    };
  }
  if (rf.startsWith('blog__') && rf.endsWith('.json')) {
    const slug = decodeURIComponent(rf.replace('blog__', '').replace('.json', ''));
    const d = JSON.parse(fs.readFileSync(path.join(ROUTES_DIR, rf), 'utf8'));
    blogPages[slug] = {
      route: decodeURIComponent(d.route),
      title: d.title,
      images: (d.images || []).map(img => ({
        localPath: resolveLocalImage(img.src),
        w: img.width,
        h: img.height,
        x: img.x,
        y: img.y,
        framerName: img.framerName,
      })),
      texts: (d.textElements || []).filter(t => t.text && !['Home', 'Home II', 'Home III', 'Work I', 'Work II', 'Blog', 'Contact', 'Portfolio', 'About Me', 'Use For Free'].includes(t.text)).map(t => ({
        tag: t.tag,
        text: t.text,
        framerName: t.framerName,
        y: t.styles.y,
      })),
    };
  }
}

fs.writeFileSync('recon/cms-pages.json', JSON.stringify({ projectPages, blogPages }, null, 2));
console.log('Saved recon/svg-catalog.json and recon/cms-pages.json');
