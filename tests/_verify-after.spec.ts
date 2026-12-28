import { test, expect } from '@playwright/test';

const OUT = 'C:/Users/oryam/.gemini/antigravity/brain/5f0ba272-9324-40ea-996d-2f4e8bfcb1e3/scratch/shots_after';
const routes = ['/', '/about', '/treatments', '/pricing', '/booking', '/contact'];

test.describe('Full site verification', () => {
  test.setTimeout(60000);

  for (const r of routes) {
    test(`route ${r} renders cleanly`, async ({ page }, info) => {
      const errors: string[] = [];
      page.on('pageerror', (e) => errors.push(e.message));
      page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });

      const res = await page.goto(r, { waitUntil: 'load' });
      expect(res?.status()).toBe(200);
      await page.locator('.stage-loader.is-active').waitFor({ state: 'hidden', timeout: 12000 }).catch(() => {});
      await page.waitForTimeout(1200);

      // Verify custom Hebrew font is active
      const font = await page.evaluate(() => getComputedStyle(document.querySelector('h1') || document.body).fontFamily);
      expect(font).toContain('Frank_Ruhl_Libre');

      // Check no כפר יומה typo in any link or iframe
      const html = await page.content();
      expect(html).not.toContain('%D7%99%D7%95%D7%9E%D7%94');
      expect(html).not.toContain('כפר יומה');

      // No shop or product links remain anywhere.
      const shopCount = await page.locator('a[href="/shop"], a[href^="/product/"]').count();
      expect(shopCount).toBe(0);

      const name = (r === '/' ? 'home' : r.replace(/\//g, '_')) + '-' + info.project.name;
      await page.screenshot({ path: `${OUT}/${name}-top.png` });

      if (r === '/') {
        // Scroll to PortalTrack, Manifesto, Treatments and the portal showcase
        for (const [label, sel] of [
          ['portal', '#portal-track'],
          ['manifesto', '#manifesto'],
          ['treatments', '#treatments'],
          ['portal-showcase', '#portal'],
        ] as const) {
          const el = page.locator(sel);
          if (await el.count()) {
            await el.scrollIntoViewIfNeeded();
            await page.waitForTimeout(800);
            await page.screenshot({ path: `${OUT}/${name}-${label}.png` });
          }
        }
        // On mobile, verify stage opacity faded to ~0 when scrolled past the portal
        if (info.project.name === 'mobile') {
          const op = await page.evaluate(() => parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--stage-route-o') || '1'));
          expect(op).toBeLessThan(0.1);
        }
        // On desktop, verify stage opacity faded to ~0 when scrolled past the portal
        if (info.project.name === 'desktop') {
          const op = await page.evaluate(() => parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--stage-route-o') || '1'));
          expect(op).toBeLessThan(0.15);
        }
      }

      expect(errors).toEqual([]);
    });
  }

  test('booking pre-fills service from query param', async ({ page }) => {
    await page.goto('/booking?service=face', { waitUntil: 'load' });
    await page.waitForTimeout(600);
    await expect(page.getByText('הטיפול שנבחר: טיפולי פנים לחות, זוהר והזנה')).toBeVisible();
    const waHref = await page.locator('a[href*="wa.me"]').first().getAttribute('href');
    expect(decodeURIComponent(waHref || '')).toContain('טיפולי פנים לחות, זוהר והזנה');
  });
});
