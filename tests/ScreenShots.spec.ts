import {test, expect} from '@playwright/test';

test ('Browser Screen shot ', async({ page })=>  


{


await page.goto('https://example.com')
await page.screenshot(

    {

        path: 'example.png',
        fullPage: true
    }
)
console.log('screenshot capture')
}










)