//how to target element by id

let logo=document.getElementById("logo")
console.log(logo)

//target by the tagname

let li=document.getElementsByTagName("li")
console.log(li[2])

let button=document.getElementsByTagName("button")
console.log(button)
button[0].style.backgroundColor="green"
button[0].style.padding="10px"

//target element by classname

let card=document.getElementsByClassName("card");
console.log(card);

card[0].style.backgroundColor="red"
card[1].style.backgroundColor="green"
card[2].style.backgroundColor="yellow"

//how to apply css

logo.style.color="orange"
logo.style.letterSpacing="1.5px"
logo.style.fontStyle="italic"

let list2=document.getElementById("two")
console.log(list2)
list2.style.color="red"
list2.style.textDecoration="underline"

//how to write

let boxes=document.getElementsByClassName("card");
console.log(boxes[3])

boxes[0].innerText="hello"
boxes[0].innerHTML=` <button> submit</button>`

let h3=document.getElementsByTagName("h3");

boxes[3].innerHTML='<h2>i am card 4 from js</h2> <button>submit</button><p> this is para</p>';
console.log(boxes[3]);

console.log(boxes[3].innerText);
console.log(boxes[3].innerHTML);

//query selector

let nav=document.querySelector("nav")
console.log(nav);

let my_logo=document.querySelector("#logo")
console.log(my_logo);

let article=document.getElementsByClassName("article");
console.log(article[0]);


//how to apply classname

article[0].classList.add("dark");
console.log(article[0])

article[1].classList.add("white")

//how to create any element

let div1=document.createElement("div")
div1.classList.add("circle")

article[0].append(div1)

let main=document.querySelector("main")
console.log(main)
main.append(div1)


let bt1=document.createElement("button")
bt1.innerText="submit"
bt1.classList.add("btnn")

article[1].append(bt1)













