let input = document.querySelector("#inputForCountry");
let button = document.querySelector("button");
let list = document.querySelector("ul");
button.addEventListener("click", async () => {
	console.log("Button is clicked");
	console.log(input.value);
  removeList();
	let universities = await searchUniversity(input.value);
	console.log(universities);
	for (university of universities) {
		console.log(university.name);
		let addInList = document.createElement("li");
		addInList.innerHTML = university.name;
		list.appendChild(addInList);
	}
});
let url = "//universities.hipolabs.com/search?name=";
async function searchUniversity(country) {
	try {
		let link = await axios.get(url + country);
		return link.data;
	} catch (error) {
		console.log("error occured : ", error);
	}
}
function removeList() {
	let noUniName = document.querySelectorAll("li");
	for (uni of noUniName) {
		uni.remove();
	}
}
