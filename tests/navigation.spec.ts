import { test, expect } from '@playwright/test';

test.describe('URL Hash Navigation', () => {
  test('loads specific slides via hash and preserves on reload', async ({ page }) => {
    await page.goto('/#slide-10');
    await expect(page.getByText('10 / 18')).toBeVisible();
    await expect(page.getByRole('heading', { name: /Single-Stage Dockerfile/i })).toBeVisible();

    await page.reload();
    await expect(page.getByText('10 / 18')).toBeVisible();
    await expect(page).toHaveURL(/#slide-10$/);
  });

  test('loads slide 18 and falls back to slide 1 for invalid/empty hashes', async ({ page }) => {
    await page.goto('/#slide-18');
    await expect(page.getByText('18 / 18')).toBeVisible();

    await page.goto('/#slide-999');
    await expect(page.getByText('1 / 18')).toBeVisible();

    await page.goto('/#invalid');
    await expect(page.getByText('1 / 18')).toBeVisible();
  });

  test('supports browser Back and Forward navigation', async ({ page }) => {
    await page.goto('/#slide-1');
    await expect(page.getByText('1 / 18')).toBeVisible();
    await page.keyboard.press('ArrowRight');
    await expect(page).toHaveURL(/#slide-2$/);

    await page.keyboard.press('ArrowRight');
    await expect(page).toHaveURL(/#slide-3$/);

    await page.goBack();
    await expect(page).toHaveURL(/#slide-2$/);
    await expect(page.getByText('2 / 18')).toBeVisible();

    await page.goForward();
    await expect(page).toHaveURL(/#slide-3$/);
    await expect(page.getByText('3 / 18')).toBeVisible();
  });

  test('preserves ?poll=1 route', async ({ page }) => {
    await page.goto('/?poll=1');
    await expect(page.getByRole('heading', { name: /Where are you on your Docker journey\?/i })).toBeVisible();
    await expect(page.getByRole('button', { name: /Submit Response/i })).toBeDisabled();
  });
});
