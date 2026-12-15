class MethoOverLoading1 
{
a() : void;
a(testData : number): void;

a(testData?:number)
{


    console.log("a method")
}


}
let obj= new MethoOverLoading1();
obj.a();
obj.a(500);

class MethodOverRiding1

{
open()
{

    console.log("Opening browser")
}
}
class Chrome extends MethodOverRiding1
{
open ()
{

    console.log("Opening Chrome")
}
}


let abc=new Chrome();
abc.open();