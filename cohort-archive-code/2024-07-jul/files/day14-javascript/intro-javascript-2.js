// Marksheet

let language = 85;
let french = 90;
let maths = 88;
let science = 90;
//Javascript is case sensitive

let total = language + french + maths + science;
console.log("Language :",language);
console.log("French :", french);
console.log("Maths :",maths);
console.log("Science :", science);
console.log("The total mark is : ", total);

// simple if loop
// if (condition){ 
//     set of statements
// };
if (language >= 80) {
    console.log("This student is A grade in Language");
}

//if else

if (language >= 80) {//condition satisfies
    console.log("This student is A grade in Language");
    console.log("This term your child was good in Language. As a next step I would suggest him to go to library and explore new books and increase his vocabulary")
} else {//condition doesn't satisfies
    console.log("The student is either B or C or D grade");
}


//nested if
if (language >= 80 ) {//condition satisfies
    console.log("This student is A grade in Language");

} else if (language >= 60){
    console.log("This student is B grade in Language");

}else if(language >=40){
    console.log("This student is C grade in Language");
}else if(language >=20){
    console.log("This student got D grade, The student can go for one more attempt, Need a meeting with parent");
}
else{
    console.log("This student need more practice and recommended to take re test. Need a meeting with parent");
}
// assignment operator =
//comparison operator == <= >= === 
//logical operations AND OR NOT

