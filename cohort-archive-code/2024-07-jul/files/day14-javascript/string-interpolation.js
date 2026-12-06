// print - console.log
let carName = "Nissan";
let carColor = "Red";
console.log("Whatever information I want to show to viewer/user - This is for understanding what's the data anyone is viewing");
// console.log("Whatever information I want to show to viewer/user - ");
// console.log("This is for understanding what's the data anyone is viewing");
console.log("The car name is : ", carName);

//String Interpolation
//adding/inserting data in another data
//we will use template literals
//To interpolate variables we have to wrap our variable in curly braces and we need $ sign preceedding


//back tick ` - it also allows multi-line printing - it will be useful when you are doing query in SEQUEL inside PHP for example
// console.log(`Whatever information I want to show to viewer/user - This is for understanding what's 
//     the data anyone is viewing`)

// console.log("The Car company name is", carName);

console.log(`The car company name is ${carName} and the color of the car is ${carColor}`);

console.log("you're smart");
// console.log('you're smart');
// get help of escare character - \ back slash - it will ignore the next consequent character and take it as string
console.log('you\'re smart');