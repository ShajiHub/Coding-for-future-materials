// Map: A key-value pair collection.
const map = new Map();
map.set("name", "John");
map.set("age", 30);

console.log(map.get("name"));  // Output: John
console.log(map.has("age"));   // Output: true


// Set: A collection of unique values.
const set = new Set([1, 2, 3, 3, 4]);
console.log(set);  // Output: Set(4) { 1, 2, 3, 4 }
