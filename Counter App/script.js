const countValue=document.getElementById("count");
const decreaseBtn=document.getElementById("decrease");
const resetBtn=document.getElementById("reset");
const increaseBtn=document.getElementById("increase");


 let count=0;

 function updateDisplay() {
  countValue.innerText=count;


   if (count > 0) {
    countValue.style.color = "lightgreen";
  } else if (count < 0) {
    countValue.style.color = "red";
  } else {
    countValue.style.color = "white";
  }

 }
 decreaseBtn.addEventListener("click",()=>{
  count--;
  updateDisplay();

 });
 resetBtn.addEventListener("click",()=>{
  count=0;
  updateDisplay();

 });
 increaseBtn.addEventListener("click",()=>{
  count++;
  updateDisplay();

 });