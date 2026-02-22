import test, { expect } from "@playwright/test";

// Функція для отримання завтрашньої дати у форматі YYYY-MM-DD
function getTomorrowDate(): string {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  return tomorrow.toISOString().split('T')[0];
}

test.describe('Delivery lead form', () => {
  test('should fill and submit delivery lead form', async ({ page }) => {
    const deliveryLeadForm = page.locator('[data-testid="delivery-lead-form"]');
    const deliveryLeadModalNameInput = page.locator('[data-testid="delivery-lead-name"]');
    const deliveryLeadModalPhoneInput = page.locator('[data-testid="delivery-lead-phone"]');
    const deliveryLeadModalCityInput = page.locator('[data-testid="delivery-lead-city"]');
    const deliveryLeadModalStreetInput = page.locator('[data-testid="delivery-lead-street"]');
    const deliveryLeadModalHouseInput = page.locator('[data-testid="delivery-lead-house"]');
    const deliveryLeadModalDateInput = page.locator('[data-testid="delivery-lead-date"]');
    const deliveryLeadModalTimeSelect = page.locator('[data-testid="delivery-lead-time"]');
    const deliveryLeadModalSubmitButton = page.locator('[data-testid="delivery-lead-submit"]');
    const deliveryLeadModalSuccess = page.locator('[data-testid="delivery-lead-success-modal"]');
        

    const deliveryLeadFormData = {
        name: 'Тарас Бульба',
        phone: '+380123456789',
        phoneValidation: '+380 12 345 67 89',
        city: 'Івано-Франківськ',
        street: 'Хіміків 1',
        house: '12',
        date: getTomorrowDate(),
        time: '12:00'
    };

    await page.goto('/');
    await expect(deliveryLeadForm).toBeVisible();
    await deliveryLeadForm.scrollIntoViewIfNeeded();

    await expect(deliveryLeadModalNameInput).toBeVisible();
    await deliveryLeadModalNameInput.fill(deliveryLeadFormData.name);
    await expect(deliveryLeadModalNameInput).toHaveValue(deliveryLeadFormData.name);
    
    
    await expect(deliveryLeadModalPhoneInput).toBeVisible();
    await deliveryLeadModalPhoneInput.fill(deliveryLeadFormData.phone);
    await expect(deliveryLeadModalPhoneInput).toHaveValue(deliveryLeadFormData.phoneValidation);

    await expect(deliveryLeadModalCityInput).toBeVisible();
    await deliveryLeadModalCityInput.fill(deliveryLeadFormData.city);
    await expect(deliveryLeadModalCityInput).toHaveValue(deliveryLeadFormData.city);

    await expect(deliveryLeadModalStreetInput).toBeVisible();
    await deliveryLeadModalStreetInput.fill(deliveryLeadFormData.street);
    await expect(deliveryLeadModalStreetInput).toHaveValue(deliveryLeadFormData.street  );

    await expect(deliveryLeadModalHouseInput).toBeVisible();
    await deliveryLeadModalHouseInput.fill(deliveryLeadFormData.house);
    await expect(deliveryLeadModalHouseInput).toHaveValue(deliveryLeadFormData.house);

    await expect(deliveryLeadModalDateInput).toBeVisible();
    await deliveryLeadModalDateInput.fill(deliveryLeadFormData.date);
    await expect(deliveryLeadModalDateInput).toHaveValue(deliveryLeadFormData.date);

    await expect(deliveryLeadModalTimeSelect).toBeVisible();
    await deliveryLeadModalTimeSelect.selectOption({ label: deliveryLeadFormData.time });
    await expect(deliveryLeadModalTimeSelect).toHaveValue(deliveryLeadFormData.time);

    await expect(deliveryLeadModalSubmitButton).toBeVisible();
    await deliveryLeadModalSubmitButton.click();
    await expect(deliveryLeadModalSuccess).toBeVisible();
  });
});