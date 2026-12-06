/*

1. FUNCTIONS CONTINUED

Function Assignment:
Why do we wrap our code in functions? It's good practice to always do this.
In JavaScript, we have scopes. You have the Global scope and the Local scope.
The moment the JS runs, we are running in the global scope.

Try to avoid globally scoped thing
If multiple developers work on a project this can cause problems.
Third party libraries may also happen to use the same variable causing problems. 

*/

const globalVar = "Hi Students!";

const helloWorld = (sharedParamValue) => {
    // When you create a function, you create a local scope
    const localVar = "Hello World!";
    console.log(globalVar); // If you're in a local scope, you can access globally scoped variables
    return localVar;
}

// The line below is the "caller"
helloWorld(); // helloWorld aka the caller, receives the value attached to localVar but we won't 
// see it in the browser unless we wrap it in a console.log() or an alert().

console.log(helloWorld());

// console.log(localVar); // This will return an error as localVar is not defined in the global scope
// and is only defined in the local scope of our helloWorld function

// RETURN STATEMENT:
const hw = () => {
    // with arrow functions, if the only thing that you're going to do, is return a single line of code you can skip 
    // the return statement
    // Remove the curly braces, as seen below, because this is only need for multi-line functions
    return "Hello World with Arrow Function!";
}

// Single line arrow functions assume that you are returning the code on the right side of the =>
// parameters => return value
const hw2 = () => "Hello World without a return statement";

console.log(hw());
console.log(hw2());



// 2. SPREAD OPERATOR (Excellent for Array Transformation)
// The spread operator is simply 3 dots ...

let fruits = ["Apples", "Bananas"];
let vegetables = ["Mushrooms", "Cucumbers"];
let fruitsAndVeggies = ["Mangoes", "Onions", "Tomatoes", fruits, vegetables];
console.log(fruitsAndVeggies); // 2 nested arrays in the console (which we don't want)

// To avoid this, we can use the spread operator
// We simply add the 3 dots in front of the fruits and in front of the vegetables
// This will spread the arrays and push them into the mixedFoods array
// This allows us to access each individual food value from the original fruits and vegetables array

let mixedFoods = ["Mangoes", "Onions", "Tomatoes", ...fruits, ...vegetables];
console.log(mixedFoods);




// 3. MAP
// The map() method creates a new array populated with the resutls of calling a provided function on every element in the calling array.

// Let's create a simple array of numbers:
const myNumbers = [3, 6, 9, 12];

// Now let's CREATE A NEW ARRAY and pass a function to map
// "map" function maps every element in a given array into something else.
// It executes a method on every element in a given array
// It takes the element of the array as input in an arrow function
// You can use any arbitrary letter to represent this input (we'll use a)

const myMappedNumbers = myNumbers.map(a => a * 2);
console.log(myMappedNumbers);  // outputs [6, 12, 18, 24];

// This is great when you want to make a copy of an existing array or
// perform some operation on every element of an existing array and store it into a new array
// without altering the original array
// The map function is extremely useful when handling states in React. It allows us to make 
// a copy of the state and alter it without changing our original state.
// This will make more sense in the following lectures to come



// 4. METHODS FOR SEARCHING A STRING (startsWith, endsWith, includes, filter)

// There are some built-in JS methods that allow us to search strings

// Let's search the following string:
const shampoo = "Pantene";

// A. The startsWith() method determines whether a string begins with the characters of a specified string.
// This method returns true if the string begins with the characters, and false if not.
// The startsWith() method is case sensitive.
console.log(shampoo.startsWith("Pa")); // outputs true
// startsWith method returns true if our variable starts with "Pa".

// Since it's case sensitive it will not work with "pa"
console.log(shampoo.startsWith("pa"));  // outputs false

// EXTRA
// This method also works for multi word strings!
const process = "I like to shampoo my hair first.";
console.log(process.startsWith("I", 0)); // 0 is the first character
console.log(process.startsWith("sha", 10)); // sha is on position 10 in the string

// B. The endsWith() method determines whether a string ends with the characters of a specified string.
// This method returns true if the string ends with the characters, and false if not.
// The endsWith() method is case sensitive.

console.log(shampoo.endsWith("ene"));  // outputs true
console.log(shampoo.endsWith("en"));  // outputs false


// C. The includes() method determines whether a string contains the characters of a specified string.
// This method returns true if the string contains the characters, and false if not.
// The includes() method is case sensitive.

const myWorld = "Welcome to my world";
console.log(myWorld.includes("my world")); // outputs true
console.log(myWorld.includes("my World"));  // outputs false


// D. The filter() method CREATES an array filled with all array elements that pass a test (provided as a function)
// They must pass a given criteria and condition.
// filter() does not execute the function for array elements without values.
// filter() does not change the original array.

const shoppingList = ["toothpaste", "soap", "shampoo", "conditioner"];
const result = shoppingList.filter(listItem => listItem.length > 7);
console.log(result);
// the filter() method returns a new array with the elements that pass the test.
// If no elements pass the test, an empty array will be returned

// CLASS EXERCISE: Practice 1 example of each string search method.

// 5. DESTRUCTURING ARRAYS
// We can use destructuring assignment to pull data out of arrays and objects, and then assign them to variables
// It's great for assigning a variable name to a position in an array

// Let's create an array of courses
let courses = [
    "HTML",
    "CSS",
    "JavaScript",
    "React",
    "PHP",
    "Python",
    "Vue"
];

// Traditional way of pulling data out of an array
console.log(courses[3]);  // Outputs React

// Using Array Destructuring
// copy the array from the above example and create a variable name in array brackets on the left

let [first, , third, , , , seventh] = [
    "HTML",
    "CSS",
    "JavaScript",
    "React",
    "PHP",
    "Python",
    "Vue"
];

// first, third and seventh are new variable names
console.log(first); // outputs HTML
console.log(third); // note that third outputs JavaScript this time because we are referencing index item = 2
console.log(seventh); // outputs Vue


/*

6. CLASSES

When you create a class, you create an "object" that can be used in an object-orient4ed programming (OOP) way
Classes are great for code reusability
Classes are used to represent concepts in our programs, such as a car
These concepts are written in our code in 2 parts: the state, and functions to represent the behaviours
ES6 Classes allow us to define the state and behaviour of objects that will represent these concepts

Let's create a class called "Car" (note the use of a Capital in the first letter of the class name)
Inside this class, we use a Constructor function, which sets up any properties that this class will use
This will serve as a blueprint for a reusable object that we can use again and again

*/

class Car {
    // Objects in JS can take parameters through the constructor method
    // The constructor method will run whenever an object is "instantiated"

    constructor(color, wheels) {
        // Run the code that you need to "construct the instance"
        // You can pass parameters from a class instantiation into the properties of the class
        // Use the keyword "this"
        // "this" is a self-reference to the object
        this.carColor = color;
        this.carWheels = wheels;
        console.log(this);  
    }

    // We can set a property inside the class
    size = "medium";

    // You can have custom Methods
    // Traditional way of writing a method:
    brakeApplied() {
        // You can't directly access properties
        // You always have to use a self-reference to get the property you need
        console.log("The " + this.carColor + " car is stopping.");
    }

    // Modern ES6 way of writing a method:
    speedingUp = () => {
        // Let's use a Template String for this method
        console.log(`The ${this.carColor} car, with ${this.carWheels} wheels, is speeding up!`);
    }
}


// Let's create a new instance of the Car class
// In order to use a Class object, you have to instantiate it
// Create a "instance" of a Car

const defaultCarInstance = new Car();
// As you can see in the console, a Car object has been instantiated, however all the properties are undefined

// Let's create a new instance of a Blue car with 4 wheels
const blueCarInstance = new Car("Blue", 4);

// Let's create another instance of a Red car with 2 wheels
const redCarInstance = new Car("Red", 2);

// In order to get a property from a class in JS, you need to get it via the instance
console.log(blueCarInstance.carColor);  // Returns Blue
console.log(blueCarInstance.carWheels);  // Returns 4

// We can call the brakeApplied method on the redCarInstance
redCarInstance.brakeApplied();

// Similarly, we can call the speedingUp method on the redCarInstance
redCarInstance.speedingUp();

// We've now created a Car class using JS, which we can use to create AS MANY CARS as we want!!



// Let's create a CHILD class of the Car Class
// We need to state that it "EXTENDS" the parent class

class Truck extends Car {
    // We need to pass whatever properties we want to inherit from the parent to the child's constructor
    // as well as any new properties that we will define in the child class

    constructor(color, wheels, driver) {
        // The Super Method takes values that are defined in the parent's constructor.
        // We need to run this in order for the values to be instantiated.
        super(color, wheels);
        // We must define any new child class properties and methods.
        this.driver = driver;
    }

    size = "large"; // We can override the parent class properties as well.

}

// Let's use inheritance to create a new instance of the Truck class
// We will thus create a new Truck object
const truckInstance = new Truck("White", 4, "Rick");

truckInstance.speedingUp();