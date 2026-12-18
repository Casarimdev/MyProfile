import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

test('home renders the main heading in English by default', async ({ page }) => {
  await page.goto('./');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(/^Full-stack engineer\./);
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
});

for (const [lang, htmlLang, h1] of [
  ['pt', 'pt-BR', /^Engenheiro full stack\./],
  ['es', 'es', /^Ingeniero full stack\./],
] as const) {
  test(`?lang=${lang} renders ${htmlLang}`, async ({ page }) => {
    await page.goto(`./?lang=${lang}`);
    await expect(page.locator('html')).toHaveAttribute('lang', htmlLang);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(h1);
  });
}

test('switching language crossfades and ends fully visible', async ({ page, isMobile }) => {
  test.skip(isMobile, 'desktop switcher');
  await page.goto('./');
  const group = page.getByRole('group', { name: 'Choose language' });
  await group.getByRole('button', { name: 'ES Español' }).click();
  await expect(page.locator('html')).toHaveAttribute('lang', 'es');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(/^Ingeniero full stack\./);
  // <main>, the header nav and the footer all fade and must all end fully visible.
  await expect
    .poll(() =>
      page.evaluate(() =>
        [...document.querySelectorAll('[data-i18n-fade]')].map(
          (el) => getComputedStyle(el).opacity,
        ),
      ),
    )
    .toEqual(['1', '1', '1']);
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('lang', 'es');
});

test('nav anchor lands the section below the sticky header', async ({ page, isMobile }) => {
  test.skip(isMobile, 'desktop nav');
  await page.goto('./');
  await page.getByRole('navigation', { name: 'Main' }).getByRole('link', { name: 'Stack' }).click();
  await expect(page.getByRole('link', { name: 'Stack' }).first()).toHaveAttribute(
    'aria-current',
    'true',
  );
  const header = await page
    .locator('header')
    .first()
    .evaluate((el) => el.getBoundingClientRect().height);
  const titleTop = () =>
    page.locator('#stack-title').evaluate((el) => Math.round(el.getBoundingClientRect().top));
  // Lenis eases for ~1s: wait until two reads 300ms apart agree.
  await expect
    .poll(async () => {
      const a = await titleTop();
      await page.waitForTimeout(300);
      return a === (await titleTop());
    })
    .toBe(true);
  const top = await titleTop();
  expect(top).toBeGreaterThan(header);
  expect(top).toBeLessThan(header + 160);
});

test('mobile menu opens, navigates and closes', async ({ page, isMobile }) => {
  test.skip(!isMobile, 'mobile sheet');
  await page.goto('./');
  await page.getByRole('button', { name: 'Open menu' }).click();
  const sheet = page.getByRole('dialog', { name: 'Main' });
  await expect(sheet).toBeVisible();
  await expect.poll(() => sheet.evaluate((el) => getComputedStyle(el).opacity)).toBe('1');
  await sheet.getByRole('link', { name: /Contact/ }).click();
  await expect(sheet).toBeHidden();
  await expect(page.locator('#contact-title')).toBeInViewport();
});

test('unknown routes render the 404 page', async ({ page }) => {
  await page.goto('./does-not-exist');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(
    'This route has no permission set.',
  );
});

test('no horizontal scroll at 360px', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 780 });
  await page.goto('./');
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
  expect(overflow).toBe(0);
});

for (const lang of ['en', 'pt', 'es']) {
  test(`no serious accessibility violations (${lang})`, async ({ page }) => {
    await page.goto(`./?lang=${lang}`);
    await page.getByRole('heading', { level: 1 }).waitFor();
    const results = await new AxeBuilder({ page }).analyze();
    const serious = results.violations.filter(
      (v) => v.impact === 'serious' || v.impact === 'critical',
    );
    expect(
      serious.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(' ')).join(', ')}`),
    ).toEqual([]);
  });
}
