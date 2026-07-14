const basurl = "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/usd.json";
// const dropdownfrom = document.querySelector(".from select");
// const dropdownto = document.querySelector(".to select");

const btn = document.querySelector("button")
const dropdowns = document.querySelectorAll(".dropdown select")
const fromcurr = document.querySelector(".from select");
const tocurr = document.querySelector(".to select");


// for( code in countrylist){
//     dropdownfrom.innerHTML += `<option value="${code}">${countrylist[code]}</option>`;
//     dropdownto.innerHTML += `<option value="${code}">${countrylist[code]}</option>`;
// }

for( let select of dropdowns ){
    for(currCode in countrylist){
        let newOption = document.createElement("option");
        newOption.innerText = currCode;
        newOption.value = countrylist[currCode];
        if( select.name === "from" && currCode ==="USD"){
            newOption.selected = "select"
        }
        if( select.name === "to" && currCode ==="INR"){
            newOption.selected = "select"
        }
        select.append(newOption)
    }

    select.addEventListener("change", (evt) =>{
        console.log(evt.target);
        updateFlag(evt.target);
    })
}


const updateFlag = (element) =>{

    let currCode = element.value;
    let newSrc = `https://flagsapi.com/${currCode}/flat/64.png`
    let img = element.parentElement.querySelector("img") 
    img.src = newSrc;
}

btn.addEventListener("click", async (evt) =>{
    evt.preventDefault();
    updateExchangeRate();
    
})


const updateExchangeRate = async () =>{

    let amount = document.querySelector(".amount input");
    let amtvalue = amount.value;
    if(amtvalue === "" , amtvalue <= 0){
        amount.value = 1;
        amtvalue = 1;
    }

    const from = fromcurr.options[fromcurr.selectedIndex].text.toLowerCase();
    const to = tocurr.options[tocurr.selectedIndex].text.toLowerCase();
    
    let URL = `https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/${from}.json`

    let resopnse = await fetch(URL);
    let data = await resopnse.json();
    let exrate = data[from][to];

    let msg = document.querySelector(".msg");
    msg.innerText = `${amtvalue} ${from.toUpperCase()} = ${amtvalue*exrate.toFixed(2)} ${to.toUpperCase()}`;


}

window.addEventListener("load", () =>{
    updateExchangeRate();
});
