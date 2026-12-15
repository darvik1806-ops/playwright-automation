import {test, expect} from '@playwright/test';

test ('Browser Events Example', async({ page })=>  


{
await page.goto('about:balnk');
await page.waitForTimeout(5000);
const popPromice = page.waitForEvent('popup');


await page.evaluate(()=> {

    window.open('https://example.com','_blank');
});

await page.waitForTimeout(5000);

const popup= await popPromice;

await expect(popup).toHaveURL('https://example.com');

console.log('Popup open');




}










)