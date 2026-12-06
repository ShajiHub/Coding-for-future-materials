// Marksheet

let language = 100;
let french = 90;
let maths = 60;
let science = 40;
//Javascript is case sensitive

let total = language + french + maths + science;
console.log("Language :",language);
console.log("French :", french);
console.log("Maths :",maths);
console.log("Science :", science);
console.log("The total mark is : ", total);


// assignment operator =
//comparison operator == <= >= === 
//logical operations AND OR NOT

//logical AND - we use && to acheive - all condition has to satisfy
if (language >= 80 && french >= 80 && maths >= 80 && science >= 80) {//condition satisfies
    console.log("---This student is A grade in all subjects---");
}else if (language >= 60 && french >= 60 && maths >= 60 && science >= 60){
    console.log("This student is B grade in all subjects");

}else if(language >=40 && french >= 40 && maths >= 40 && science >= 40){
    console.log("This student is C grade in all subjects");
}else if(language >=20 && french >= 20 && maths >= 20 && science >= 20){
    console.log("This student got D grade, The student can go for one more attempt in all subjects, Need a meeting with parent");
}
else{
    console.log("This student need more practice and recommended to take re test in all subjects. Need a meeting with parent");
}

//Logical OR - || will be used - any one condition can satisty

if (language >= 98 || french >= 98 || maths >= 98 || science >= 98) {//condition satisfies
    console.log("Congrats on being the topper in your subject of interest");
}

//logical NOT - ! - Looking for other way around

if (language != 100){
    console.log("Student's mark is not 100%");
}else {
    console.log("Student is 100% in language");
}

//BODMAS rule - operator precedence - Hierarchy of operators
// (language > 80 && (science>60 || maths >60 ))
// 3 +4 * 8 + (5+3)