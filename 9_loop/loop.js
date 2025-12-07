let players=["rohit","virat","jadeja","dhoni"];

for(let i=0;i<players.length;i++)
{
    console.log(players[i]);
}
let num=10
while(num<20)
{
    console.log(num++);
}
let num1=0
do{
    console.log("hello")
    num1++;
}while(num1<10)

//for in loop,for of loop
//for in loop is used to traverse and it will take the index.
//for of loop is used to traverse and it will take the element.
let subjects=['java','python','html','css','js'];

for(let index in subjects)
{
    console.log(index,subjects[index]);
}

for(let ele of subjects){
    console.log(ele);
}

let ob1={
    name:"pen",
    price:10,
    colour:"black"
}

for(let i in ob1){
    console.log(i);
}

//for(let i of ob1){
//   console.log(i);}

 for(let i in ob1)
 {
    console.log(ob1[i]);
 }

 






