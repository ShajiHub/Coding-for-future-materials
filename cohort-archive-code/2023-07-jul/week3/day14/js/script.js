//Naming the function
//inside function
    //how to remove light class
    //how to activate dark class
    //how to change dark back to light mode

    function changeMode(){
        var imgId = document.getElementById("modeBtn");
        var modeName = document.querySelector('h5');
        var element = document.querySelectorAll(".light"); // Arrays

        if(imgId.src.match("assets/light.png")) {
            imgId.src = "assets/dark.png";
            imgId.style.backgroundColor = "#6d6dd1";
            modeName.innerHTML = "Dark Mode";
            for(var i=0; i < element.length; i++){
                element[i].classList.toggle("dark");

            }
        }else{
            imgId.src = "assets/light.png";
            modeName.innerHTML = "Light Mode";
            imgId.style.backgroundColor = "#ffffff";
            for(var i=0; i < element.length; i++){
                element[i].classList.toggle("dark");
            }
        }

    }

 
