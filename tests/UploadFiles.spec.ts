import {test,expect} from "@playwright/test";


test ("Open test application ", async ({page})=>{

   await  page.goto("/");
   await page.waitForTimeout(5000);

await page.locator("//input[@id='singleFileInput']").setInputFiles('C:/Users/admin/Downloads/test.pdf')
await page.waitForTimeout(5000);


await page.locator("//input[@id='multipleFilesInput']").setInputFiles(['C:/Users/admin/Downloads/test3.pdf','C:/Users/admin/Downloads/test1.pdf']);
await page.waitForTimeout(5000);

});