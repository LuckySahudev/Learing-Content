const input = document.querySelector("input");
const output = document.querySelector(".output");

const check = function () {
    let n = input.value.trim();

    if (n === "") {
        output.innerHTML = "Put value and click submit to check";
    } else if (Number(n) <= 5) {
        output.innerHTML = "Number is less than or equal to 5";
    } else {
        output.innerHTML = "Number is greater than 5";
    }
}