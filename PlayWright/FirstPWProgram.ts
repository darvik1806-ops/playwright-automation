import { chromium } from "playwright";

async function openBrowser (){

 const browser= await chromium.launch({

    headless : false



 })

   const context1= await browser.newContext();
 const page=await context1.newPage();

 await  page.goto("https://www.myntra.com/men-tshirts");
 console.log("Application launched");
await browser.close();

}

openBrowser();