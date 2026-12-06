// If you prefer a more modern approach, you can use promises for cleaner input handling:
const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

const askQuestion = (query) => {
    return new Promise(resolve => rl.question(query, resolve));
};

async function main() {
    const name = await askQuestion('What is your name? ');
    const age = await askQuestion('What is your age? ');

    console.log(`Hello, ${name}. You are ${age} years old.`);
    rl.close();
}

main();
