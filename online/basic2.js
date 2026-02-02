// ccheck the value also and the datatypes



let num1=10;
console.log(typeof num1); // 'number
let num2='10';
console.log(typeof num2); // 'string'


if(num1==num2){
    console.log('correct');
} else{
    console.log('inccorrect');
}


// destructuring in array

const fruits=['orange','banana','lemon'];

// whenever we want to use a value from array we do this
const orange=fruits[0];
const banana=fruits[1];
const lemon=fruits[2];
let superArr=[
    'Batamn',
    'The Question',
     'Rat',
     'din',
     'don',
     'er'
]
superArr.splice(0,2);
console.log(superArr);
