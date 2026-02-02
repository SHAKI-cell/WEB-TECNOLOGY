// var redeclearation
// fun scope

function demoFunction(){
    var funvar=30;
    console.log(funvar); // output: 30
}
 function demoFunction(){
// console.log(funVar) // uncaught ReferenceError: funVar is not defined
  var funvar =30;
  
 }
 // demo code 
 // idrect nested block ode
 // variable showdaing concepts
 {
    let x=50;
    console.log(x);
    {
        let x=10;
        let y=30;
        console.log(y);
        console.log(x);
    }
 }
 let multiply= function(a,b){
     return  a+b;
 };
 console.log(multiply(2,3));