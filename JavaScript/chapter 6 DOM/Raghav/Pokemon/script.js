let main = document.getElementById("main");
var s = "";
var  arr = ["pokemon-png-27.png",
"OIP.webp",
"https://i.pinimg.com/736x/7a/dc/15/7adc1598af5609de056f2f8e53402f9c.jpg",
"https://i.pinimg.com/736x/8d/cd/3e/8dcd3e3dfddff628241e0640ee60b170.jpg",
"https://i.pinimg.com/1200x/30/bc/3b/30bc3b60fa9fc9588390f45c4af1680c.jpg",
"https://i.pinimg.com/1200x/49/d3/b7/49d3b71e51cc7e58b28de3c8e0a17d5a.jpg",
"https://i.pinimg.com/736x/9c/d0/85/9cd085edaca2e02b3487a2cbf7a6b1fc.jpg",
"https://i.pinimg.com/736x/c0/a7/33/c0a733ad81c17f093fbc48adcbeb5f03.jpg",
"https://i.pinimg.com/1200x/4e/97/d0/4e97d0f7c6d167c1eb29e920220cafa3.jpg"]
for( i = 1 ; i <= 36; i++){
    let x = Math.floor(Math.random() * arr.length );
    s+= `<div class="card"><img src="${arr[x]}" ></div>`
}
main.innerHTML = s;

