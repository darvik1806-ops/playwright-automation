import {test,expect} from "@playwright/test";



test ("GET API Test ", async ({request})=>{



const response = await request.get('https://jsonplaceholder.typicode.com/users/1');
const responsebody= await response.json();

console.log(responsebody);
console.log(response.status());
expect(response.status()).toBe(200);

console.log("Status Code:", response.status());
console.log("Status text:", response.statusText());
console.log("Status URL:", response.url());
console.log("Status Headers:", response.headers());
console.log("Status OK:", response.ok);

















}

)