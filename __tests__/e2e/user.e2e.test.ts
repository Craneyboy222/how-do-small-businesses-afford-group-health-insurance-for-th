import { test, expect } from '@playwright/test';

// Mock data for user
const userData = {
  name: 'Test User',
  email: 'testuser@example.com',
  password: 'SecurePassword123!'
};

test.describe('User Features Tests', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://example.com/login');
    await page.fill('input[name="email"]', userData.email);
    await page.fill('input[name="password"]', userData.password);
    await page.click('button[type="submit"]');
  });

  test('View health insurance plans', async ({ page }) => {
    await page.goto('https://example.com/insurance-plans');
    const plans = await page.locator('.plan').count();
    expect(plans).toBeGreaterThan(0);
  });

  test('Compare insurance plans', async ({ page }) => {
    await page.goto('https://example.com/compare-plans');
    await page.click('.compare-button');
    const comparisonResult = await page.locator('.comparison-result');
    expect(comparisonResult).toBeVisible();
  });
});