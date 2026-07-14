const students = {
    fullname : "Lucky sahu",
    branch : "cst",
    percentage : 33
}


const fullname = document.querySelector("h3");
const branch = document.querySelector("p");
const grade = document.querySelector("h5");

fullname.innerText = `Name : ${students["fullname"]}`;
branch.innerText = `Branch : ${students["branch"]}`;

let g = '';
if( students["percentage"] >= 80){
    g = 'A';
}else if( students["percentage"] >= 70 ){
    g = 'B'
}else if( students["percentage"] >= 60 ){
    g = 'C'
}else if( students["percentage"] >= 50 ){
    g = 'D'
}else{
    g = 'F'
}
console.log(g);
grade.innerText = `Grade : ${g}`;

