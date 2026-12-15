import {test, expect} from '@playwright/test';

test ('Browser permission Example', async({ context, page })=>  

{

await context.grantPermissions(['geolocation']);

await context.setGeolocation(
{

latitude: 18.5206,
longitude: 73.8566


})
await page.goto('https://example.com');
console.log('Geolocation permsission granted');



}









)