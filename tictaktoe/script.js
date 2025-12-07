let buttons=document.querySelectorAll("button")
let flag=true

let wins=[
    [0,1,2],
    [0,3,6],
    [2,5,8],
    [6,7,8],
    [0,4,8],
    [2,4,6],
    [1,4,7],
    [3,4,5]
]

let check=()=>
{
    
    for(let i=0;i<wins.length;i++)
    {
    let v1=buttons[wins[i][0]].innerText
    let v2=buttons[wins[i][1]].innerText
    let v3=buttons[wins[i][2]].innerText

    if(v1 !="" && v2!="" && v3!="")
    {
    if(v1 == v2 && v2==v3)
    {
        alert(`${v1} won`)
        refresh()
    }

}
    }
}
let refresh=()=>
{
    for(let button of buttons)
    {
        button.innerText=""
        button.style.backgroundColor="wheat"
        button.disabled=false
    }
}

for(let button of buttons)
{
    button.addEventListener("click",(e)=>
    {
        e.stopPropagation()
        if(flag)
        {
            button.innerText="x"
            flag=false
            button.style.backgroundColor="green"
            
        }else{
            button.innerText="o"
            flag=true
            button.style.background="hotpink"
        }
        button.disabled=true;
         check()
       
    })
    
}