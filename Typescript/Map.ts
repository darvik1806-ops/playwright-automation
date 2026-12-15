let browsers= new Map ();

browsers.set ("B1", "Chrome");
browsers.set ("B2", "edge");
browsers.set ("B3","Firefox");
console.log(browsers);


let emp= new Map<any,any> ();

emp.set("name1","Abhi");
emp.set("name2","Rutu");
emp.set("name3","Davu");
console.log(emp);

console.log(browsers.get("B1"));
console.log(browsers.has("B1"));
console.log(browsers.size);

emp.set("name2","Rutuja");
console.log(emp.get("name2"));
console.log(emp);



emp.delete("name1");
console.log(emp);


let food=   new Map<String, String>([
["Food1","Rice"],
["Food2","Papad"],
["Foo3","lonche"]
])

console.log(food);

for(let[key,value] of food)
{

    console.log(key, value);
}


for(let key of food)
{

    console.log(key);
}

for(let key of food.keys())
{

    console.log(key);
}

browsers.forEach((value,key) =>
{
console.log(key);
console.log(value);


})

browsers.clear();
console.log(browsers);

console.log(browsers.size);











