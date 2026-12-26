import { test, expect } from '@playwright/test';
import { readFileSync } from 'node:fs';

const projectData = JSON.parse(
  readFileSync(new URL('../src/data/projects.json', import.meta.url), 'utf8'),
) as {
  id: string;
  title: string;
  category: string;
  liveUrl: string;
  githubUrl: string;
}[];
test('identity, complete content, clean runtime, and no broken images', async ({
  page,
}) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text());
  });
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(
    'ZaheerKhan.',
  );
  await expect(page.getByTestId('project')).toHaveCount(5);
  await expect(page.locator('.timeline-entry')).toHaveCount(4);
  await expect(page.locator('.certification')).toHaveCount(3);
  await expect(page.locator('.quote')).toHaveCount(0);
  await expect(page.getByText('Rohan Deshmukh')).toHaveCount(0);
  await expect(page.getByText('Dr. Anita Rane')).toHaveCount(0);
  await expect(page.getByText('Kunal Verma')).toHaveCount(0);
  await expect(page.locator('.skill-group')).toHaveCount(7);
  await expect(page.locator('.service-item')).toHaveCount(3);
  await page.locator('#contact').scrollIntoViewIfNeeded();
  await expect(
    page.getByRole('link', {
      name: 'zaheerkhan.khalid@proton.me',
      exact: true,
    }),
  ).toHaveAttribute('href', 'mailto:zaheerkhan.khalid@proton.me');
  expect(
    await page
      .locator('img')
      .evaluateAll((images) =>
        images.every(
          (image) =>
            image instanceof HTMLImageElement &&
            image.complete &&
            image.naturalWidth > 0,
        ),
      ),
  ).toBe(true);
  expect(errors).toEqual([]);
});

test('category filters show precisely the matching original projects', async ({
  page,
}) => {
  await page.goto('/');
  for (const [name, category] of [
    ['AI / ML', 'ai'],
    ['Full-stack', 'fullstack'],
    ['All work', 'all'],
  ]) {
    await page.getByRole('tab', { name: new RegExp('^' + name) }).click();
    const expected = projectData.filter(
      (project) => category === 'all' || project.category === category,
    );
    await expect(page.getByTestId('project')).toHaveCount(expected.length);
    for (const project of expected)
      await expect(
        page.getByRole('heading', {
          name: project.title + ' — view project',
          exact: true,
        }),
      ).toBeVisible();
  }
});

test('all project dialogs open with details, honest links, focus trap and Escape restoration', async ({
  page,
}) => {
  await page.goto('/');
  for (const project of projectData) {
    const trigger = page.getByRole('link', {
      name: `View ${project.title}`,
      exact: true,
    });
    await trigger.click();
    const dialog = page.getByRole('dialog');
    await expect(
      dialog.getByRole('heading', {
        level: 2,
        name: project.title,
        exact: true,
      }),
    ).toBeVisible();
    await expect(
      dialog.getByRole('heading', { name: 'KEY FEATURES' }),
    ).toBeVisible();
    await expect(dialog.getByRole('link', { name: 'Live demo' })).toHaveCount(
      project.liveUrl ? 1 : 0,
    );
    await expect(
      dialog.getByRole('link', {
        name:
          project.githubUrl === 'https://github.com/Zakbhuwaan'
            ? 'GitHub profile'
            : 'Source repository',
      }),
    ).toHaveAttribute('href', project.githubUrl);
    await page.keyboard.press('Tab');
    expect(
      await dialog.evaluate((element) =>
        element.contains(document.activeElement),
      ),
    ).toBe(true);
    await page.keyboard.press('Escape');
    await expect(dialog).not.toBeVisible();
    await expect(trigger).toBeFocused();
    await expect(page).toHaveURL(/\/$/);
  }
});

test('existing project URLs and alternative singular links resolve', async ({
  page,
}) => {
  await page.goto('/projects/ai/linkedin-post-generator');
  await expect(
    page
      .getByRole('dialog')
      .getByRole('heading', { name: 'LinkedIn Post Generator', exact: true }),
  ).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page).toHaveURL(/#projects$/);
  await page.goto('/project/flight-booking-portal');
  await expect(
    page
      .getByRole('dialog')
      .getByRole('heading', { name: 'Flight Booking Portal', exact: true }),
  ).toBeVisible();
});

test('resume is the preserved original PDF and metadata assets return successfully', async ({
  request,
}) => {
  const response = await request.get('/assets/ZaheerKhalidKhan_CV.pdf');
  expect(response.status()).toBe(200);
  expect(response.headers()['content-type']).toContain('application/pdf');
  expect(await response.body()).toEqual(
    readFileSync(
      new URL('../public/assets/ZaheerKhalidKhan_CV.pdf', import.meta.url),
    ),
  );
  for (const path of [
    '/favicon.svg',
    '/og-image.svg',
    '/og-image.png',
    '/robots.txt',
  ])
    expect((await request.get(path)).ok()).toBe(true);
});

test('native navigation, services, and timeline disclosures work', async ({
  page,
  isMobile,
}) => {
  await page.goto('/');
  if (isMobile) {
    await page.getByRole('button', { name: 'Open navigation' }).click();
    const menu = page.getByRole('dialog');
    await expect(menu.getByRole('heading', { name: 'Explore' })).toBeVisible();
    await menu.getByRole('link', { name: 'Services' }).click();
    await expect(menu).not.toBeVisible();
  } else
    await page
      .getByRole('navigation', { name: 'Main navigation' })
      .getByRole('link', { name: 'Services' })
      .click();
  await expect(page).toHaveURL(/#services$/);
  const service = page.getByRole('button', { name: 'Custom Web Solutions' });
  await service.click();
  await expect(service).toHaveAttribute('aria-expanded', 'true');
  await expect(
    page.getByText('Secure user accounts and data', { exact: true }),
  ).toBeVisible();
  const experience = page
    .getByRole('button', { name: 'Achievements & technologies' })
    .first();
  await experience.click();
  await expect(experience).toHaveAttribute('aria-expanded', 'true');
  await expect(
    page.getByText(
      'Integrated MongoDB for user persistence, metadata handling, and session management',
      { exact: true },
    ),
  ).toBeVisible();
});

test('no horizontal overflow at narrow and wide viewports', async ({
  page,
}) => {
  for (const width of [320, 375, 390, 768, 1024, 1440, 1920]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/');
    await page.evaluate(() => document.fonts.ready);
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth - window.innerWidth,
      ),
      `overflow at ${width}px`,
    ).toBeLessThanOrEqual(1);
  }
});

test('reduced motion keeps content visible and does not install scroll animations', async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await page.locator('#contact').scrollIntoViewIfNeeded();
  for (const selector of [
    '.hero-name',
    '.generated-word',
    '.reveal',
    '.project-row',
    '.chapter-word',
  ]) {
    const opacities = await page
      .locator(selector)
      .evaluateAll((elements) =>
        elements.map((element) => getComputedStyle(element).opacity),
      );
    expect(opacities.every((opacity) => opacity === '1')).toBe(true);
  }
  expect(
    await page
      .locator('.north-art')
      .evaluate((element) => getComputedStyle(element).transform),
  ).toBe('none');
  expect(
    await page
      .locator('html')
      .evaluate((element) => getComputedStyle(element).scrollBehavior),
  ).toBe('auto');
});

test('clipboard success and honest manual-copy fallback', async ({ page }) => {
  await page.goto('/');
  await page.evaluate(() =>
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: {
        writeText: async (text: string) => {
          sessionStorage.setItem('copied-email', text);
        },
      },
    }),
  );
  await page.getByRole('button', { name: 'Copy email', exact: true }).click();
  await expect(page.getByRole('status')).toHaveText(
    'Email copied to your clipboard.',
  );
  expect(
    await page.evaluate(() => sessionStorage.getItem('copied-email')),
  ).toBe('zaheerkhan.khalid@proton.me');
  await page.evaluate(() =>
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: {
        writeText: async () => {
          throw new Error('Permission denied');
        },
      },
    }),
  );
  await page.getByRole('button', { name: 'Email copied', exact: true }).click();
  await expect(page.getByRole('status')).toContainText(
    'Automatic copy is unavailable',
  );
  await expect(
    page.getByRole('textbox', { name: 'Email to copy' }),
  ).toHaveValue('zaheerkhan.khalid@proton.me');
});

// Stable visual artifacts for manual review, not brittle pixel assertions.
test('capture finished desktop and mobile layouts', async ({
  page,
}, testInfo) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({
    path: testInfo.outputPath('portfolio-full.png'),
    fullPage: true,
  });
  await page.screenshot({ path: testInfo.outputPath('portfolio-hero.png') });
});
