
let newNames=['Sumit','Prince','Vaishnavi','Farhan','Dhruv'];
newNames.push('Don');
newNames.push('ate');
console.log(newNames)
newNames.pop();
newNames.pop();
newNames.shift();
newNames.shift();
newNames.shift();
console.log(newNames);


let superArr=['Batman','Green Arrow','The question','flash','Superman','Wonder Woman',];
// * splicekkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkksc
const supers=superArr.splice(1,4);
console.log(supers); 

//then only it g if it start from 0  then  only it stops just before last index  count

                            
// object in javascript
// key is also called  priority
// valus of keys can be string,number,boolean,arrays,and fun


const person ={
    name: 'shakib',
    age: 26,
    married:true,
    siblings:['priya','peter'],
    greet: function (name){
        return 'Hello my name is '+ name;
    },
};


console.log(person.name);
console.log(person.age);
console.log(person.siblings[1]);
console.log(person.greet('Shakib')); // heello my name is shakib
const spidy={
    name:'Shakib khan',
    dayJob: {
        photographer: {
            nightJob: {
                spiderman:'*',
            },
        },
    },
};
console.log(spidy.dayJob.photographer.nightJob.spiderman);
