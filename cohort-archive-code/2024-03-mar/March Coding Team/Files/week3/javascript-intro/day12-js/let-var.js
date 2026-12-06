// difference between let and var - global and local scope
let y = 90; // global
var x = 80;
//function
//var
//function declaration/expanding
function var_samp(){
   if(true){
    var x = 10;
    console.log("with in scope x", x, "Value");
   }
   x = 67;
   console.log("Outside of scope x", x,"value");

}
//function call

var_samp();

//let

function let_samp(){
    if(true){
        let y = 40; // local
        console.log("let within scope y", y, "value");
    }
    let y = 33;
    console.log("let - ouside of scope y", y,"value");
}

let_samp();


