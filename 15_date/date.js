let now=new Date();

console.log(now)

console.log(now.getHours())

console.log(now.getMinutes())

console.log(now.getSeconds())

console.log(now.getMilliseconds())

console.log(now.getFullYear())

console.log(now.getMonth())

const months = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December"
];

console.log(months[now.getMonth()]);

console.log(now.getDate())

console.log(now.getDay())

const days = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];

console.log(days[now.getDay()])

console.log(now.toLocaleDateString())

console.log(now.toLocaleTimeString())

//math object

console.log(Math.max(10,20,30))
console.log(Math.min(10,20,30))

console.log(Math.sqrt(25))

console.log(Math.floor(5/2))
console.log(Math.floor(5.8))

console.log(Math.ceil(5/2))
console.log(Math.ceil(5.1))

console.log(Math.round(5/2))
console.log(Math.round(5.2))

console.log(Math.floor(Math.random()*8999+1000))




