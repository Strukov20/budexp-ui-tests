import test, { expect } from '@playwright/test';

test.describe('Call me form', () => {
  test('should fill and submit call me form', async ({ page }) => {
    await page.goto('/');

    await expect(page.getByTestId('header-call-me-open')).toBeVisible();
    await page.getByTestId('header-call-me-open').click();
    await expect(page.getByTestId('call-modal')).toBeVisible();

    await expect(page.getByTestId('call-modal-name')).toBeVisible();
    await page.getByTestId('call-modal-name').fill('Тарас Бульба');
    await expect(page.getByTestId('call-modal-name')).toHaveValue('Тарас Бульба');
    
    await expect(page.getByTestId('call-modal-phone')).toBeVisible();
    await page.getByTestId('call-modal-phone').fill('+380123456789');
    await expect(page.getByTestId('call-modal-phone')).toHaveValue('+380 12 345 67 89');

    await expect(page.getByTestId('call-modal-submit')).toBeVisible();
    await page.getByTestId('call-modal-submit').click();

    await expect(page.getByTestId('call-modal-success-toast')).toBeVisible();
  });
});