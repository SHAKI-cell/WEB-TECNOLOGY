// const t=new Object()
const t={}
t.id="123abcc"
t.name="shakib"
t.isLoggedIn=false
// console.log(t);
const t1={
    email:"shakib@gamil.com",
    fullName:{
       userFullname:{
        firstname:"shakib",
        lastname:"Khan"

       }
    }
}
console.log(t1.fullName.userFullname.firstname)
const obj1={1:"a", 2:"b"}
const obj2={3:"a",4:"b"}
const obj4={4:"v",5:"l"}
// const obj3 =Object.assign({},obj1,obj2,obj4)
// main use 
const obj3={...obj1,...obj2}
console.log(obj3)


const user={
    email: "shakib@gamil.com"
}
console.log(t)
console.log(Object.keys)


