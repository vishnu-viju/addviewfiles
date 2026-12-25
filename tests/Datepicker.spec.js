const{test,expect}=require('@playwright/test')

test('datepicker',async({page})=>{

    await page.goto('https://testautomationpractice.blogspot.com/');
    await page.fill('#datepicker','05/23/2026');
})