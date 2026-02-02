// singleton

// object.create

// object literals


const mySym=Symbol("key1")
const t={
  name: "Shakib",
  "full name":"Shakib khan",
  [mySym]:"mykey1",// dekh  bhai agar symbol mai use karna hai na toh toh bracjet mai rakhna nhi toh string mai convert ho jayega toh toh isliye sysmbol mai rakhna hai toh bracket mai rakhna
  age:18,
  location:"jaipur",
  email:"shakib@gami.com",
  isLoggedIn:false,
  lastLoginDays:["Monday","Saturday"]
}

console.log(t.email)
console.log(t["email"])
console.log(t["full name"])
console.log(t[mySym])

t.email="shakib@gmail.com"
// Object.freeze(t)
t.email="shakibkhan@gmail.com"
// console.log(t)

t.greeting=function(){
    console.log("Hello js user");
}

t.greetingTwo=function(){
    console.log(`Hello Js user,${this.name}`);
}

console.log(t.greeting())
console.log(t.greetingTwo())





















