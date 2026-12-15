import {test,expect} from "@playwright/test";


test ("Open test application ", async ({page})=>{

   await  page.goto("/");
   await page.waitForTimeout(5000);


   await page.locator("#country").selectOption("United States");
   await page.waitForTimeout(10000);

   await page.locator("#country").selectOption({label: 'Canada'});
   await page.waitForTimeout(10000);

    await page.locator("#country").selectOption({index: 6});
   await page.waitForTimeout(10000);




});