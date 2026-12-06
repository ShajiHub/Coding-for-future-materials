// async and await make working with promises easier by allowing you to write asynchronous code that looks synchronous.

const fetchData = async () => {
    const data = await new Promise((resolve) => {
        setTimeout(() => {
            resolve("Data fetched");
        }, 2000);
    });
    console.log(data);
};

fetchData();  // Output: Data fetched (after 2 seconds)
