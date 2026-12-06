class Person {
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }

    greet() {
        return `Hello, my name is ${this.name}.`;
    }
}

const person = new Person("Alice", 25);
console.log(person.greet());  // Output: Hello, my name is Alice.
