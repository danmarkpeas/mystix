import { chromium } from 'playwright';
import fs from 'fs';

const BASE_URL = 'https://meeko-template.framer.website';

(async () => {
  const browser = await chromium.launch({
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    headless: true,
  });
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });

  const routesToInspect = ['/', '/home-2', '/home-3', '/contact', '/projects/the-big-shake'];
  const allFontVariations = {};
  const allBorders = [];
  const allStyleRules = [];

  for (const r of routesToInspect) {
    await page.goto(`${BASE_URL}${r}`, { waitUntil: 'networkidle', timeout: 60000 });
    await page.evaluate(() => document.fonts.ready);

    const res = await page.evaluate((route) => {
      const fvs = [];
      for (const el of Array.from(document.querySelectorAll('h1, h2, h3, h4, p, span, a, label, input, textarea'))) {
        const cs = window.getComputedStyle(el);
        const text = (el.innerText || '').trim().slice(0, 60);
        if (!text && !el.getAttribute('placeholder')) continue;
        fvs.push({
          route,
          tag: el.tagName.toLowerCase(),
          text,
          fontFamily: cs.fontFamily,
          fontSize: cs.fontSize,
          fontWeight: cs.fontWeight,
          fontVariationSettings: cs.fontVariationSettings,
          lineHeight: cs.lineHeight,
          letterSpacing: cs.letterSpacing,
          color: cs.color,
          webkitTextStroke: cs.webkitTextStroke || cs.getPropertyValue('-webkit-text-stroke'),
          webkitTextStrokeWidth: cs.getPropertyValue('-webkit-text-stroke-width'),
          webkitTextStrokeColor: cs.getPropertyValue('-webkit-text-stroke-color'),
        });
      }

      const borders = [];
      for (const el of Array.from(document.querySelectorAll('[data-border="true"]'))) {
        const cs = window.getComputedStyle(el);
        const afterCs = window.getComputedStyle(el, '::after');
        const rect = el.getBoundingClientRect();
        borders.push({
          route,
          framerName: el.getAttribute('data-framer-name'),
          text: (el.innerText || '').trim().slice(0, 50),
          w: Math.round(rect.width),
          h: Math.round(rect.height),
          bg: cs.backgroundColor,
          radius: cs.borderRadius,
          borderTopWidth: cs.getPropertyValue('--border-top-width') || afterCs.borderTopWidth,
          borderRightWidth: cs.getPropertyValue('--border-right-width') || afterCs.borderRightWidth,
          borderBottomWidth: cs.getPropertyValue('--border-bottom-width') || afterCs.borderBottomWidth,
          borderLeftWidth: cs.getPropertyValue('--border-left-width') || afterCs.borderLeftWidth,
          borderColor: cs.getPropertyValue('--border-color') || afterCs.borderColor,
          borderStyle: cs.getPropertyValue('--border-style') || afterCs.borderStyle,
        });
      }

      return { fvs, borders };
    }, r);

    allFontVariations[r] = res.fvs;
    allBorders.push(...res.borders);
  }

  fs.writeFileSync('recon/exact-css-details.json', JSON.stringify({ allFontVariations, allBorders }, null, 2));
  await browser.close();
  console.log('Saved recon/exact-css-details.json');
})();
