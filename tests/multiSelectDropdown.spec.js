const {test, expect}=require('@playwright/test')


test ("multidropdown",async({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/")
    //await page.locator('#colors').selectOption('red')
    await page.selectOption('#colors',['Red', 'Blue'])
    await expect

})