// take use input then create array then use reduce method . 

let n = prompt("Enter a Number : ");
let arr = [];

for(let i = 0 ; i < n ; i++){
    arr.push(i+1);
}
console.log(arr);

let sum = arr.reduce((pre,curr)=>{
    return pre + curr;
})
console.log("Sum of array elements is : "+sum);

let product = arr.reduce((pre,curr)=>{
    return pre * curr;
})
console.log("Product of array elements is : "+product);