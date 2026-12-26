import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

for (const theme of ['cream', 'blue'] as const) {
  test(`${theme} canvas: palette, contrast, dialogs, progress and screenshots`, async ({ page }, testInfo) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.setViewportSize({ width: testInfo.project.name === 'mobile' ? 390 : 1440, height: testInfo.project.name === 'mobile' ? 844 : 1000 });
    await page.goto('/');
    const toggle = page.getByRole('button', { name: 'Blue canvas theme' });
    if (theme === 'blue') await toggle.click();
    await page.evaluate(() => document.fonts.ready);
    await expect(toggle).toHaveAttribute('aria-pressed', String(theme === 'blue'));
    await expect(page.locator('meta[name="theme-color"]')).toHaveAttribute('content', theme === 'blue' ? '#014BAA' : '#F8F3F0');
    expect(await page.locator('html').evaluate(el => getComputedStyle(el).backgroundColor)).toBe(theme === 'blue' ? 'rgb(1, 75, 170)' : 'rgb(248, 243, 240)');
    const progress = page.getByRole('progressbar', { name: 'Page reading progress' });
    await expect(progress).toHaveAttribute('aria-valuenow', '0');
    await page.screenshot({ path: testInfo.outputPath(`${theme}-hero.png`) });
    await page.screenshot({ path: testInfo.outputPath(`${theme}-full.png`), fullPage: true });
    const scan = async () => expect((await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze()).violations).toEqual([]);
    await scan();
    await page.getByTestId('featured-project').first().getByRole('link', { name: 'Pocketware — view case study' }).click();
    await scan();
    await page.keyboard.press('Escape');
    if (testInfo.project.name === 'mobile') {
      await page.getByRole('button', { name: 'Open navigation' }).click();
      await scan();
      await page.keyboard.press('Escape');
    }
    await page.evaluate(() => scrollTo({ top: document.documentElement.scrollHeight / 2, behavior: 'instant' }));
    await expect.poll(async () => Number(await progress.getAttribute('aria-valuenow'))).toBeGreaterThan(0);
    await expect.poll(async () => Number(await progress.getAttribute('aria-valuenow'))).toBeLessThan(100);
    await page.evaluate(() => scrollTo({ top: document.documentElement.scrollHeight, behavior: 'instant' }));
    await expect(progress).toHaveAttribute('aria-valuenow', '100');
  });
}

test('prepaint persisted choice, keyboard toggle and blocked storage', async ({ page }) => {
  await page.addInitScript(() => { if (!sessionStorage.getItem('theme-seeded')) { localStorage.setItem('portfolio-theme', 'blue'); sessionStorage.setItem('theme-seeded', 'yes'); } });
  await page.goto('/');
  const start = await page.evaluate(() => ({ theme: document.documentElement.dataset.theme, color: document.querySelector('meta[name="theme-color"]')?.getAttribute('content') }));
  expect(start).toEqual({ theme: 'blue', color: '#014BAA' });
  await expect(page.getByRole('button', { name: 'Blue canvas theme' })).toHaveAttribute('aria-pressed', 'true');
  await page.getByRole('button', { name: 'Blue canvas theme' }).focus();
  await page.keyboard.press('Space');
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'cream');
  await expect(page.getByRole('button', { name: 'Blue canvas theme' })).toHaveAttribute('aria-pressed', 'false');
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'cream');

  const blocked = await page.context().browser()!.newContext();
  await blocked.addInitScript(() => Object.defineProperty(window, 'localStorage', { configurable: true, get() { throw new Error('Storage denied'); } }));
  const isolated = await blocked.newPage();
  const errors: string[] = [];
  isolated.on('pageerror', error => errors.push(error.message));
  await isolated.goto('/');
  await isolated.getByRole('button', { name: 'Blue canvas theme' }).click();
  await expect(isolated.locator('html')).toHaveAttribute('data-theme', 'blue');
  expect(errors).toEqual([]);
  await blocked.close();
});

test('quick navigation enters after hero, links to sections and leaves at contact', async ({ page }, testInfo) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  const dock = page.getByRole('navigation', { name: 'Quick navigation' });
  await expect(dock).toHaveCount(0);
  await page.evaluate(() => scrollTo({ top: document.querySelector('#projects')!.getBoundingClientRect().top + scrollY, behavior: 'instant' }));
  await expect(dock).toBeVisible();
  const openButton = dock.getByRole('button', { name: 'Open quick navigation' });
  await expect(openButton).toHaveAttribute('aria-expanded', 'false');
  await expect(dock.getByRole('link')).toHaveCount(0);
  await page.screenshot({ path: testInfo.outputPath('quick-nav.png') });
  await openButton.click();
  await expect(dock.getByRole('link')).toHaveCount(3);
  await page.screenshot({ path: testInfo.outputPath('quick-nav-open.png') });
  expect((await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze()).violations).toEqual([]);
  for (const label of ['Work', 'Email', 'Top']) expect(await dock.getByRole('link', { name: label }).evaluate(el => el.getBoundingClientRect().height)).toBeGreaterThanOrEqual(44);
  await page.keyboard.press('Escape');
  await expect(openButton).toBeFocused();
  await expect(dock.getByRole('link')).toHaveCount(0);
  await openButton.click();
  await dock.getByRole('link', { name: 'Work' }).click();
  await expect(page).toHaveURL(/#projects$/);
  await expect(page.locator('#projects')).toBeFocused();
  await expect(dock.getByRole('link')).toHaveCount(0);
  await openButton.click();
  await dock.getByRole('link', { name: 'Email' }).click();
  await expect(page).toHaveURL(/#contact$/);
  await expect(page.locator('#contact')).toBeFocused();
  await expect(dock).toHaveCount(0);
  await page.evaluate(() => scrollTo({ top: 0, behavior: 'instant' }));
  await expect(dock).toHaveCount(0);
});

test('reading progress updates when animation frames are throttled', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await page.evaluate(() => { window.requestAnimationFrame = () => 0; });
  await page.evaluate(() => scrollTo({ top: 1200, behavior: 'instant' }));
  await expect.poll(async () => Number(await page.getByRole('progressbar', { name: 'Page reading progress' }).getAttribute('aria-valuenow'))).toBeGreaterThan(0);
});

test('progress works with motion enabled and dock is desktop-hidden', async ({ page }, testInfo) => {
  await page.goto('/');
  await page.evaluate(() => scrollTo({ top: 1100, behavior: 'instant' }));
  await expect.poll(async () => Number(await page.getByRole('progressbar').getAttribute('aria-valuenow'))).toBeGreaterThan(0);
  if (testInfo.project.name === 'desktop') await expect(page.getByRole('navigation', { name: 'Quick navigation' })).toBeHidden();
});
