import fs from 'fs';

const data = JSON.parse(fs.readFileSync('recon/all-routes-structured.json', 'utf8'));

for (const key of ['home', 'home-2', 'home-3', 'projects', 'projects-2', 'blog', 'contact', 'projects__the-big-shake', 'blog__design-choices-that-age-well-and-the-ones-you-will-regret-later']) {
  const r = data[key];
  if (!r) continue;
  console.log(`\n==================== ROUTE: ${r.route} (scrollHeight: ${r.scrollHeight}) ====================`);
  console.log('--- IMAGES ---');
  for (const img of r.images) {
    console.log(`  (${img.x},${img.y} ${img.width}x${img.height}) [${img.framerName}] radius:${img.borderRadius}/${img.parentBorderRadius} -> ${img.localPath}`);
  }
  console.log('--- HEADINGS & TEXTS ---');
  for (const t of r.headingsAndTexts) {
    if (t.text && t.text.length > 0) {
      console.log(`  (${t.x},${t.y} ${t.w}x${t.h}) <${t.tag}> [${t.framerName}] ${t.font} color:${t.color} | "${t.text.replace(/\n/g, ' \\n ').slice(0, 120)}"`);
    } else if (t.placeholder) {
      console.log(`  (${t.x},${t.y} ${t.w}x${t.h}) <${t.tag}> placeholder="${t.placeholder}"`);
    }
  }
}
