arr = [ 1 , 2 , 3 , 4 , 5 , 7, 6 , 8 , 9 , 0]
n = arr.length;
console
for(let i = 0 ; i < n ; i++){
    console.log(arr[i])
}
arr.push(3);
n = arr.length;
console.log(arr);
arr.pop(); // removes last element
console.log(arr);
arr.unshift(2); // add a number at first 
console.log(arr);
arr.shift() // remover from first 
console.log(arr)

arr.sort();
console.log(arr);

console.log(maxProduct(arr))
function maxProduct(arr){
    arr.sort();
    return arr[arr.length - 1] * arr[arr.length-2];
}