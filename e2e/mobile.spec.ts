import { expect, test } from '@playwright/test';

test.describe('phones', () => {
  test.use({ viewport: { width: 360, height: 740 }, hasTouch: true, isMobile: true });

  for (const path of ['./', './work/cross-org', './work/feedback-engine']) {
    test(`no horizontal scroll at 360px on ${path}`, async ({ page }) => {
      await page.goto(path);
      await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - window.innerWidth,
      );
      expect(overflow).toBeLessThanOrEqual(0);
    });
  }

  test('the bottom bar leads to contact and steps aside there', async ({ page }) => {
    await page.goto('./');
    // Hidden while the hero buttons are on screen, so it never covers "Download CV".
    await expect(page.locator('.mobile-bar')).toHaveClass(/is-hidden/);
    await page.locator('#work').scrollIntoViewIfNeeded();
    const getInTouch = page.getByRole('link', { name: 'Get in touch' });
    await expect(getInTouch).toBeVisible();
    await expect(page.getByRole('button', { name: 'Open command palette' }).last()).toBeVisible();

    await getInTouch.click();
    await expect(page.locator('#contact')).toBeInViewport();
    // Inert and faded while the form is on screen, so it never covers it.
    await expect(page.locator('.mobile-bar')).toHaveClass(/is-hidden/);
    await expect(page.locator('.mobile-bar')).toHaveAttribute('inert', '');
  });
});
