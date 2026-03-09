
const button= document.getElementById("changeBtn");
const clrcode=document.getElementById("colorCode");

button.addEventListener("click",changecolor);

function changecolor(){
  const newcolor= getrandomcolor();
  document.body.style.background=newcolor;
  colorCode.textContent=newcolor;


}
function getrandomcolor(){
  const letters = "0123456789ABCDEF";
  let color="#";
  for(let i=0;i<6;i++){
    color+=letters[Math.floor(Math.random() * 16)];

  }
  return color;
}