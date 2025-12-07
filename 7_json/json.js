//json -  Java Script Object Notation.

//json is light-weighted data-interchange format that is easy for  humans to read and write  , and easy for machines to parse and generate.


//1.JSON.stringify()
//it is  used to  convert any javascript object into json.typeof json is string.

let student ={
    name:"a",
    age:10
}

console.log(student);
let jsondata=JSON.stringify(student);

console.log(typeof student);

console.log(jsondata);
console.log(typeof jsondata);

//2.JSON.parse()
//  --it is used to convert any json data into javascript object.

let student2=JSON.parse(jsondata);
console.log(typeof student2);

let name=prompt("enter your name");
let age=prompt("enter your age");

alert(name);
alert(age);

let first_number=parseInt(prompt("enter number 1"));
let second_number=parseInt(prompt("enter number 2"));
let sum=first_number+second_number;
alert(sum);

console.log(parseInt("abc20"));//NaN
console.log(parseInt("20abc20"));//20
console.log(parseInt("20abc"));//20
console.log(parseInt("20"));//20

console.log(20=="20");//true

console.log(20 === "20");//false

console.log(10 != "10");//false
console.log(10 !== "10");//true










