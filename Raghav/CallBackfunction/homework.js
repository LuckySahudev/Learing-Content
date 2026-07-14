let n = 10;
// for( let i = n ; i >= 0; i--){
//     setTimeout(() => print(i),((n-i)*1000));
// }

// function print(i){
//     console.log(i);
// }

// for( let i = 1; i <= n ; i++){
//     setTimeout(function(){
//         console.log(i);
//     },i*1000)
// }

for( let i = n; i >= 0; i--){
    setTimeout(function(){
        let temp = Math.floor(Math.random()*7);
        if(temp == 0 ) temp += 1;
        console.log(temp)
    },(n-i)*500)
}