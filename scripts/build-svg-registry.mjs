import fs from 'fs';
import path from 'path';

const ROUTES_DIR = path.resolve('recon', 'routes');
const ICONS_DIR = path.resolve('public', 'assets', 'icons');
fs.mkdirSync(ICONS_DIR, { recursive: true });

const svgById = new Map(); // id -> outerHTML of the <svg id="...">
const usageList = [];

for (const rf of fs.readdirSync(ROUTES_DIR).filter(f => f.endsWith('.json'))) {
  const d = JSON.parse(fs.readFileSync(path.join(ROUTES_DIR, rf), 'utf8'));
  const route = d.route;

  // First collect all <svg id="...">
  for (const s of d.svgs || []) {
    const idMatch = s.outerHTML.match(/\bid=["']([^"']+)["']/);
    if (idMatch && !s.outerHTML.includes('<use ')) {
      const id = idMatch[1];
      if (!svgById.has(id)) {
        svgById.set(id, {
          id,
          viewBox: s.viewBox,
          outerHTML: s.outerHTML,
        });
      }
    }
  }
}

// Second pass: collect all visible SVG instances on each route and match them to either their <use href="#..."> or their inline SVG
const routeSvgs = {};
let standaloneIdx = 1;
for (const rf of ['home.json', 'home-2.json', 'home-3.json', 'projects.json', 'projects-2.json', 'blog.json', 'contact.json', 'projects__the-big-shake.json']) {
  const d = JSON.parse(fs.readFileSync(path.join(ROUTES_DIR, rf), 'utf8'));
  const key = rf.replace('.json', '');
  routeSvgs[key] = [];

  for (const s of d.svgs || []) {
    if (s.width === 0 && s.height === 0) continue; // skip sprite defs
    const useMatch = s.outerHTML.match(/href=["']#([^"']+)["']/);
    let resolvedHTML = s.outerHTML;
    let refId = null;
    if (useMatch) {
      refId = useMatch[1];
      const def = svgById.get(refId);
      if (def) {
        // Build standalone SVG with viewBox from def
        const inner = def.outerHTML.replace(/^<svg[^>]*>/i, '').replace(/<\/svg>$/i, '');
        resolvedHTML = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${def.viewBox || `0 0 ${s.width} ${s.height}`}" width="100%" height="100%" overflow="visible">${inner}</svg>`;
      }
    } else {
      refId = `inline-${key}-${standaloneIdx++}`;
    }

    // Save standalone SVG to public/assets/icons/
    const safeFile = `${refId.replace(/[^a-zA-Z0-9_-]/g, '_')}.svg`;
    const filePath = path.join(ICONS_DIR, safeFile);
    if (!fs.existsSync(filePath)) {
      fs.writeFileSync(filePath, resolvedHTML);
    }

    routeSvgs[key].push({
      refId,
      localIconPath: `/assets/icons/${safeFile}`,
      framerName: s.framerName,
      x: s.x,
      y: s.y,
      w: s.width,
      h: s.height,
      resolvedHTML,
    });
  }
}

// Write src/data/svgRegistry.ts
const allDefsObj = {};
for (const [id, val] of svgById.entries()) {
  allDefsObj[id] = val.outerHTML;
}

const tsContent = `// Auto-extracted verbatim SVGs from https://meeko-template.framer.website/
export const SVG_DEFS: Record<string, string> = ${JSON.stringify(allDefsObj, null, 2)};

export const ROUTE_SVGS = ${JSON.stringify(routeSvgs, null, 2)} as const;
`;

fs.mkdirSync('src/data', { recursive: true });
fs.writeFileSync('src/data/svgRegistry.ts', tsContent);
console.log(`Saved ${svgById.size} SVG symbol definitions and ${fs.readdirSync(ICONS_DIR).length} icon files in public/assets/icons/`);
