// console.dir() → shows the object representation (all properties & methods)
console.dir(document.body);
// console.log() → shows the HTML structure
console.log(document.body);

// Dynamic Manipulation in HTML

// Wait until the full HTML document loads


let container = document.querySelector(".container");

// print element present in element like array 
console.log(container.children[0]);
console.dir(container.children[0]);

// print first element whatever that thing it is not true element 
console.log(container.firstChild);
console.dir(container.firstChild);

// print first element html element true element 
console.log(container.firstElementChild);
console.dir(container.firstElementChild);

// tagName property 
console.log(container.firstElementChild.tagName);

// changing element by the dom

container.children[0].innerHTML = "<i>This is changed</i>";




