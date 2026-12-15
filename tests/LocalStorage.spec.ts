import {test,expect} from "@playwright/test";
import { compileFunction } from "node:vm";


test ("Open test application ", async ({page})=>{

   await  page.goto("https://the-internet.herokuapp.com/login");
   await page.waitForTimeout(5000);

   await page.evaluate(() => {



      localStorage.setItem('username', 'Abhi');
   })

   const fetchUsername = await page.evaluate(()=>{

   return localStorage.getItem('username');
 } ) ;

console.log(fetchUsername);



});