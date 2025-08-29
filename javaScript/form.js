let form = document.querySelector("form");
form.addEventListener("submit",function(event){
  event.preventDefault();
  console.log("prevented default and form submitted");
  let username = document.querySelector("input");
  alert(username.value);
});
form.addEventListener("click",function(){
  this[1].style.backgroundColor = "green";
})