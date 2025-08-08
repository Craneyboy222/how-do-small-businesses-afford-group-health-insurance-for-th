import { test, expect } from '@playwright/test';

test.describe('Database End-to-End Tests', () => {
  test('User can register and view insurance plans', async ({ page }) => {
    await page.goto('https://example.com/register');
    await page.fill('#name', 'Alice');
    await page.fill('#email', 'alice@example.com');
    await page.fill('#password', 'securepassword');
    await page.click('#register');

    await expect(page).toHaveURL('https://example.com/dashboard');
    const plans = await page.locator('.insurance-plan');
    expect(await plans.count()).toBeGreaterThan(0);
  });
});