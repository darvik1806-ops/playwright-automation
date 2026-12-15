import {test,expect} from "@playwright/test";



test ("PATCH  API Test ", async ({request})=>{



const response = await request.patch('https://jsonplaceholder.typicode.com/users/1',
{
data : {


"Mobile" : "1313111111"



}
    
}
);  

const responsebody= await response.json();

console.log(responsebody);
console.log(response.status());
expect(response.status()).toBe(200);
expect(responsebody.Mobile).toBe("1313111111");













}

)