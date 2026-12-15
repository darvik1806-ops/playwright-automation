let name =new Set <any>();

name.add("abhi");
name.add("Rutu");
name.add("Darvik");

console.log(name);

let browser =new Set <any>(["a","b", "c","a"]);

console.log(browser);

console.log(browser.has("a"));
console.log(browser.has("q"));

browser.delete("a");
console.log(browser);

console.log(browser.size);

let browser2 =new Set <any>(["a","b", "c","a"]);

for (let browser of browser2)

    {


        console.log(browser);
    }

    browser2.clear();

        console.log(browser2);
        console.log(browser2.size);







