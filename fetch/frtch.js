// To fetch api data
let fetch1 = fetch("https://fakestoreapi.com/products")
console.log(fetch1);
fetch1
.then((data)=>{
    console.log(data);
    let jsondata=data.json() // converting to json
    console.log(jsondata);
    jsondata.then((data)=>{
        console.log(data);
    })
    .catch((data)=>{
        console.log(data);
    })
})
.catch((data)=>{
    console.log(data);
    
})
// Step 1 fetch the data and it will give one promise 
// step 2 handle the promise it will return response
// step 3 it convert the response into json it will return one more promise
// step 4 handle the json promise to get the data that will return orginal data.