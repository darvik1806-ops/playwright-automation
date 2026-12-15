import {test,expect} from "@playwright/test";



test ("POST API Test ", async ({request})=>{



const response = await request.post('https://jsonplaceholder.typicode.com/users',
{
data : {

"fisrtname" : "Abhi",
"lastname" : "Khandagale",
"email" : "abhijeetk@gmail.com",
"Mobile" : "13131313"



}
    
}
);

const responsebody= await response.json();

console.log(responsebody);
console.log(response.status());
expect(response.status()).toBe(201);













}

)