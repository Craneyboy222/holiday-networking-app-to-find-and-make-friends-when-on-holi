import { test, expect } from '@playwright/test';

test.describe('User Authentication and Profile Creation', () => {
  test('should register a new user', async ({ page }) => {
    await page.goto('/signup');
    await page.fill('#username', 'testuser');
    await page.fill('#email', 'testuser@example.com');
    await page.fill('#password', 'Password123');
    await page.click('button[type="submit"]');
    await expect(page).toHaveURL('/home');
    await expect(page.locator('text=Welcome, testuser')).toBeVisible();
  });

  test('should log in an existing user', async ({ page }) => {
    await page.goto('/login');
    await page.fill('#username', 'testuser');
    await page.fill('#password', 'Password123');
    await page.click('button[type="submit"]');
    await expect(page).toHaveURL('/home');
    await expect(page.locator('text=Welcome, testuser')).toBeVisible();
  });

  test('should log out the user', async ({ page }) => {
    await page.goto('/home');
    await page.click('#logout');
    await expect(page).toHaveURL('/login');
  });
});