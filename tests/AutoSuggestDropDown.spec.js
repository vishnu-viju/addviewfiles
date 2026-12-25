const {test,expect}=require('@playwright/test')

test('AutoSuggestDropDown', async ({page}) => {
 await page.goto('https://www.redbus.in/');

 // Wait for page load
  //await page.waitForLoadState('domcontentloaded');

    // Click From field first
 // await page.locator('#src').click();

    // Type source city
 // await page.locator('#src').fill('Trichy');

    // Select suggestion
//  await page.locator('text=Trichy').first().click();

    // Destination
 // await page.locator('#dest').click();

 // await page.locator('#dest').fill('Chennai');

    // Select suggestion
 // await page.locator('text=Chennai').first().click();

    // Click Search
 // await page.locator('#search_button').click();


  //await page.goto("https://www.redbus.in/?gad_source=1&gad_campaignid=22479772058&gclid=CjwKCAjwn4vQBhBsEiwAq3hhN5uGAwPvgNEDiKmjF1mDUFgkb6NOfvu2PmrSYNbAbsBYtxz35_qTlBoCOtcQAvD_BwE")
 // await page.getByPlaceholder("From").fill('Trichy')
 // await page.locator('text=Trichy').first().click();
 // await page.getByPlaceholder("To").fill('Chennai')
 // await page.locator('text=Chennai').first().click();
  //await page.getByRole('button',{name : "Search Buses"}).click()
    //await page.waitForTimeout(10000)
    
  await page.locator('div').filter({ hasText: /^From$/ }).nth(1).click();
  await page.getByRole('combobox', { name: 'From' }).fill('Trichy');
  await page.getByRole('heading', { name: 'Trichy', exact: true }).click();
  await page.getByRole('combobox', { name: 'To' }).click();
  await page.getByRole('heading', { name: 'Chennai' }).click();
  await page.locator('div').filter({ hasText: /^To$/ }).first().click();
  await page.getByRole('heading', { name: 'Chennai' }).click();
  await page.getByRole('button', { name: 'Search buses' }).click();
});



await page.getByPlaceholder('Username').fill(Admin);
await page.getByPlaceholder('Password').fill(admin123);
await page.getByRole('button',{name:'Login'}).click();