// variables
// constant

// declared variable without initialization
// var first_name; 
// var is not encouraged anymore
// var first_name = "John";
//variable vary or changes during program execution
// = is for assigning values (assignmnet operator)
// operators + - ? *
//operands a,b,c
//global variables and constants
let first_name = "John";
let last_name = "Adam";
first_name = "William";

let english = 85;
let maths = 95;
let french = 89.5;
let num = "78";

let is_valid = true;

// constant - it will not change during the program execution
const PI = 3.14;
// PI=67.789; changing the constant value is not allowed in javascript

// print or show something in result
console.log("Welcome to our first javascript program.",first_name,last_name);

let total = english + maths + french;

console.log("The total mark is : ", total);


// console.log("The total mark is : ", english + maths + french);
// let average = (english + maths + french)/3;
let average = total/3;
console.log("Average of marks are",average);

//+ with numbers it will act as addition
//+ with string and integer combination. it will work as concatenation
console.log("The mark of "+first_name+" in english is "+english);

// name and english mark to be stored in some variable

//concatenationg string and numbers is allowed in javascript. it will turn the result to string
let nameandmark = first_name+last_name+total;
console.log(nameandmark);
let sample = english+num;
console.log(sample);

// to find the data type
console.log("--------------");
console.log(typeof(english));
console.log(english) // 80
// type converter  - parser - use is to change the datatype
let parsed_english = parseFloat(english) //80.0
console.log(parsed_english);
console.log("----------------");
console.log(typeof(first_name));
console.log(typeof(num));
console.log(typeof(is_valid));
console.log("PI value is",PI);
