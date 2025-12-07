//how to declare array

let arr=[10,"html",true,undefined];
console.log(arr);

//how to know the length of array
console.log(arr.length);
 
//methods

//1.push method
let numbers =[10,20,30]
let a=numbers.push(40);
console.log(a);

//2.pop method
let numbers1=[10,21,32,53,100];
let b=numbers1.pop();
console.log(b);

//3.unshift method
let players=['a','b','c'];
players.unshift('d');
console.log(players);

//4.shift
let cricket=[1,2,3,4]
cricket.shift()
console.log(cricket)

//5.indexof()
let subjects=['html','css','js']
console.log(subjects.indexOf('css'));

//6.concat
let trainers=['tabrez','pranav','nikhil'];
console.log(subjects.concat(trainers));

//7.includes()
console.log(trainers.includes('pranav'));

//8.join()
let character=['h','e','l','l','o'];
console.log(character.join(""));

//wajp to find array sorted or not?

let another=(three)=>{
    let ans=true;
    for(let i=1;i<three.length;i++)
    {
        if(three[i]<three[i-1])
            console.log('nooo');
             ans=false;
             break;
    }
    if(ans==true)
    console.log('yess');
}

let three=[5,6,7,2,3];
another(three);












