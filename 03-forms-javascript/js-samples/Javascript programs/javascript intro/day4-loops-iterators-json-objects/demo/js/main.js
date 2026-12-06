// ARRAYS, LOOPS AND ITERATORS
// An array is a special variable that can hold many values under a single name
// You can access the values by referring to an index number, starting at 0

// Example of a simple array
let fruits = ['apple', 'banana', 'pear', 'mango'];
console.log(fruits); 
console.log(fruits.length);  // Use dot notation to pull out info about the length property. Returns 4, a number.
console.log(fruits[2]);


// LOOPS ANND ITERATION: there are DO loops, DO...WHILE loops, and WHILE loops
// A simple FOR loop example
// This loop is not within a function. Based on Control Flow, it is run when the browser reads this line of code

// first statement:  let i = 0 sets an initial value to check
// second statment:  i < 3 sets a condition that determines if we run the code within the loop
// third statement: i++ is a change in the initial value that will occur after each time the loop runs


for(let i = 0; i < fruits.length; i++){
    console.log(i);
    console.log(fruits[i]); // returns the value of the array at index i
    // Template string method to create a string with variables, using Back Ticks:
    console.log(`At position ${i}, the fruit is ${fruits[i]}.`);
}


// OBJECTS, LOOPS AND ITERATORS
// Properties are put in a coma-separated list of key (or name) : value pairs.
// Objects have Properties and Methods
// Methods are functions that work on objects
// Objects declared with const cannot be updated, but the properties of the object can be updated 
// Meaning we cannot redfine myPet with different properties further down in the code

// This is object literal syntax:

const myPet = {
    name: "Niki",
    species: "Dog",
    age: 10,
    color: "red",
    skills: ["snuggling", "barking", "sleeping"],
    speaks: function () {
        // Template string method to create a string with variables, using Back Ticks:
        return `${this.name} says: I am ${this.age} years old and I enjoy ${this.skills[1]}`;
    }
    // When a function is called as a method of an object, it's "this" is set to the object the method is called on.
    // "this" refers to the object myPet
}

console.log(myPet);
// We can use dot notation to pull out specific information about the object.
console.log(myPet.name);
myPet.name = "Mittens";  // Properties of objects are mutable or changeable.
// console.log(myPet);
console.log(myPet.species);
console.log(myPet.skills);
console.log(myPet.skills[2]);  // Arrays start at zero. This pulls out the third item of the array.
myPet.skills[0] = "playing";
console.log(myPet);

// Template string method to create a string with variables, using Back Ticks:
const profile = `${myPet.name} is a ${myPet.color} ${myPet.species} who loves ${myPet.skills[2]}!!`;
console.log(profile);

// You can also use concatenation:
const profile2 = myPet.name + " is a " + myPet.color + " " + myPet.species + " who loves " + myPet.skills[2] + "!!";
console.log(profile2);

console.log(myPet.speaks());


/*

CLASS EXERCISE:

1. Create an object called "Person" using object literal syntax. This can be a fictional character if you like. The object should have the following properties: 
  
  - firstname, lastname, haircolour, age, location, courses and hobbies. 

2. Create 2 methods: 

  - "studies" returns a sentence that describes the person and which courses they are studying. 

  - "weekend" returns a sentence with where the person lives and what they like to do on the weekend. 

3. Display the entire object and the 2 methods in the browser's console.

*/

// SOLUTION
const Person = {
    firstname: "John",
    lastname: "Wick",
    haircolor: "black",
    age: 50,
    location: "New York City",
    courses: ["KILL101", "WEAPONRY102", "ARMORY202"],
    hobbies: ["killing", "caring for his dog Daisy", "gun-range"],
    studies: function () {
        return `${this.firstname} ${this.lastname} is ${this.age} years old and studying ${this.courses[0]} right now.`;
    },
    weekend: function () {
        return `${this.firstname} lives in ${this.location} and loves ${this.hobbies[1]}!`;
    }
}

console.log(Person);
console.log(Person.studies());
console.log(Person.weekend());


// ARRAY OF JSON OBJECTS
// The variable students stores multiple objects
// Like any array, you can access the values, in this case the individual objects,
// by referring to an index number, starting from 0.

// This will be our dataset!
const students = [
    {
        firstName: "Rick",
        lastName: "Revy",
        email: "rr@senecapolytechnic.ca",
    },
    {
        firstName: "Diya",
        lastName: "Sood",
        email: "ds@senecapolytechnic.ca",
    },
    {
        firstName: "John",
        lastName: "Smith",
        email: "js@senecapolytechnic.ca",
    },

];

// Another simple FOR loop inside a function definition
const getFirstName = (data) => {

    console.log(data[0]);
    console.log(data[1]);
    console.log(data[2]);

    // Forloop through the data

    // first statement: let i = 0 sets an initial value to check
    // second statement: i < 3 set a condition that determines if we run the code within the loop
    // third statement: i++ is a change in the initial value that will occur after each time the loop runs

    for (let i = 0; i < data.length; i++) {
        // Run code multiple times until the loop condition is false (middle statement)
        console.log(data[i].firstName);
    }

}

// Call the function
getFirstName(students);



const getEmails = (data) => {
    console.log(data); // All 3 objects in an array

    // The parameter data is an array
    // Instead of a for loop, we are going to be using an ITERATOR.
    // All arrays are objects in JavaScript
    // All objects have properties / methods
    // An iterator is an array method

    const emails = data.map(function (datum) {
        // The function called inside of the map iterator function, will run for each item in the array
        console.log(datum.email);
    });
}

// call the function
getEmails(students); // students is the argument that is passed into the getEmails function. This argument is received as the local parameter called data in the getEmails function!!!

/*

CLASS EXERCISE:


Create the following 2 functions using the given "courses" JSON data:

1. getCourseCodes(courses)
      - Map through the courses array and display the web codes in the console.

2. getInstructors(courses)
      - Map through the courses array and display the instructor names in the console.


*/


// DATA FOR CLASS EXERCISE:
const courses = [
    {
      id: 1,
      name: "React",
      code: "WEB301",
      instructor: "Jaya",
    },
    {
      id: 2,
      name: "Python",
      code: "WEB302",
      instructor: "Tim",
    },
    {
      id: 3,
      name: "Vue",
      code: "WEB305",
      instructor: "Azadeh",
    },
    {
      id: 4,
      name: "PHP",
      code: "WEB306",
      instructor: "Tim",
    }
  ];
  

//   SOLUTION

const getCourseCodes = (items) => {
    console.log(items);
    const courseCodes = items.map(function (item) {
        return item.code;
    });
    console.log(courseCodes); // map creates a new array which is stored in courseCodes
}

getCourseCodes(courses);

const getInstructors = (a) => {
    console.log(a);
    const courseInstructors = a.map(function (b) {
        return b.instructor;
    });
    console.log(courseInstructors);
}

getInstructors(courses);




const greetJohn = (data) => {
    // Find the student John from the data
    const john = data.find(function (datum) {
        // Search based off a return criteria
        // Ex. Give me the object that has the firstName property John
        return datum.firstName === "John";
    });
    console.log(john);
    const greeting = "Hello " + john.firstName + " " + john.lastName + "!";
    console.log(greeting);
}

// Call function
greetJohn(students);


const greetStudent = (data, studentFirstName) => {
    // Find the student from the data
    const student = data.find(function (datum) {
        // Search based off a return criteria
        // The find() method returns the value of the first element that passes a test.
        // The find() method executes a function for each array element.
        // The find() method does not change the original array.
        // Ex. Give me the object that has the firstName property Diya
        return datum.firstName === studentFirstName;
    });
    const greeting = "Hello " + student.firstName + " " + student.lastName + "! Your email is " + student.email + ".";
    console.log(greeting);
}

// Call the function
greetStudent(students, "Diya");
greetStudent(students, "Rick");