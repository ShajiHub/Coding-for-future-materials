let m = 8;
let n = 35;
let age = 78;
let fname ="John";

console.log("M's value is",m);
console.log('M\'s value is',m);

console.log("Total of m + n is", m+n);

// simple if

//syntax
// if(condition){
//     set of statements
// }else{
//     set of statements
// }

if(m > n){
    console.log("M is greater");
}else{
    console.log("N is greater")
}

// nested if 

if(m>n){
    console.log("M is greater", m);
    if(m>50){
        console.log("Not Eligible age");
    }else{
        console.log("Eligible age");
    }

}else{
    console.log("N is greater",n);
    if(n<40){
        console.log("Eligible age");
    }else{
        console.log("Not Eligible age");
    }
}
console.log(fname);
// fname is different from FName
// Java script is case sensitive

//nested if - mutiple condition check

let a = 6;
let b = 40;
let c = 4;

// logical operators 
// Logical AND && - both condition has to satisfy

if(a>b && a>c){
    console.log("A is biggest");
}else if(b>a && b>c){
    console.log("B is biggest");
}else{
    console.log("C is biggest");
}

// Logical OR || - any one condition has to satisfy

if(a>b || a>c){
    console.log("A is biggest");
}else if(b>a || b>c){
    console.log("B is biggest");
}else{
    console.log("C is biggest");
}





