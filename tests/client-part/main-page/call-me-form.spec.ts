import test, { expect } from '@playwright/test';
import { verify } from 'crypto';

const callMeFormData = {
  name: 'Тарас Бульба',
  phone: '+380123456789',
  phoneValidation: '+380 12 345 67 89'
};





test.describe('Call me form', () => {
  test('should fill and submit call me form', async ({ page }) => {

    const callMeButton = page.locator('[data-testid="header-call-me-open"]');
    const callMeModal = page.locator('[data-testid="call-modal"]');
    const callMeNameInput = page.locator('[data-testid="call-modal-name"]');
    const callMePhoneInput = page.locator('[data-testid="call-modal-phone"]');
    const callMeSubmitButton = page.locator('[data-testid="call-modal-submit"]');
    const callMeSuccess = page.locator('[data-testid="call-modal-success"]');

    await page.goto('/');

    await expect(callMeButton).toBeVisible();
    await callMeButton.click();
    await expect(callMeModal).toBeVisible();

    await expect(callMeNameInput).toBeVisible();
    await callMeNameInput.fill(callMeFormData.name);
    await expect(callMeNameInput).toHaveValue(callMeFormData.name);
    
    await expect(callMePhoneInput).toBeVisible();
    await callMePhoneInput.fill(callMeFormData.phone);
    await expect(callMePhoneInput).toHaveValue(callMeFormData.phoneValidation);

    await expect(callMeSubmitButton).toBeVisible();
    await callMeSubmitButton.click();

    await expect(callMeSuccess).toBeVisible();
  });
});