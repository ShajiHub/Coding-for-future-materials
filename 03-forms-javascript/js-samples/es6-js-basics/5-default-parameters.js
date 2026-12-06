// You can set default values for function parameters.
function greet(name = "Guest") {
    return `Hello, ${name}`;
}

console.log(greet());        // Output: Hello, Guest
console.log(greet("John"));  // Output: Hello, John
