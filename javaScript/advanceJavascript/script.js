// function hello()
// {
//   console.log("hello called");
// }
// function demo(){
//   hello();
// }
// function one(){
//   return 1;
// }
// function two(){
//   return one() + one();
// }
// function three(){
//   let ans = two() + one();
//   console.log(ans);
// }
// three();
// let h1 = document.querySelector("h1");
// function changeColor(color,delay,nextColorChange){
//   setTimeout(()=>{
//     h1.style.color = color;
//     if(nextColorChange){
//       nextColorChange();
//     }
//   },delay);
// };
// changeColor("red",1000,()=>{
//   changeColor("orange",1000,()=>{
//     changeColor("blue",1000,null)
//   })
// });
function saveToDBS(data) {
	return new Promise((resolve, reject) => {
		let randomNumber = Math.floor(Math.random() * 5) + 1;
		if (randomNumber > 3) {
			resolve("Good Connection");
		} else {
			reject("Bad connection");
		}
	});
}
saveToDBS("Asad Ahmed").then(()=>{
  console.log("data is stored successfully");
})
.catch(()=>{
 console.log("Data is not stored");
})
