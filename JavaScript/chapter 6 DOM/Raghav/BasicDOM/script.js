// let x = document.querySelector("h2");
// setTimeout(function(){
//     x.style.color = "red"
//     x.style.fontFamily = "Gill Sans"
// },4000)

// let y = document.querySelector("h1")
// y.style.backgroundColor = "red"
// setTimeout(function(){
//     y.innerHTML = "change";
// },2000)

let x = document.getElementById("ele1")

x.addEventListener("click",function(){
    x.innerHTML = "HELLO 1"
    x.style.color = "white"
    x.style.backgroundColor = "red"
})
x.addEventListener("mouseleave",function(){
    x.innerHTML = "hello 1"
    x.style.color = "black"
    x.style.backgroundColor = "white"
})

let y = document.getElementById("ele2")

y.addEventListener("mouseenter",function(){
    y.innerHTML = "HELLO 2"
    y.style.color = "white"
    y.style.backgroundColor = "gray"
})
y.addEventListener("mouseleave",function(){
    setTimeout(function(){
        y.innerHTML = "hello 2"
        y.style.color = "black"
        y.style.backgroundColor = "white"
    },500)
})
let z = document.getElementById("ele3")

y.addEventListener("click",function(){
    z.innerHTML = "HELLO 3"
    z.style.color = "white"
    z.style.backgroundColor = "purple"
})

z.addEventListener("click",function(){

    setTimeout(function(){
        x.innerHTML = "Hello Brother all fine ?"
        x.style.color = "white"
        x.style.backgroundColor = "olive"
    },2000)
    
    // x.innerHTML = "Hello Brother all fine ?"
    // x.style.color = "white"
    // x.style.backgroundColor = "purple"
})









