let employee={
    name:"miller",
    eid:135,
    address:"new york",
    sal :30000
}

let {sal,address,eid,name}=employee;

console.log(sal);
console.log(name);

let cricket ={
    bat:"mrf",
    ball:"carrom ball",
    pitch:"chepauk"
}
let {pitch,bat,ball} = cricket;
console.log(bat);
console.log(ball);

//shallow copy
//if any change to any one of them ,then it will affect both of them.

let arr=[10,20,30,40];
let copy=arr;//shallow copy

copy.push(50)
console.log(arr)
console.log(copy)


