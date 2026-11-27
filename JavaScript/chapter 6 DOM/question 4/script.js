const container = document.querySelector(".container");

let p = document.createElement("p");
p.setAttribute("class","para");
p.innerText = "New para which is made by lucky. ";
p.style.backgroundColor = "rgb(83, 72, 53)";
p.style.borderRadius = "5px"
p.style.color = "white";
p.style.padding = "5px";
p.style.margin = "5px";

container.append(p);

let para = container.querySelector(".para");
para.classList.add("text");

let text = container.querySelector(".text");
p.style.backgroundColor = "rgb(166, 144, 105)";
text.innerText = "Updated";
