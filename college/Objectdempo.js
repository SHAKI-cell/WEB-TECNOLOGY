// class person{
//     // constrctor
//     constructor(name,age){
//         this.name=name;
//         this.age=age;
//     }
// }
// greet(){
//     console.log(`Hello, my name is ${this.name} and I am ${this.age} yearsm old.`);
//     console.log(this); // Output:Person {name:'Alice',age:30} for personal and person {name:}
//     function innerGreet(){
//         console.log("Inner greet:Hello,my name is",this.name,"and I am ")
//     }
// }


let person={
    name:"Shakib",
    age:30,
    isEmployed:true,
    greet(){
        console.log("Hello,myname is "+this.name);
        console.log(this);

    function innerGreet(){
        console.log("Hello from innerGreet, my name is "+this.name);
    }
    innerGreet.call(this);
}
};
person.greet();

