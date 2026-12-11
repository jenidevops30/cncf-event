import { test, expect } from '@playwright/test';

test.describe('Interactive Features & Code Content', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/#slide-2');
    await page.evaluate(() => localStorage.clear());
    await page.reload();
  });

  test('audience poll syncs between ?poll=1 form and Slide 2 in same context', async ({ context, page }) => {
    await expect(page.getByText(/Total responses:\s*0/i)).toBeVisible();

    const pollPage = await context.newPage();
    await pollPage.goto('/?poll=1');
    await pollPage.getByRole('button', { name: /Brand New to Docker/i }).click();
    await pollPage.getByRole('button', { name: /Submit Response/i }).click();
    await expect(pollPage.getByText(/Response Recorded!/i)).toBeVisible();

    await expect(page.getByText(/Total responses:\s*1/i)).toBeVisible();
    await pollPage.close();
  });

  test('knowledge quiz on Slide 15 updates score and completes', async ({ page }) => {
    await page.goto('/#slide-15');
    await expect(page.getByText(/Question 1 of 5 · Score: 0\/5/i)).toBeVisible();

    await page.getByRole('button', { name: /To preserve the npm install layer cache/i }).click();
    await expect(page.getByText(/Question 1 of 5 · Score: 1\/5/i)).toBeVisible();
    await page.getByRole('button', { name: /Next Question/i }).click();
    await expect(page.getByText(/Question 2 of 5/i)).toBeVisible();
  });

  test('Docker commands and Dockerfiles render with copy button', async ({ page }) => {
    await page.goto('/#slide-8');
    await expect(page.getByText(/docker pull nginx:alpine/i)).toBeVisible();
    await expect(page.getByRole('button', { name: /Copy/i })).toBeVisible();

    await page.goto('/#slide-11');
    await expect(page.getByText(/FROM node:22 AS builder/i).first()).toBeVisible();
  });
});
