import { expect, test } from '@playwright/test';

test('week products block is visible', async ({ page }) => {
  const week = page.getByTestId('week-products');

  await page.goto('/');

  await expect(week).toBeVisible();
  await expect(week.getByTestId(/product-card/).first()).toBeVisible();

});
