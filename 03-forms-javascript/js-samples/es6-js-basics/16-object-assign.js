// Object.assign() is used to copy properties from one or more objects to a target object.


const target = { a: 1 };
const source = { b: 2, c: 3 };

const result = Object.assign(target, source);
console.log(result);  // Output: { a: 1, b: 2, c: 3 }