// we are given array of marks of students filter out of the marks of of the student that scored 90+;

let marks = [30, 45 , 60 , 90 , 95 , 98 , 80 , 70 ];

let marks90 = marks.filter((val)=>{
    return val >= 90;
})
console.log(marks90);