let name=localStorage.getItem("singup_name")

let h1=document.querySelector(".h1")

h1.innerHTML=`<h1>${name}</h1>`;

let users=[]

let getdata=async ()=>
{
    try{
    let res=await fetch("https://api.github.com/users")
    let data=await res.json()
    users=data;
    // console.log(data)
    displayuser(data)
    }
    catch(err)
    {
        console.log(err)
    }
}

getdata()

let displayuser=(data)=>
{
    // console.log("i am display function")
    // console.log(data)
    let main=document.querySelector("main")
    main.innerText=""

    data.map((ele)=>
    {
        let div=document.createElement("div")
        div.classList.add("card")

        div.innerHTML=`<img src=${ele.avatar_url} > <h2>${ele.login}</h2>`
        main.append(div)
    })
    
}

 let logout=document.querySelector("button")
logout.addEventListener("click",()=>
{
    open("./signup.html")
})

let search=document.querySelector("input")

search.addEventListener("input",(e)=>
{
    // console.log(e.target.value)
    checkusers(e.target.value)
})

let checkusers =(data)=>
{
    console.log(data);

    let x=users.filter((e)=>
    {
        return e.login.toLowerCase().includes(data.toLowerCase())
    })

    displayuser(x)
}

let displaytime=()=>
{
    let now=new Date()
    let time=now.toLocaleTimeString()

    let h3=document.querySelector("h3")
    h3.innerText=time

    onne.append(h3)


}

setInterval(displaytime,1000)









