let a = 1900;
let b = 1600;
let c = 32500;
//javascript is case sensitive

// simple if
// it will exceute a set of staements based on condition checks
// it will decide what to do as a response based on the result
//it will execute those codes
// use case: decision making / conditional execution

// logical operators < <= > >= == 
if(a>b){
    console.log("A is bigger :",a);
}else{
    console.log("B is bigger: ",b);
}

// nested if greatest of 3 numbers
// logical operators
// AND - && OR-|| NOT !

if(a>b && a>c){
    console.log("A is greatest:", a);
} else if(b>a && b>c){
    console.log("B is bigger", b);
} else{
    console.log("c is greater", c);
}


// OR - || any one condition has to satisfy
if(a>b || a>c){
    console.log("A is greatest:", a);
}

// = assign
// using comparison operator == equals
if(a==b){
    console.log("Both are equal");
}else{
    console.log("Both are not equal");
}

// Logical NOt - !
if(a!=b){
    console.log("Both are not equal");
}else{
    console.log("Both are equal");
}