var message = 'Welcome to ';
let another_name = 'Coding1224';
const pi = 3.14; // constant: cannot change during program execution
let a = 30; // Variable: vary during program execution
let b = 30; // = is assignment operator
let c = 30;
// concat - concatination
let msg = message + another_name;
// to print in console - console.log()
console.log(msg);
console.log(msg+" Ammar");
console.log("Hello it's summer");
c = a + b;
console.log(c);


//if 

if(a==b){//== is comparison operator
    console.log("Both are equal")
}
else{
    console.log("Both are not equal")
}


//nested if

if(a==b){//== is comparison operator
    console.log("Both are equal")
}
else if(a<b){

    console.log("a is smaller")
}
else{
    console.log("b is smaller")
}

//nested if with multiple condition

if(a<b && a<c){//&& - both condition has to satisfy
    console.log("a is smaller");
}
else if(b<a && b<c){
    console.log("b is smaller");
}else if(c<a && c<b){
    console.log("c is smaller");
}else{
    console.log("Invalid input");
}

//   || - or - any one condition satisfy
//! - not
a = 30; // Variable: vary during program execution
b = 30; // = is assignment operator
c = 30;
if(a!=b && a!=c && c!=b){
    console.log("They are enemies");
}else{
    console.log("They are friends");
}