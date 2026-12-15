import { expect, test } from '@playwright/test';

test('Enter contact details and start the timer', async ({ page }) => {
  await page.goto('/');

  await page.locator('#name').fill('Abhi Kumar');
  await page.locator('#email').fill('abhi.kumar@example.com');
  await page.locator('#phone').fill('9876543210');
  await page.locator('#textarea').fill('123 Demo Street, Bengaluru');

  await page.getByRole('button', { name: 'START' }).click();

  await expect(page.getByRole('button', { name: 'STOP' })).toBeVisible();
});
