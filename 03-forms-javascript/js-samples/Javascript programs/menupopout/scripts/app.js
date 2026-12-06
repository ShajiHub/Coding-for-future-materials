
/* your js goes here */

// refs to anything in the DOM that we need to manipulate
var IsToggle = true;

// functions declared here

// CreateImage()
    // write the code to create an image element
    // add that image to the main
    function CreateImage(){
        var image = document.querySelector('.content');
        image.setAttribute("style", " margin: 10px ; margin-top:25px; width: 98%; height: 500px; background: rgb(111, 172, 169); position:absolute;");
      
        image.innerHTML="Image...";
        image.setAttribute("id", "divSettings");
        

        var img = document.createElement("img");
        img = new Image(800,400);
        img.setAttribute("id", "imgSettings");
       
        img.setAttribute("src", "assets/door1.jpeg");
        image.appendChild(img);

  
    }


// CreateSection()
    // write the code to create a section element
    // add that section to the main
    function CreateSection(){
      
        var section = document.querySelector('.content');
        section.replaceChildren();
         
        section.setAttribute("style", "  margin: 10px ; margin-top:25px; width: 98%; height: 500px; background: rgb(166, 172, 169); position:absolute;");
      
      
    }

// TogglePanel()
    // slide the panel up or down
    function TogglePanel(){

        var toggle = document.querySelector('#panel');
        if(IsToggle){
        toggle.style.top = 50 +'px';
        IsToggle=false;
        }
        else{
        toggle.style.top = 5 +'px';
        IsToggle=true;
        }

     //   top: 400px;
    }