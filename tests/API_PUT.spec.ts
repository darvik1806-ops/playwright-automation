import {test,expect} from "@playwright/test";



test ("PUT API Test ", async ({request})=>{


    

const response = await request.put('https://jsonplaceholder.typicode.com/users/1',
{
data : {

"fisrtname" : "Abhi Updated",
"lastname" : "Khandagale 44",
"email" : "abhijeetk@gmail.com",
"Mobile" : "13131313ff"



}
    
}
);  

const responsebody= await response.json();

console.log(responsebody);
console.log(response.status());
expect(response.status()).toBe(200);
expect(responsebody.fisrtname).toBe("Abhi Updated");













}

)