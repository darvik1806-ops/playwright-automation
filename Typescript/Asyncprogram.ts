let promise = new Promise((resolve ) =>
{
setTimeout(() => 
{



    resolve("Data Received");
},2000);
});

console.log(promise);

async function  getData()

{


    return "Data Recevied";
}

console.log(getData());

function getData2() : Promise<string> 
{
return new Promise ((resolve) => {


    setTimeout(() =>
    {
        resolve("Data Received");

    },2000);
})


}

async function test ()
{
console.log("Start");
let result= await getData2();
console.log(result);
console.log("End");


}

test();



