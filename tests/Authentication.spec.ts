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


   await page.context().addCookies([
{

    name:'abhi',
    value: 'dark',
    url:'https://the-internet.herokuapp.com/'
}


   ])

const cookies= await page.context().cookies();
console.log("Reading cookies" , cookies);

const abhicookies= cookies.find(cookies=> cookies.name== 'abhi');
console.log("cookies name" , abhicookies?.name);
console.log("cookies value" , abhicookies?.value);

await page.context().clearCookies();
console.log("=============cookies cleared==============");

const cookies2= await page.context().cookies();
console.log("Reading cookies" , cookies2);


  







  





});