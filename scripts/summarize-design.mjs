import fs from 'fs';
import path from 'path';

const home = JSON.parse(fs.readFileSync('recon/routes/home.json', 'utf8'));
const homeTablet = JSON.parse(fs.readFileSync('recon/routes/home-tablet-768.json', 'utf8'));
const homeMobile = JSON.parse(fs.readFileSync('recon/routes/home-mobile-390.json', 'utf8'));
const motion = JSON.parse(fs.readFileSync('recon/motion-analysis.json', 'utf8'));
const manifest = JSON.parse(fs.readFileSync('public/assets/manifest.json', 'utf8'));

console.log('=== CSS TOKENS ===');
console.log(JSON.stringify(home.cssTokens, null, 2));

console.log('\n=== MEDIA QUERIES ===');
console.log(JSON.stringify(motion.mediaQueries, null, 2));

console.log('\n=== UNIQUE FONT FAMILIES USED ===');
const fonts = new Set();
for (const t of home.textElements) {
  fonts.add(`${t.styles.fontFamily} | weight:${t.styles.fontWeight} | size:${t.styles.fontSize} | line:${t.styles.lineHeight} | ls:${t.styles.letterSpacing}`);
}
console.log(Array.from(fonts).join('\n'));

console.log('\n=== NAMED FRAMER SECTIONS ON HOME (1440x900) ===');
const topSections = home.framerElements.filter(el => el.styles.width >= 300 && el.styles.height >= 40);
for (const s of topSections.slice(0, 120)) {
  console.log(`[${s.framerName}] <${s.tag}> (${s.styles.x},${s.styles.y} ${s.styles.width}x${s.styles.height}) bg:${s.styles.backgroundColor} radius:${s.styles.borderRadius} border:${s.styles.border} shadow:${s.styles.boxShadow || 'none'} pos:${s.styles.position} top:${s.styles.top}`);
}
