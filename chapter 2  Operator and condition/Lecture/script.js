const mode = document.querySelector("select");
const body = document.querySelector("body");

console.log(mode.value);

mode.addEventListener("change", function () {
    if (mode.value === "light") {
        body.style.backgroundColor = "white";
        body.style.color = "black";
    } else {
        body.style.backgroundColor = "black";
        body.style.color = "white";
    }
});

