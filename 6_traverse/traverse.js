let arr=[10,20,30,40,50];
arr.map((ele)=>{
    console.log(ele);
})

let subjects = ['html','css','js','react','python','java'];
subjects.map((ele)=>{
    console.log(ele);
})

let employee = [
    {ename:"a",sal:1000},
    {ename:"b",sal:2000},
    {ename:"c",sal:3000}
]

employee.map((ele)=>{
    console.log(ele.sal);
})

//remove duplicate

let arr2 = [2,3,4,5,6,7,2,3,4,5,6,7];
let arr3=[]

for(let i=0;i<arr2.length;i++)
{
    if(!arr3.includes(arr2[i]))
    {
        arr3.push(arr2[i]);
    }
}

console.log(arr3);


//input:nums =[0,0,1,2,3,3,3,4]
//output:nums=[0,1,2,3,4]




























