import { test, expect } from '@playwright/test';

test.describe('User Flow', () => {
  test('should create, retrieve, update, and delete a user', async ({ page }) => {
    await page.goto('/');
    await page.click('text=Sign Up');
    await page.fill('input[name="username"]', 'testuser');
    await page.fill('input[name="email"]', 'test@example.com');
    await page.fill('input[name="password"]', 'password123');
    await page.click('text=Submit');

    await expect(page.locator('text=Profile')).toBeVisible();
    await page.click('text=Profile');
    await expect(page.locator('text=testuser')).toBeVisible();

    await page.fill('input[name="bio"]', 'Updated bio');
    await page.click('text=Save');
    await expect(page.locator('text=Updated bio')).toBeVisible();

    await page.click('text=Delete Account');
    await expect(page.locator('text=Sign Up')).toBeVisible();
  });
});