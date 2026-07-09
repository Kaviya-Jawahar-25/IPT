import {test,expect} from '@playwright/test';
test("Launch Amazon", async({page})=>{

    await page.goto("https://www.amazon.in");
    // Get the page title

     const amazontitle = await page.title();
    console.log(`Page Title:${amazontitle}`);

    const url = page.url();
    console.log(`Current Page URL: ${url}`);

    //Verify the title
    await expect(page).toHaveTitle("Online Shopping site in India: Shop Online for Mobiles, Books, Watches, Shoes and More - Amazon.in");
}
)