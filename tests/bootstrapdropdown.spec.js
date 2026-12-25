const {test,expect}=require('@playwright/test')

test ("bootstrap",async({page})=>{ 

    await page.goto('https://davidstutz.github.io/bootstrap-multiselect/')

    await page.locator("button.multiselect").click()

})
