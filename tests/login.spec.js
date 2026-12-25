const {test, expect}= require('@playwright/test');

test.describe('login module',()=>{

test.beforeEach(async ({ page }) => {
    await page.goto('https://opensource-demo.orangehrmlive.com/');
});


test('Valid Login' async ({page}) =>{
    await page.getByPlaceholder('Username').fill('Admin');
    await page.getByPlaceholder('Password').fill('admin123');
    await page.getByRole('button',{name : 'Login'}).click();
    await expect(page).toHaveURL(/dashboard/i);
    await expect(page.getByRole('heading',{name : 'Dashboard'})).toBeVisible();
    await expect(page.locator('.oxd-userdropdown-img')).toBeVisible();
};
}