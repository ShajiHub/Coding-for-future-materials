//function - it is set of statement that perform some action
// reusability is the major idea here
//you have to define function and you have to call it once it is implemented.

//for versions following is the link to explore
//https://www.w3schools.com/js/js_versions.asp

//case in different languages
// Pascal case - MyFirstName - class names
//camel-case - myFirstName -  function names
//snake-case - my_first_name - variables - function names

// before Latest version of javascript ES6-EcmaScript 6 way
//function syntax

// function function_name(empty or parameters){
//     //set of statement
// }

//case and naming convention is important
//implemented funtion
// function signal_function(signal="red"){//parameter
function signal_function(signal){//parameter

    if(signal == "red"){
        console.log("STOP");
    } else if (signal == "yellow"){
        console.log("SLOW DOWN AND WAIT");
    } else if (signal == "green"){
        console.log("GO");
    }else{
        console.log("Signal not working. Consider it as All way Stop")
    }
}

//function call

signal_function("red") // argument
//reusability
signal_function("green") // argument
signal_function("yellow") // argument
signal_function() // argument

function addition(mark1,mark2){//3 parameters
    let total = mark1+mark2;
    console.log("Total marks are", total);
}

// function addition(mark1,mark2,mark3){//3 parameters
//     let total = mark1+mark2+mark3;
//     console.log("Total marks are", total);
// }
// function call pass 3 arguments
addition(40,60);





// we will make this function in ES6 way
// function key word is not used anymore

 signal_function = (signal) => {//parameter

    if(signal == "red"){
        console.log("STOP");
    } else if (signal == "yellow"){
        console.log("SLOW DOWN AND WAIT");
    } else if (signal == "green"){
        console.log("GO");
    }else{
        console.log("Signal not working. Consider it as All way Stop")
    }
}
signal_function("green");

