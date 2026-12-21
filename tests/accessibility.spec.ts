import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test('WCAG A/AA automated scan: page, project dialog, and mobile menu', async ({
  page,
  isMobile,
}, testInfo) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await page.evaluate(() => document.fonts.ready);
  const scan = () =>
    new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
      .analyze();
  expect((await scan()).violations).toEqual([]);
  await page
    .getByRole('link', { name: 'View Flight Booking Portal', exact: true })
    .click();
  expect((await scan()).violations).toEqual([]);
  await page.keyboard.press('Escape');
  if (isMobile) {
    await page.getByRole('button', { name: 'Open navigation' }).click();
    expect((await scan()).violations).toEqual([]);
    await page.screenshot({ path: testInfo.outputPath('mobile-menu.png') });
  }
});

test('exact palette, visible primary CTA, and intentional word spacing', async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  const cta = page.getByRole('link', { name: 'Explore my work' });
  const style = await cta.evaluate((element) => ({
    color: getComputedStyle(element).color,
    background: getComputedStyle(element).backgroundColor,
  }));
  expect(style).toEqual({
    color: 'rgb(248, 243, 240)',
    background: 'rgb(1, 75, 170)',
  });
  expect(
    await page
      .locator('body')
      .evaluate(
        () => getComputedStyle(document.documentElement).backgroundColor,
      ),
  ).toBe('rgb(248, 243, 240)');
  const gap = await page
    .locator('.generated-word')
    .first()
    .evaluate((element) =>
      Number.parseFloat(getComputedStyle(element).marginRight),
    );
  expect(gap).toBeGreaterThan(3);
});

test('GSAP scroll progress and parallax respond to real native scroll', async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('/');
  await page.evaluate(() => document.fonts.ready);
  const before = await page
    .locator('.north-art')
    .evaluate((element) => getComputedStyle(element).transform);
  await page.evaluate(() =>
    window.scrollTo({ top: 1100, behavior: 'instant' }),
  );
  await expect
    .poll(() =>
      page
        .locator('.north-art')
        .evaluate((element) => getComputedStyle(element).transform),
    )
    .not.toBe(before);
  await expect
    .poll(() =>
      page.locator('.reading-progress').evaluate((element) => {
        const transform = getComputedStyle(element).transform;
        return transform === 'none' ? 0 : new DOMMatrix(transform).a;
      }),
    )
    .toBeGreaterThan(0);
});
