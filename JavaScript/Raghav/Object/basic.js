let x = {
    name: "lucky",
    age : 20,
    percentage : 87.4,
    inMarried : false
}
let car = {
    name: "honda city",
    mielage: 24.8,

}
console.log(x.name) 
console.log(x.inMarried)
console.log(x.age)

for (const key in x) {
    console.log(key , x[key])
}

console.table(x)