console.log("hello");

let display=()=>{
    console.log("i am display function");
}

//setTimeout()

setTimeout(display,2000);

console.log("bye");

console.log("start");

let a=setTimeout(()=>{
    console.log("i am settimeout")
})

clearInterval(a);
console.log("end");

setInterval(display,1000);

