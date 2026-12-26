import { test, expect } from '@playwright/test';
import { readFileSync } from 'node:fs';
const featured = [
  { name: 'Pocketware', id: 'pocketware', category: 'product', url: 'https://pocketware.pocketware.workers.dev', image: 'pocketware-demo-wardrobe.webp' },
  { name: 'GetMyPlot', id: 'getmyplot', category: 'tool', url: 'https://getmyplot.vercel.app', image: 'getmyplot-demo-report.webp' },
  { name: 'Prakash Interiors', id: 'prakash-interiors', category: 'website', url: 'https://prakash-interiors-mumbai.vercel.app', image: 'prakash-public.webp' },
];
test('featured order, actual screenshots, statuses and honest copy', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(/I build web apps\s*and AI tools\./);
  await expect(page.locator('#projects h2')).toHaveText(/What I’ve\s*built\./);
  await expect(page.locator('#approach h2')).toHaveText(/What I can build\s*for you\./);
  await expect(page.locator('#about h2')).toHaveText(/About\s*Zaheer\./);
  const cards = page.getByTestId('featured-project');
  await expect(cards).toHaveCount(3);
  for (const [index, item] of featured.entries()) {
    await expect(cards.nth(index).getByRole('heading', { name: new RegExp(item.name) })).toBeVisible();
    await expect(cards.nth(index).locator('img')).toHaveAttribute('src', `/assets/images/${item.image}`);
    await expect(cards.nth(index).getByRole('link', { name: new RegExp(item.name) })).toHaveAttribute('href', `/projects/${item.category}/${item.id}`);
    const img = cards.nth(index).locator('img');
    await img.scrollIntoViewIfNeeded();
    await expect.poll(() => img.evaluate(el => (el as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
  }
  await expect(cards.nth(2)).toContainText('Concept / practice project');
  await expect(cards.nth(1)).toContainText('local sample project');
  await expect(cards.nth(0)).toContainText('isolated demo wardrobe');
  await expect(page.locator('.hero-project')).toContainText('ILLUSTRATIVE DEMO DATA');
  const text = await page.locator('body').innerText();
  for (const prohibited of ['Rohan Deshmukh', 'Dr. Anita Rane', 'Kunal Verma', 'save ~2h', 'sub-100ms', '20 minutes to under 10 seconds', 'AVAILABLE FOR SELECT PROJECTS']) expect(text).not.toContain(prohibited);
  await expect(page.locator('.archive-list a')).toHaveCount(5);
  expect(errors).toEqual([]);
});
test('mobile first screen names the offer and keeps project inquiry visible', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  for (const viewport of [{ width: 390, height: 844 }, { width: 375, height: 667 }]) {
    await page.setViewportSize(viewport);
    await page.goto('/');
    await page.evaluate(() => document.fonts.ready);
    const heading = page.getByRole('heading', { level: 1 });
    const inquiry = page.locator('.hero-actions').getByRole('link', { name: 'Tell me about your project' });
    await expect(heading).toBeVisible();
    await expect(inquiry).toBeVisible();
    expect(await heading.evaluate(el => el.getBoundingClientRect().bottom)).toBeLessThan(viewport.height);
    expect(await inquiry.evaluate(el => el.getBoundingClientRect().bottom)).toBeLessThan(viewport.height);
  }
});

test('case details, deep links, correct public URLs and back/forward', async ({ page }) => {
  await page.goto('/');
  for (const item of featured) {
    await page.getByTestId('featured-project').getByRole('link', { name: `${item.name} — view case study` }).click();
    const dialog = page.getByRole('dialog');
    await expect(dialog.getByRole('heading', { name: item.name, exact: true })).toBeVisible();
    await expect(dialog.getByRole('heading', { name: 'Challenge' })).toBeVisible();
    await expect(dialog.getByRole('heading', { name: 'The build' })).toBeVisible();
    await expect(dialog.getByRole('heading', { name: 'My role' })).toBeVisible();
    await expect(dialog.getByRole('link', { name: /Open Pocketware|Open login-gated app|Explore concept site/ })).toHaveAttribute('href', item.url);
    if (item.id === 'getmyplot') await expect(dialog).toContainText('not been reviewed by a qualified professional');
    if (item.id === 'prakash-interiors') await expect(dialog).toContainText('not a delivered client commission');
    if (item.id !== 'prakash-interiors') {
      const detailImage = dialog.locator('.detail-secondary img');
      await expect(detailImage).toBeVisible();
      await detailImage.scrollIntoViewIfNeeded();
      await expect.poll(() => detailImage.evaluate(el => (el as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
    }
    await expect(page).toHaveURL(new RegExp(`/${item.id}$`));
    await page.goBack();
    await expect(dialog).not.toBeVisible();
    await page.goForward();
    await expect(page.getByRole('dialog').getByRole('heading', { name: item.name, exact: true })).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.getByRole('dialog')).not.toBeVisible();
  }
  for (const item of featured) {
    await page.goto(`/projects/${item.category}/${item.id}`);
    await expect(page.getByRole('dialog').getByRole('heading', { name: item.name, exact: true })).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.getByRole('dialog')).not.toBeVisible();
    await expect(page).toHaveURL(/\/#projects$/);
    await expect(page.locator('#projects')).toBeFocused();
  }
  for (const path of ['/projects/ai/linkedin-post-generator', '/projects/fullstack/okr-tracker-api', '/project/flight-booking-portal', '/project/sentiment-recommendation-system', '/project/deadlift-rep-counter']) {
    await page.goto(path);
    await expect(page.getByRole('dialog')).toBeVisible();
    await expect(page.getByRole('dialog')).toContainText('Archive · no public demo linked');
  }
});
test('conversion, metadata, resume and accessible mobile navigation', async ({ page, request, isMobile }) => {
  await page.goto('/');
  const cta = page.getByRole('link', { name: 'Tell me about your project' }).first();
  const href = await cta.getAttribute('href');
  expect(href).toMatch(/^mailto:zaheerkhan\.khalid@proton\.me\?/);
  expect(decodeURIComponent(href!)).toContain('My timeframe:');
  expect(decodeURIComponent(href!)).toContain('What I need help with:');
  await expect(page.getByRole('link', { name: 'zaheerkhan.khalid@proton.me' })).toHaveAttribute('href', 'mailto:zaheerkhan.khalid@proton.me');
  expect(await page.title()).toContain('Zaheer Khan — Independent Developer');
  const response = await request.get('/assets/ZaheerKhalidKhan_CV.pdf');
  expect(response.ok()).toBe(true);
  expect(await response.body()).toEqual(readFileSync(new URL('../public/assets/ZaheerKhalidKhan_CV.pdf', import.meta.url)));
  if (isMobile) {
    await page.getByRole('button', { name: 'Open navigation' }).click();
    await expect(page.getByRole('dialog').getByRole('heading', { name: 'Navigate' })).toBeVisible();
    await page.getByRole('dialog').getByRole('link', { name: 'What I do' }).click();
  } else await page.getByRole('navigation', { name: 'Main navigation' }).getByRole('link', { name: 'What I do' }).click();
  await expect(page).toHaveURL(/#approach$/);
});
test('clipboard success and manual-copy fallback', async ({ page }) => {
  await page.goto('/');
  await page.evaluate(() => Object.defineProperty(navigator, 'clipboard', { configurable: true, value: { writeText: async (text: string) => sessionStorage.setItem('copied-email', text) } }));
  await page.getByRole('button', { name: 'Copy email' }).click();
  await expect(page.getByRole('status')).toContainText('Email copied');
  expect(await page.evaluate(() => sessionStorage.getItem('copied-email'))).toBe('zaheerkhan.khalid@proton.me');
  await page.evaluate(() => Object.defineProperty(navigator, 'clipboard', { configurable: true, value: { writeText: async () => { throw new Error('Denied'); } } }));
  await page.getByRole('button', { name: 'Email copied' }).click();
  await expect(page.getByRole('button', { name: 'Try copying again' })).toBeVisible();
  await expect(page.getByRole('textbox', { name: 'Email to copy' })).toHaveValue('zaheerkhan.khalid@proton.me');
});
test('email contact remains available without JavaScript', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto('http://127.0.0.1:4173/');
  await expect(page.getByRole('heading', { name: 'Zaheer Khan — independent developer' })).toBeVisible();
  const href = await page.getByRole('link', { name: 'zaheerkhan.khalid@proton.me' }).getAttribute('href');
  expect(decodeURIComponent(href!)).toContain('My timeframe:');
  await context.close();
});
test('no horizontal overflow from 320 to desktop and reduced-motion content stays visible', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  for (const theme of ['cream', 'blue']) {
    for (const width of [320, 375, 390, 768, 780, 900, 901, 1024, 1440, 1920]) {
      await page.setViewportSize({ width, height: 900 }); await page.goto('/');
      if (theme === 'blue' && await page.getByRole('button', { name: 'Blue canvas theme' }).getAttribute('aria-pressed') === 'false') await page.getByRole('button', { name: 'Blue canvas theme' }).click();
      await page.evaluate(() => document.fonts.ready);
      expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth), `overflow at ${width}px in ${theme} mode`).toBeLessThanOrEqual(1);
      if (width >= 768 && width <= 900) {
        await expect(page.getByRole('button', { name: 'Open navigation' })).toBeVisible();
        expect(await page.getByTestId('featured-project').first().evaluate(el => getComputedStyle(el).flexDirection)).toBe('column');
      }
    }
  }
  await expect(page.getByTestId('featured-project').first()).toBeVisible();
  expect(await page.locator('html').evaluate(el => getComputedStyle(el).scrollBehavior)).toBe('auto');
});
test('capture desktop and mobile layouts for visual review', async ({ page }, testInfo) => {
  await page.emulateMedia({ reducedMotion: 'reduce' }); await page.setViewportSize({ width: testInfo.project.name === 'mobile' ? 390 : 1440, height: testInfo.project.name === 'mobile' ? 844 : 1000 });
  await page.goto('/'); await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: testInfo.outputPath('portfolio-hero.png') });
  await page.screenshot({ path: testInfo.outputPath('portfolio-full.png'), fullPage: true });
});
