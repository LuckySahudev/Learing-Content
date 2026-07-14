let btn1 = document.querySelector("#btn1");
let btn2 = document.querySelector("#btn2");

// button is access by this syntex; 
btn2.onclick = (e) =>{
    console.log("btn2 is clicked.");  //This function is called handler 
    console.log(e.clientX);
}

btn1.addEventListener("dblclick",(e)=>{
    console.log("btn1 is double clicked by handler 1 .");
})
btn1.addEventListener("dblclick",(e)=>{
    console.log("btn1 is double clicked by handler 2 .");
})

// creating a function as a variable 
const handler = (e)=>{
    console.log("btn1 is double clicked by handler 3 .");
}
btn1.addEventListener("dblclick",handler);
btn1.addEventListener("dblclick",(e)=>{
    console.log("btn1 is double clicked by handler 4 .");
})

btn1.removeEventListener("dblclick",handler);