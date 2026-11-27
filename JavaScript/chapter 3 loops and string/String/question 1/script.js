let x = prompt("Enter full Name : "); 

let str = x;
str = str.toLowerCase();
str = str.trim();
str = str.replaceAll(" ","");
console.log(str);
const container = document.querySelector(".container");
container.innerHTML  = `@${str}${str.length}`;
