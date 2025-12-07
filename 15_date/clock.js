let time=()=>
{
    let d=new Date()
    let one=document.querySelector("#one")
    let two=document.querySelector("#two")
    let three=document.querySelector("#three")

    one.innerText=d.getHours()
    two.innerText=d.getMinutes()
    three.innerText=d.getSeconds()

}

setInterval(time,1000)

let display=()=>
{
    let a=new Date()
    let time=a.toLocaleTimeString()

    let z=document.querySelector(".box")
    z.innerHTML=`<h1>${time}</h1>`
}

setInterval(display,1000)
