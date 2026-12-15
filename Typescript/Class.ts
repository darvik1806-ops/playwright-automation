class employee {

     name="abhi";
    public role="tester";
    private city= "pune";
    protected company= "CAp"

    aMethod ()
    {
console.log(this.name);
console.log(this.role);
console.log(this.city);
console.log(this.company);


    }
    
  bMethod ()
    {
console.log(this.name);
console.log(this.role);
console.log(this.city);

    }
    



}

let emp1= new employee;
emp1.aMethod();
emp1.bMethod();
