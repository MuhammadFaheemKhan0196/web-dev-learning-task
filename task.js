



// // let name2= prompt("Enter website Name");

// // const { cacheSignal } = require("react");


// // let fullName=name2.toUpperCase()+".COM";

// // let fullWeb="The address of website is "+fullName;

// // alert(fullWeb);










// // let fav=prompt("Enter your favourite Word");
// //  let showLen=fav.length
// //  console.log(showLen)


// //  let firstLetter=fav[0];
// //  let lastLatter=fav[fav.length-1];

// //  console.log(firstLetter,lastLatter);




// // let userInput=prompt("i love javascrept");
// // let updateSentence=userInput.replace("love", "Enjoy");

// // console.log(updateSentence);



// // let radamun= Math.floor(Math.random()*100)+1;
// // alert("lucky number is "+radamun);











// // let orgPrice=parseFloat(prompt("Enter original price"))
// // let disPrice=parseFloat(prompt("Enter original price"))


// // let Disprice= (orgPrice*disPrice)/100;


// // let finaPrice=orgPrice-Disprice;

// // alert("original Price " + orgPrice + "\nDiscount Price " +  disPrice + "\nFinal Price " + finaPrice)








// // const TodayDate= new Date()


// // console.log(TodayDate)



// // const TodayDat= new Date()



// // let day=TodayDat.getDate();
// // let month=TodayDat.getMonth()+1;
// // let year=TodayDat.getFullYear();


// // let formating= day + "/" + month + "/" + year



// // console.log(formating);









// // let date=new Date()


// // let newYear= new Date("January 1, 2026");

// // let remDate= newYear - date;

// // let daysLeft=Math.ceil(remDate /(1000*60*60*24));


// // alert("Days left under 2026 is " + daysLeft)





// // let num1=prompt("Enter First number ");

// // let num2=prompt("Enter 2nd number");


// // let cnum=Number(num1);
// // let cnum2=Number(num2);

// // let sum=cnum+cnum2;


// // alert("The sum of these two number is " +  sum)




// // let birthy=prompt("Enter you birth year");

// // let birthy1=Number(birthy);

// // let currentYear=new Date().getFullYear();


// // let age= currentYear-birthy1;

// // alert("your age is " + age)















// //task 2




// // let Fruits=["Apple", "Banana", "Mango", "Orange","Graphics"];


// // Fruits.push("Peach");
// // console.log(Fruits)

// // Fruits.unshift("tomato");
// // console.log(Fruits)

// // Fruits.pop();


// // let ArryNum=[2,4,6,8,10,12];


// // let DoubleNum=ArryNum.map(num=>num*2);


// // let greateraThen=DoubleNum.filter(num=>num>10);

// // console.log("Double the number is ",DoubleNum);

// // console.log("greater then 10 number is",greateraThen);






// // let mixArray=["apple", 20,"Mango",39,40,"Orange" ,true,false];


// // let numbers=mixArray.filter(item => typeof item  === "number")


// // let sum=numbers.reduce((total,num)=> total+num,0);


// // console.log("Number",numbers);
// // console.log("Sum",sum);






// // let students=["Ali","Sara","Ahmad","Hina", "Usman"];

// // students.sort();

// // console.log("Sorted", students);


// // students.reverse();

// // console.log("Reversed",students);


// // let HinaInc=students.includes("Hina");
// // console.log("Does Hina exist",HinaInc);





// // let numb=Array.from({length:5},()=> Math.floor(Math.random()*50)+1)
// // console.log("Number",numb);

// // let max=numb.reduce((a,b)=>(a>b ? a:b));
// // console.log("Maximum",max);



// // let min=numb.reduce((a,b)=> a<b ? a:b);
// // console.log("Minimum",min);




// // let cities=["Karachi","Peshawar","Kohat","Islamabad","Lahore","Queeta"];


// //   let cityString=cities.join("|");

// //   console.log(cityString);









// // Task 3







// // let userProfile={
// //     name:"Faheem",
// //     age:20,
// //     email:"fsau@gmail.com",
// //     isVerified:true,
// //     Hobbies:["Redaing", "Gaming","Writing"],

// //     displayInfo:function(){
// //         console.log(`Name:${this.name}`);
// //         console.log(`Age:${this.age}`);
// //         console.log(`Email:${this.email}`);
// //         console.log(`Hobies:${this.Hobbies}`);

// //     },
// //     updateEmail: function(newEmail){
// //         this.email=newEmail;
// //         console.log(`Updated email is: ${this.email}`)
// //     },

// //     addHobby:function(hobby){
// //         this.Hobbies.push(hobby)
// //         console.log(`Hobby added: ${hobby}`);
// //     }

// // }


// // console.log(userProfile.displayInfo());
// // console.log(userProfile.updateEmail());
// // console.log(userProfile.addHobby());

// // // console.log(userProfile);

// // console.log("Keys And Values");

// // for(let key in userProfile){
// //     if(typeof userProfile[key] !=="function"){
// //         console.log(`${key}: ${userProfile[key]}`);
// //     }
// // }

// // userProfile.country="Pakistan";
// // console.log("Added country:", userProfile.country);

// // delete userProfile.age;
// // console.log("property 'age' is delete");



// // console.log("Has prperty  'isVerified'" , userProfile.hasOwnProperty("isVerified"));












// //task 4




// function greeth(){


//     console.log("Hello Student");
// }

// greeth();






// function sum(a,b){
//     return  a+b;

// }
// sum(2,6);



// num;

// function isEven(){
//     if(num %2 === 0){

//     console.log(`${num} is even
//     `);
//     }

//     else{
//         console.log(`${num} is odd`);
//     }
// }

// isEven(1);




// function RectArea(length,width){
//     return length*width;
// }


// function findmaximum(a,b,c){
//     return Math.max(a,b,c);

// }




// function converMinuteToHour(hours){
//     return hours*60;

// }




// function square(){
//     return num*num;
// }






// function squareOfFunction(a,b){

//     return square(a)+ square(b)
// }







// const Multiple= function(a,b){
//     return a*b;


// }



// const welcome= function(){
//     console.log("Welcome to js");
// }














// function add(a,b){
//     return a+b


// }

// function sub(a,b){
//     return a-b;
// }


// function mult(a,b){
//     return a*b;
// }

// function divd(a,b){
//     if(b==0){
//         console.log("error in division");
//     }

//     else{
//         a/b
//     }
// }




// function  calculate(a,b, operator){
//    switch (operator.toLowerCase()) {
//         case "add":
//             return add(a, b);
//         case "subtract":
//             return subtract(a, b);
//         case "multiply":
//             return multiplyCalc(a, b);
//         case "divide":
//             return divide(a, b);
//         default:
//             return "Error: Invalid operator!";
//     }
// }














// (  function() {
//     console.log("js clss started");
//     const topic="Function";
//     console.log(`today topic${topic}`);
    
// }) ()     




// ( function(name){
//     console.log(`Welcome ${name}`);
// })("Sufyan")




// let square=(num)=> num*num;



// let greet= (name)=> console.log("Hello world",);





// let sum=(a,b,c)=> {a+b+c} 










let fruits=["banana","Mango","Apple", "Peach","Graphics"];

fruits.forEach(function(fruit){
     console.log(fruit);
 })





 let nums=[1,2,3,4,5,6,7,8,9,10,11,12,13,14];


 nums.forEach(num=>{
    console.log(num*2);
 })

 let nummber=[1,2,3,4,5,6,7,8,9,10,11,12,13,14];

nummber.forEach((num2,index)=>{
    console.log(index + ":" + num2);
})