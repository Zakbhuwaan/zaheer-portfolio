import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
test('WCAG A/AA scan: homepage, featured case, archive case, mobile menu', async ({ page, isMobile }, testInfo) => {
  await page.emulateMedia({ reducedMotion: 'reduce' }); await page.goto('/'); await page.evaluate(() => document.fonts.ready);
  const scan = async () => expect((await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze()).violations).toEqual([]);
  await scan();
  await page.getByTestId('featured-project').first().getByRole('link', { name: 'Pocketware — view case study' }).click(); await scan(); await page.keyboard.press('Escape');
  await page.locator('.archive-list').getByRole('link', { name: /Flight Booking Portal/ }).click(); await scan(); await page.keyboard.press('Escape');
  if (isMobile) { await page.getByRole('button', { name: 'Open navigation' }).click(); await scan(); await page.screenshot({ path: testInfo.outputPath('mobile-menu.png') }); }
});
test('exact palette, primary CTA and scroll motion behavior', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' }); await page.goto('/');
  const cta = page.getByRole('link', { name: 'Tell me about your project' }).first();
  expect(await cta.evaluate(el => ({ color: getComputedStyle(el).color, background: getComputedStyle(el).backgroundColor }))).toEqual({ color: 'rgb(248, 243, 240)', background: 'rgb(1, 75, 170)' });
  expect(await page.locator('html').evaluate(el => getComputedStyle(el).backgroundColor)).toBe('rgb(248, 243, 240)');
  await page.emulateMedia({ reducedMotion: 'no-preference' }); await page.reload();
  await page.evaluate(() => window.scrollTo({ top: 1100, behavior: 'instant' }));
  await expect.poll(() => page.locator('.reading-progress').evaluate(el => { const transform = getComputedStyle(el).transform; return transform === 'none' ? 0 : new DOMMatrix(transform).a; })).toBeGreaterThan(0);
});
