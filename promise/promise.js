// It is js object to handle asynchornized operation 
// it need 1 call back function by using new keyword we can create promise 
//  It can take 2 parameter(Resolve and reject) for handling resolve we need .then 
// and for handling reject we need .catch block any promise contain 3 block pending fullfilled and rejected
// .finally block will excecte everytime 
let p=new Promise((resolve,reject)=>{
    let task=false
    if(task){
resolve("hi😊")
    }
    else{
reject("hi😒")
    }
   
})
console.log(p)
//for resolve
p.then((data)=>{
    console.log(data);
    
})
//for reject
p.catch((err)=>{
   console.log(err);
})

// ! finally will excecute for promise present
p.finally(()=>{
    console.log("I had made a promise");
    
});
