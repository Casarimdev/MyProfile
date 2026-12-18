import { expect, test } from '@playwright/test';

test.describe('hero', () => {
  test('View as rewrites the sub-line and survives a reload', async ({ page }) => {
    await page.goto('./');
    await page.getByRole('button', { name: 'Client', exact: true }).click();
    await expect(page.locator('[data-view="client"]')).toBeVisible();
    await expect(page.locator('[data-view="recruiter"]')).toBeHidden();
    await page.reload();
    await expect(page.getByRole('button', { name: 'Client', exact: true })).toHaveAttribute(
      'aria-pressed',
      'true',
    );
  });

  test('?view=engineer opens on the engineer pitch', async ({ page }) => {
    await page.goto('./?view=engineer');
    await expect(page.locator('[data-view="engineer"]')).toBeVisible();
  });

  test('switching views never moves the CTAs (no layout shift)', async ({ page }) => {
    await page.goto('./');
    // Measure after Geist has loaded, or the font swap itself reads as a shift.
    await page.evaluate(() => document.fonts.ready);
    const cta = page.getByRole('link', { name: 'See the work' });
    const before = await cta.boundingBox();
    for (const name of ['Engineer', 'Client', 'Recruiter']) {
      await page.getByRole('button', { name, exact: true }).click();
      expect(await cta.boundingBox()).toEqual(before);
    }
  });

  test('merge and split walk the status line', async ({ page, isMobile }) => {
    await page.goto('./');
    if (isMobile) await page.getByRole('button', { name: 'See the graph' }).click();
    const graph = page.getByRole('region', { name: /org_graph/ });
    const status = graph.getByRole('status');
    await expect(status).toHaveText('idle · 2 roots');

    await graph.getByRole('button', { name: 'merge(rota → nova)' }).click();
    await expect(status).toHaveText('MERGE · RUNNING (polling…)');
    await expect(status).toHaveText('MERGE · COMPLETED');
    await expect(graph.locator('path')).toHaveCount(7);

    await graph.getByRole('button', { name: 'split(rota)' }).click();
    await expect(status).toHaveText('SPLIT · COMPLETED');
    await expect(status).toHaveText('idle · 2 roots');
    await expect(graph.locator('path')).toHaveCount(6);
  });

  test('Download CV follows the language', async ({ page }) => {
    await page.goto('./?lang=pt');
    await expect(page.getByRole('link', { name: 'Baixar CV' })).toHaveAttribute(
      'href',
      /Lucas_Casarim_CV_PT\.pdf$/,
    );
    const response = await page.request.get(
      (await page.getByRole('link', { name: 'Baixar CV' }).getAttribute('href')) ?? '',
    );
    expect(response.status()).toBe(200);
  });
});

test.describe('reduced motion', () => {
  test.use({ reducedMotion: 'reduce' });

  test('no spotlight, no pulse ring, graph still completes', async ({ page, isMobile }) => {
    await page.goto('./');
    await expect(page.locator('.spotlight')).toBeHidden();
    const ring = await page
      .locator('.pulse-dot')
      .evaluate((el) => getComputedStyle(el, '::after').display);
    expect(ring).toBe('none');

    if (isMobile) await page.getByRole('button', { name: 'See the graph' }).click();
    const graph = page.getByRole('region', { name: /org_graph/ });
    await graph.getByRole('button', { name: 'merge(rota → nova)' }).click();
    await expect(graph.getByRole('status')).toHaveText('MERGE · COMPLETED');
  });
});
