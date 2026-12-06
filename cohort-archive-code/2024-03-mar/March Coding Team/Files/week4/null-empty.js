// null empty

let num = null; // it's not empty we are purposely calling it as null it will not check for empty
let x = "";//It will check for empty and null


console.log(typeof(num));
console.log(typeof(x));

//== comparison === strictly comparing
if(num==null){// will not check for empty
    console.log("the number is null");

}else{
    console.log("It's not null");
}

if(num==0){//It will check for empty and null
    console.log("the number is null");

}else{
    console.log("It's not null");
}