let a = 20;
let b = 30;
b = 40;
//if 
if(a==b){//== is comparison operator
    console.log("Both are equal");
 }
else{
    console.log("Both are not equal");
   
}


// while loop
let i = 1;
while(i<=5){ // 1 <=5 , 2 <=5, 3 <=5, 4<=5, 5<=5, 6<=5
    console.log(i);
    i++;//incrementor operator i = i + 1 / i++
}
console.log("______________________________");
// while loop
let j = 5;
while(j>0){ // 5 >0, 4 >0, 3 >0, 2>0, 1>0, 0>0
    console.log(j);
    j--;//decrementor operator j = j - 1 / j--
}
console.log('*********');

console.log('*********');
//do while
x = 0;
do{
    console.log(x);
    x++;
}while(x < 10);

//switch case
let day = 5;
switch(day){
    case 1:
        console.log("It's Monday and day "+day);
        break;
    case 2:
        console.log("It's Tuesday and day "+day);
        break;
    case 3:
        console.log("It's Wednesday and day "+day);
        break;
    case 4:
        console.log("It's Thursday and day "+day);
        break;
    case 5:
        console.log("It's Friday and day "+day);
        break;
    case 6:
        console.log("It's Saturday and day "+day);
        break;
    case 7:
        console.log("It's Sunday and day "+day);
        break;
    default:
        console.log("Not valid");
}

