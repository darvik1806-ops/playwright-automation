import {test,expect} from "@playwright/test";


test ("Open test application ", async ({page})=>{

   await  page.goto("https://the-internet.herokuapp.com/windows");
   await page.waitForTimeout(5000);


const newPagePromice =page.waitForEvent('popup');
   await page.locator("//a [@href= '/windows/new']").click();
   await page.waitForTimeout(8000);

   const newPage= await newPagePromice;
   console.log('parent page', await page.title());
   console.log('child  page', await newPage.title());
   await page.waitForTimeout(8000);







  





});