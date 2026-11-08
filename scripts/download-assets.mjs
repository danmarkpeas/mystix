import fs from 'fs';
import path from 'path';
import https from 'https';
import http from 'http';

const ROUTES_DIR = path.resolve('recon', 'routes');
const PUBLIC_ASSETS = path.resolve('public', 'assets');

for (const sub of ['images', 'icons', 'fonts', 'project-images', 'blog-images']) {
  fs.mkdirSync(path.join(PUBLIC_ASSETS, sub), { recursive: true });
}

function downloadFile(url, dest) {
  return new Promise((resolve, reject) => {
    if (fs.existsSync(dest) && fs.statSync(dest).size > 0) {
      return resolve({ cached: true, size: fs.statSync(dest).size });
    }
    const client = url.startsWith('https') ? https : http;
    const req = client.get(url, { headers: { 'User-Agent': 'Mozilla/5.0' } }, (res) => {
      if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
        return downloadFile(new URL(res.headers.location, url).href, dest).then(resolve).catch(reject);
      }
      if (res.statusCode !== 200) {
        return reject(new Error(`HTTP ${res.statusCode} for ${url}`));
      }
      const file = fs.createWriteStream(dest);
      res.pipe(file);
      file.on('finish', () => {
        file.close(() => resolve({ cached: false, size: fs.statSync(dest).size }));
      });
    });
    req.on('error', reject);
  });
}

(async () => {
  const routeFiles = fs.readdirSync(ROUTES_DIR).filter((f) => f.endsWith('.json'));
  const imageMap = new Map(); // cleanUrl -> { url, fullUrl, routes, framerNames, alt, naturalWidth, naturalHeight, category }
  const fontUrls = new Set();

  for (const file of routeFiles) {
    const data = JSON.parse(fs.readFileSync(path.join(ROUTES_DIR, file), 'utf8'));
    const route = data.route;

    for (const ff of data.fontFaces || []) {
      const matches = ff.matchAll(/url\(["']?([^"')]+)["']?\)/g);
      for (const m of matches) {
        if (m[1].startsWith('http')) fontUrls.add(m[1]);
      }
    }

    for (const img of data.images || []) {
      if (!img.src || img.src.startsWith('data:')) continue;
      const u = new URL(img.src);
      // Keep clean base url without scale-down parameters so we get original high-res asset, or keep original url
      const cleanKey = `${u.origin}${u.pathname}`;
      if (!imageMap.has(cleanKey)) {
        let category = 'images';
        const fn = (img.framerName || '').toLowerCase();
        if (route.includes('project') || fn.includes('project') || fn.includes('work') || fn.includes('portfolio')) {
          category = 'project-images';
        } else if (route.includes('blog') || fn.includes('blog') || fn.includes('post') || fn.includes('article')) {
          category = 'blog-images';
        }
        imageMap.set(cleanKey, {
          cleanUrl: cleanKey,
          originalSrc: img.src,
          routes: [route],
          framerNames: img.framerName ? [img.framerName] : [],
          alt: img.alt || '',
          naturalWidth: img.naturalWidth,
          naturalHeight: img.naturalHeight,
          renderedWidth: img.width,
          renderedHeight: img.height,
          category,
        });
      } else {
        const entry = imageMap.get(cleanKey);
        if (!entry.routes.includes(route)) entry.routes.push(route);
        if (img.framerName && !entry.framerNames.includes(img.framerName)) entry.framerNames.push(img.framerName);
      }
    }
  }

  const manifest = {
    images: [],
    fonts: [],
  };

  console.log(`Downloading ${imageMap.size} unique images...`);
  let idx = 1;
  for (const [cleanUrl, info] of imageMap.entries()) {
    const u = new URL(cleanUrl);
    let baseName = path.basename(u.pathname);
    if (!path.extname(baseName)) baseName += '.png';
    const localRel = `/assets/${info.category}/${baseName}`;
    const localAbs = path.join(PUBLIC_ASSETS, info.category, baseName);
    try {
      const res = await downloadFile(cleanUrl, localAbs);
      manifest.images.push({
        ...info,
        localPath: localRel,
        fileSize: res.size,
        status: 'downloaded',
      });
      console.log(`  [${idx}/${imageMap.size}] Downloaded ${localRel} (${res.size} bytes)`);
    } catch (e) {
      // Fallback to originalSrc with query params
      try {
        const res = await downloadFile(info.originalSrc, localAbs);
        manifest.images.push({
          ...info,
          localPath: localRel,
          fileSize: res.size,
          status: 'downloaded-with-query',
        });
      } catch (e2) {
        console.error(`  Failed ${cleanUrl}: ${e2.message}`);
        manifest.images.push({
          ...info,
          localPath: null,
          status: `failed: ${e2.message}`,
        });
      }
    }
    idx++;
  }

  console.log(`Downloading ${fontUrls.size} unique font files...`);
  for (const fUrl of fontUrls) {
    const u = new URL(fUrl);
    const baseName = path.basename(u.pathname);
    const localRel = `/assets/fonts/${baseName}`;
    const localAbs = path.join(PUBLIC_ASSETS, 'fonts', baseName);
    try {
      const res = await downloadFile(fUrl, localAbs);
      manifest.fonts.push({
        url: fUrl,
        localPath: localRel,
        fileSize: res.size,
        status: 'downloaded',
      });
    } catch (e) {
      manifest.fonts.push({
        url: fUrl,
        localPath: null,
        status: `failed: ${e.message}`,
      });
    }
  }

  fs.writeFileSync(path.join(PUBLIC_ASSETS, 'manifest.json'), JSON.stringify(manifest, null, 2));
  console.log('Saved public/assets/manifest.json');
})();
