import {test,expect} from "@playwright/test";


test ("Open test application ", async ({page})=>{

   await  page.goto("https://the-internet.herokuapp.com/frames");
   await page.waitForTimeout(5000);

   await page.locator("//a[@href='/iframe']").click();
   await page.waitForTimeout(5000);


   const framBox= page.frameLocator('#mce_0_ifr');
   await framBox.locator('#tinymce').fill('Abhijeet')
await page.waitForTimeout(5000);


  





});