const toggle = document.querySelector("#toggle");
const body = document.querySelector("body");
const dark = document.querySelector(".dark");
let currMode = "light";

toggle.addEventListener("click",()=>{
    // if(toggle.innerHTML === "dark"){
    //     body.style.backgroundColor = "black";
    //     body.style.color = "white";
    //     toggle.style.backgroundColor = "black"
    //     toggle.style.color = "white";
    //     toggle.style.border = " 2px solid white"
    //     toggle.innerHTML = "light";
    // }
    // else{
    //     body.style.backgroundColor = "white";
    //     body.style.color = "black";
    //     toggle.style.backgroundColor = "white"
    //     toggle.style.color = "black";
    //     toggle.style.border = "2px solid black"
    //     toggle.innerHTML = "dark";
    // }

    if(currMode === "light"){
        currMode = "dark";
        body.classList.add("dark");
        body.classList.remove("light");
    }
    else{
        currMode = "light";
        body.classList.add("light");
        body.classList.remove("dark");
    }
})