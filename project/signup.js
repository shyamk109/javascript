//localStorage.setItem,getItem,removeItem,clear

let form=document.querySelector("form")

form.addEventListener("submit",(e)=>
{
    e.preventDefault();
    let name=document.getElementById("one").value
    let password=document.getElementById("two").value
    let email=document.getElementById("three").value

    localStorage.setItem("singup_name",name)
    localStorage.setItem("signup_password",password)
    localStorage.setItem("signup_email",email)

    alert("signup done successfully")
    open("./login.html")

})

