let name = prompt("hello!");

const output = document.querySelector(".output");

if (name === "") {
    output.innerHTML = "Invalid";
} else if (Number(name) <= 5) {
    output.innerHTML = "Number is less than or equal to 5";
} else{
        output.innerHTML = "Number is greater than 5";
}
