// const body = document.querySelector("body");
// for( let i = 0 ; i < 10 ; i++){
//     body.append("lucky sahu");
//     let br = document.createElement("br");
//     body.append(br);
//     let hr = document.createElement("hr");
//     body.append(hr);
//     body.append(br);
//     console.log("Lucky sahu");
// }


// testing of for of loop 
let name = "lucky sahu";
let size = 0;
for( let v of name){
    console.log("v = ", v);
    size ++;
}


// testing of for in loop by the help of object 

const student = {
    fullname : "lucky sahu",
    age: 20,
    branch: "cst",
    residence : "Bhilai"
}

// return key of object 
for( let key in student){
    console.log("key = ", key , " value = " , student[key]);
}
