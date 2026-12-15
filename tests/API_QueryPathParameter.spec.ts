import {test,expect} from "@playwright/test";



test ("GET API Test ", async ({request})=>{
const userId= 1;


const response = await request.get('https://jsonplaceholder.typicode.com/users/ + userId');
const responsebody= await response.json();
console.log(responsebody);
expect(response.status()).toBe(200);

console.log("==========================================================")

const response2 = await request.get('https://jsonplaceholder.typicode.com/users/${userId}');
const responsebody2= await response.json();
console.log(responsebody2);
expect(response2.status()).toBe(200);



















}

)