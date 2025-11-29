let form=document.querySelector("form")

form.addEventListener("submit",(e)=>
{
    e.preventDefault();
    let login_mail=document.getElementById("one").value
    let login_pass=document.getElementById("two").value

    let sign_mail=localStorage.getItem("signup_email")
    let sign_pass=localStorage.getItem("signup_password")

    if(sign_mail==login_mail && sign_pass==login_pass)
    {
        alert("login done successfully")
        open("./home.html")
    }else{
        alert("wrong credentials")
    }
})
