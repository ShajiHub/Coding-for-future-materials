
function var_samp() {
    if (true) {
        var x = 10;
      console.log("with in scope",x); // Output: 10
    }
    console.log("from outside scope it will identify",x); // Output: 10
  }

  
  var_samp();   
  
  function let_samp() {
    if (true) {
        let x = 50;
      console.log("with in scope",x); // Output: 50
    }
    console.log("from outside scope it will not identify",x);
     // Will not Output: 50
  }
//   x = 30;
  
  let_samp(); 