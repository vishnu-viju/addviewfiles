const{test,expect}= require('@playwright/test');

test.skip('Simple Alert',async({page})=>{
  await page.goto('https://testautomationpractice.blogspot.com/');

  page.on('dialog',async dialog=>{
    expect(dialog.type()).toContain('alert');
    expect(dialog.message()).toContain('I am an alert box!');
    await dialog.accept();
  });
    await page.getByText ('Simple Alert').click();
    await page.waitForTimeout(10000);
    

}); 

test.skip('Confirmation Alert', async ({page})=>{
  await page.goto('https://testautomationpractice.blogspot.com/');
    page.on('dialog',async dialog=>{
    expect(dialog.type()).toContain('confirm')
    expect(dialog.message()).toContain('Press a button!')
    await dialog.accept(); 
});
    await page.getByText ('Confirmation Alert').click();
    await page.waitForTimeout(10000);
});

test ('prompt alert', async({page})=>{
      await page.goto('https://testautomationpractice.blogspot.com/');
    page.on('dialog',async dialog=>{
    expect(dialog.type()).toContain('prompt');
    expect(dialog.message()).toContain('Please enter your name:')
    expect(dialog.defaultValue()).toContain('Harry Potter')
    await dialog.accept('Viju');
});
    await page.getByText ('Prompt Alert').click();
    await expect(page.getByText('Hello Viju! How are you today?')).toBeVisible();

    await page.waitForTimeout(3000);

});