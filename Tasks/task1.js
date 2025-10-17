console.log("Hello,JavaScript!");

let name="Task2";
var age=25;
const city="kovai";

console.log("name:",name);
console.log("age:",age);
console.log("city:",city);

console.log(typeof(name));
console.log(typeof(age));
console.log(typeof(city));

let user={
    name:"Kevin",
    age:25,
    city:"New York"

};
console.log(user);

let color=["red","blue","yellow","green"];
console.log(color);

console.log((100).toString());
console.log(parseInt("100"));


let age_1=18;
let canvote=age_1>=21;
console.log(canvote);

let car=null;
let bike;
console.log(typeof(bike));
console.log(typeof(car));

let unique=Symbol("id");
let uniqueId=Symbol("id");
if(unique==uniqueId)
{
    console.log("true");
}

let big=BigInt(1234567890);
console.log(big);


let num=25;
if(num%2==0){
    console.log("Even") ;
}
else{
    console.log("odd");
}


let celsius=25;
let fahrenheit=(celsius *9/5)+32;
console.log("fahrenheit:",fahrenheit);