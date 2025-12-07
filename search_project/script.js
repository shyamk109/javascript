let product=[]

let  getdata=async ()=>
{
    try{
    let res=await fetch("https://fakestoreapi.com/products")
    let data=await res.json()
    console.log(data)
     product=data

    display(data)
    }catch(err)
    {
        console.log(err)
    }
}
getdata()


let main=document.querySelector("main")

let display=(data)=>
{
    main.innerText=""
    if(data)
    {
    data.map((ele)=>
    {
        let li=document.createElement("li")
        li.innerText=ele.title
        main.append(li)

    })
    }
}

display()

let search=document.querySelector("input")

search.addEventListener("input",(e)=>
{
    let inputvalue = e.target.value.toLowerCase()
    showuser(inputvalue)
}
)

let showuser=(data)=>
{
    let x=product.filter((ele)=>
    {
        return ele.title.toLowerCase().includes(data)
    })
    display(x)
}



