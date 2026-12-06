class Person {
    constructor(firstName, lastName) {
        this.firstName = firstName;
        this.lastName = lastName;
    }

    greet() {
        console.log("Hello, " + this.firstName);
    }
}

const person = new Person("Chris", "Evans");
person.greet(); // Hello, Chris