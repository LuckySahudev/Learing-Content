class Student{
    name;
    email;
    constructor(name,email){
        console.log("New object is created.")
        this.name = name;
        this.email = email;
    }
    display(){

    }
}

class Admin extends Student{
    editData(s,name, email){
        s.name = name; 
        s.email = email;
    }
}

let s1 = new Student("lucky","sluckysahu11@gmail.com");
let s2 = new Student("Aman","samansaw11@gmail.com");

let a = new Admin();

a.editData(s1,"kunal","kunal36@gmail.com");




























// const container = document.querySelector(".container");

// let item = document.createElement("div");
// item.classList.add("item");
// let h1 = document.createElement("h1");
// h1.innerHTML = s1["name"];
// let p = document.createElement("p");
// p.innerHTML = `Email : ${s1["email"]}`;
// item.append(h1);
// item.append(p);
// container.append(item);


// item = document.createElement("div");
// item.classList.add("item");
// h1 = document.createElement("h1");
// h1.innerHTML = s2["name"];
// p = document.createElement("p");
// p.innerHTML = `Email : ${s2["email"]}`;
// item.append(h1);
// item.append(p);
// container.append(item);
