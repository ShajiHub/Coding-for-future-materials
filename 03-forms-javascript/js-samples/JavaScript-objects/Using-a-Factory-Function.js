function createPerson(firstName, lastName) {
    return {
        firstName,
        lastName,
        greet() {
            console.log(`Hello, ${firstName} ${lastName}`);
        }
    };
}

const person = createPerson("Alice", "Smith");
person.greet(); // Hello, Alice Smith