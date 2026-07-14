let marks = [89 , 85, 74 , 92 , 100 , 59];

let avg = 0;

for( let i = 0 ; i < marks.length; i++){
    avg += marks[i];
}

console.log((avg/marks.length).toFixed(2));
