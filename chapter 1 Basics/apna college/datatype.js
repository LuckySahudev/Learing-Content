// var let and const (ES6)

let name = "tony stark";
console.log(name);
let totalPrice = 1000;
console.log(totalPrice);
name = "lucky sahu";
console.log(name)

let age ;
console.log(age);    // it will get undifined 
const PI = 3.1415;   // assignment is required 
console.log(PI);


// Data types 
    // Primitive (7) -> Number , String , Boolean , Undefined , Null , Biglnt , Symbol
    // non Primitive -> Object ( Arrays , functions ) . 

// bigint -> provide a n after the number
let x = BigInt("123");
console.log(x);

// symbol -> print with symbol(value)
let y = Symbol("Hello!");
console.log(y);


// object -> collection of values 
// value inside the object is in pair of key and value 
// key : value

const student = {
    fullName : "Lucky sahu",
    age : 20,
    cgpa : 8.2,
    isPass : true
}

// printing object keys value
console.log(student.age);
console.log(student["age"]);

// updation on objects key value
student["age"] = student["age"] + 1;   // generally we use this only 
console.log(student["age"]);

student.age += 1;
console.log(student["age"]);


// NOTE : we use const but we can change the value of age how ?
// answer -> only changing the value in key is not changing the all object its work only when we recreate object . 


