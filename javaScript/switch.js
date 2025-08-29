// let num = prompt("Enter a number : ");
// if(num%10==0)
// {
//   console.log("Good");
// }
// else{
//   console.log("Bad");
// }
//task 2
// let name = prompt("enter your name :");
// let age = prompt("enter your age : ");
// let message = `${name} is ${age} years old.`;
// alert(message);
// let quarter  = prompt("enter the quarter to know the months : ");
// let num  = Number(quarter);
// switch(num)
// {
//   case 1:
//     console.log("January , February , March");
//     break;
//   case 2:
//     console.log("April , August , Spetember");
//     break;
//   case 3:
//     console.log("July , May , Spetember");
//     break;
//   case 4:
//     console.loh("October , November , December" );
//     break;
//    default:
//     console.log("Error");
// }
// task 4
// let str = prompt("Enter a string to check if it golden or not : ");
// if(str.length>5 && str[0]=="A" || str[0] =="a")
// {
//   console.log("The string is golden ! ");
// }
// else {
//   console.log("Your string is not golden");
// }
//task 5
// let num = prompt("Enter three numbers : ");
// if(num[0]>num[1] && num[0] >num[2])
// {
//   console.log(`${num[0]} is the largest number from three`);

// }
// else if(num[1]>num[0] && num[1]>num[2])
// {
//   console.log(`${num[1]} is the largest number`);

// }
// else
// {
//   console.log(`${num[2]} is the largest number`);
// }
// let msg  = "help!";
// console.log(msg.trim().toUpperCase());
// let name = "Apna college";
// console.log(name.slice(5).replace('l','t'));
// let name = "asad ahmed";
// let str = {"asad","yasir"};
// arrays me push , pop , unshift , and shift
//  let start = ["january","july","march","august"];
//  start.shift();
//  start.shift();
//  start.unshift("june");
//  start.unshift("july");
//  console.log(start);
// array methods for dsa : indexof and include that searches for value inside an array and returns index and boolean
//two more methods for dsa those are concat and reverse
// sort method for arrays
// let arr = ["january", "july", "march", "august"];
// arr.slice(0,1,"july","june");
// console.log(arr.slice(0, 1, "july", "june"));
// newArr.unshift("june");
// newArr.unshift("july");
// console.log(newArr);
// let lang  =["c","c++","html","javascript","python","java","c#"];
// console.log(lang.reverse());
// let str = "ilovecoding";
// let newStr  = str.slice(1,4);
// console.log(newStr);

// checking how splice works
// let myArr = ['asad','yasir','ali','amna','noor'];
// myArr.splice(0,1,'Ahmed');
// console.log(myArr);
// let arr = ['january','july','march','august'];
// arr.splice(0,2,'july','june');
// console.log(arr);
// let game = [
// 	["x", "", "o"],
// 	["", "x", ""],
// 	["o", "", "x"]
// ];
// game[0].splice(1,1,'o');
// console.log(game);
// let n = prompt("Enter a number : ");
// let arr = [1,2,3,3,4,5,6,9];
// let newArr = arr.splice(0,n);
// console.log(arr);
// let str = prompt("Enter a string : ");
// if(str===null || str.trim()==="")
// {
//   console.log("The provided string is blank");
// }
// let js = prompt("Enter a string :");
// let n = prompt("enter a name  : ");
// if(js.indexOf(n)!= -1)
// {
//   console.log("name is present in the string");
// }
// else{
//   console.log('name is not present in the string');
// }
// let n = prompt("Enter a number :");
// for(let i = 1 ; i <= n ; i++)
// {
//   if(i%2!==0)
//   {
//     console.log(i);
//   }
// }
// let favMovie = "avatar";
// while(1)
// {
//   let GuessMovie = prompt("Enter you guess for Fav movie :");
//   if(GuessMovie===favMovie)
//   {
//     console.log("COngratulations ! you have made a correct guess ");
//     break;
//   }
// }
// let Num = prompt("Enter the number you want to display the table : ");
// for(let i = 1 ; i <= 10 ; i++)
// {
//   console.log(`${Num} * ${i} = ${Num*i}`);
// }
// let heroes  = [['ironman','spider man','thor'],['thor','wondar woman','alexa','lucifer']];
// for(let i = 0 ; i < heroes.length ; i++)
// {
//   for(let j = 0 ;j <heroes[i].length;j++)
//   {
//     console.log(`${heroes[i][j]}`);
//   }
// }
// let cars = ['corolla','honda','city','civic','grande','ford','mustang','revo'];
// for(car of cars)
// {
//   console.log(car);
// }
// let list = [];
// while(1)
// {
//   console.log("Welcome to to do list applciations ");
//   let operation = prompt("Please select what function you want to perform  1- List 2- Add tasks 3-Delete 4- quit:");
//   if(operation==1)
//   {
//     if(list.length>0)
//     {
//       console.log("Displaying list :");
//       for(item of list)
//       {
//         console.log(item);
//       }
//     }
//     else{
//       console.log("please add some tasks before checking them");
//     }
//   }
//   else if(operation==2)
//   {
//     let task = prompt("Please enter the task name to add in the list :");
//     list.push(task);
//     console.log(`${task} is successfully added in the list`);
//   }
//   else if(operation==3)
//   {
//     let del = prompt("Please enter the task name to delete from the list:");
//     list.splice(list.indexOf(del),1);
//    console.log("Successfully deleted ", del ," from the list");
//   }
//   else if(operation==4)
//   {
//     break;
//   }
//   else{
//     console.log("Invalid operation");
//   }

// }
// let arr = [1, 2, 3, 4, 1, 2, 3, 4, 4, 5, 6, 7];
// let num = prompt("Enter a number to delete all its occurance :");
// for (item of arr) {
// 	if (num == item) {
// 		arr.splice(arr.indexOf(item), 1);
// 		console.log(`${item} is deleted`);
// 	}
// }
//console.log("all occurance of " , num , " is deleted successfully");
// let arr = [1, 2, 3, 4, 1, 2, 3, 4, 4, 5, 6, 7];
// let num = prompt("Enter a number to check its count :");
// let count = 0;
// for (item of arr) {
// 	if (num == item) {
// 		count++;
// 	}
// }
// console.log(`count of ${num} is ${count}`);
// let num = 287152;
// let sum = 0;
// while(num!=0)
// {
//   let lastDigit = num%10;
//   num=Math.floor(num/10);
//   sum+=lastDigit;
// }
// console.log(sum);
// let n = prompt("enter a number to find the factorial :");
// let factorial = 1;
// while(n!=0)
// {
//   factorial*=n;
//   n--;
// }
// console.log(factorial);
// let arr = [1,2,3,4,5,2,3,4,99];
// let max = 0;
// for(let i = 0 ; i < arr.length ; i++)
// {
//  if(max<arr[i])
//  {
//   max = arr[i];
//  }
// }
// console.log(`max number from the given array is ${max}`);
// const twitterPost = {
//   username : 'Asad Ahmed',
//   content : 'informative',
//   2 : 999,
//   reposts : 10,
//   tags : 33
// }
// two ways to access the data
//first way : using objectname and then the key name in double quotes in[];
//second way is objectname.keyname
// const classInfo = {
//   asad:{
//     name : "asad",
//     grade : "A"
//   },
//   yasir:{
//     city  : "Multan",
//     grade :"A"
//   },
//   ali:{
//     city : "multan",
//     grade :"A"
//   }
// }
// const arrOfObjects = [
//   {name : "asad",
//     semester : 3
//   },
//   {
//     name : "yasir",
//     semester : 3
//   },
//   {
//     name : "Ali",
//     semester : 1
//   }
// ];
//Number guessing game
// while (true) {
// 	let randomNumber = Math.random();
// 	randomNumber = Math.floor(randomNumber*10);
// 	let userGuess = prompt("Guess a number between 0 and 10 :");
// 	if (userGuess == randomNumber) {
// 		alert("You have made a correct Guess");
// 		break;
// 	} else {
// 		alert(`Try again! The number was ${randomNumber}`);
// 	}
// }
// generating a random number between 100 and 1
// console.log(Math.floor(Math.random()*100));
//generating a random from 90 to 95
// console.log(Math.floor(Math.random()*5)+90);
// let dicevalue = Math.floor((Math.random()*6)+1);
// console.log(dicevalue);
// const Car = {
//   name : "Corolla",
//   model : "grande",
//   color : 'purple'
// }
// let Num = Math.floor((Math.random()*6)+1);
// console.log(Num)
// const Person = {
//   name : "rodrio",
//   city : "Paris",
//   age : 10
// };
// Person.city = "new york";
// let arr = [];
// let value = prompt("Enter a value : ");
// function addInArr(value)
// {
//   arr.push(value);
// }
// function printPoem()
// {
//   console.log("twinkle twinke little star , how pagal you are");
// }
// function roleDice()
// {
//   let diceNum = (Math.floor(Math.random()*6)+1);
//   console.log(diceNum);
// };
// roleDice();
// let person = [];
// function addObjectValue(name,age,address,contact)
// {
//   person.push({
//     username : name,
//     userage : age,
//     useraddress : address,
//     usercontact : contact
//   })
// };
// function avgOfThree(a,b,c)
// {
//   console.log(`The average of three numbers is${(a+b+c)/3}`);
// };
// avgOfThree(10,10,10);
// avgOfThree(4,5,6);
// avgOfThree(3,9,6);
// function multi(num)
// {
//   for(let i = 1 ; i <= 10 ; i++)
//   {
//     console.log(` ${num} * ${i} = ${num*i}`)
//   }
// };
// multi(3);
// multi(5);
// multi(7);
// multi(10);
// function isAdult(age)
// {
//   if(age>=18)return true;
//   else
//     return false;
// };
// function returnSum(n)
// {
//   let sum = 0;
//   for(let i = 1 ; i <= n ; i++)
//   {
//     sum+=i;
//   }
//   return sum;
// }
// let arr = ['asad','yasir','bogi'];
// function concat(arr)
// {
//   concatString = '';
//   for(str of arr)
//   {
//     concatString+=str;
//   }
//   return concatString;
// }
// let max = function(a,b){
//   return a>b?a:b;
// }
// function checkLargerNumber(arr,n)
// {
//   let newArr = [];
//   for(let i = 0 ; i <= arr.length ; i++)
//   {
//     if(arr[i]>=n)
//     {
//       newArr.push(arr[i]);
//     }
//   }
//   return newArr;
// };
// function extractUnique(str)
// {
//   let uniqueChr = [];
//   for(let i = 0 ; i < str.length ; i++)
//   {
//     if(uniqueChr.indexOf(str[i])==-1)
//     {
//       uniqueChr.push(str[i]);
//     }
//   }
//   return uniqueChr;
// };
// function bigName(countries)
// {
//   let result = countries[0];
//   for(let i = 0 ; i < countries.length ; i++)
//   {
//     if(result.length < countries[i].length)
//     {
//       result = countries[i];
//     }
//   }
//   return result;
// };
// function countVowel(str)
// {
//   let count = 0;
//   for(char of str)
//   {
//     if(char=='a'|| char == 'e' || char == 'i' || char == 'o'|| char == 'u')
//     {
//       count++;
//     }
//   }
//   return count;
// }
// function generateRandomNumber(start,end)
// {
//   let randomNumber = Math.floor((Math.random()*end)+start);
//   console.log(randomNumber);
// }
// let str = "asbcdefkks";
// console.log(str.indexOf(str[2]));
// let newStr = 'a';
// console.log(newStr.indexOf(str[1]));
// let classOfKids = {
//   add: function(a,b){
//     return a+b;
//   },
//   multiply(a,b){
//     return a*b;
//   }
// }
// let sum = function(a,b){
//   return a+b;
// }
// or 
// let sum = (a,b)=>{
//   return a+b; 
// }
// let evenOddtest = (n)=>(n%2==0?"even":"odd");
// let cube  = (n)=>n**3;
// function displayText()
// {
//   console.log("displaying from out side the timeout function");
// }
// setTimeout(displayText(),5000);
// let id = setInterval(()=>{
//   console.log("p4pkao");
// },2000);
// clearInterval(id);
// let student = {
//   name : "aman",
//   age : 18,
//   getName : function(){return this.name;},
//   getAge : ()=>{
//     setInterval(()=>{console.log("My name is ",this.name);},2000);   
//   }
// }
// let averagearrows = (arr)=>{
//   let avg = 0;
//   for(num of arr)
//   {
//     avg+=num;
//   }
//   let FinalAvg = (avg/arr.length);
//   return FinalAvg;
// }
// let isEven = (n)=>{return n%2==0?"even":"odd";}
// const object = {
//   message: 'Hello World',
//   logMessage()
//   {
//     console.log(this.message);
//   }
// };
// setInterval(object.logMessage(),1000);
// let length  = 4;
// function callback()
// {
//   console.log(this.length);
// }
// let length = 4;

// function callback() {
//   console.log(this.length);
// }

// const obj = {
//   length: 5,
//   method: function(callback) {
//     callback();  // Here, `this` is NOT obj!
//   }
// };

// obj.method(callback); // Logs: 0 (or undefined)
// let arr = [1,2,3,4,5];
// for(element of arr)
// {
//   console.log(element);
// }
// let arr = [1,2,3,4,5];
// let newArr = arr.map((element)=>{
//   return element**2;
// });
// console.log(newArr);
// arr.forEach(  (el)  =>  {
//   console.log(el);
// }
// );
// let arr = [1,2,3,4,5];
// let newArr = [];
// let i = 0;
// for(el of arr)
// {
//   newArr[i] = el*2;
//   i++;
// }
// let newArr = arr.map((el)=>{return el*2;});
// console.log(newArr);
// let students = [
//   {
//     name : "asad",
//     grade : 89
//   },
//   {
//     name : "yasir",
//     grade :100
//   },
//   {
//     name : "ali",
//     grade : 100
//   }
// ];
// let GpaStudents = students.map((el)=>{return el.grade/10;});
// console.log(GpaStudents);
// let passedStudents = GpaStudents.filter(el=>el>9.5?true:false);
// let allStudents = students.every((el)=>{
//   return el.grade>50;
// });
// console.log(allStudents);
// let num   = [1,2,3,4];
// let finalVal = num.reduce((res,el)=>res+el);
// let arr = [1,2,3,4,5,6,7,8,9];
// let maxArrNum = arr.reduce((max,el)=>{
//   if (max < el) {
// 		return el;
// 	}
//   else{
//     return max;
//   }
// })
// let arr = [1,20,30,40,50];
// let check = arr.every((el)=>el%10==0);
// console.log(check);
// function getMin(arr)
// {
//   return arr.reduce((min, el) => (min > el ? (min = el) : (min = min)));
// }
// console.log(Math.min(...arr));
// let str = 'asadahmed';
// let newStr = str.map((el)=>el.toUpperCase)
// let arr = [1,2,3,4,5];
// let squareAndSum = arr.reduce((sum,el)=>{
//   el=el**2;
//   return sum+el;
// });
// console.log(squareAndSum/arr.length);
// let doubleArg = function(arr,...arg){
//   let nArr =[...arr,...arg.map((el)=>el*2)]; 
//   return nArr;}
let val = document.querySelector('.spiderman-img');
console.dir(val);
val.classList.add('green');