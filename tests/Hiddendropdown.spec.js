const { test, expect } = require('@playwright/test');

test('Hiddendropdown', async ({ page }) => {

    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

    await page.getByPlaceholder('Username').fill('Admin');

    await page.getByPlaceholder('Password').fill('admin123');

    await page.getByRole('button', { name: 'Login' }).click();

    await expect(page).toHaveURL(/dashboard/);
    await page.getByText('PIM').click();
    await page.locator("//label[text()='Job Title']/following::div[contains(@class,'oxd-select-text')][1]").click();
    await page.getByRole('option',{name: 'QA Engineer'}).click();
    

});