let box = document.querySelector(".container");
let btn = document.querySelector("button");
let heading = document.querySelector("h1");
function generateRandomRGB(){
  let r = Math.floor(Math.random() * 256);
	let g = Math.floor(Math.random() * 256);
	let b = Math.floor(Math.random() * 256);
  return `rgb(${r},${g},${b})`;
}
btn.addEventListener("click",function(){
  let color = generateRandomRGB();
  box.style.backgroundColor = color;
  heading.innerHTML = color;
});
let inp = document.querySelector("input");
inp.addEventListener("keydown",function(){
  this.style.backgroundColor = generateRandomRGB();
})