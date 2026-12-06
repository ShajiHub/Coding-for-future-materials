let fruit = "banana";
let fruits = ["apple","orange","banana","pears"]; // 4 values in array
console.log(typeof(fruits));
console.log(fruits[0]);
console.log(fruits[2]);
console.log(fruits.length);

const veg = []; // empty array
console.log(veg.length);
console.log(veg[0]);// undefined
// veg[0]="onion";
console.log(veg[0]);
console.log(veg.length);

for(i=0;i<fruits.length;i++){
    console.log(fruits[i]);
}

if(veg.length != 0){
    console.log(veg[0]);
}else{
    console.log("Array is empty");
}


