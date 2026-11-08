import { chromium } from 'playwright';
import fs from 'fs';
import path from 'path';

const BASE_URL = 'https://meeko-template.framer.website';
const OUT_DIR = path.resolve('recon');

async function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

(async () => {
  const browser = await chromium.launch({
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    headless: true,
  });

  const context = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    deviceScaleFactor: 1,
  });

  const page = await context.newPage();
  await page.goto(BASE_URL, { waitUntil: 'networkidle', timeout: 60000 });
  await page.evaluate(() => document.fonts.ready);

  // 1. Inspect initial un-scrolled DOM state of elements below the fold to capture pre-animation transforms & opacities!
  const preScrollStates = await page.evaluate(() => {
    const items = [];
    const all = document.querySelectorAll('[data-framer-name], [style*="transform"], [style*="opacity"]');
    for (const el of Array.from(all)) {
      const rect = el.getBoundingClientRect();
      const cs = window.getComputedStyle(el);
      if (cs.opacity !== '1' || cs.transform !== 'none' || el.getAttribute('style')) {
        items.push({
          framerName: el.getAttribute('data-framer-name'),
          tag: el.tagName.toLowerCase(),
          text: (el.innerText || '').slice(0, 80).trim(),
          y: Math.round(rect.top + window.scrollY),
          inlineStyle: el.getAttribute('style'),
          computedOpacity: cs.opacity,
          computedTransform: cs.transform,
          transition: cs.transition,
        });
      }
    }
    return items;
  });

  // 2. Scroll down slowly to trigger all entrance animations, then capture settled states
  const totalHeight = await page.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y <= totalHeight; y += 500) {
    await page.evaluate((sy) => window.scrollTo({ top: sy, behavior: 'smooth' }), y);
    await sleep(600);
  }
  await sleep(1000);

  const postScrollStates = await page.evaluate(() => {
    const items = [];
    const all = document.querySelectorAll('[data-framer-name], [style*="transform"], [style*="opacity"]');
    for (const el of Array.from(all)) {
      const rect = el.getBoundingClientRect();
      const cs = window.getComputedStyle(el);
      if (el.getAttribute('data-framer-name') || el.getAttribute('style')) {
        items.push({
          framerName: el.getAttribute('data-framer-name'),
          tag: el.tagName.toLowerCase(),
          text: (el.innerText || '').slice(0, 80).trim(),
          y: Math.round(rect.top + window.scrollY),
          inlineStyle: el.getAttribute('style'),
          computedOpacity: cs.opacity,
          computedTransform: cs.transform,
        });
      }
    }
    return items;
  });

  // 3. Scroll back to top and check if animations replay or stay settled
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
  await sleep(800);
  const afterScrollBackStates = await page.evaluate(() => {
    const items = [];
    const all = document.querySelectorAll('[data-framer-name]');
    for (const el of Array.from(all)) {
      const cs = window.getComputedStyle(el);
      if (cs.opacity !== '1' || cs.transform !== 'none') {
        items.push({
          framerName: el.getAttribute('data-framer-name'),
          text: (el.innerText || '').slice(0, 80).trim(),
          computedOpacity: cs.opacity,
          computedTransform: cs.transform,
        });
      }
    }
    return items;
  });

  // 4. Inspect hover interactions on Nav items, Feature cards, Project cards, Services rows, Buttons, Footer links
  // Also check for duplicate text layers (rolling text effect) inside links/buttons
  const interactiveStructure = await page.evaluate(() => {
    const results = [];
    const linksAndButtons = document.querySelectorAll('a, button, [data-framer-name*="Button"], [data-framer-name*="Card"], [data-framer-name*="Service"], [data-framer-name*="Nav"]');
    for (const el of Array.from(linksAndButtons)) {
      const cs = window.getComputedStyle(el);
      const childrenInfo = Array.from(el.querySelectorAll('*')).map((c) => ({
        tag: c.tagName.toLowerCase(),
        framerName: c.getAttribute('data-framer-name'),
        text: Array.from(c.childNodes).filter((n) => n.nodeType === 3).map((n) => n.textContent.trim()).join(' '),
        opacity: window.getComputedStyle(c).opacity,
        transform: window.getComputedStyle(c).transform,
        backgroundColor: window.getComputedStyle(c).backgroundColor,
        color: window.getComputedStyle(c).color,
        borderRadius: window.getComputedStyle(c).borderRadius,
      })).filter((c) => c.framerName || c.text);

      results.push({
        tag: el.tagName.toLowerCase(),
        framerName: el.getAttribute('data-framer-name'),
        href: el.getAttribute('href'),
        text: (el.innerText || '').slice(0, 100).trim(),
        backgroundColor: cs.backgroundColor,
        color: cs.color,
        borderRadius: cs.borderRadius,
        border: cs.border,
        padding: cs.padding,
        childrenInfo: childrenInfo.slice(0, 15),
      });
    }
    return results;
  });

  // 5. Inspect Framer media queries / breakpoints from stylesheets
  const mediaQueries = await page.evaluate(() => {
    const mqs = [];
    for (const sheet of Array.from(document.styleSheets)) {
      try {
        for (const rule of Array.from(sheet.cssRules || [])) {
          if (rule.type === CSSRule.MEDIA_RULE || (rule.cssText && rule.cssText.startsWith('@media'))) {
            mqs.push(rule.conditionText || rule.media?.mediaText || rule.cssText.slice(0, 120));
          }
        }
      } catch (e) {}
    }
    return Array.from(new Set(mqs));
  });

  fs.writeFileSync(
    path.join(OUT_DIR, 'motion-analysis.json'),
    JSON.stringify(
      {
        mediaQueries,
        preScrollStatesCount: preScrollStates.length,
        preScrollStates: preScrollStates.slice(0, 250),
        postScrollStates: postScrollStates.slice(0, 250),
        afterScrollBackStates,
        interactiveStructure: interactiveStructure.slice(0, 120),
      },
      null,
      2
    )
  );

  await browser.close();
  console.log('Motion analysis complete!');
})();
