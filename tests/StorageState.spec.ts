import {test,expect} from "@playwright/test";
import { compileFunction } from "node:vm";


test ("Open test application ", async ({page})=>{

   await  page.goto("https://the-internet.herokuapp.com/login");
   await page.waitForTimeout(5000);

  
   await page.locator("#username").fill('tomsmith');
   await page.waitForTimeout(5000);

   await page.locator("#password").fill('SuperSecretPassword!');
   await page.waitForTimeout(5000);


   await page.locator("//button[@type= 'submit']").click();
   await page.waitForTimeout(5000);


   await expect(page).toHaveURL('https://the-internet.herokuapp.com/secure')
   console.log("Authentication Verified")
   await page.waitForTimeout(5000);

   await page.context().storageState(
{
path: 'auth.json'
}


   );

});