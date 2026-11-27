let arr = [1 , 2 , 3 , 4 , 5 , 6 , 7 , 8 , 9 , 10];
let heros = ["Thor","Spider man","iron man", "black widow" , "hulk" , "loki"];
let heros2 = ["Captain America", "Ant-man" , "Dr . Strange"]

console.log(typeof(arr));
console.log(arr);

arr.push(11);
console.log(arr);
arr.pop();
console.log(arr);

console.log(arr.toString());

let finalHeros = heros.concat(heros2);
console.log(finalHeros);

finalHeros.unshift("shaktiman");
console.log(finalHeros);
finalHeros.shift();
console.log(finalHeros);

console.log(finalHeros.slice(0,3))

finalHeros.splice(0,2,"Saktimaan");
console.log(finalHeros);





