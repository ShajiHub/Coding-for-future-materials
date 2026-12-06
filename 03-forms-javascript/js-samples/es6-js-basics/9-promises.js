const fetchData = () => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve("Data fetched");
        }, 2000);
    });
};

fetchData().then(result => console.log(result));  // Output: Data fetched (after 2 seconds)
// Promises simplify handling asynchronous code.