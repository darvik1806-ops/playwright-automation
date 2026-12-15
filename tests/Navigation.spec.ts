import {test,expect} from "@playwright/test";


test ("Open test application ", async ({page})=>{

   await  page.goto("/");
   await page.waitForTimeout(5000);

   await page.goto('p/playwrightpractice.html');
   await page.waitForTimeout(5000);
   
   await page.reload();
   await page.waitForTimeout(5000);

   await page.goBack();
   await page.waitForTimeout(5000);

   console.log(await page.title());
await page.waitForTimeout(5000);

   console.log(await page.url());
await page.waitForTimeout(5000);

   await page.goForward();
   await page.waitForTimeout(5000);

     console.log(await page.title());
await page.waitForTimeout(5000);

   console.log(await page.url());
await page.waitForTimeout(5000);



await page.locator("//button[@name='start']").click();
await page.waitForTimeout(6000);

await page.getByRole('button',{name:'stop'}).click();
await page.waitForTimeout(6000);

await page.getByText('Simple Alert').click({force: true});
await page.waitForTimeout(6000); 



await page.goBack();
   await page.waitForTimeout(5000);

   await page.locator('#name').fill('Abhijeet');
await page.waitForTimeout(6000);

await page.keyboard.press('Tab');
await page.waitForTimeout(6000);

await page.keyboard.type('abhijeetk@gmail.com');
await page.waitForTimeout(6000);
await page.keyboard.press('Enter');






});