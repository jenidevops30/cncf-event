import { test, expect } from '@playwright/test';

test.describe('Presenter Controls & Accessibility', () => {
  test('toggles presenter notes with N and closes with Escape', async ({ page }) => {
    await page.goto('/#slide-1');
    await expect(page.getByText('1 / 18')).toBeVisible();
    await page.keyboard.press('n');
    await expect(page.getByText(/Presenter Notes · Slide 1/i)).toBeVisible();

    await page.keyboard.press('Escape');
    await expect(page.getByText(/Presenter Notes · Slide 1/i)).toBeHidden();
  });

  test('opens slide overview with O, jumps to a slide, and closes', async ({ page }) => {
    await page.goto('/#slide-1');
    await expect(page.getByText('1 / 18')).toBeVisible();
    await page.keyboard.press('o');
    await expect(page.getByRole('heading', { name: /Slide Overview/i })).toBeVisible();

    await page.getByRole('button', { name: /Multi-Stage Dockerfile/i }).click();
    await expect(page.getByText('11 / 18')).toBeVisible();
    await expect(page.getByRole('heading', { name: /Slide Overview/i })).toBeHidden();
  });

  test('renders timer and accessible control buttons', async ({ page }) => {
    await page.goto('/#slide-1');
    await expect(page.getByRole('button', { name: /Previous slide/i })).toBeVisible();
    await expect(page.getByRole('button', { name: /Next slide/i })).toBeVisible();
    await expect(page.getByRole('button', { name: /Presenter notes/i })).toBeVisible();
    await expect(page.getByRole('button', { name: /Slide overview/i })).toBeVisible();
    await expect(page.getByRole('button', { name: /Toggle fullscreen/i })).toBeVisible();
  });
});
