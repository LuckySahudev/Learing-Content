let s1 = document.getElementById("A")
let s2 = document.getElementById("B")
let s3 = document.getElementById("C")
let s4 = document.getElementById("D")

// first square 
s1.addEventListener("mouseenter",function(){
    let r = Math.floor(Math.random()*1001);
    s1.innerHTML = `<h1>${r}</h1>`
})
s1.addEventListener("dblclick",function(){  // double click rendom color 
    let c1 = Math.floor(Math.random()*256);
    let c2 = Math.floor(Math.random()*256);
    let c3 = Math.floor(Math.random()*256);
    s1.style.backgroundColor = `rgb(${c1},${c2},${c3})`
})
s1.addEventListener("mouseleave",function(){
    s1.innerHTML = "<h1>1</h1>"
    s1.style.backgroundColor = "white"
})

// second square
let count = 1;
s2.addEventListener("mouseenter",function(){
    if( count % 2 == 0){ s2.style.backgroundColor = "red" ; count += 1;}
    else { s2.style.backgroundColor = "green" ; count += 1;}
})
s2.addEventListener("mouseleave",function(){
    s2.style.backgroundColor = "white";
})

// third square
s3.addEventListener("mouseenter",function(){
    let c1 = Math.floor(Math.random()*256);
    let c2 = Math.floor(Math.random()*256);
    let c3 = Math.floor(Math.random()*256);
    s3.style.backgroundColor = `rgb(${c1},${c2},${c3})`
})
s3.addEventListener("mouseleave",function(){
    s3.style.backgroundColor = "white";
})

// four square
s4.addEventListener("click",function(){
    let c1 = Math.floor(Math.random()*256);
    let c2 = Math.floor(Math.random()*256);
    let c3 = Math.floor(Math.random()*256);
    s1.style.backgroundColor = `rgb(${c1},255,255)`
    s2.style.backgroundColor = `rgb(255,${c2},255)`
    s3.style.backgroundColor = `rgb(255,255,${c3})`
})
s4.addEventListener("mouseleave",function(){
    s1.style.backgroundColor = "white";
    s2.style.backgroundColor = "white";
    s3.style.backgroundColor = "white";
})



