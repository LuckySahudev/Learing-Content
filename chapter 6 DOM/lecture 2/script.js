let div = document.querySelector("div");
console.log(div);


let className = div.getAttribute("class");
console.log(className);
let id = div.getAttribute("id");
console.log(id);

div.setAttribute("id","Lorem34");
id = div.getAttribute("id");
console.log(id);

// creating a element to make insertion operations
let div2 = document.createElement("div");
div2.setAttribute("id","div2");
div2.innerText = "Inserted element ";
div2.style.padding = "5px";
div2.style.border = "solid 2px lightgray";
div2.style.borderRadius = "5px";
div2.style.margin = "5px";

// insert at the end 
div.append(div2);

div2 = document.createElement("div");
div2.setAttribute("id","div2");
div2.innerText = "Inserted element ";
div2.style.padding = "5px";
div2.style.border = "solid 2px lightgray";
div2.style.borderRadius = "5px";
div2.style.margin = "5px";

// insert at the start 
div.prepend(div2);

div2 = document.createElement("div");
div2.setAttribute("id","div2");
div2.innerText = "Inserted element ";
div2.style.padding = "5px";
div2.style.border = "solid 2px lightgray";
div2.style.borderRadius = "5px";
div2.style.margin = "5px";

// insert at before
div.before(div2);

div2 = document.createElement("div");
div2.setAttribute("id","div2");
div2.innerText = "Inserted element ";
div2.style.padding = "5px";
div2.style.border = "solid 2px lightgray";
div2.style.borderRadius = "5px";
div2.style.margin = "5px";

// insert at after 
div.after(div2);



