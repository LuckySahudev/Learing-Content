let price = [100, 200 , 300 , 400 , 500];
let discount = 10;

// we can only pring not be changed the element 
for( val of price){
    val += ((val*discount)/100);
    console.log("val = ", val);
}

// now we can be change 
for( let i = 0 ; i < price.length; i++){
    price[i] += ( price[i]*discount)/100;
    console.log("val = ",price[i]);
}