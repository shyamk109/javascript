let form=document.querySelector("form")
form.addEventListener("submit",(e)=>
{
    e.preventDefault()
    let sname=document.getElementById("one").value
    let spass=document.getElementById("two").value
    console.log(sname)
    console.log(spass)
})

let select=document.querySelector("select")

select.addEventListener("change",(e)=>
{
    //let select=document.querySelector("select")
let back=document.querySelector(".outer")
back.style.backgroundColor=e.target.value
})
