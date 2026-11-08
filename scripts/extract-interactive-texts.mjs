import { chromium } from 'playwright';
import fs from 'fs';

(async () => {
  const browser = await chromium.launch({
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    headless: true,
  });
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto('https://meeko-template.framer.website/home-2', { waitUntil: 'networkidle', timeout: 60000 });

  const tabs = {};
  for (const t of ['Web Design', 'Identity & Branding', 'Product Design']) {
    await page.getByText(t, { exact: true }).first().click();
    await page.waitForTimeout(400);
    tabs[t] = await page.evaluate(() => {
      const idx = document.body.innerText.indexOf('Where design meets ideas');
      return document.body.innerText.slice(idx, idx + 1000);
    });
  }

  const faqs = [];
  const questions = [
    'Do you offer custom design solutions?',
    'What kind of clients do you usually work with?',
    'How do you usually start a new project?',
    'How do we communicate during the project?',
    'Can you help define the scope',
  ];
  for (const q of questions) {
    await page.getByText(q).first().click();
    await page.waitForTimeout(350);
  }
  const faqText = await page.evaluate(() => {
    const idx = document.body.innerText.indexOf('Questions you might have');
    return document.body.innerText.slice(idx, idx + 2000);
  });

  // Also click avatar 1 and avatar 3 on homepage testimonials to get all 3 testimonial quotes on /
  await page.goto('https://meeko-template.framer.website/', { waitUntil: 'networkidle', timeout: 60000 });
  const homeQuotes = [];
  const avatarEls = await page.locator('[data-framer-name="Author Info"] img').all();
  for (let i = 0; i < avatarEls.length; i++) {
    await avatarEls[i].click({ force: true });
    await page.waitForTimeout(400);
    const q = await page.evaluate(() => {
      const sec = document.querySelector('[data-framer-name="Testimonials"]');
      return sec ? sec.innerText : '';
    });
    homeQuotes.push(q);
  }

  fs.writeFileSync('recon/interactive-texts.json', JSON.stringify({ tabs, faqText, homeQuotes }, null, 2));
  await browser.close();
  console.log('Saved recon/interactive-texts.json');
})();
