let m = 10;
let n = 20;

console.log(m+n);

let total = m + n;

console.log("Total of m's and n's value: ",total);
console.log('Total of m\'s and n\'s : ',total);


// simple if

if(m > n)
{
    console.log("M is greater")
}
else
{
    console.log("N is greater")
}

let a = 20;
let b = 80;
let c = 60;

//nested if

if( a > b  && a > c){
    console.log(" A is greatest");

}else if( b > a && b > c){
    console.log(" B is greatest")
}else{
    console.log(" C is greatest")
}
// && - logical AND will work only if both condition satisfies

p=250;
q=200;
r=300;

if( p > q  || p > r){
    console.log(" P is greatest");

}
// || - OR will work if any one condition satisfies

x=10;
y=20;

if( x!=y){
    console.log("Both are not equal")
}else{
    console.log("Both are equal")
}
// ! - NOT will check the opposite