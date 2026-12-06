console.log("Hello World!");


// VARIABLES

// JavaScript (language) vs ECMAscript (spec)
var instructorName = "Jaya";  // Legacy - do not use this
console.log(instructorName);

// We don't use var in ECMAscript (ES6/7)
let schoolName = "Seneca Polytechnic";  // Use let whenever you expect your variable to be re-assigned.
console.log(schoolName);
schoolName = "University of Waterloo"; // Re-assigning the variable with a new value
console.log(schoolName);

const graduated = true; // Use whenever the variable value will remain constant
console.log(graduated);
// graduated = false;  // This throws an error




// DATATYPES (Primitives)

const firstName = "Matthew"; // String - anything wrapped within double or single quotes
const userAge = 37; // Integer - it is a numeric value
const isHere = true; // Boolean - Either true or false

console.log(firstName);
console.log(userAge);
console.log(isHere);


// DATATYPES (OBJECTS)
// Everything inside of JavaScript is an Object, with the exception of primitive data types.
// All objects have properties.


// ARRAYS
// Arrays are used to hold sets of data
const fruits = ["apple", "banana", "kiwi", "strawberry", "pineapple"];
console.log(fruits);
// Arrays have a length property
console.log(fruits.length);

// Indexes always start at 0
console.log(fruits[0]); // outputs apple
console.log(fruits[3]); //outputs strawberry


// OBJECT LITERALS
const student = {
   firstName: "Harry", // key : value pairs
   lastName: "Potter",
   email: "harry.potter@myseneca.ca",
   age: 25,
};
console.log(student);
console.log(student["firstName"]); // Not the favoured method, because it's confusing (avoid unless absolutely necessary)
console.log(student.email);  // Preferred method (DOT NOTATION)

// FUNCTION
// Collection of lines of code to serve a specific purpose

// Declare the function (define what the function does)
// Define a parameter called name
const greeting = function (name) {
    // Do JavaScript things here
    // All logic goes in here!
    const salutation = "Hello, " + name + "!!"; // Concatenation
    console.log(salutation);
}

// For a function to do something, we have to RUN IT, or CALL IT
greeting("Peter"); // Call greeting with an argument
greeting("Michael");
greeting("Shaji");