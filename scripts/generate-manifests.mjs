import fs from 'fs';
import path from 'path';

const manifest = JSON.parse(fs.readFileSync('public/assets/manifest.json', 'utf8'));
const routesData = JSON.parse(fs.readFileSync('recon/all-routes-structured.json', 'utf8'));

// 1. ASSET_MANIFEST.md
let assetMd = `# ASSET MANIFEST — Meeko Framer Template Reconstruction\n\n`;
assetMd += `All original, publicly accessible assets were extracted from \`https://meeko-template.framer.website/\` and stored locally under \`public/assets/\`.\n\n`;
assetMd += `## Summary\n`;
assetMd += `- **Raster & Vector Images:** ${manifest.images.length} files (\`public/assets/images/\`, \`public/assets/project-images/\`, \`public/assets/blog-images/\`)\n`;
assetMd += `- **Standalone SVG Icons & Illustrations:** ${fs.readdirSync('public/assets/icons').length} files (\`public/assets/icons/\`)\n`;
assetMd += `- **Web Fonts (\`.woff2\`):** ${manifest.fonts.length} files (\`public/assets/fonts/\`)\n\n`;

assetMd += `## 1. Images & Graphics\n\n`;
assetMd += `| # | Local Path | Original URL | Natural Size | Rendered Size | Used On Routes | Status |\n`;
assetMd += `|---|---|---|---|---|---|---|\n`;
manifest.images.forEach((img, i) => {
  assetMd += `| ${i + 1} | \`${img.localPath}\` | \`${img.cleanUrl}\` | ${img.naturalWidth}×${img.naturalHeight} | ${img.renderedWidth}×${img.renderedHeight} | ${img.routes.join(', ')} | ${img.status} |\n`;
});

assetMd += `\n## 2. Fonts (\`public/assets/fonts/\`)\n\n`;
assetMd += `| # | Local Path | Original URL | Size (Bytes) | Status |\n`;
assetMd += `|---|---|---|---|---|\n`;
manifest.fonts.forEach((f, i) => {
  assetMd += `| ${i + 1} | \`${f.localPath}\` | \`${f.url}\` | ${f.fileSize} | ${f.status} |\n`;
});

assetMd += `\n## 3. Extracted SVG Icons (\`public/assets/icons/\`)\n\n`;
const iconFiles = fs.readdirSync('public/assets/icons');
assetMd += `| # | Local Icon Path | Symbol / Reference ID |\n|---|---|---|\n`;
iconFiles.forEach((file, i) => {
  assetMd += `| ${i + 1} | \`/assets/icons/${file}\` | \`${file.replace('.svg', '')}\` |\n`;
});

fs.writeFileSync('ASSET_MANIFEST.md', assetMd);

// 2. ROUTE_INVENTORY.md
let routeMd = `# ROUTE INVENTORY — Meeko Framer Template Reconstruction\n\n`;
routeMd += `Total accessible internal routes discovered and verified on \`https://meeko-template.framer.website/\`: **19 routes**.\n\n`;
routeMd += `| # | Route Path | Page Title | Desktop Scroll Height (1440×900) | Images | SVG Elements | Primary Purpose / Layout |\n`;
routeMd += `|---|---|---|---|---|---|---|\n`;

const orderedKeys = [
  'home',
  'home-2',
  'home-3',
  'projects',
  'projects-2',
  'blog',
  'contact',
  'projects__the-big-shake',
  'projects__transparent-things',
  'projects__phantom-limb',
  'projects__heat-lightning',
  'projects__koolbloom',
  'projects__mindflower',
  'blog__design-choices-that-age-well-and-the-ones-you-will-regret-later',
  'blog__small-design-decisions-that-quietly-change-the-entire-experience',
  'blog__difference-between-what-looks-good-and-what-actually-works',
  'blog__what-i-learned-rebuilding-the-page-more-times-than-expected',
  'blog__design-systems-aren%E2%80%99t-about-rules-they%E2%80%99re-about-reducing-noise',
  'blog__how-real-projects-reshape-your-thinking-more-than-tutorials',
];

orderedKeys.forEach((k, idx) => {
  const r = routesData[k];
  if (!r) return;
  let desc = 'CMS Detail Page';
  if (k === 'home') desc = 'Primary Homepage (Hero, Fanned Feature Cards, Sticky Selected Works, Testimonials, Sticky Process, Stats, Scalloped About & Skills, Capabilities, Blog, Footer)';
  else if (k === 'home-2') desc = 'Second Homepage (Split Hero, My Approach Bento Grid, Interactive Capabilities Tabs, Dark Works Carousel + Brand Logos, 4-Corner Process Diagram + Tools Ticker, Experience Timeline, Stats Card, FAQ Accordion, Footer)';
  else if (k === 'home-3') desc = 'Third Homepage (Split Pink Hero, Capabilities Ticker, 3-Column Value Cards, Dark 2×2 Works Grid, Lime Brand Ticker, Pink Star-Rated Testimonials Carousel, Sticky Process & Stats, Featured + 3 Horizontal Blog List, Footer)';
  else if (k === 'projects') desc = 'Portfolio Listing I (Blush Header, 2×3 Thumbnail Grid for 6 Projects, Footer)';
  else if (k === 'projects-2') desc = 'Portfolio Listing II (Sky Header, Detailed Horizontal Project Cards + Load More Control, Footer)';
  else if (k === 'blog') desc = 'Blog Journal Listing (Lavender Header, 2×3 Blog Post Grid + Load More Control, Footer)';
  else if (k === 'contact') desc = 'Contact & FAQ Page (Lavender Header with Rainbow & Paper Plane, Split Contact Info & Form Card, 5-Item FAQ Accordion, Footer)';
  else if (k.startsWith('projects__')) desc = 'Project Case Study (Header, Hero Showcase Image, Client/Category/Role Sidebar + Overview, How It Works Card, What We Do Section, Process Reel + FAQ Showcase, Testimonial, Features Showcase, 2 Related Projects, Footer)';
  else if (k.startsWith('blog__')) desc = 'Blog Article Detail (Date & Category, Title & Subtitle, Hero Image, Rich Editorial Body + Quote & Testimonial + Secondary Illustration, 2 Other Posts, Footer)';

  routeMd += `| ${idx + 1} | \`${decodeURIComponent(r.route)}\` | ${r.title} | \`${r.scrollHeight}px\` | ${r.images.length} | ${r.svgsCount} | ${desc} |\n`;
});

fs.writeFileSync('ROUTE_INVENTORY.md', routeMd);
console.log('Generated ASSET_MANIFEST.md and ROUTE_INVENTORY.md');
