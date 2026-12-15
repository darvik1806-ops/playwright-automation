import {test,expect} from "@playwright/test";
import { compileFunction } from "node:vm";


test ("Open test application ", async ({page})=>{

   await  page.goto("https://the-internet.herokuapp.com/dynamic_controls");
   await page.waitForTimeout(5000);


   await page.getByRole('button',{name:'Remove'}).click();

   await page.getByRole('button',{name:'add'}).click();

   await expect(page.locator('#checkbox')).toBeVisible();

   console.log('auto wait is done');


await  page.goto("https://the-internet.herokuapp.com/dynamic_loading/1");
   await page.getByRole('button',{name:'Start'}).click();

   await page.locator('#finish').waitFor(

{

   state: 'visible',
   timeout:100000
}

   );

   await expect(page.locator('#finish')).toHaveText('Hello World');
   console.log('Hellow worrld is visible');







   

  







  





});