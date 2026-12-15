

try{
throw new Error("Something went wrong");
} catch (error){

    console.log("exception Handled");
}

function divide (a:number, b: number)
{


    if (b==0){
        throw new Error("Cannot divide by 0");
    }
    return a/b;
}
try {

    let result= divide(10,0);
    console.log(result);
} catch (error)
{

    console.log("Exception handled")
}


try {
throw new Error("Something went wrong")
}
finally{
    console.log("Finally will execute")
}