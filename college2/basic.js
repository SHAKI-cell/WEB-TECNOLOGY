const person = {
    key: "Hello"
};

console.log(person.key);   // Hello

person.key = "Bye";
console.log(person.key);   // Byeconst 
const arr = ["HTML", "CSS", "Javascript"];
console.log(arr);
arr.push("Python");

console.log(arr);
const sales="Haryana";
function carTypes(name){
    return name=="Honda"?name:"Sorry we dont sell this car";
}
const car={carn:"City",getCar:carTypes("Honda"),Special:sales}
console.log(car.carn);
console.log(car.getCar);
console.log(car.Special);
const color=["Red","Black","White"];
color.forEach((i)=>console.log(i));
for(const i in color){
    console.log(i,color[i])
}
// for(const index in user){
//     console.log(index,user[index]);
// }
const user={name:"shakib",age:25,Hobby:"coding"};
for(const index in user){
    console.log(index,user[index]);
}




