document.addEventListener('DOMContentLoaded', function() {
//select the elements btn and box
const colorBtn = document.getElementById("change-color-btn");
const ColorBox = document.getElementById("color-box");

//get a random color from getRandomColor function 
function getRandomColor(){
let color = ('#' + Math.floor(Math.random() * 16777215).toString(16));
return color;
}

//give the value of the random color into color box container while clicking on the change color button 
colorBtn.addEventListener("click", ()=>{
    ColorBox.style.backgroundColor=getRandomColor();
  });
});