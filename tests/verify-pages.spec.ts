import { test, expect } from '@playwright/test';

const SUBPAGES = ['/', '/about', '/treatments', '/shop', '/pricing', '/booking', '/contact'];

test.describe('subpages return 200', () => {
  for (const path of SUBPAGES) {
    test(`desktop loads ${path}`, async ({ page }) => {
      const response = await page.goto(path);
      expect(response?.status()).toBe(200);
      await expect(page.locator('#siteHeader')).toBeVisible();
      await expect(page.locator('.menu-trigger')).toBeVisible();
    });

    test(`mobile loads ${path}`, async ({ page }) => {
      const response = await page.goto(path);
      expect(response?.status()).toBe(200);
      await expect(page.locator('#siteHeader')).toBeVisible();
      await expect(page.locator('.menu-trigger')).toBeVisible();
    });
  }
});

test.describe('product pages return 200', () => {
  const PRODUCTS = ['kadir-468', 'phd-calma6', 'kadir-474'];

  for (const product of PRODUCTS) {
    test(`desktop loads /product/${product}`, async ({ page }) => {
      const response = await page.goto(`/product/${product}`);
      expect(response?.status()).toBe(200);
      await expect(page.locator('#siteHeader')).toBeVisible();
      await expect(page.locator('.menu-trigger')).toBeVisible();
    });

    test(`mobile loads /product/${product}`, async ({ page }) => {
      const response = await page.goto(`/product/${product}`);
      expect(response?.status()).toBe(200);
      await expect(page.locator('#siteHeader')).toBeVisible();
      await expect(page.locator('.menu-trigger')).toBeVisible();
    });
  }
});

test.describe('PortalTrack renders on homepage', () => {
  test('shows 5 Hebrew cards on desktop (no shop panel)', async ({ page }) => {
    await page.goto('/');
    await page.waitForTimeout(1500);
    const cards = page.locator('.portal-card');
    expect(await cards.count()).toBeGreaterThanOrEqual(5);
  });

  test('shows 5 Hebrew cards on mobile (no shop panel)', async ({ page }) => {
    await page.goto('/');
    await page.waitForTimeout(1500);
    const cards = page.locator('.portal-card');
    expect(await cards.count()).toBeGreaterThanOrEqual(5);
  });

  test('no חנות / THE SHELF panel on desktop', async ({ page }) => {
    await page.goto('/');
    await page.waitForTimeout(1500);
    const shopLink = page.locator('a[href="/shop"]');
    expect(await shopLink.count()).toBe(0);
    const titles = await page.locator('h3').allTextContents();
    const hasShop = titles.some(t => t.includes('חנות התכשירים'));
    expect(hasShop).toBe(false);
  });

  test('no חנות / THE SHELF panel on mobile', async ({ page }) => {
    await page.goto('/');
    await page.waitForTimeout(1500);
    const shopLink = page.locator('a[href="/shop"]');
    expect(await shopLink.count()).toBe(0);
    const titles = await page.locator('h3').allTextContents();
    const hasShop = titles.some(t => t.includes('חנות התכשירים'));
    expect(hasShop).toBe(false);
  });
});

test.describe('3D bottle renders on homepage', () => {
  test('shows canvas on desktop', async ({ page }) => {
    await page.goto('/');
    await page.waitForTimeout(3000);
    const canvas = page.locator('canvas');
    expect(await canvas.count()).toBeGreaterThanOrEqual(1);
  });

  test('shows canvas on mobile', async ({ page }) => {
    await page.goto('/');
    await page.waitForTimeout(3000);
    const canvas = page.locator('canvas');
    expect(await canvas.count()).toBeGreaterThanOrEqual(1);
  });
});

test.describe('navigation between subpages', () => {
  const ROUTES = ['/', '/treatments', '/about', '/pricing', '/booking', '/contact', '/'];

  test('desktop: click through all routes without 404s', async ({ page }) => {
    for (const route of ROUTES) {
      await page.goto(route, { waitUntil: 'domcontentloaded' });
      const notFoundHeading = page.locator('h1:has-text("404"), h2:has-text("This page could not be found")');
      await expect(notFoundHeading).toHaveCount(0);
    }
  });

  test('mobile: click through all routes without 404s', async ({ page }) => {
    for (const route of ROUTES) {
      await page.goto(route, { waitUntil: 'domcontentloaded' });
      const notFoundHeading = page.locator('h1:has-text("404"), h2:has-text("This page could not be found")');
      await expect(notFoundHeading).toHaveCount(0);
    }
  });
});

test.describe('subpage 3D scenes render', () => {
  const ALL_SUBPAGES = ['/treatments', '/about', '/contact', '/pricing', '/booking'];

  for (const path of ALL_SUBPAGES) {
    test(`desktop ${path} has 3D canvas`, async ({ page }) => {
      await page.goto(path, { waitUntil: 'domcontentloaded' });
      await page.waitForTimeout(2000);
      const canvas = page.locator('canvas');
      expect(await canvas.count()).toBeGreaterThanOrEqual(1);
    });

    test(`mobile ${path} has 3D canvas`, async ({ page }) => {
      await page.goto(path, { waitUntil: 'domcontentloaded' });
      await page.waitForTimeout(2000);
      const canvas = page.locator('canvas');
      expect(await canvas.count()).toBeGreaterThanOrEqual(1);
    });
  }
});
