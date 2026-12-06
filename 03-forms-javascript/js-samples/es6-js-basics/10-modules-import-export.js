// export
// In a module.js file
export const name = "John";
export function greet() {
    return `Hello, ${name}`;
}


// import
// In another file
import { name, greet } from './module.js';

console.log(name);       // Output: John
console.log(greet());    // Output: Hello, John
