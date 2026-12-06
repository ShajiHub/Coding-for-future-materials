function Person(firstName, lastName) {
    this.firstName = firstName;
    this.lastName = lastName;
    this.greet = function() {
        console.log("Hello, " + this.firstName);
    };
}

const person = new Person("Bob", "Brown");
person.greet(); // Hello, Bob

// class Person {
//     constructor(firstName, lastName) {
//         this.firstName = firstName;
//         this.lastName = lastName;
//         this.greet = function () {
//             console.log("Hello, " + this.firstName);
//         };
//     }
// }
