// var:it is function scoped - it is accessible throughout the function where it is declared
// let: it is block scoped - only accessible with in the block {}

var_example = () => {
    if(true){
        var y = 10;
    }
    console.log(y);
}
// console.log(y); outside function it will not work
var_example();

let_example = () => {
    if(true){
        let x = 80;
        console.log(x);
    }
    // console.log(x);
}

let_example();