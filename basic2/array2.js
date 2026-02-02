const marvel_heros=["thor","Iromann","spiderman"]
const dc=["superman","flash","batmann"]

// marvel_heros.push(dc)

// console.log(marvel_heros)
// console.log(marvel_heros[3][1])
const t=marvel_heros.concat(dc)
console.log(t)



const p=[...marvel_heros, ...dc]
console.log(p);

const r1=[1,2,3,[4,5,6],7,[6,7,[4,5]]]
const r2=r1.flat(Infinity);
console.log(r2)


console.log(Array.isArray("shakib"))
console.log(Array.from("shakib"))

console.log(Array.from({name: "shakib"})) // interesting interview perspective


let score1=100
let score2=200
let score3=300

console.log(Array.of(score1,score2,score3))


