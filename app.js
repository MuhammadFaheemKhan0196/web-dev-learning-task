// // // 

// const { createContext } = require("react");


// // let Fruits=["banana", "apple"];
// // Fruits.push("Mango")
// // console.log(Fruits)
// // Fruits.unshift("Orange")
// // console.log(Fruits)
// // let fs= Fruits.indexOf("apple");
// // console.log(fs);




 


// // for(i=1; i<=200; i++){
// //     console.log("Number:", i)
// // }



// //premative 
// //non premative data type
// // let a=20;
// //  let b=a;
// // b=30;
// // console.log( "a =",a)
// // console.log("b =" ,b)



// // let arr1=[1,2,3];
// // let arr2=arr1;
// // arr2.push(4);
// // console.log(arr1)
// // console.log(arr2)


// //premative
// //number 
// //big int
// //string
// //bool
// //null
// //undefined
// //symbol




// //non premitive
// //object
// //array
// //function

// // console.log(typeof null);
// // console.log(typeof undefined);
// // console.log(Math);
// // console.log(Math.round(4.6));
// // console.log(Math.floor(4.6));
// // console.log(Math.random());
// // const` min = 1
// // const max =100
// // let randomNumber = Math.floor(Math.random()*(max-min+1)+min);
// // console.log(randomNumber);








// // let num= 18;
// // let numw2=800000000000n;
// // let name1="Faheem"
// // let a=true;
// //null empty:
// //let name; Undefind not assign vale
// // console.log(typeof(name1));





// //Conversion
// // let num="33";
// // let numConversion=Number(num);
// // console.log(  typeof(numConversion));
// 9
// // console.log(typeof(num))



// // let name2="Faheem0196";
// // let convertName=Number(name2);
// // console.log(typeof(convertName));
// // console.log(convertName);








// // let value=-3;
// // let negValue=-value;
// // console.log(negValue);



// //concatnation

// // let name1="Faheem";
// // let name2="Sufyan";
// // let name3=name1+name2;

// // console.log(name3);




// // console.log("Faheem"+2);
// // console.log(2+2  ,"Faheem");
// // console.log("Faheem"+ 2+2);




// //== cheack       //=== Strick cheak   Equility operator

// // console.log("2"===2);

// // console.log("22"==2);






// //valid way for concatnation
// // let name2="Faheem";
// // let value=20;

// // console.log(`Hello My Name is ${name2}`);
// // console.log(`And the value is is ${value}`);






// // String


// // let name5="Faheem";

// // console.log(name5.toUpperCase());
// // console.log(name5 [0]);
// // console.log(name5 [1]);
// // console.log(name5 [2]);
// // console.log(name5 [3]);


// // // console.log(name5.indexOf("e"));

// // // // index of String
// // // console.log(name5.indexOf("d"));


// // // //give number that it give letter
// // // console.log(name5.charAt(2));
// // // console.log(name5.charAt(5));



// // // // length of String
// // // console.log(name5.length);
// // // let fs="Muhammad Faheem Khan"
// // // const newString=fs.substring(10,18);
// // // console.log(newString);




// // // let fs="Muhammad Faheem Khan"
// // // const newString=fs.slice(10,18);
// // // console.log(newString);







// // //Spacing
// // let sf="        Faheem        ";
// // console.log(sf);
// // console.log(sf.trim());




// // // creating object 
// // // const balance=new Number(100);
// // // console.log(balance);


// // // console.log(balance.toString().length)


// // // kind of object  Creating
// // // const balance=new String("Faheem");
// // // console.log(balance.to);






// // let myDate=new Date();

// // console.log(myDate);


// // let newDate=new Date("01-4-2025");

// // console.log(newDate);



// // console.log(Date.now(1000));












// //Array; is non premative datatype           shallow copy  concept


// const arr=[1,2,3,4,5]
// const arr2=[1,2,3,4,5,"Faheem"]
// console.log(arr)
// console.log(arr2)
// console.log(arr2[5]);



// const arr3=["Faheem", "Sufyan" , "Safwan"];


// console.log(arr3);



// const arr4=[1,2,3,4,5,6,7,8,9]
// //

// // arr4.push(10)
// console.log(arr4)

// arr4.pop()
// console.log(arr4)


// arr4.shift()

// console.log(arr4)

// arr4.unshift(22)
// console.log(arr4)


// console.log(arr4.includes(3))


// //join array


// //if we goin two array the type is string 


// arr5=[1,2,3,4,5];
// arr6=[11,22,33,44];
// arr7=arr5.concat(arr6);
// console.log(arr7);

// // spread operator
// arr8=[...arr5,...arr6]
// console.log(arr8);



//slice  splice


// arr9=[1,2,3,4,5,6,7,7,7,8,8,9,9,];
// console.log("A", arr9) ;
// const array10=arr9.slice(1,3);
// console.log(array10);

// console.log(arr9);
// const array11=arr9.slice(1,3);
// console.log(arr10);



//flat


// let myarr=[1,3,4,[4,5,3,6,[5,6,3,5,3]]]

// let myarr2=myarr.flat(Infinity)
// console.log(myarr2);







// let Fruits=["Apple", "Banana", "Mango", "Orange","Graphics"];


// Fruits.push("Peach");
// console.log(Fruits)

// Fruits.unshift("tomato");
// console.log(Fruits)

// Fruits.pop();


// let ArryNum=[2,4,6,8,10,12];


// let DoubleNum=ArryNum.map(num=>num*2);


// let greateraThen=DoubleNum.filter(num=>num>10);

// console.log("Double the number is ",DoubleNum);

// console.log("greater then 10 number is",greateraThen);






// let mixArray=["apple", 20,"Mango",39,40,"Orange" ,true,false];


// let numbers=mixArray.filter(item => typeof item  === "number")


// let sum=numbers.reduce((total,num)=> total+num,0);


// console.log("Number",numbers);
// console.log("Sum",sum);














//fuction
//make a modular code



// function helloworld(){
// console.log("hello")
// console.log("hello")
// console.log("hello")
// console.log("hello")
// console.log("hello")
// console.log("hello")

// }

// helloworld()
// console.log("faheem ");
// helloworld()

// function addNum(num1,num2){
//     num3 = num1+num2;
//     return `the sum is ${num3}`
// }

//  console.log(addNum(2,4));



//store multiple num
// function addNum(...num){

//     return `the sum is ${num}`
// }

//  console.log(addNum(2,4,6,8,9));





//Assesing object in fuction


// let User={
//     name: "Faheem",
//     Age:20,
//     Email: "abc@gmial.com",
//     isVerified: false
// }

// let User2={
//     name: "Faheem2",
//     Age:21,
//     Email: "abc@gmial.com",
//     isVerified: false
// }






// function DisplayUser(MyUser){

// console.log(`user name is ${MyUser.name}`);
// }

// DisplayUser(User);
// DisplayUser(User2);








// Array


// const FS=["Sufyan", "Faheem","Sufwan", "Khalid"];


// function displayArr(myArry){
//     return myArry;
// }


// console.log(displayArr(FS));




// scope {}



// let a=30;
// const b=320;
// var c=40;

// console.log(a,b,c);
// let a=100;
// var b=100;
// if(true){
//     let a=4
//     console.log(b);
//     var b=5
//     console.log(a);
//     console.log(b);
// }


// console.log(a);
// console.log(b);






// 



// function fun1(){
//     const userName="jhon"
//     function fun2(){
//         const Web="Youtube"
//         console.log(userName);
//     }
//     // console.log(Web);
//     fun2();

// }

// fun1();








//function Expression


// let name1= function (num){
//     return num+1;
// }


// console.log(name1(30));










// sf()

// function sf(){
//      console.log("HelloWorld");
// }





// fss()

// let fss= function (num2){

// return num2-1;
// }


// IN function expression the hiosted is not possible  but in normal function the hiosted is not possible








//Arrow Function
  
//explict return

// let ffss= (num1,num2)=>{
//     console.log("Hello WORLD");
//     return num1+ num2
// }

// ffss()





//implicit return
// let ffss= (num1,num2)=> num1+num2

// ffss()





// iife imiditly invoke fuction expression






//  (function fss() {
//     console.log("Hello  World");
// })();



//  (function jss() {
//     console.log("Hello  World");
// })()





//control flow (if , else )
    // const temp = 40;
    // if (temp ==40){
    //     console.log("love u ");
    // }
    // else if(temp>=40){
    //     console.log("nikal loery");
    // }
    // else{
    //     console.log("bag bsk");
    // }
    //  const temp = 40;
    // if (40==="40"){
    //     console.log("love u ");
    // }
    // else if(4>=41){
    //     console.log("nikal loery");
    // }
    // else{
    //     console.log("bag bsk");
    // }






//     //switch
// switch(12){
//     case 13:
//         console.log("its non of months ");
//         break;
//         case 12:
//             console.log("this is december ");
//             break
//             default:
//                 console.log("type correct number ");
// }



// //ternery operator 
// //condition ? true :false
// const price = 100;
// price>=100?console.log("too high ") :console.log("too low ");









///Loops

for(let i=0; i<=10;i++){
    if(i==5){ 
        // console.log("5 detected");
        continue;
    };
    console.log(i);
   
}

// i=0
// // while(i<=10){
// //     console.log("bomomom");
// //     i++;
// // }

//do-while
// let i=11
// do{
// console.log("hello");
// }while(i<=10)









//






//