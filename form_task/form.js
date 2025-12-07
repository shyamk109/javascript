let form =document.querySelector("form")
console.log(form);
form.addEventListener("submit",(e)=>{
    e.preventDefault()
    let sname=document.getElementById("sname").value;
    let spass=document.getElementById("spass").value;
    console.log(sname)
    console.log(spass);
    
    
})
let select=document.querySelector("select")
select.addEventListener("change",(e)=>{
    let outer=document.querySelector(".outer")
    outer.style.backgroundColor=e.target.value
})