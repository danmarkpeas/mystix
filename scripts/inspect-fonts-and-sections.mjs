import fs from 'fs';
import path from 'path';

const home = JSON.parse(fs.readFileSync('recon/routes/home.json', 'utf8'));
const manifest = JSON.parse(fs.readFileSync('public/assets/manifest.json', 'utf8'));

// Map remote image URLs (by pathname basename) to local paths
const urlToLocal = {};
for (const img of manifest.images) {
  const base = path.basename(new URL(img.cleanUrl).pathname);
  urlToLocal[base] = img.localPath;
}

console.log('=== FONT FACES ===');
// Group fontFaces by font-family
const ffByFamily = {};
for (const ff of home.fontFaces) {
  const famMatch = ff.match(/font-family:\s*["']?([^;"']+)["']?/);
  const weightMatch = ff.match(/font-weight:\s*([^;]+)/);
  const styleMatch = ff.match(/font-style:\s*([^;]+)/);
  const urlMatch = ff.match(/url\(["']?([^"')]+)["']?\)/);
  const fam = famMatch ? famMatch[1] : 'unknown';
  if (!ffByFamily[fam]) ffByFamily[fam] = [];
  const u = urlMatch ? urlMatch[1] : '';
  const localFont = manifest.fonts.find(f => f.url === u)?.localPath || u;
  ffByFamily[fam].push({
    weight: weightMatch ? weightMatch[1].trim() : '400',
    style: styleMatch ? styleMatch[1].trim() : 'normal',
    localFont,
    raw: ff
  });
}
for (const [fam, list] of Object.entries(ffByFamily)) {
  console.log(`Family: "${fam}" (${list.length} rules) -> weights: ${Array.from(new Set(list.map(x => x.weight))).join(', ')} | sample local: ${list[0]?.localFont}`);
}

console.log('\n=== REMAINING NAMED FRAMER SECTIONS ON HOME ===');
const topSections = home.framerElements.filter(el => el.styles.width >= 200 && el.styles.height >= 35);
for (const s of topSections) {
  if (s.styles.y >= 100 && s.styles.y <= 10500) {
    console.log(`y=${s.styles.y} [${s.framerName}] <${s.tag}> (${s.styles.x},${s.styles.y} ${s.styles.width}x${s.styles.height}) bg:${s.styles.backgroundColor} radius:${s.styles.borderRadius} pos:${s.styles.position} top:${s.styles.top}`);
  }
}
