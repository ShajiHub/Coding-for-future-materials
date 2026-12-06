//while loop
console.log("ascending order: ");
let i = 1;
while(i<=5){
    console.log(i);
    i++; // i = i + 1; increment by 1
}

console.log("descending order: ");
let j = 5;
while(j>0){
    console.log(j);
    j--; // j = j - 1; decrement by 1
}
console.log("Odd values: ");
i = 1;
while(i<=5){ //i =1 , 3, 5 7-no
    console.log(i); // 1 3 5
    i+=2; // i = i + 2; increment by 2  --- 3 5 7
}
console.log("Natural numbers: ");

// do while

x = 0;
do{
    console.log(x);
    x++;
}while(x < 10);