let str = "    lucky sahu      ";
console.log(str);
console.log(str[0],str[1]);

console.log(`The name of candidate is : ${str}`);

console.log(str.length)

str = str.toUpperCase();
console.log(str);

str = str.trim();
console.log(str);

console.log(str.slice(0,5));   // Ending value is non exclusive 
console.log(str.charAt(3));    // print index 3 means k 

let str1 = str.slice(0,6);
console.log(str1);
let str2 = str.slice(6,10);
console.log(str2)

console.log(str1.concat(str2));  // by the help of + operator we can also concat strings . 

console.log(str2.replace("U","u"));     
console.log(str.replaceAll("U","u"));