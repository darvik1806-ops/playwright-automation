class employee {

    name="abhi";
    role="tester"

    aMethod ()
    {
console.log(this.name);
console.log(this.role);
let city= "Mumbai";
console.log(city);


    }
    



}

let emp1= new employee;
emp1.aMethod();
