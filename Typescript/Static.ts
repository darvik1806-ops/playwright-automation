class Static1 
{

company= "Cap";
static name="Abhi";

static add ()
{
let a=10;
let b= 20;
let c= a+b;
console.log(c);

}

}

let s1= new Static1 ();
console.log(s1.company);
console.log(Static1.name)
Static1.add();
