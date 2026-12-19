import { expect, test, type Page } from '@playwright/test';

/**
 * Scrolls the whole page in steps so every reveal and counter gets its turn. Steps are slow
 * enough for IntersectionObserver to fire even on a loaded CI machine.
 */
async function scrollThrough(page: Page) {
  await page.evaluate(async () => {
    for (let y = 0; y <= document.documentElement.scrollHeight; y += 400) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 150));
    }
  });
  await page.waitForTimeout(1300);
}

test('every reveal ends fully visible and counters land on the final figures', async ({ page }) => {
  await page.goto('./');
  await scrollThrough(page);
  await expect(page.locator('[data-reveal="hidden"]')).toHaveCount(0);
  const opacities = await page
    .locator('[data-reveal="shown"]')
    .evaluateAll((els) => els.map((el) => getComputedStyle(el).opacity));
  expect(opacities.every((o) => o === '1')).toBe(true);

  const strip = page.getByRole('region', { name: 'Impact in numbers' });
  for (const figure of ['2M+', '96.3%', '300+', '~40']) {
    await expect(strip.getByText(figure, { exact: true }).first()).toBeAttached();
  }
});

test('the case grid is laid out like 01-main.png', async ({ page, isMobile }) => {
  test.skip(isMobile, 'desktop grid');
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('./');
  const cards = page.locator('#work ul li article');
  await expect(cards).toHaveCount(6);
  const boxes = await cards.evaluateAll((els) =>
    els.map((el) => {
      const r = el.getBoundingClientRect();
      return { x: Math.round(r.x), w: Math.round(r.width) };
    }),
  );
  expect(boxes.slice(0, 3).map((b) => b.x)).toEqual([120, 525, 931]);
});

test('hovering a stack chip dims the work that did not use it', async ({ page, isMobile }) => {
  test.skip(isMobile, 'hover');
  await page.goto('./#stack');
  const chip = page.getByRole('button', { name: 'Playwright', exact: true });
  await chip.hover();
  await expect(page.getByText(/Playwright → \d+ items? lit up/)).toBeVisible();
  await expect(page.getByRole('article', { name: 'Cross-org unit access' })).toHaveClass(
    /opacity-35/,
  );
  await expect(
    page.getByRole('article', { name: 'E2E suite rebuild + lint debt to zero' }),
  ).toHaveClass(/opacity-100/);
  await page.mouse.move(5, 5);
  await expect(page.getByRole('article', { name: 'Cross-org unit access' })).toHaveClass(
    /opacity-100/,
  );
});

test('archive rows float a preview of the old site', async ({ page, isMobile }) => {
  test.skip(isMobile, 'hover');
  await page.goto('./#projects');
  const row = page.getByRole('link', { name: /Ultra IT company website/ });
  await row.scrollIntoViewIfNeeded();
  const box = await row.boundingBox();
  if (!box) throw new Error('row not laid out');
  await page.mouse.move(box.x + 300, box.y + box.height / 2);
  await page.mouse.move(box.x + 320, box.y + box.height / 2);
  const preview = page.locator('img[src$="archive/ultra.webp"]');
  await expect(preview).toBeVisible();
  const response = await page.request.get(
    await preview.evaluate((img: HTMLImageElement) => img.src),
  );
  expect(response.status()).toBe(200);
});

test('contact form validates, then posts to Formspree', async ({ page }) => {
  // Never hit the real form from tests.
  let posted: unknown;
  await page.route('https://formspree.io/**', async (route) => {
    posted = route.request().postDataJSON();
    await route.fulfill({ status: 200, json: { ok: true } });
  });
  await page.goto('./#contact');
  await page.getByRole('button', { name: 'Request access' }).click();
  await expect(page.getByLabel('Your email')).toBeFocused();
  await expect(page.getByText('Enter an email like name@company.com.')).toBeVisible();

  await page.getByLabel("I'm reaching out about").selectOption('freelance');
  await page.getByLabel('Your email').fill('ana@company.com');
  await page.getByLabel('Message').fill('We need a dashboard for our team.');
  await page.getByRole('button', { name: 'Request access' }).click();
  await expect(page.getByText('Request sent · status 202')).toBeVisible();
  expect(posted).toMatchObject({
    email: 'ana@company.com',
    _subject: '[Portfolio] A freelance project',
  });
});

for (const lang of ['en', 'pt', 'es']) {
  test(`no horizontal scroll at 360px with every section (${lang})`, async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 780 });
    await page.goto(`./?lang=${lang}`);
    await page.evaluate(() => document.fonts.ready);
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(overflow).toBe(0);
  });
}
