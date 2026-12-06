// functions and features
// understanding the syntax and structure of javascript
// behaviour of website

//declare or understand variables

// var - version 5

//var - works as global. It was popular till ES5 - not recommended
var f_name = "Reem";
var l_name = "Adam";
//var will accept redeclaration
var f_name = "Reems";
//you are allowed to change the value of variable during program execution
// print statement - browser's console
console.log("Welcome",f_name,l_name);


// let - recent ES6


//let - preferred for block-level
//declaring variables - intializing/introducing something
//variables -  The values will change during the program execution
let first_name = "Reem";
let last_name = "Adam";

//recreating the varible is not allowed especially when you are using let
// let first_name = "Reems"
first_name = "Reems";
// print statement - browser's console
console.log("Welcome",first_name,last_name);



//constants
//contants will not change during program execution
//constants name will be uppercase
const PI = 3.14;
// const MYNAME = "DEV"
// the following is not allowed. you are trying to change constant value
// PI = 5.16;
console.log("PI value is : ", PI);
// console.log(MYNAME);

//concatenation

let price = 5.2;
let chocolate_bar = "KitKat";

console.log("The price of "+ chocolate_bar + " is $" + price);
//javascript allows different datatype values to be concatenated together
//string with + it works as concatenation
console.log(first_name+last_name);
console.log(chocolate_bar+price);

let x = true;
let y = String(30);
let z = "75";
let m = 10.0;
let n = 20;
//addition
let c = x + y;
// let c = x - y;
// let c = x * y;
// let c = x / y;
console.log("The added value of x and y is : ",c)

//1. whether it is variable or constant
// what is variable or constant name?
// what is value?
//based on value find it's data type number,string,boolean

// Type convertion
console.log(String(20)); // convert number to string
let converted_string_to_int = parseInt(z);
console.log(converted_string_to_int); // convert number to string



/*what is console.log?
Developers use console.log to print variable values, expressions, or objects to the console to understand what's happening in their code at specific points. This helps identify issues, trace the flow of execution, and understand the state of the application.
console.log is an essential tool for developers to gain insights into the execution of their code, diagnose problems, and ensure that their applications are running correctly.
*/ 


// 2. Homework
//     1.Create 3 variables
//     2.Add colors to variables
//     3.print the colors with some information

//     sample output
//     Red: This color is used for...
//     Blue: This color is used for...
//     Green: This color is used for...