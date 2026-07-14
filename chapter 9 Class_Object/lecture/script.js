// 1st part 
// const student = {
//         fullName : "lucky sahu",
//         age : 19,
//         print : function(){
//             console.log(`The name of student is : ${this.fullName} and Age is : ${this.age}`);
//         }
// };






// 2nd part 
// const employee = {
//     calTex(){
//         console.log("Tex is 18%");
//     }
// }

// const emp1 = {
//     salary : 100000,
//     age : 23
// }
// const emp2 = {
//     salary : 80000,
//     age : 23
// }
// const emp3 = {
//     salary : 70000,
//     age : 23
// }
// const emp4 = {
//     salary : 60000,
//     age : 23
// }

// emp1.__proto__ = employee;
// emp2.__proto__ = employee;
// emp3.__proto__ = employee;
// emp4.__proto__ = employee;







// part 3
// const employee = {
//     calTex(){
//         console.log("Tex is 18%");
//     }
// }

// const emp1 = {
//     salary : 100000,
//     age : 23,
//     calTex(){
//         console.log("Tex is 28%");          
//     }
// }
// emp1.__proto__ = employee;  // this will make proto of employee 





//part4
// class ToyotaCar{
//     brandName = "";
//     constructor(){
//         console.log("Creating a car");
//     }
//     start(){
//         console.log(`start`);
//     }
//     stop(){
//         console.log(`stop`);
//     }
//     setBrand(b){
//         this.brandName = b;
//     }
// }

// let fortuner = new ToyotaCar();
// fortuner.setBrand("Toyota");
// let lexus = new ToyotaCar();




//Part 5
// class parent{
//     display(){
//         console.log("The perent function is called");
//     }
// }
// class child extends parent{
//     display(){
//         console.log("The child funtion is called");
//     }
// }

// let ch1 = new child();
// let pr1 = new parent();


//Part 6 
class Person{
    constructor(){
        this.species = "homo sapiens";
    }
}

class Engineer extends Person{
    constructor(){
        super();
        this.branch = this.branch;
        console.log("Engineer object is created");
    }
}

let SD = new Engineer("CSE");