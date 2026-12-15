function ab (){
console.log("Abhijeet");

}


ab();

function ac(name:string)
{
console.log("Abhijeet" +  name)


}

ac("Darvik");

function c(name:string):string
{
console.log("Abhijeet" +  name)
    return name;



}

c("rutu");

let abc = ab();

abc;

let d= c("Abhi");


console.log(abc);
console.log(d);

let add= function(a:number, b:number): number 
{


    return a+b;

}
console.log(add(3,4));

let subtract=function sub (a:number,b:number) : number {


    return a-b;
}
console.log(subtract(3,4));


let multiply =(a:number, b:number):number => {



    return a * b;
}
console.log(multiply(3,5));

let abhi=(a:number,b:number):number => a*b;

console.log(abhi(3,5));

let square= (a:number):number => a*a;
console.log(square(50));

let gettime= ():string => new Date().toISOString();
console.log(gettime());

const numbers : number[]= [1,3,4,5,7,6];
const events = numbers.filter(n=> n%2 === 0);
console.log(events);
const double =numbers.map(n=> n*2);
console.log(double);


