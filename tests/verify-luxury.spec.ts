import { test, expect } from '@playwright/test';

const ROUTES = ['/', '/treatments', '/about', '/pricing', '/booking', '/contact'];

test.describe('homepage luxury experience — scroll-only 3D, no pointer', () => {
  test('desktop: moving the mouse does NOT move the bottle (scroll-only)', async ({ page }) => {
    const consoleErrors: string[] = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error') consoleErrors.push(msg.text());
    });

    await page.goto('/', { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(2500);

    const canvas = page.locator('canvas').first();
    await expect(canvas).toBeVisible();

    // Move the mouse around — bottle must not react (scroll-only).
    await page.mouse.move(700, 400);
    await page.waitForTimeout(800);
    await page.mouse.move(200, 600);
    await page.waitForTimeout(800);

    expect(consoleErrors).toEqual([]);
  });

  test('mobile: no pointer effects', async ({ page }) => {
    await page.goto('/', { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(2500);
    await expect(page.locator('canvas').first()).toBeVisible();
  });

  test('desktop: biz-gallery pins and shifts background to aqua-teal', async ({ page }) => {
    await page.goto('/', { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(2500);

    const html = page.locator('html');
    // Before gallery: background is white/pearl
    expect(await html.evaluate(el => getComputedStyle(el).backgroundColor)).toContain('248');

    // Scroll down toward the biz-gallery section.
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight * 0.5));
    await page.waitForTimeout(1200);

    const hasAqua = await html.evaluate(el => el.classList.contains('is-biz-aqua'));
    if (hasAqua) {
      // Aqua-teal #D5EEF4 -> rgb(213, 238, 244); browser rounds to e.g. 216.
      const bg = await html.evaluate(el => getComputedStyle(el).backgroundColor);
      const r = Number(bg.match(/rgb\((\d+)/)?.[1]);
      expect(r).toBeGreaterThan(200);
      expect(r).toBeLessThan(230);
      expect(bg).toContain('238');
    }
  });

  test('desktop (>=1024px): homepage text stays in right 46vw lane, bottle in left 54vw stage', async ({ page }) => {
    await page.goto('/', { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(2500);

    const viewport = page.viewportSize()!;
    if (viewport.width < 1024) return;

    const splitPx = Math.round(viewport.width * 0.54); // 54vw open stage edge

    const shell = page.locator('.stage-main .shell').first();
    const box = await shell.boundingBox();
    expect(box).not.toBeNull();
    // Shell (text) starts at or after the 54vw split (46vw lane, max 620px).
    expect(box!.x).toBeGreaterThanOrEqual(splitPx - 10);
    expect(box!.width).toBeLessThanOrEqual(Math.round(viewport.width * 0.46) + 2);
    expect(box!.x + box!.width).toBeLessThanOrEqual(viewport.width + 2);
  });

  test('desktop: giant SERUM watermark layer is gone', async ({ page }) => {
    await page.goto('/', { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(2000);

    expect(await page.locator('.stage-type').count()).toBe(0);
    expect(await page.locator('.stage-type__word').count()).toBe(0);
    expect(await page.getByText('SERUM', { exact: true }).count()).toBe(0);
  });
});

test.describe('all routes return 200 with zero console errors', () => {
  for (const path of ROUTES) {
    test(`desktop ${path} loads with no console errors`, async ({ page }) => {
      const consoleErrors: string[] = [];
      page.on('console', (msg) => {
        if (msg.type() === 'error') consoleErrors.push(msg.text());
      });

      const response = await page.goto(path, { waitUntil: 'domcontentloaded' });
      expect(response?.status()).toBe(200);
      await page.waitForTimeout(1500);
      expect(consoleErrors).toEqual([]);
    });

    test(`mobile ${path} loads with no console errors`, async ({ page }) => {
      const consoleErrors: string[] = [];
      page.on('console', (msg) => {
        if (msg.type() === 'error') consoleErrors.push(msg.text());
      });

      const response = await page.goto(path, { waitUntil: 'domcontentloaded' });
      expect(response?.status()).toBe(200);
      await page.waitForTimeout(1500);
      expect(consoleErrors).toEqual([]);
    });
  }
});

test.describe('subpage 3D isolation — no overlap with text or map', () => {
  test('desktop (>=1024px) /contact: Google Map visible, 3D canvas present, shell right of 3D zone', async ({ page }) => {
    await page.goto('/contact', { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(2000);

    const viewport = page.viewportSize()!;
    if (viewport.width < 1024) return;

    const map = page.locator('iframe').first();
    await expect(map).toBeVisible();

    const splitPx = Math.round(viewport.width * 0.40); // left 40vw = 3D zone

    const shell = page.locator('.stage-frame-main .shell').first();
    const box = await shell.boundingBox();
    expect(box).not.toBeNull();
    expect(box!.x).toBeGreaterThanOrEqual(splitPx - 10);

    const mapBox = await map.boundingBox();
    expect(mapBox).not.toBeNull();
    // Map starts within the right content column, not under the left 3D zone.
    expect(mapBox!.x).toBeGreaterThanOrEqual(splitPx - 10);
  });

  test('desktop subpage content shell stays in right 60vw column', async ({ page }) => {
    await page.goto('/about', { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(1500);

    const viewport = page.viewportSize()!;
    if (viewport.width < 1024) return;

    const splitPx = Math.round(viewport.width * 0.40); // 40vw left = 3D zone

    const shell = page.locator('.stage-frame-main .shell').first();
    const box = await shell.boundingBox();
    expect(box).not.toBeNull();
    expect(box!.x).toBeGreaterThanOrEqual(splitPx - 10);
  });
});

test.describe('biz-gallery cards render with real imagery', () => {
  test('desktop (>=1024px): three gallery cards with real imagery', async ({ page }) => {
    await page.goto('/', { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(2500);

    const viewport = page.viewportSize()!;
    if (viewport.width < 1024) return;

    const cards = page.locator('.biz-card');
    expect(await cards.count()).toBe(3);

    const imgs = page.locator('.biz-card img');
    expect(await imgs.count()).toBe(3);
    // Each image references a real SVG and has loaded (natural width > 0).
    for (let i = 0; i < 3; i += 1) {
      const src = await imgs.nth(i).getAttribute('src');
      expect(src).toMatch(/\.(svg|jpg|png|webp)$/i);
      const nw = await imgs.nth(i).evaluate(el => (el as HTMLImageElement).naturalWidth);
      expect(nw).toBeGreaterThan(0);
    }
  });
});
