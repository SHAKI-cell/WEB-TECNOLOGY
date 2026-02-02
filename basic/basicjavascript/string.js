const name="shakib"
const repoCount = 50
// console.log(name +repoCount + "Value");
console.log(`Hello my name is ${name} and my repo count is ${repoCount}`);
const gameName=new String('shakib-khan-op')
console.log(gameName[0])
console.log(gameName.__proto__)


console.log(gameName.length);
console.log(gameName.toUpperCase());
console.log(gameName.charAt(2).toUpperCase())
console.log(gameName.indexOf('k'))

const newstring = gameName.substring(0,4)
console.log(newstring);

const amnotherString = gameName.slice(-8,4) 
// slice mai negative bhi de sakte ho ap
console.log(amnotherString)

const newStrngOne="  shakib   "
console.log(newStrngOne.trim());

console.log(newStrngOne.trimEnd());
console.log(newStrngOne.trimStart());
const url="http://shakib.com/shakib%20khan"


console.log(url.replace('%20','-'))


console.log(url.includes('shakib'))



console.log(gameName.split('-'))