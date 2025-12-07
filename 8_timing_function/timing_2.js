
let a=setInterval(()=>{
    console.log("hi");
    },1000)


setTimeout(()=>{
    clearInterval(a);
},6000)