let box=document.getElementsByTagName("input")
box.addEventListener("keyup",(e)=>{
    let box1=document.getElementById("box")
    box1.innerHTML=`<p>${e.target.value}</p>`
})