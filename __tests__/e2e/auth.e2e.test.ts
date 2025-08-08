import { test, expect } from '@playwright/test';

test.describe('Authentication Tests', () => {
  test('User registration', async ({ page }) => {
    await page.goto('https://example.com/register');
    await page.fill('input[name="name"]', 'Test User');
    await page.fill('input[name="email"]', 'testuser@example.com');
    await page.fill('input[name="password"]', 'SecurePassword123!');
    await page.click('button[type="submit"]');
    await expect(page).toHaveURL('https://example.com/dashboard');
  });

  test('User login', async ({ page }) => {
    await page.goto('https://example.com/login');
    await page.fill('input[name="email"]', 'testuser@example.com');
    await page.fill('input[name="password"]', 'SecurePassword123!');
    await page.click('button[type="submit"]');
    await expect(page).toHaveURL('https://example.com/dashboard');
  });

  test('Admin login', async ({ page }) => {
    await page.goto('https://example.com/login');
    await page.fill('input[name="email"]', 'admin@example.com');
    await page.fill('input[name="password"]', 'AdminPassword123!');
    await page.click('button[type="submit"]');
    await expect(page).toHaveURL('https://example.com/admin-dashboard');
  });
});