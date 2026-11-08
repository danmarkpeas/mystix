import fs from 'fs';
import path from 'path';
import { createServer } from 'vite';
import { chromium } from 'playwright';
import { PNG } from 'pngjs';
import pixelmatch from 'pixelmatch';

const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const RECON_SCREENSHOTS = path.resolve('recon/screenshots');
const LOCAL_SCREENSHOTS = path.resolve('comparison/local');
const DIFF_SCREENSHOTS = path.resolve('comparison/diff');

fs.mkdirSync(LOCAL_SCREENSHOTS, { recursive: true });
fs.mkdirSync(DIFF_SCREENSHOTS, { recursive: true });

const ROUTES = [
  { path: '/', slug: 'home' },
  { path: '/home-2', slug: 'home-2' },
  { path: '/home-3', slug: 'home-3' },
  { path: '/projects', slug: 'projects' },
  { path: '/projects-2', slug: 'projects-2' },
  { path: '/blog', slug: 'blog' },
  { path: '/contact', slug: 'contact' },
  { path: '/projects/the-big-shake', slug: 'projects__the-big-shake' },
  { path: '/projects/transparent-things', slug: 'projects__transparent-things' },
  { path: '/projects/phantom-limb', slug: 'projects__phantom-limb' },
  { path: '/projects/heat-lightning', slug: 'projects__heat-lightning' },
  { path: '/projects/koolbloom', slug: 'projects__koolbloom' },
  { path: '/projects/mindflower', slug: 'projects__mindflower' },
  {
    path: '/blog/design-choices-that-age-well-and-the-ones-you-will-regret-later',
    slug: 'blog__design-choices-that-age-well-and-the-ones-you-will-regret-later',
  },
  {
    path: '/blog/small-design-decisions-that-quietly-change-the-entire-experience',
    slug: 'blog__small-design-decisions-that-quietly-change-the-entire-experience',
  },
  {
    path: '/blog/difference-between-what-looks-good-and-what-actually-works',
    slug: 'blog__difference-between-what-looks-good-and-what-actually-works',
  },
  {
    path: '/blog/what-i-learned-rebuilding-the-page-more-times-than-expected',
    slug: 'blog__what-i-learned-rebuilding-the-page-more-times-than-expected',
  },
  {
    path: '/blog/design-systems-aren%E2%80%99t-about-rules-they%E2%80%99re-about-reducing-noise',
    slug: 'blog__design-systems-aren%E2%80%99t-about-rules-they%E2%80%99re-about-reducing-noise',
  },
  {
    path: '/blog/how-real-projects-reshape-your-thinking-more-than-tutorials',
    slug: 'blog__how-real-projects-reshape-your-thinking-more-than-tutorials',
  },
];

const ALL_VIEWPORTS = [
  { name: '1920x1080', width: 1920, height: 1080 },
  { name: '1440x900', width: 1440, height: 900 },
  { name: '1366x768', width: 1366, height: 768 },
  { path: '/', name: '1024x768', width: 1024, height: 768 },
  { name: '768x1024', width: 768, height: 1024 },
  { name: '430x932', width: 430, height: 932 },
  { name: '390x844', width: 390, height: 844 },
  { name: '375x812', width: 375, height: 812 },
];

function comparePngFiles(refPath, localPath, diffPath) {
  if (!fs.existsSync(refPath) || !fs.existsSync(localPath)) return null;
  const img1 = PNG.sync.read(fs.readFileSync(refPath));
  const img2 = PNG.sync.read(fs.readFileSync(localPath));
  const width = Math.min(img1.width, img2.width);
  const height = Math.min(img1.height, img2.height);

  const cropPng = (src, w, h) => {
    const dst = new PNG({ width: w, height: h });
    PNG.bitblt(src, dst, 0, 0, w, h, 0, 0);
    return dst;
  };

  const c1 = cropPng(img1, width, height);
  const c2 = cropPng(img2, width, height);
  const diff = new PNG({ width, height });

  const diffPixels = pixelmatch(c1.data, c2.data, diff.data, width, height, {
    threshold: 0.15,
  });

  fs.writeFileSync(diffPath, PNG.sync.write(diff));

  const totalPixels = width * height;
  const diffRatio = diffPixels / totalPixels;
  return {
    refWidth: img1.width,
    refHeight: img1.height,
    localWidth: img2.width,
    localHeight: img2.height,
    heightDelta: img2.height - img1.height,
    comparedWidth: width,
    comparedHeight: height,
    diffPixels,
    totalPixels,
    similarityPercent: Number(((1 - diffRatio) * 100).toFixed(2)),
  };
}

async function run() {
  let server = null;
  let baseUrl = 'http://localhost:5173';
  try {
    const probe = await fetch(baseUrl);
    if (probe.ok) {
      console.log(`Using already-running Vite server at ${baseUrl}`);
    } else {
      throw new Error('Not ok');
    }
  } catch {
    server = await createServer({
      server: { port: 5174, strictPort: false },
    });
    await server.listen();
    const addr = server.httpServer?.address();
    const port = typeof addr === 'object' && addr ? addr.port : 5174;
    baseUrl = `http://localhost:${port}`;
    console.log(`Vite server listening at ${baseUrl}`);
  }

  const browser = await chromium.launch({
    executablePath: CHROME_PATH,
    headless: true,
  });

  const consoleErrors = [];
  const pageErrors = [];
  const brokenImages = [];
  const comparisonResults = [];
  const responsiveOverflowChecks = [];

  try {
    const context = await browser.newContext({
      viewport: { width: 1440, height: 900 },
      reducedMotion: 'reduce',
    });
    const page = await context.newPage();

    page.on('console', (msg) => {
      if (msg.type() === 'error') {
        consoleErrors.push({ url: page.url(), text: msg.text() });
      }
    });
    page.on('pageerror', (err) => {
      pageErrors.push({ url: page.url(), text: err.message });
    });

    // 1. Capture 1440x900 full-page & initial screenshots for all 19 routes and compare with reference
    for (const route of ROUTES) {
      await page.setViewportSize({ width: 1440, height: 900 });
      await page.goto(`${baseUrl}${route.path}`, { waitUntil: 'networkidle' });
      await page.evaluate(() => document.fonts.ready);
      await page.waitForTimeout(300);

      const totalHeight = await page.evaluate(() => document.documentElement.scrollHeight);
      for (let y = 0; y <= totalHeight; y += 600) {
        await page.evaluate((scrollY) => window.scrollTo(0, scrollY), y);
        await page.waitForTimeout(50);
      }
      await page.evaluate(() => window.scrollTo(0, 0));
      await page.waitForTimeout(250);

      const imgs = await page.evaluate(() => {
        return Array.from(document.querySelectorAll('img')).map((img) => ({
          src: img.getAttribute('src'),
          complete: img.complete,
          naturalWidth: img.naturalWidth,
        }));
      });
      for (const img of imgs) {
        if (!img.complete || img.naturalWidth === 0) {
          brokenImages.push({ route: route.path, src: img.src });
        }
      }

      const localTopPath = path.join(LOCAL_SCREENSHOTS, `${route.slug}-1440-initial.png`);
      await page.screenshot({ path: localTopPath, fullPage: false });

      const localFullPath = path.join(LOCAL_SCREENSHOTS, `${route.slug}-1440-full.png`);
      await page.screenshot({ path: localFullPath, fullPage: true });

      const refTopPath = path.join(RECON_SCREENSHOTS, `${route.slug}-1440-initial.png`);
      const refFullPath = path.join(RECON_SCREENSHOTS, `${route.slug}-1440-full.png`);

      const topDiff = comparePngFiles(
        refTopPath,
        localTopPath,
        path.join(DIFF_SCREENSHOTS, `${route.slug}-1440-initial-diff.png`)
      );
      const fullDiff = comparePngFiles(
        refFullPath,
        localFullPath,
        path.join(DIFF_SCREENSHOTS, `${route.slug}-1440-full-diff.png`)
      );

      comparisonResults.push({
        route: route.path,
        slug: route.slug,
        viewport: '1440x900',
        topViewportComparison: topDiff,
        fullPageComparison: fullDiff,
      });
      console.log(
        `[1440x900] ${route.path} -> Full similarity: ${fullDiff?.similarityPercent}% (Height: local=${fullDiff?.localHeight} vs ref=${fullDiff?.refHeight}, delta=${fullDiff?.heightDelta}px)`
      );
    }

    // 2. Capture Tablet (768x1024) and Mobile (390x844) on primary routes and compare against recon
    const responsiveRoutes = [
      { path: '/', slug: 'home' },
      { path: '/home-2', slug: 'home-2' },
      { path: '/home-3', slug: 'home-3' },
      { path: '/projects', slug: 'projects' },
      { path: '/projects-2', slug: 'projects-2' },
      { path: '/blog', slug: 'blog' },
      { path: '/contact', slug: 'contact' },
      { path: '/404', slug: '404' },
    ];

    for (const vp of [
      { width: 768, height: 1024, tag: 'tablet-768' },
      { width: 390, height: 844, tag: 'mobile-390' },
    ]) {
      await page.setViewportSize({ width: vp.width, height: vp.height });
      for (const route of responsiveRoutes) {
        await page.goto(`${baseUrl}${route.path}`, { waitUntil: 'networkidle' });
        await page.evaluate(() => document.fonts.ready);
        await page.waitForTimeout(250);

        const localFullPath = path.join(LOCAL_SCREENSHOTS, `${route.slug}-${vp.tag}-full.png`);
        await page.screenshot({ path: localFullPath, fullPage: true });

        const refFullPath = path.join(RECON_SCREENSHOTS, `${route.slug}-${vp.tag}-full.png`);
        const fullDiff = comparePngFiles(
          refFullPath,
          localFullPath,
          path.join(DIFF_SCREENSHOTS, `${route.slug}-${vp.tag}-full-diff.png`)
        );
        comparisonResults.push({
          route: route.path,
          slug: route.slug,
          viewport: `${vp.width}x${vp.height}`,
          fullPageComparison: fullDiff,
        });
        if (fullDiff) {
          console.log(
            `[${vp.width}x${vp.height}] ${route.path} -> Full similarity: ${fullDiff.similarityPercent}% (Height: local=${fullDiff.localHeight} vs ref=${fullDiff.refHeight})`
          );
        }
      }
    }

    // 3. Verify all 8 required viewports for horizontal overflow on primary routes
    for (const vp of ALL_VIEWPORTS) {
      await page.setViewportSize({ width: vp.width, height: vp.height });
      for (const route of responsiveRoutes) {
        await page.goto(`${baseUrl}${route.path}`, { waitUntil: 'networkidle' });
        await page.waitForTimeout(80);
        const metrics = await page.evaluate(() => ({
          innerWidth: window.innerWidth,
          scrollWidth: document.documentElement.scrollWidth,
          hasOverflow: document.documentElement.scrollWidth > window.innerWidth,
        }));
        responsiveOverflowChecks.push({
          viewport: vp.name,
          route: route.path,
          ...metrics,
        });
      }
    }
  } finally {
    await browser.close();
    if (server) await server.close();
  }

  const report = {
    timestamp: new Date().toISOString(),
    consoleErrors,
    pageErrors,
    brokenImages,
    overflowCount: responsiveOverflowChecks.filter((c) => c.hasOverflow).length,
    responsiveOverflowChecks,
    comparisonResults,
  };

  fs.writeFileSync('comparison/comparison-metrics.json', JSON.stringify(report, null, 2));
  console.log('\nSaved comparison/comparison-metrics.json');
  console.log(
    `Console errors: ${consoleErrors.length}, Page errors: ${pageErrors.length}, Broken images: ${brokenImages.length}, Overflow issues: ${report.overflowCount}`
  );
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
