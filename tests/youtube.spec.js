import {expect, test } from '@playwright/test'

test('Youtube',async ({page})=>{

    await page.goto('https://www.youtube.com/watch?v=ePy0Xl-JpRg&list=PLUDwpEzHYYLsw33jpra65LIvX1nKWpp7-&index=3');

    await expect(page).toHaveTitle('Playwright with Javascript | How To Create and Run Tests | Part 3 - YouTube');
})
