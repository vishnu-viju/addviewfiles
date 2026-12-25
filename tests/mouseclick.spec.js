const {test, expect} = require('@playwright/test')

test('double', async ({page})=>{
 await  page.goto('https://testautomationpractice.blogspot.com/')
 await page.getByText('Copy Text').dblclick();
 await expect(page.locator('#field2')).toHaveValue('Hello World!');

})