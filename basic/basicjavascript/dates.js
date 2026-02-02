// dates
let myDate=new Date()
console.log(myDate.toString());
console.log(myDate.toDateString())
console.log(myDate.toLocaleString())
console.log(typeof myDate)
let myCreateDate=new Date(2023,0,23)
// month jo hai 0 se start hota hai javascript mai
console.log(myCreateDate.toDateString());

let myCreatedDate=new Date("2023-01-14")
console.log(myCreatedDate.toLocaleString())

let myTimeStamp = Date.now();
console.log(myTimeStamp);
console.log(myCreateDate.getTime())
console.log(Math.floor(Date.now()/1000));

let newDate=new Date()
console.log(newDate.getMonth()+1)
console.log(newDate.getDay())

// one method
newDate.toLocaleString('default',{
    weekday:"long"
    
})




