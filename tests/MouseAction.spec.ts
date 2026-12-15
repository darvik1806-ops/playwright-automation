import {test,expect} from "@playwright/test";


test ("Open test application ", async ({page})=>{

   await  page.goto("/");
   await page.waitForTimeout(5000);

await page.getByText('Point Me').hover();
  await page.waitForTimeout(5000);


  await page.getByText('Copy Text').dblclick();
  await page.waitForTimeout(5000);


 let abc=  await page.locator('#field2').inputValue();
 console.log(abc);
   await page.waitForTimeout(5000);


   await page.locator('#draggable').first().dragTo(page.locator('#droppable').first());
    await page.waitForTimeout(5000);
 


 


});