//== comparison operator
//= assign

let a = 30;
let b = 30;

// && - logical AND
// || - Logical OR
// ! - logical !
if (a!=b){
    console.log("Both are not equal");
}
else{
    console.log("Both are same");
}

// == comparison operator
if (a == b){
    console.log("Both are equal");
}
else{
    console.log("Both are not same");
}

// more <= >= < >

//while loop

let i = 5;

while(i>=1){ // 5 4 3 2 1 0
    console.log(i); // 5 4 3 2 1
    i--; // i = i - 1 decrement i=4 i=3 i=2 i=1 i=0
}
// console.log();
console.log("\n\n\n\n-----------------------------\n");
// console.log();
let j = 1; 

while(j<=5){ // 1 2 3 4 5
    console.log(j);// 1 2 3 4 5
    j++; // j = j + 1 incrementor 2 3 4 5 6
}
console.log("\n\n\n\n-----------------------------\n");
let k = 1;

do{
    console.log(k);
    k++;
}while(k<=5);


