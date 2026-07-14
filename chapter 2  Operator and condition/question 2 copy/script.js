const students = [
  { fullname: "Aarav Sharma", branch: "CSE", percentage: 78 },
  { fullname: "Vivaan Patel", branch: "CST", percentage: 65 },
  { fullname: "Aditya Verma", branch: "ECE", percentage: 82 },
  { fullname: "Krishna Singh", branch: "ME", percentage: 59 },
  { fullname: "Ishaan Gupta", branch: "CST", percentage: 71 },
  { fullname: "Rohan Das", branch: "EEE", percentage: 66 },
  { fullname: "Arjun Nair", branch: "CSE", percentage: 88 },
  { fullname: "Sai Kumar", branch: "CE", percentage: 74 },
  { fullname: "Yash Thakur", branch: "CST", percentage: 69 },
  { fullname: "Manav Joshi", branch: "IT", percentage: 91 },

  { fullname: "Rahul Mehta", branch: "CSE", percentage: 73 },
  { fullname: "Kunal Roy", branch: "ECE", percentage: 64 },
  { fullname: "Sneha Mishra", branch: "CST", percentage: 86 },
  { fullname: "Ananya Reddy", branch: "IT", percentage: 79 },
  { fullname: "Priya Sharma", branch: "EEE", percentage: 68 },
  { fullname: "Neha Sinha", branch: "CSE", percentage: 92 },
  { fullname: "Pooja Yadav", branch: "CE", percentage: 61 },
  { fullname: "Ritika Jain", branch: "CST", percentage: 84 },
  { fullname: "Simran Kaur", branch: "ECE", percentage: 77 },
  { fullname: "Tanya Kapoor", branch: "ME", percentage: 58 },

  { fullname: "Amit Choudhary", branch: "CSE", percentage: 81 },
  { fullname: "Sandeep Kumar", branch: "IT", percentage: 67 },
  { fullname: "Nikhil Agarwal", branch: "CST", percentage: 72 },
  { fullname: "Deepak Yadav", branch: "EEE", percentage: 63 },
  { fullname: "Harsh Vardhan", branch: "CE", percentage: 75 },
  { fullname: "Vikas Tiwari", branch: "CSE", percentage: 89 },
  { fullname: "Mohit Arora", branch: "ECE", percentage: 70 },
  { fullname: "Abhishek Singh", branch: "CST", percentage: 83 },
  { fullname: "Shubham Pandey", branch: "ME", percentage: 60 },
  { fullname: "Gaurav Malhotra", branch: "IT", percentage: 76 },

  { fullname: "Komal Verma", branch: "CSE", percentage: 90 },
  { fullname: "Nidhi Saxena", branch: "CST", percentage: 74 },
  { fullname: "Aarti Chauhan", branch: "ECE", percentage: 69 },
  { fullname: "Meera Iyer", branch: "EEE", percentage: 87 },
  { fullname: "Riya Bansal", branch: "IT", percentage: 62 },
  { fullname: "Sakshi Dubey", branch: "CE", percentage: 80 },
  { fullname: "Tanvi Arora", branch: "CSE", percentage: 85 },
  { fullname: "Divya Nair", branch: "CST", percentage: 73 },
  { fullname: "Kriti Sharma", branch: "ECE", percentage: 78 },
  { fullname: "Muskan Ali", branch: "ME", percentage: 66 },

  { fullname: "Lakshya Khanna", branch: "CSE", percentage: 82 },
  { fullname: "Parth Desai", branch: "IT", percentage: 71 },
  { fullname: "Aryan Kulkarni", branch: "CST", percentage: 77 },
  { fullname: "Dhruv Menon", branch: "EEE", percentage: 64 },
  { fullname: "Sahil Kapoor", branch: "CE", percentage: 68 },
  { fullname: "Varun Chawla", branch: "CSE", percentage: 93 },
  { fullname: "Naman Goyal", branch: "ECE", percentage: 75 },
  { fullname: "Raj Malviya", branch: "CST", percentage: 70 },
  { fullname: "Ujjwal Soni", branch: "IT", percentage: 88 },
  { fullname: "Lucky Sahu", branch: "CST", percentage: 33 }
];
const body = document.querySelector("body");

function printdetails(){


    for(  i = 0 ; i < 50 ; i++){
        const fname = document.createElement("h3");
        const newbranch = document.createElement("p");
        const newgrade = document.createElement("h5");


        fname.innerText = `Name : ${students[i]["fullname"]}`;
        newbranch.innerText = `Branch : ${students[i]["branch"]}`;

        let g = '';
        if( students[i]["percentage"] >= 80){
            g = 'A';
        }else if( students[i]["percentage"] >= 70 ){
            g = 'B'
        }else if( students[i]["percentage"] >= 60 ){
            g = 'C'
        }else if( students[i]["percentage"] >= 50 ){
            g = 'D'
        }else{
            g = 'F'
        }
        console.log(g);
        newgrade.innerText = `Grade : ${g}`;

        const box = document.createElement("div");
        box.className = "box";

        box.append(fname);
        box.append(newbranch);
        box.append(newgrade)

        body.append(box);

    }


}

printdetails();



