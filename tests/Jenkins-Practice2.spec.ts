import{test, expect} from '@playwright/test';


test("Jenkins Practice Test-4", async({page})=>{

    console.log("Starting Jenkins Practice Test-4");
    await page.goto("https://www.google.com/");
    const title=await page.title();
    console.log("Title of the page is: "+title);
    await expect(page).toHaveTitle("Google");
    console.log("Ending Jenkins Practice Test-4")
    

})

test("Jenkins Practice Test-5 @Dev", async({page})=>{

    console.log("Starting Jenkins Practice Test-5");
    await page.goto("https://www.google.com/");
    const title=await page.title();
    console.log("Title of the page is: "+title);
    await expect(page).toHaveTitle("Google");
    console.log("Ending Jenkins Practice Test-5")
    

})

test("Jenkins Practice Test-6", async({page})=>{

    console.log("Starting Jenkins Practice Test-6");
    await page.goto("https://www.google.com/");
    const title=await page.title();
    console.log("Title of the page is: "+title);
    await expect(page).toHaveTitle("Google");
    console.log("Ending Jenkins Practice Test-6")
    

})

