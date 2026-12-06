function sum(...numbers) {
    return numbers.reduce((acc, num) => acc + num, 0);
    
}

console.log(sum(1, 2, 3, 4));  // Output: 10

// otherway:
const numbers1 = [1, 2, 3, 4, 5];

const sum1 = numbers1.reduce((acc, num) => acc + num, 0);

console.log(sum1); // 15


// Rest (...) Operator: Collects all remaining elements into an array.
// In the sum function, ...numbers collects all passed arguments into an array called numbers.
// You can then use array methods like reduce to operate on that array.

// Explanation of the Example:
// Initialization: The accumulator (acc) starts at 0.
// Iteration:
// First iteration: acc is 0, num is 1 → 0 + 1 → acc becomes 1.
// Second iteration: acc is 1, num is 2 → 1 + 2 → acc becomes 3.
// Third iteration: acc is 3, num is 3 → 3 + 3 → acc becomes 6.
// Fourth iteration: acc is 6, num is 4 → 6 + 4 → acc becomes 10.
// Fifth iteration: acc is 10, num is 5 → 10 + 5 → acc becomes 15.
// Final Result: After all iterations, the final accumulated value is 15, which is returned by the reduce method.

// The Rest operator can also be used when destructuring arrays or objects, allowing you to extract some elements while grouping the remaining ones.


const fruits = ['apple', 'banana', 'orange', 'grape'];

const [firstFruit, ...restFruits] = fruits;

console.log(firstFruit);   // 'apple'
console.log(restFruits);   // ['banana', 'orange', 'grape']

// Example with Objects:

const person = {
    fname: 'John',
    age: 30,
    city: 'New York',
    profession: 'Developer'
};

const { fname, ...restInfo } = person;

console.log(fname);        // 'John'
console.log(restInfo);    // { age: 30, city: 'New York', profession: 'Developer' }

// Flexibility: The Rest operator allows you to handle an arbitrary number of function arguments or collect remaining properties during destructuring.
// Single Use: In a function declaration or destructuring, the Rest operator can only appear once.
// Array or Object: When used in function parameters, it always results in an array. When used in destructuring, it gathers remaining properties into an object or array, depending on the context.




// 1. reduce Method
// The reduce method is a higher-order function in JavaScript that executes a reducer function (a callback function) on each element of the array, resulting in a single output value. It takes two arguments:

// A callback function: This function is called for each element in the array. It takes at least two parameters: an accumulator and the current value.
// An initial value: This optional argument sets the initial value of the accumulator.
// 2. Parameters of the Callback Function
// In the expression (acc, num) => acc + num:

// acc (Accumulator): This parameter holds the accumulated value returned from the previous iteration. On the first call, it will be equal to the initial value provided to reduce, which in this case is 0.
// num (Current Value): This parameter represents the current element being processed in the array.
// 3. Operation
// The callback function acc + num adds the current number (num) to the accumulated value (acc). This operation is performed for each element in the numbers array.

// 4. Initial Value
// The 0 at the end of the reduce call sets the initial value of acc. If no initial value were provided, the first element of the array would be used as the initial acc, and reduce would start iterating from the second element.