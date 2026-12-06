//Logical NOT !
let x = 10;
let y = 20;

if(x != y){
    console.log("Both are not equal");
}else{
    console.log("Both are equal");
}

if (!(x==y)){
    console.log("Both are not equal-test");
}

// = - assignment operator
// == is comparison operator
if(x==y){
    console.log("Both are equal");
}else{
    console.log("Both are not equal");
}

//while loop - based on iterations

// initialization
console.log("-----Example for decrementor using while----------");
let i = 5;
while(i>=1){ // 5 4 3 2 1 0
    console.log(i);// 5 4 3 2 1
    i--;// i = i - 1 /   5 4 3 2 1 0 decrementor
}
console.log("-----Example for incrementor using while----------");
let j = 1;
while(j<=5){// 1 2 3 4 5 6
    console.log(j); // 1 2 3 4 5
    j++; // j = j + 1  /  2 3 4 5 6 incrementor

}
console.log("-----Print even values----------");
//even
let k = 2;
while(k<=10){//2 4 6 8 10 12
    console.log(k);// 2 4 6 8 10
    k+=2; // k = k + 2; / 4 6 8 10 12
}
console.log("-----do while----------");
//do while loop
let z = 1;
do{
    console.log(z);
    z++;
}while(z<10);



