/*
Primitive Data Types
There are 2 main categories of data types in JavaScript: primitives and objects
Objects are complex so we will cover them later but primitives are basically data types which are not objects and are very simple.

There are 7 primitive data types in JavaScript, some of which are categorized into sub-types.

1. Number

1.1 Types of Numbers
Numbers include both whole numbers or integers and floats or decimal point numbers.
*/

let age = 25;
let average = 4.365;

// Infinite numbers which are greater than any other number can be created using the Infinity keyword
let infinite = Infinity;

// 1.2 Arithmatic Operators
console.log(5 + 2); // addition
console.log(5 - 2); // subtraction
console.log(5 * 2); // multiplication
console.log(5 / 2); // division
console.log(5 % 2); // modulus: divides two numbers and gives you the remainder

/*
2. String
2.1 String Types
A string is a chunk of plain text with no predefined meaning.
Strings are defined using either double quotes, single quotes or backticks.
*/

let firstName = "Glen";
let titleName = 'Mr';
// There is no difference between using double or single quotes except that you can use
// single quotes/apostrophes inside double quotes and double quotes inside single quotes.
let lastName = `Andrews`;
// Strings which are defined using backticks are also known as "template literals"
// and allow you to use "interpolation"

/*
2.2 String Interpolation
Interpolation is the insertion of data into other data.
When you think Interpolation think INsertion.
In order to "interpolate" variables into template literals we need to wrap them in curly braces 
with a dollar sign in the front.
*/

let myName = `This is my name: ${firstName} ${lastName}`;
// ${} == interpolation
console.log(myName);


let fullName = `This is my full name: ${titleName}. ${firstName} ${lastName}`;
console.log(fullName);


/*
PRACTICE EXERCISE #1

1. Store the capitalized words inside a variable. 
2. Create a variable that holds each of the following sentences and outputs them to the console or alert using template literals. 

There are 4 courses that make up the WEB PROGRAMMING AND DEVELOPMENT Recognition of Achievement. REACT (web301) and VUE.JS (web305) are great for FRONT-END DEVELOPERS!! 

*/

let program = "WEB PROGRAMMING AND DEVELOPMENT";
let course1 = "REACT";
let course2 = "VUE.JS";
let developer = "FRONT-END DEVELOPERS";

let sentence1 = `There are 4 courses that make up the ${program} Recognition of Achievement.`;
let sentence2 = `${course1} (web301) and ${course2} (web305) are great for ${developer}!!`;

console.log(sentence1);
console.log(sentence2);

/*
2.3 String Concatenation
"Concatenation" is the act of linking data together in a series.
You can take strings and connect them with variables and functions using Concatenation.
When you think of Concatenation think of CONnection.
In JS we concatenate using the + symbol.
*/

// alert("Hello my name is " + fullName + "!");

// Nested function in JS
// Inner function is called first, then outer function
// alert("Nice to meet you " + prompt("What is your name?"));

/*
2.4 Escaping Characters
The backslash \ can be used to escape special characters in strings to ensure that they are read as part of the string 
instead of being read as code. 
*/

console.log("This is how you ignore \"double quotes\"");
console.log('That\'s how you\'d ignore single quotes');

/*
PRACTICE EXERCISE #2

1. Store the following words in separate variables:
    - Today's
    - Day12
    - learning
    - javaScript
 

2. Ouput the following sentence in the console using concatenation and single quotes: 
Today's class is Day12 and we're learning "javaScript" basics. 

3. Ouput the following sentence in the console using concatenation and double quotes: 
Sarah said, "I can't believe he said 'I'll do it later' and never did it."

*/

let instructorTitle = "Ms";
let instructorFirstName = "Jaya";
let instructorLastName = "Revoredo";
let job = "teaching";
let pet1 = "dog";
let petName1 = "Niki";
let petName2 = "Dora";

console.log('My "WEB301" instructor\'s name is ' + instructorTitle + '.' + instructorFirstName + ' ' + instructorLastName + '. She\'s teaching from home today.');

console.log("Her " + pet1 + "'s name is \"" + petName1 + "\" and her hamster's name is \"" + petName2 + "\"!");

/*
3. Boolean
Booleans are just a way of creating switches that can turn settings on or off.
They can only be either true or false.
*/

let teaching = true;
let onBreak = false;

/*
4. Null
A null is a totally empty and meaningless value.
A null either hasn't been set or is not applicable in a given text.
*/

let nullable = null;

/*
5. Undefined
Undefined data types are what they sound like - undefined variables
*/

let nothing;  // undefined
let explicitNothing = undefined;

/*
Symbol and BigInt are 2 datatypes that are newer but we won't be getting into them

The typeof Operator
The typeof operator is NOT a data type - it is an operator used to check the data type of a piece of data.
*/

console.log(typeof age); // number
console.log(typeof fullName); // string
console.log(typeof teaching); // boolean
console.log(typeof nullable); // Nulls are returned as "object" which is a known bug in JS
console.log(typeof nothing); // undefined
