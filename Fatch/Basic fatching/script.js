// basic 1st term 
// const URL = "https://catfact.ninja/facts";

// let promise = fetch(URL);
// console.log(promise)

const factpara = document.getElementById("para");

// 2nd term async 
const URL = "https://catfact.ninja/facts/";

// te get a responce from a api is a asyncronous task so we use await 

// using async to fetch tha data 
// const getFacts = async() => {
//     let response = await fetch(URL);
//     console.log(response);  // json 
//     // convert the json resopnse to json js object form to use it 
//     let data = await response.json();

//     // use the data to get another atributes of data 
//     // console.log(data.data);
//     // console.log(data.data[0].fact);

//     factpara.innerText = data.data[0].fact;
// }


// using chaining for get data
function getFacts(){
    fetch(URL)
    .then((response) =>{
        console.log(response);
        return response.json();
    })
    .then((data)=>{
        console.log(data);
        factpara.innerText = data.data[0].fact;
    })

}
