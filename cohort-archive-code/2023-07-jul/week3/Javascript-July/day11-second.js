var message = "Welcome to" //string
let another_name = " Coding"
// =  is for assign

const pi = 3.14; //decimal
let a = 10; //integer
let b = 20;
let c = 60;
let d = 0;
// + concatenation
let msg = message + another_name;
a = 80;
// console.log("My message is "+ msg);
console.log("My message is", msg);
console.log("It's Friday")
console.log('It\'s friday');
// pi=100; not allowed
d = a+b;
console.log(d);
console.log("PI Value is :",pi)


// simple if conditions
if(a==b){
    console.log("Both are equal");
}
else{
    console.log("Both are not equal");
}

//nested if
if(a==b){ // == comparison operator
    console.log("Both are equal");
}
else if(a<b){
    console.log("A is smaller");
}else{
    console.log("B is smaller");
}

// nested if with multiple condtion

if(a<b && a<c){
    console.log("A is Smaller");
}else if(b<a && b<c){
    console.log("B is Smaller");
}else if(c<a && c<b){
    console.log("C is Smaller");
}

// && - Logical AND operator

// || - Logical OR operator
// ! NOT operator

if (a!=b && a!=c && c!=b){
    console.log('They are enemies');

}else{
    console.log("They are friends!")
}