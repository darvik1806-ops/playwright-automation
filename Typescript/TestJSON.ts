import data from "./TestJSON.json";

console.log(data);

console.log(data.Username);

console.log(data.user.Username);

console.log(data.browsers[1]);


for (let testbrowsers of data.browsers)
{
    console.log(testbrowsers);
}