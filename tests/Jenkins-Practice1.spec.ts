import {test, expect} from '@playwright/test';

test("Jenkins Practice Test-1", async({page})=>{

    console.log("Starting Jenkins Practice Test-1");
    await page.goto("https://www.google.com/");
    const title=await page.title();
    console.log("Title of the page is: "+title);
    await expect(page).toHaveTitle("Google");
    console.log("Ending Jenkins Practice Test-1")
    

})


test("Jenkins Practice Test-2", async({page})=>{

    console.log("Starting Jenkins Practice Test-2");
    await page.goto("https://www.google.com/");
    const title=await page.title();
    console.log("Title of the page is: "+title);
    await expect(page).toHaveTitle("Google");
    console.log("Ending Jenkins Practice Test-2")
    

})

test("Jenkins Practice Test-3", async({page})=>{

    console.log("Starting Jenkins Practice Test-3");
    await page.goto("https://www.google.com/");
    const title=await page.title();
    console.log("Title of the page is: "+title);
    await expect(page).toHaveTitle("Google");
    console.log("Ending Jenkins Practice Test-3");
    

})

