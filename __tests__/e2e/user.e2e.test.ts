import { test, expect } from '@playwright/test';

// Tests for User Profile and Features

test.describe('User Profile Management', () => {
  test('retrieve and update user profile', async ({ page }) => {
    await page.goto('/login');
    await page.fill('#username', 'testuser');
    await page.fill('#password', 'Password123');
    await page.click('button[type="submit"]');
    await page.goto('/profile');
    await expect(page.locator('#bio')).toContainText('This is a test bio');
    await page.fill('#bio', 'Updated bio');
    await page.click('button#save');
    await expect(page.locator('#bio')).toContainText('Updated bio');
  });

  test('find friends based on location', async ({ page }) => {
    await page.goto('/home');
    await page.click('#find-friends');
    await expect(page.locator('.friend-card')).toHaveCount(5);
  });

  test('send and receive messages', async ({ page }) => {
    await page.goto('/messages');
    await page.fill('#message-input', 'Hello, how are you?');
    await page.click('button#send-message');
    await expect(page.locator('.message-text')).toContainText('Hello, how are you?');
  });
});