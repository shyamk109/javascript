let student=
{
    sname:"rohit",
    sid:10,
    isPlayer:true,
    skills:['html','css','js'],
    address:{
        city:"chennai",
        pincode:123456
    },
    work: ()=>{
        console.log("eat sleep repeat");
    }
}
student.work();

//how to access

console.log(student);
console.log(student.sname);
console.log(student.address.pincode);

//how to modify
student.sid=25;
console.log(student.sid);

//how to add

student.phno=987654321;
console.log(student);

//how to delete

delete student.isPlayer;
console.log(student);

//object methods

let employee ={
    sname:"miller",
    sal:1234,
    sid:123
}

//1.object.keys()
//this method is used to return all the keys in one array.

console.log(Object.keys(employee));
//console.log(Object.keys(student));

//2.object.values()        
//this is used to return all the values in one array.

console.log(Object.values(employee));

//3.object.entries()
//it will return one array inside that all key value pairs will be stored in each seperate array.

console.log(Object.entries(employee));

//4.object.freeze()
//it is used to make any object frozen,we cant add/modify/delete any element from the object.

console.log(employee);
Object.freeze(employee);
employee.sal=1000;
delete employee.sal;
employee.location="chennai";

console.log(employee);

//object.isFrozen()
//it wiil return true if the object is frozen else it will return false.

console.log(Object.isFrozen(employee))//true
console.log(Object.isFrozen(student))//false

//object.seal()
//it is similar to object.freeze() method here we cant add or delete any properties but we can modify the property.

let player = {
    name:"jadeja",
    age:31
}

console.log(player);
console.log("after seal");

Object.seal(player);

player.teamname ="csk";
delete player.name;
player.age=36;
console.log(player);

console.log(Object.isSealed(player));
console.log(Object.isSealed(student));
console.log(Object.isSealed(employee));


//object.assign()
//it is used to combine two or more than two objects and it will return one new object.
let obj1 = {
    name:"pen",
    price :50
}

let obj2 = {
    color:"black",
    brand:"camlin"
}

let obj3=Object.assign({},obj1,obj2);
console.log(obj3);
console.log(obj1);
console.log(obj2);

//hasOwnProperty
//it is used to know the givenn property is present or not.
//if it is present it will return true else false.
console.log(player.hasOwnProperty("name"));

console.log(student.skills[2]);
student.work();

































