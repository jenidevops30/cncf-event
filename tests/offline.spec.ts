import { test, expect } from '@playwright/test';

test.describe('Offline PWA Support', () => {
  test('reloads and works offline after Service Worker activation', async ({ context, page }) => {
    await page.goto('/#slide-15');
    await expect(page.getByRole('heading', { name: /Quick Knowledge Check/i })).toBeVisible();

    // Wait for service worker to be ready and controlling the page
    await page.evaluate(async () => {
      if ('serviceWorker' in navigator) {
        await navigator.serviceWorker.ready;
      }
    });
    await page.reload();
    await expect(page.getByRole('heading', { name: /Quick Knowledge Check/i })).toBeVisible();

    // Go offline and reload
    await context.setOffline(true);
    await page.reload();
    await expect(page.getByRole('heading', { name: /Quick Knowledge Check/i })).toBeVisible();

    // Open presenter notes offline
    await page.keyboard.press('n');
    await expect(page.getByText(/Presenter Notes · Slide 15/i)).toBeVisible();

    await context.setOffline(false);
  });
});
