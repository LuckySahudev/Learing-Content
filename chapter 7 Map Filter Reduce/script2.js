let arr = [1 , 2 , 3 , 4, 5];
console.log("Original array is : "+arr);
// for each loop is use when we want to do some operations on each element in a array.
console.log("For Each loop output");
arr.forEach((val , idx , arr)=>{
    console.log(val);
})

// map is use when we want to do some operations on each element in a array and want a new array which have our output array.
console.log("Map Method output : (cube of element) ");
let arr1 =  arr.map((val)=>{
    return val*val*val;
})
console.log(arr1);

// Filter is use when we want to filter some condition form a array and want an new array which have only filter elements.

console.log("Filter method output : (Greaterthen 3)");
let arr2 =  arr.filter((val)=>{
    return val > 3 ;
})
console.log(arr2);



console.log("reduce method output : (maximum) ");
let value =  arr.reduce((pre,curr)=>{
    // if(pre > curr) return pre;
    // else return curr;
    return pre > curr ? pre : curr ;
})
console.log(value);

