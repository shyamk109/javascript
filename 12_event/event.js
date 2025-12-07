let display=()=>
{
    console.log("hello ")
}
// display()

let changecolor=()=>
{
    let card1=document.querySelector(".card")
    card1.style.backgroundColor="green"
}

let change2=()=>
{
     let card1=document.querySelector(".card")
    card1.style.backgroundColor="blue"
}

let dis=()=>
{
    alert("welcome to js event")
}

let hide=()=>
{
    let h2=document.querySelector("h2")
    h2.style.display="none"
}

let show=()=>
{
    let h2=document.querySelector("h2")
    h2.style.display="block"
}

let count=0;

let inc=()=>
{
    let n=document.querySelector("h3")
    count++;
    n.innerText=count; 
    
}

let dec=()=>
{
    let c=document.querySelector("h3")
    count--;
    if(count<0)
    {
        alert("number less than 0 ,so increase")
    }else
    {
        c.innerText=count; 
    }
    
}

let reset=()=>
{
  let d=document.querySelector("h3") 
  d.innerText=0
  //count=0;
  //d.innerText=count
}

let red=()=>
{
    let g=document.body
    g.style.backgroundColor="red"
}
let blue=()=>
{
    let g=document.querySelector("body")
    g.style.backgroundColor="blue"
}
let green=()=>
{
    let g=document.querySelector("body")
    g.style.backgroundColor="green"
}
let yellow=()=>
{
    let g=document.querySelector("body")
    g.style.backgroundColor="yellow"
}
let orange=()=>
{
    let g=document.querySelector("body")
    g.style.backgroundColor="orange"
}

//add event in js

let bt2=document.querySelector(".bt22")
console.log(bt2)

bt2.addEventListener("click",()=>{
    alert("i am add event listener")
})

let a2=document.querySelector(".a2")
a2.addEventListener("click",()=>
{
    console.log("f1")
})
a2.addEventListener("click",()=>
{
    console.log("f2")
})

let count1=0
let b35=document.querySelector(".box35")
b35.addEventListener(("mouseout"),()=>
{
    let h=document.getElementById("cc")
    count1++
    h.innerText=count1
})

let zx=document.querySelector(".zx")
console.log(zx)
zx.addEventListener("click",()=>
{
    console.log(zx)
    console.log(zx.type)
    console.log(zx.target)
 //   console.log(zx.target.innerText)
})

let input=document.querySelector(".in")
console.log(input)
input.addEventListener("keyup",(e)=>
{
    console.log("key is up")
    let output=document.querySelector(".output111")
    output.innerHTML=`<h2>${e.target.value}</h2>`
})



