/*const {test, expect} = require('@playwright/test');

test("Multiple",async ({page}) =>{

    page.goto('https://www.demoblaze.com/index.html');



})*/

import { test, expect } from '@playwright/test';

test('Fill Nationality in OrangeHRM', async ({ page }) => {

  // 1️⃣ Open Login Page
  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

  // 2️⃣ Login
  await page.getByPlaceholder('Username').fill('Admin');
  await page.getByPlaceholder('Password').fill('admin123');
  await page.getByRole('button', { name: 'Login' }).click();

  // 3️⃣ Click My Info
  await page.getByRole('link', { name: 'My Info' }).click();

  // 4️⃣ Click Nationality Dropdown
  await page.locator('div.oxd-select-text').nth(0).click();

  // 5️⃣ Select Nationality (example: Indian)
  await page.getByRole('option', { name: 'Indian' }).click();

  // 6️⃣ Click Save
  await page.getByRole('button', { name: 'Save' }).click();

});