import { test, expect } from '@playwright/test';

test.describe('Presentation & Slide Rendering', () => {
  test('loads welcome slide and navigates through all 18 slides without errors', async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (err) => errors.push(err.message));

    await page.goto('/');
    await expect(page.getByRole('heading', { name: /Getting Started with Docker & Containers/i })).toBeVisible();
    await expect(page.getByText('1 / 18')).toBeVisible();

    for (let i = 2; i <= 18; i++) {
      await page.getByRole('button', { name: /Next slide/i }).click();
      await expect(page.getByText(`${i} / 18`)).toBeVisible();
      await expect(page.locator('h1').first()).toBeVisible();
    }

    expect(errors).toEqual([]);
  });

  test('supports ArrowRight, ArrowLeft, Space, and Previous/Next buttons', async ({ page }) => {
    await page.goto('/#slide-1');
    await expect(page.getByText('1 / 18')).toBeVisible();

    await page.keyboard.press('ArrowRight');
    await expect(page.getByText('2 / 18')).toBeVisible();

    await page.keyboard.press('Space');
    await expect(page.getByText('3 / 18')).toBeVisible();

    await page.keyboard.press('ArrowLeft');
    await expect(page.getByText('2 / 18')).toBeVisible();

    await page.getByRole('button', { name: /Previous slide/i }).click();
    await expect(page.getByText('1 / 18')).toBeVisible();
  });
});
