//array - when you need a same variable name to identify different items
const cake = ["floral cake", "chocolate cake", "Red velvette","Fruit cake"];
cake.push("Cheese Cake");// add item in the end
cake[2] = "Swiss Cake"; // add item in the place you preferred
// in arrays first index starts with 0 that identifies first value
console.log("First cake : ", cake[0]);


//for loop - iteration (when you need something to be executed a number of times)
for(let i=0;i<=5;i++){
    console.log("First cake : ", cake[i]); 
}