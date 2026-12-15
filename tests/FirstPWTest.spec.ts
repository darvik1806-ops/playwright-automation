import {test,expect} from "@playwright/test";


test ("Open Myntra ", async ({page})=>{


  

   await  page.goto("/");


   let actualUrl= page.url();
   let expectedUrl= "https://testautomationpractice.blogspot.com/"
   
   console.log("Actual URL" + actualUrl);
   console.log("Expected URL" + expectedUrl);


   await expect(actualUrl).toBe(expectedUrl);
   console.log("URL Verified")

   await page.locator('#name').fill('Abhijeet');
await page.waitForTimeout(6000);

await page.locator('.form-group').getByPlaceholder('Enter EMail').fill('abhijeetk@test.com');
await page.waitForTimeout(6000);



await page.locator("//button[@name='start']").click();
await page.waitForTimeout(6000);

await page.getByRole('button',{name:'stop'}).click();
await page.waitForTimeout(6000);

await page.getByText('Simple Alert').click();
await page.waitForTimeout(6000); 



});