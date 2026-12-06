// user defined function
// pre defined function
// let fname = "Juan";

//predefined function
console.log(Math.floor(23.4));
console.log(Math.ceil(23.4));
console.log(Math.sqrt(25));


//user defined function
// This way of function declaration is not recommended anymore
function signal_function(){

}

// user defined arrow function in ES6 way

signal_function = (color) => { // the color here is parameter

    let signal = color;
    if(signal=="red"){
        console.log("STOP Signal");
        console.log("Set timer for a minute");
    } else if(signal=="green"){
        console.log("GO signal");
        console.log("Set timer for 2 minutes");
    }else if(signal=="yellow"){
        console.log("Slowdown Signal");
        console.log("Set timer for 10 seconds");
    }else{
        console.log("The signal is not working");
    }
    
}

// function call is important
signal_function("red");//red here is argument
signal_function("green");
signal_function("yellow");
signal_function("something");

// implemented the function
addition_calc = (a,b,c) =>{ // we are using more than one parameter
    let result = a + b + c;
    console.log("Addition of a,b,c is : ",result);
}
//to execute the function. you have to make a function call

addition_calc(25,60,80);// more than one argument


// implemented the function
addition_calc = (a,b) =>{ // we are using more than one parameter
    let result = a + b ;
    console.log("Addition of a,b is : ",result);
}
//to execute the function. you have to make a function call

addition_calc(25,60);// more than one argument
