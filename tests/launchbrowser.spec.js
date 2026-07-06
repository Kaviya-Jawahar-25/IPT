import {test} from '@playwright/test';
test('Launch a URL',async({page})=>{
    await page.goto("https://www.geeksforgeeks.org/")
})
