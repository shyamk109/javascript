let str1='hello'
let str2="HOW ARE YOU"
let str3=`I am fine`
console.log(typeof str1,str1);
console.log(typeof str2,str2);

console.log(typeof str3,str3);
//length of the String
console.log(`the length of ${str1} is ${str2.length}`);


// !methods of String
// toUpperCase()
// It is used to convert string it into uppercase it will return one new string
//  orginal string will not changed 
console.log(str1.toUpperCase());
console.log(str1);

//?ToLOwerCase()
// It is used to convert string it into lowercase it will return one new string
//  orginal string will not changed
console.log(str2.toLowerCase());
console.log(str2);
// Trim and Ignore case
// It is used to remove extra space frome both sides of String
let str4="  samsungs  "
console.log(str4.length);
let emp=str4.trim()
console.log(emp)
//!  indexOf() 
// retrive element of that particular Index it
//  return index no it will give then idex of 1st element of that particular value
//  for Retriving last element lastIndeOf()
//? it will give last appearence of given character
console.log(emp.indexOf('s'));
console.log(emp.lastIndexOf('s'));
// charAt()
console.log(emp.charAt(0));
console.log(emp.charAt(7));
//Two pointer concepts not Brute force
let reverse=(str)=>{
    let c=str.length
    let s=""
    for(let i=str.length-1;i>=0;i--){
        s+=str.charAt(i)

    }
    console.log(s)


}
reverse("hello")
reverse("Javascript")
//?  while(i<=j){
// let t=str[i]
// str[i]=str[j]
// str[j]=t
// i++
// j--

// }
// console.log(str)

// it is used to know that method is present or not
//!if it is present It will return true else false 
let msg="I am from Banglore";

console.log(msg.includes("Banglore"));
console.log(msg.includes("Chennai"));

//! concat()
// It is  used to combine two or more than two 
// Strings and it will return one new String
let str11="Helloo"
let str21="Samsung"
console.log(str11.concat(str21));
console.log(str11.concat(" ",str21));
console.log(str11.concat(" ",str21,"?"));
// 9.replace()
// It is used to replace one String with another String. it will replace only first String

console.log(str11.replace("o","i"));
// replaceAll()

console.log(str11.replaceAll("o","i"));
console.log(msg.replace("Banglore","Chennai"));

// Split()
// It is used to convert any any string into array.
console.log(msg.split(" "))
console.log(msg.split(""))
console.log(msg.split())
console.log(msg.split("a"))
// Slice() 2 parameteres Start index and lastIndex it will not include
//  last index It is used to extract one String from another String 
//it cant take last value it can negative value also 
console.log(str11.slice(-3,-5));
// from right to left
//  it cannot traverse by using this method  we can extract only from left to right 
console.log(str11.slice(2,0))
console.log(str11.slice(0,4));
console.log(str11.slice(0,-1))
console.log(str11.slice(0,4))
console.log(str11.slice(2))
console.log(str11.slice(-2))
console.log(str11.slice(-2,-4))
// Substring() it cant take negative value
console.log(str11.substring(0,4))
console.log(str11.substring(2))
// in substring we cant traverse from right to left it will convert left to right itself
// it will not take negative value 
// it doesnt include end index value
console.log(str11.substring(-4,-1))
console.log(str11.substring(4,0))
let str=""
for(let i=0;i<=4;i++){
     str=""
    for(let j=0;j<=i;j++){
        //console.log("*")
        str+="* "; 
    }
    console.log(str);
}