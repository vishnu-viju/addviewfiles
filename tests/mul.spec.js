 const { test, expect } = require('@playwright/test');

    test('mul', async ({ page }) => {

    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login' );

    await expect(page).toHaveTitle('OrangeHRM');


    
    const pages=await page.locator("//a[normalize-space()='OrangeHRM, Inc']").click()
    await page.waitForTimeout(5000)
     await expect(page).toHaveTitle('OrangeHRM')

});