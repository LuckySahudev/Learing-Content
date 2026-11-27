let button = document.createElement("button");
const container = document.querySelector(".container");

button.innerText = "click me";
button.style.backgroundColor = "red";
button.style.borderRadius = "5px";
button.style.color = "white";
button.style.padding = "4px";
button.style.margin = "4px";
container.prepend(button);

