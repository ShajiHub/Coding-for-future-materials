// for loop

// Print natural numbers
console.log("Print natural numbers from 1 to 10");
//  start;condition(end);incrementor
//operators and operands
// =  : assignment operator
// == : comparison operator
// i = i + 1 also written as i++

for(i = 1 ; i <= 10 ; i++){
    console.log(i);
}
console.log("end of first loop");

// i=1 i<=10 i=i+1
// i=2 i=2+1 
//i=3
// ...
//i=10
//i=11

console.log("Print natural numbers from 10 to 1-descending order");
//  start;condition(end);decrementor
// i = i - 1 also written as i--

for(i = 10 ; i >= 1 ; i--){
    console.log(i);
}
console.log("end of second loop");
//i=10 i=10-1
//i=9 i=9-1
//i=8
//...
//i=1 i=1-1
//i=0

console.log("Print odd numbers ");

// i = i + 2 also written as i+=2
let n=1;
for(i = 1 ; i <= 10 ; i+=2){
    console.log("Loop number",n)
    n++;//by 1
    console.log(i);
}
// console.log("Check i value",i);
console.log("end of third loop");


