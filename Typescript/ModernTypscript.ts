let employee=   {

name: "Abhi",
Id : 13,




}
console.log(employee.name);
console.log(employee.Id);


let {name,Id}=employee;
console.log(name);
console.log(Id);


let browsers= ["chrome","edge"];

let [b1,b2]=browsers;
console.log(b1);
console.log(b2);


let browserab=["chrome", "edge"];

let browserbc = [...browserab, "safar", "xyz"];
console.log(browserbc);

let abc= ["ab", "ad"];
let xyz=["pq","rs"];
let ttt= [...xyz, ...abc];
console.log(ttt);


let user= {
usernam : "abhi",
password : "1223"


};
let updateuser=
{
...user,
browser :"chrome"

};

console.log(updateuser);
