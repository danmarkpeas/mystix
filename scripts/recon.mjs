import { chromium } from 'playwright';
import fs from 'fs';
import path from 'path';

const BASE_URL = 'https://meeko-template.framer.website';
const OUT_DIR = path.resolve('recon');
fs.mkdirSync(OUT_DIR, { recursive: true });
fs.mkdirSync(path.join(OUT_DIR, 'screenshots'), { recursive: true });
fs.mkdirSync(path.join(OUT_DIR, 'routes'), { recursive: true });

async function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

async function scrollAndCapture(page, prefix, viewportHeight = 900, captureSteps = true) {
  await page.evaluate(() => window.scrollTo(0, 0));
  await sleep(1200);
  if (captureSteps) {
    await page.screenshot({ path: path.join(OUT_DIR, 'screenshots', `${prefix}-initial.png`) });
  }

  const totalHeight = await page.evaluate(() => document.documentElement.scrollHeight);
  const step = Math.floor(viewportHeight * 0.65);
  let idx = 0;
  for (let y = 0; y < totalHeight; y += step) {
    await page.evaluate((scrollY) => window.scrollTo({ top: scrollY, behavior: 'smooth' }), y);
    await sleep(700);
    if (captureSteps) {
      await page.screenshot({ path: path.join(OUT_DIR, 'screenshots', `${prefix}-scroll-${String(idx).padStart(2, '0')}-y${y}.png`) });
    }
    idx++;
  }
  await page.evaluate((h) => window.scrollTo({ top: h, behavior: 'smooth' }), totalHeight);
  await sleep(1000);
  if (captureSteps) {
    await page.screenshot({ path: path.join(OUT_DIR, 'screenshots', `${prefix}-bottom.png`) });
  }
  // Scroll back to top so fullPage screenshot captures settled animations
  await page.evaluate(() => window.scrollTo(0, 0));
  await sleep(800);
  await page.screenshot({ path: path.join(OUT_DIR, 'screenshots', `${prefix}-full.png`), fullPage: true });
}

async function extractPageData(page, routePath) {
  return await page.evaluate((route) => {
    const getStyles = (el) => {
      const cs = window.getComputedStyle(el);
      const rect = el.getBoundingClientRect();
      return {
        x: Math.round(rect.left + window.scrollX),
        y: Math.round(rect.top + window.scrollY),
        width: Math.round(rect.width),
        height: Math.round(rect.height),
        display: cs.display,
        flexDirection: cs.flexDirection,
        alignItems: cs.alignItems,
        justifyContent: cs.justifyContent,
        gridTemplateColumns: cs.gridTemplateColumns,
        gap: cs.gap,
        rowGap: cs.rowGap,
        columnGap: cs.columnGap,
        padding: cs.padding,
        margin: cs.margin,
        backgroundColor: cs.backgroundColor,
        backgroundImage: cs.backgroundImage !== 'none' ? cs.backgroundImage : undefined,
        color: cs.color,
        fontFamily: cs.fontFamily,
        fontSize: cs.fontSize,
        fontWeight: cs.fontWeight,
        fontStyle: cs.fontStyle,
        lineHeight: cs.lineHeight,
        letterSpacing: cs.letterSpacing,
        textTransform: cs.textTransform,
        textAlign: cs.textAlign,
        borderRadius: cs.borderRadius,
        border: cs.border,
        borderTop: cs.borderTop,
        borderBottom: cs.borderBottom,
        boxShadow: cs.boxShadow !== 'none' ? cs.boxShadow : undefined,
        opacity: cs.opacity,
        transform: cs.transform !== 'none' ? cs.transform : undefined,
        position: cs.position,
        top: cs.top,
        zIndex: cs.zIndex,
        overflow: cs.overflow,
      };
    };

    // 1. Extract CSS Variables / Tokens from stylesheets
    const cssTokens = {};
    for (const sheet of Array.from(document.styleSheets)) {
      try {
        for (const rule of Array.from(sheet.cssRules || [])) {
          if (rule.selectorText === ':root' || rule.selectorText === 'body' || (rule.selectorText && rule.selectorText.includes('body'))) {
            const text = rule.cssText;
            const matches = text.matchAll(/(--[a-zA-Z0-9-]+)\s*:\s*([^;]+);/g);
            for (const m of matches) {
              cssTokens[m[1]] = m[2].trim();
            }
          }
        }
      } catch (e) {}
    }

    // 2. Extract @font-face rules
    const fontFaces = [];
    for (const sheet of Array.from(document.styleSheets)) {
      try {
        for (const rule of Array.from(sheet.cssRules || [])) {
          if (rule.constructor.name === 'CSSFontFaceRule' || rule.cssText.startsWith('@font-face')) {
            fontFaces.push(rule.cssText);
          }
        }
      } catch (e) {}
    }

    // 3. Extract all links
    const links = Array.from(document.querySelectorAll('a[href]')).map((a) => ({
      href: a.getAttribute('href'),
      resolvedHref: a.href,
      text: a.innerText.trim(),
      framerName: a.getAttribute('data-framer-name') || a.closest('[data-framer-name]')?.getAttribute('data-framer-name') || null,
      styles: getStyles(a),
    }));

    // 4. Extract all images
    const images = Array.from(document.querySelectorAll('img')).map((img) => {
      const rect = img.getBoundingClientRect();
      const cs = window.getComputedStyle(img);
      const parentRect = img.parentElement ? img.parentElement.getBoundingClientRect() : rect;
      const parentCs = img.parentElement ? window.getComputedStyle(img.parentElement) : cs;
      return {
        src: img.src,
        srcset: img.srcset,
        alt: img.alt,
        naturalWidth: img.naturalWidth,
        naturalHeight: img.naturalHeight,
        width: Math.round(rect.width),
        height: Math.round(rect.height),
        x: Math.round(rect.left + window.scrollX),
        y: Math.round(rect.top + window.scrollY),
        objectFit: cs.objectFit,
        objectPosition: cs.objectPosition,
        borderRadius: cs.borderRadius,
        parentBorderRadius: parentCs.borderRadius,
        parentOverflow: parentCs.overflow,
        framerName: img.closest('[data-framer-name]')?.getAttribute('data-framer-name') || null,
      };
    });

    // 5. Extract all SVGs
    const svgs = Array.from(document.querySelectorAll('svg')).map((svg, idx) => {
      const rect = svg.getBoundingClientRect();
      return {
        idx,
        width: Math.round(rect.width),
        height: Math.round(rect.height),
        x: Math.round(rect.left + window.scrollX),
        y: Math.round(rect.top + window.scrollY),
        viewBox: svg.getAttribute('viewBox'),
        framerName: svg.closest('[data-framer-name]')?.getAttribute('data-framer-name') || null,
        outerHTML: svg.outerHTML,
      };
    });

    // 6. Extract named Framer sections and components
    const framerElements = Array.from(document.querySelectorAll('[data-framer-name]')).map((el) => {
      const name = el.getAttribute('data-framer-name');
      const tag = el.tagName.toLowerCase();
      const directText = Array.from(el.childNodes)
        .filter((n) => n.nodeType === Node.TEXT_NODE)
        .map((n) => n.textContent.trim())
        .filter(Boolean)
        .join(' ');
      return {
        framerName: name,
        tag,
        text: el.innerText ? el.innerText.slice(0, 300) : '',
        directText,
        styles: getStyles(el),
      };
    });

    // 7. Extract all headings & paragraphs & buttons with exact styles and line breaks
    const textElements = Array.from(document.querySelectorAll('h1, h2, h3, h4, h5, h6, p, span, a, button, label, input, textarea')).filter((el) => {
      const text = el.innerText?.trim();
      const hasDirectText = Array.from(el.childNodes).some((n) => n.nodeType === Node.TEXT_NODE && n.textContent.trim().length > 0);
      return hasDirectText || el.tagName === 'INPUT' || el.tagName === 'TEXTAREA' || el.tagName === 'H1' || el.tagName === 'H2' || el.tagName === 'H3';
    }).map((el) => ({
      tag: el.tagName.toLowerCase(),
      text: el.innerText?.trim(),
      placeholder: el.getAttribute('placeholder'),
      framerName: el.closest('[data-framer-name]')?.getAttribute('data-framer-name') || null,
      styles: getStyles(el),
    }));

    return {
      route,
      title: document.title,
      bodyStyles: getStyles(document.body),
      scrollHeight: document.documentElement.scrollHeight,
      cssTokens,
      fontFaces,
      links,
      images,
      svgs,
      framerElements,
      textElements,
    };
  }, routePath);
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

  console.log('1. Inspecting Homepage at 1440x900...');
  await page.goto(BASE_URL, { waitUntil: 'networkidle', timeout: 60000 });
  await page.evaluate(() => document.fonts.ready);
  await sleep(1500);

  await scrollAndCapture(page, 'home-1440', 900, true);
  const homeData = await extractPageData(page, '/');
  fs.writeFileSync(path.join(OUT_DIR, 'routes', 'home.json'), JSON.stringify(homeData, null, 2));

  // Discover all internal routes
  const knownRoutes = new Set([
    '/',
    '/home-2',
    '/home-3',
    '/projects',
    '/projects-2',
    '/blog',
    '/contact',
    '/projects/the-big-shake',
  ]);

  for (const link of homeData.links) {
    if (link.resolvedHref && link.resolvedHref.startsWith(BASE_URL)) {
      const u = new URL(link.resolvedHref);
      if (u.pathname) knownRoutes.add(u.pathname);
    }
  }

  // First pass over known routes to discover even more routes (e.g. from /projects and /blog)
  const visited = new Set(['/']);
  const queue = Array.from(knownRoutes).filter((r) => !visited.has(r));

  while (queue.length > 0) {
    const route = queue.shift();
    if (visited.has(route)) continue;
    visited.add(route);

    console.log(`Inspecting route: ${route} ...`);
    try {
      const resp = await page.goto(`${BASE_URL}${route}`, { waitUntil: 'networkidle', timeout: 60000 });
      if (!resp || resp.status() >= 400) {
        console.log(`  Route ${route} returned status ${resp ? resp.status() : 'null'}`);
        continue;
      }
      await page.evaluate(() => document.fonts.ready);
      await sleep(1000);

      const safeName = route.replace(/^\//, '').replace(/\//g, '__') || 'home';
      await scrollAndCapture(page, `${safeName}-1440`, 900, false);
      const data = await extractPageData(page, route);
      fs.writeFileSync(path.join(OUT_DIR, 'routes', `${safeName}.json`), JSON.stringify(data, null, 2));

      for (const link of data.links) {
        if (link.resolvedHref && link.resolvedHref.startsWith(BASE_URL)) {
          const u = new URL(link.resolvedHref);
          if (u.pathname && !visited.has(u.pathname) && !queue.includes(u.pathname)) {
            queue.push(u.pathname);
          }
        }
      }
    } catch (err) {
      console.error(`  Error on route ${route}:`, err.message);
    }
  }

  // Now inspect Tablet (768x1024) and Mobile (390x844) on Homepage
  for (const vp of [
    { name: 'tablet-768', width: 768, height: 1024 },
    { name: 'mobile-390', width: 390, height: 844 },
  ]) {
    console.log(`Inspecting Homepage at ${vp.name} (${vp.width}x${vp.height})...`);
    await page.setViewportSize({ width: vp.width, height: vp.height });
    await page.goto(BASE_URL, { waitUntil: 'networkidle', timeout: 60000 });
    await page.evaluate(() => document.fonts.ready);
    await sleep(1000);
    await scrollAndCapture(page, `home-${vp.name}`, vp.height, true);
    const vpData = await extractPageData(page, `/ (${vp.name})`);
    fs.writeFileSync(path.join(OUT_DIR, 'routes', `home-${vp.name}.json`), JSON.stringify(vpData, null, 2));
  }

  console.log('All discovered routes:', Array.from(visited));
  fs.writeFileSync(path.join(OUT_DIR, 'discovered-routes.json'), JSON.stringify(Array.from(visited), null, 2));

  await browser.close();
  console.log('Recon complete!');
})();
