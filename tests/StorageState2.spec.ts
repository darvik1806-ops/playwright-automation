import {test,expect} from "@playwright/test";
import { compileFunction } from "node:vm";


   test.use({

      storageState: 'auth.json'
   }


   )


test ("Open test application ", async ({page})=>{

   await  page.goto("https://the-internet.herokuapp.com/secure");
   await page.waitForTimeout(5000);


   await expect(page).toHaveURL('https://the-internet.herokuapp.com/secure')
   console.log("Authentication Verified")
   await page.waitForTimeout(5000);
   console.log('Storage state ran succesfully and automatically login');

});