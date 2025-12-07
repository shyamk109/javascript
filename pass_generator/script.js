let button=document.querySelector("button")
let input  = document.querySelector("input");

button.addEventListener("click",()=>
{

    let lower="abcdefghijklmnopqrstuvwxyz"

    let upper=lower.toUpperCase();

    let numbers="0123456789"

    let special="@#$%&*"

   let first= (upper[Math.floor(Math.random()*26)])
    let  second=(lower[Math.floor(Math.random()*26)])
   let third= (numbers[Math.floor(Math.random()*numbers.length)])
   let fourth= (special[Math.floor(Math.random()*special.length)])

   let pass=first+second+third+fourth

   input.value=pass
   console.log(pass)
})

img.addEventListener("click",()=>
{
    if(input.type=="text")
    {
        input.type="password"
        img.src="./eye_close.jpg"
    }else{
        input.type="text"
        img.src="./eye_open.jpg"
    }
})

