import { test, expect, type Page } from '@playwright/test';

async function openMenu(page: Page) {
  await page.goto('/', { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(800);
  await page.locator('.menu-trigger').click();
  await expect(page.locator('.fast-travel')).toHaveClass(/is-open/);
  await page.waitForTimeout(900);
}

async function measureMenu(page: Page) {
  return page.evaluate(() => {
    const rect = (el: Element | null) => {
      if (!el) return null;
      const b = el.getBoundingClientRect();
      return { top: b.top, bottom: b.bottom, left: b.left, right: b.right };
    };
    const panel = document.querySelector('.fast-travel__panel');
    const items = Array.from(document.querySelectorAll('.fast-travel__item')).map((el) => ({
      label: el.querySelector('.fast-travel__label')?.textContent ?? '',
      ...rect(el)!,
    }));
    type Box = { top: number; bottom: number; left: number; right: number };
    const intersects = (a: Box | null, b: Box | null) =>
      Boolean(
        a &&
          b &&
          a.top < b.bottom - 0.5 &&
          b.top < a.bottom - 0.5 &&
          a.left < b.right - 0.5 &&
          b.left < a.right - 0.5,
      );
    const nav = rect(document.querySelector('.fast-travel__nav'));
    const rail = rect(document.querySelector('.fast-travel__rail'));
    const overlaps: string[] = [];
    for (let i = 0; i < items.length - 1; i += 1) {
      if (items[i].bottom > items[i + 1].top + 0.5) {
        overlaps.push(`${items[i].label} / ${items[i + 1].label}`);
      }
    }
    if (intersects(nav, rail)) overlaps.push('nav / rail');
    const actions = rect(document.querySelector('.fast-travel__actions'));
    const social = rect(document.querySelector('.fast-travel__social'));
    if (intersects(actions, social)) overlaps.push('actions / social');
    const clinic = rect(document.querySelector('.fast-travel__rail-block--clinic'));
    const booking = rect(document.querySelector('.fast-travel__rail-block--booking'));
    if (intersects(clinic, booking)) overlaps.push('clinic / booking');
    return {
      overlaps,
      itemCount: items.length,
      panelScrollWidth: panel?.scrollWidth ?? 0,
      panelClientWidth: panel?.clientWidth ?? 0,
      panelScrollHeight: panel?.scrollHeight ?? 0,
      panelClientHeight: panel?.clientHeight ?? 0,
      ctaHeight: rect(document.querySelector('.fast-travel__cta'))?.bottom! - rect(document.querySelector('.fast-travel__cta'))?.top!,
      waHeight: rect(document.querySelector('.fast-travel__wa'))?.bottom! - rect(document.querySelector('.fast-travel__wa'))?.top!,
    };
  });
}

test.describe('Fast-travel menu never overlaps', () => {
  test('nav rows, clinic rail and actions stay in separate bands', async ({ page }, info) => {
    await openMenu(page);
    const m = await measureMenu(page);
    expect(m.itemCount).toBe(7);
    expect(m.overlaps).toEqual([]);
    expect(m.panelScrollWidth).toBeLessThanOrEqual(m.panelClientWidth + 1);
    if (info.project.name === 'mobile') {
      expect(m.ctaHeight).toBeGreaterThanOrEqual(44);
      expect(m.waHeight).toBeGreaterThanOrEqual(44);
    }
  });

  test('short phone viewport (360x640) keeps rows separate and scrolls instead of collapsing', async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 640 });
    await openMenu(page);
    const m = await measureMenu(page);
    expect(m.overlaps).toEqual([]);
    expect(m.panelScrollWidth).toBeLessThanOrEqual(m.panelClientWidth + 1);
    expect(m.ctaHeight).toBeGreaterThanOrEqual(44);
    expect(m.waHeight).toBeGreaterThanOrEqual(44);
    const lastItem = page.locator('.fast-travel__item').last();
    await lastItem.scrollIntoViewIfNeeded();
    await expect(lastItem).toBeInViewport();
  });

  test('marks the current route and closes when a nav item is chosen', async ({ page }) => {
    await openMenu(page);
    await expect(page.locator('.fast-travel__item.is-current')).toHaveCount(1);
    await page.locator('.fast-travel__item', { hasText: 'אודות' }).click();
    await expect(page.locator('.fast-travel')).not.toHaveClass(/is-open/);
    await expect(page).toHaveURL(/\/about$/);
  });
});

test.describe('Lotus brand sculpture on compact screens', () => {
  for (const route of ['/about', '/contact']) {
    test(`${route} shows the 3D stage on phones`, async ({ page }, info) => {
      test.skip(info.project.name !== 'mobile', 'phone-specific layout');
      await page.goto(route, { waitUntil: 'domcontentloaded' });
      await page.waitForTimeout(2600);
      const stage = page.locator('.stage--global.stage--route');
      await expect(stage).toBeVisible();
      expect(await stage.locator('canvas').count()).toBeGreaterThanOrEqual(1);
      const geometry = await page.evaluate(() => {
        const hero = document.querySelector('.page-hero');
        const eyebrow = document.querySelector('.page-hero .eyebrow')?.getBoundingClientRect();
        return {
          heroPaddingTop: hero ? parseFloat(getComputedStyle(hero).paddingTop) : 0,
          eyebrowTop: eyebrow?.top ?? 0,
        };
      });
      // The hero copy starts below the lotus sculpture band.
      expect(geometry.heroPaddingTop).toBeGreaterThanOrEqual(176);
      expect(geometry.eyebrowTop).toBeGreaterThanOrEqual(300);
    });
  }
});

test.describe('Booking availability calendar', () => {
  test('blocks past days and Fri/Sat, and keeps submit disabled until a date and time are chosen', async ({ page }) => {
    await page.goto('/booking', { waitUntil: 'domcontentloaded' });
    const grid = page.locator('.booking-cal__grid');
    await expect(grid).toBeVisible();
    expect(
      await grid.locator('.booking-cal__cell:not(.booking-cal__cell--empty)').count(),
    ).toBeGreaterThan(27);

    const state = await page.evaluate(() => {
      const cells = Array.from(
        document.querySelectorAll<HTMLButtonElement>('.booking-cal__cell:not(.booking-cal__cell--empty)'),
      );
      const labels = Array.from(document.querySelectorAll('.booking-cal__weekdays span')).map(
        (s) => s.textContent,
      );
      let fridayIndex = -1;
      let saturdayIndex = -1;
      // Weekday headers are rendered Sunday-first (א׳ ... ש׳).
      labels.forEach((label, i) => {
        if (label === 'ו׳') fridayIndex = i;
        if (label === 'ש׳') saturdayIndex = i;
      });
      const open = document.querySelectorAll<HTMLButtonElement>(
        'button.booking-cal__cell:not(:disabled):not(.booking-cal__cell--empty)',
      );
      const pastCells = cells.filter((c) => {
        const label = c.getAttribute('aria-label') ?? '';
        return label.includes('— סגור') && c.getAttribute('aria-pressed') !== 'true';
      });
      return {
        openCount: open.length,
        fridayIndex,
        saturdayIndex,
        weekendEnabled: Array.from(
          document.querySelectorAll<HTMLButtonElement>('.booking-cal__cell.is-weekend'),
        ).filter((c) => !c.disabled).length,
        pastEnabled: pastCells.filter((c) => !c.disabled).length,
      };
    });

    expect(state.fridayIndex).toBe(5);
    expect(state.saturdayIndex).toBe(6);
    expect(state.openCount).toBeGreaterThan(0);
    expect(state.weekendEnabled).toBe(0);
    expect(state.pastEnabled).toBe(0);

    // Before choosing anything the request button is inert.
    const submit = page.locator('.booking-submit');
    await expect(submit).toHaveAttribute('aria-disabled', 'true');

    // Choose the first open day and the first open slot.
    await page.locator('button.booking-cal__cell:not(:disabled)').first().click();
    await expect(page.locator('.booking-cal__cell.is-selected')).toHaveCount(1);
    await expect(submit).toHaveAttribute('aria-disabled', 'true');

    const slot = page.locator('.booking-slot:not(:disabled)').first();
    const slotLabel = ((await slot.textContent()) ?? '').trim();
    await slot.click();
    await expect(submit).toHaveAttribute('aria-disabled', 'false');

    const summary = await page.locator('.booking-panel').innerText();
    expect(summary).toContain(slotLabel);
    const href = (await submit.getAttribute('href')) ?? '';
    const decoded = decodeURIComponent(href);
    expect(decoded).toContain('https://wa.me/972544410760?text=');
    expect(decoded).toContain('לבדוק זמינות לתור');
    expect(decoded).toContain(slotLabel);
    expect(decoded).toContain('בשעה');
    await expect(page.locator('.booking-panel__note')).toContainText('התור מאושר');
  });

  test('carries the service from ?service=face into the request message', async ({ page }) => {
    await page.goto('/booking?service=face', { waitUntil: 'domcontentloaded' });
    await page.locator('button.booking-cal__cell:not(:disabled)').first().click();
    await page.locator('.booking-slot:not(:disabled)').first().click();
    const href = (await page.locator('.booking-submit').getAttribute('href')) ?? '';
    const decoded = decodeURIComponent(href);
    expect(decoded).toContain('עבור טיפולי פנים לחות, זוהר והזנה');
    expect(decoded).toContain('בשעה');
    // The quick action above the calendar still leads with the same service.
    const firstQuick = (await page.locator('a[href*="wa.me"]').first().getAttribute('href')) ?? '';
    expect(decodeURIComponent(firstQuick)).toContain('טיפולי פנים לחות, זוהר והזנה');
  });

  test('month navigation moves forward and back without leaving the allowed range', async ({ page }) => {
    await page.goto('/booking', { waitUntil: 'domcontentloaded' });
    const label = page.locator('.booking-cal__month-label');
    const initial = (await label.textContent()) ?? '';
    const prev = page.getByRole('button', { name: 'חודש קודם' });
    const next = page.getByRole('button', { name: 'חודש הבא' });
    await expect(prev).toBeDisabled();
    await next.click();
    await expect(label).not.toHaveText(initial);
    await expect(prev).toBeEnabled();
    await prev.click();
    await expect(label).toHaveText(initial);
  });
});
