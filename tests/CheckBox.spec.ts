import {test,expect} from "@playwright/test";


test ("Open test application ", async ({page})=>{

   await  page.goto("/");
   await page.waitForTimeout(5000);

   await page.locator("//input [contains (@id, 'day')]").nth(0).click();
    await page.waitForTimeout(5000);


     const checkBoxList= page.locator("//input [contains (@id, 'day')]");
    await page.waitForTimeout(5000);


     const count= await checkBoxList.count();
    console.log("Total checkbox", + count);

    await checkBoxList.nth(1).click();
    await page.waitForTimeout(5000);

     await checkBoxList.nth(1).click();
    await page.waitForTimeout(5000);

    for  (let i=0; i < count; i++ )
    {
await checkBoxList.nth(i).click();

    }












   





});