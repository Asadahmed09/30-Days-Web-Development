// let url = "https://catfact.ninja/fact"
// let p = document.querySelector("p");
// async function response(){
//   let res = await axios.get(url);
//   p.innerHTML = res.data.fact;
// }
// let button = document.querySelectorAll("button");
// let image = document.querySelector("img");
// let dogUrl = "https://dog.ceo/api/breeds/image/random";
// button[1].addEventListener("click", async () => {
//   try {
// 		let img = await axios.get(dogUrl);
// 		image.src = img.data.message;
// 		console.log(img.data.message);
// 	} catch (e) {
// 		return e;
// 	}
// });
// let url = "https://icanhazdadjoke.com/";
// async function GetJokes(){
//   try{
//     const config = {headers : {Accept : "application/json"}}; 
//     let joke = await axios.get(url,config);
//     console.log(joke.data.joke);
//   }catch(error){
//     console.log("error : " , error);
//   }
// }
async function fetchAPI(){
  let api = await fetch("https://icanhazdadjoke.com/" , {headers : {accept : "application/json"}});
  let actualApi = await api.json();
}