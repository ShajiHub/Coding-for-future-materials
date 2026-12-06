// In JavaScript, objects are used to store collections of key-value pairs. 
// Here are several ways to create an object:

// Using Object Literal Syntax
// This is the simplest and most common way.

const person = {
    firstName: "John",
    lastName: "Doe",
    age: 30,
    greet: function() {
        console.log("Hello, " + this.firstName);
    }
};

console.log(person.firstName); // John
person.greet(); // Hello, John