//1.how to create function
function add(){
    console.log(3+7);
    
}
add();

//function with parameter
function sub(a,b){
    console.log(a-b);  
}
sub(100,50);

//function with return statement.
function multiply(a,b)
{
    return a*b;
}
let res=multiply(2,10);
console.log(res);

//2.anonymous function.
//function with Expression.
let display=function()
{
    console.log('i am display function');
    
}
console.log(display);

//swap two numbers without using third variable.
let swap=function(a,b)
{
    console.log('before swapping');
    console.log(a,b);
    console.log('after swapping');
    // a=a+b;
    // b=a-b;
    // a=a-b;
    a=a+b-(b=a);
    console.log(a,b); 
}
swap(10,20);

// count digit of number
let number1=function(a)
{
    let ans=0;
    while(a!=0)
    {
        a=Math.floor(a/10);
        ans++;
    }  
    console.log(ans);   
}
number1(123);

//4.Arrow function

let wish =(name)=>{
    console.log('good afternoon',name);
}
wish('shyam');

let reverse=(a)=>{
    let sum=0;

    while(a!=0)
    {
        sum=(sum*10)+(a%10);
        a=Math.floor(a/10);
    }
    console.log(sum);
    
}
reverse(123);

let a=10
let b=20
console.log(`addition of ${a} and ${b} is ${a+b}`);

//5.nested function
let outer=()=>
{
    let number1=40;
    console.log('i am outer function number 1 is', number1);
    console.log(`i am outer function num1 value is ${number1}`);

    let inner=()=>
    {
    console.log('i am inner function');
    }
    inner();
}
outer();

//lexical scopping
let outer1=()=>{
    let bike='a';
    let inner1=()=>
    {
        let car='b';
        console.log(bike);
        
    }
    inner1();
    // console.log(car);not possible. 
}
outer1();

console.log("goodd morning");

// ? Higher order function
// let person =(age)=>{
//     console.log(age);
    
// }
// person(50)

let work=()=>{
    console.log("I am in work")
}

let person3=(a)=>{
    a()
}
person3(work)
//person1(work)
person3(()=>{
    console.log("I am also working");
    
})
//! call back and higher order function
let addi=(a,b)=>{
    console.log(a+b);
    
}
let subi=(a,b)=>{
    console.log(a-b);
    
}
let muli=(a,b)=>{
    console.log(a*b)
}
let divi=(a,b)=>{
    console.log(a/b)
}
let calc=(myfun,a,b)=>{
    myfun(a,b)
}
calc(divi,100,20)
calc(muli,100,20)
calc(subi,100,20)
calc(addi,100,200)
//? for loop in JS
let isprime=(a)=>{
    let count=0
    for(let i=1;i<=a;i++){
        if(a%i==0){
            count++
        }
    }
    if(count==2)
        return true;
    else
        return false;
}
console.log(isprime(6))














