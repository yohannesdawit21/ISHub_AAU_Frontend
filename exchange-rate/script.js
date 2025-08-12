const curreny_one = document.getElementById("currency-one");
const curreny_two = document.getElementById("currency-two");
const amount_one = document.getElementById("amount-one");
const amount_two = document.getElementById("amount-two");
const rateEl = document.getElementById("rate");
const swap = document.getElementById("swap");

//API link  https://open.exchangerate-api.com/v6/latest
function calculate(){
  // your code
const currenyEL_one = curreny_one.value;
const currenyEL_two = curreny_two.value;

fetch(" https://open.exchangerate-api.com/v6/latest")
  .then(res => res.json())
  .then(data => {
    const rate =  data.rates[currenyEL_two] / data.rates[currenyEL_one];
    rateEl.innerText = `1 ${currenyEL_one} = ${rate} ${currenyEL_two}`;
    amount_two.value = (amount_one.value * rate).toFixed(2);
});
}

// add evenet listener
curreny_one.addEventListener('change', calculate);
curreny_one.addEventListener('input', calculate);
curreny_two.addEventListener('change', calculate);
curreny_two.addEventListener('input', calculate);

swap.addEventListener('click', () =>{
//  Your code
  const temp = curreny_one.value;
  curreny_one.value = curreny_two.value;
  curreny_two.value = temp;

})

  calculate();