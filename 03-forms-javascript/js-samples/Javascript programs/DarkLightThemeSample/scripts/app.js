
// hopefully some useful comments to get you started 

// what items do I need a reference to?

// how do I track which theme is currently active?


// what should the function name be?
    // in the function:
    // how do I remove the light class
    // and then add the dark class?
    // and how do I change the sun to the moon??
    function changeMode(){
        var Image_Id = document.getElementById('themeBtn');
        var mode = document.querySelector('h6');
        var element = document.querySelectorAll(".light");
 

        if (Image_Id.src.match("assets/sun.png")) {
            Image_Id.src = "assets/moon.png";
            mode.innerHTML="Dark mode";

        for(var i = 0; i < element.length ; i++) {
                element[i].classList.toggle("dark");
            }    
            
        }
        else {
            Image_Id.src = "assets/sun.png";
            mode.innerHTML="Light mode";
           
          for(var i = 0; i < element.length ; i++) {
               element[i].classList.remove("dark");
          }    
        }
     }

    