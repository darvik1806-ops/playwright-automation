import {test,expect} from "@playwright/test";
import { compileFunction } from "node:vm";


test ("Open test application ", async ({page})=>{

   await  page.goto("https://the-internet.herokuapp.com/login");
   await page.waitForTimeout(5000);

   await page.evaluate(() => {



      sessionStorage.setItem('username', 'Abhi');
   })

   const fetchUsername = await page.evaluate(()=>{

   return sessionStorage.getItem('username');
 } ) ;

console.log(fetchUsername);


});