const fname = "Alice";
const age = 25;

// Object property shorthand
const person = { fname, age };

console.log(person);  // Output: { name: 'Alice', age: 25 }

// Method shorthand
const user = {
    greet() {
        return "Hello!";
    }
};

console.log(user.greet());  // Output: Hello!
// ES6 allows shorthand syntax for defining object properties and methods.