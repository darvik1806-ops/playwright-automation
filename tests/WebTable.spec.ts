import {test,expect} from "@playwright/test";


test ("Open test application ", async ({page})=>{

   await  page.goto("/");
   await page.waitForTimeout(5000);


   const rows= page.locator("//table[@name= 'BookTable']/tbody/tr")
   console.log(await rows.count());


    const subject= await page.locator("//table[@name= 'BookTable']/tbody/tr[1]/th[3]")
   console.log(await subject.textContent());


// date picker

await page.locator("//input[@id='datepicker']").fill('2026-11-07');
await page.waitForTimeout(5000);


// alert handling

page.once('dialog',async dialog =>  {

console.log(dialog.message());

await dialog.accept();


});
await page.waitForTimeout(5000);
await page.locator('#confirmBtn').click();
await page.waitForTimeout(5000);


page.once('dialog',async dialog =>  {

console.log(dialog.message());

await dialog.dismiss();


});
await page.waitForTimeout(5000);
await page.locator('#confirmBtn').click();
await page.waitForTimeout(5000);





});