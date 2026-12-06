let set_index = 1;
dispSlides(set_index);
//to change number or value of slide
function changeSlides(click_val){ //click_val is argument

    dispSlides(set_index += click_val) // 1 -1 = 0, 1 + 1 = 2

}
// to change image based on that slide

function dispSlides(current_index){
    let i;
    let all_slides = document.getElementsByClassName("slides");

//1 2 3 4 1 2 3 4  1 2 3 4
    if(current_index > all_slides.length){
        set_index = 1;
    }

    // 4 3 2 1 4 3 2 1 4 3 2 1
    if(current_index < 1){
        set_index = all_slides.length;
    }

    for( i = 0; i < all_slides.length; i++){
        all_slides[i].style.display="none";
    }

    all_slides[set_index-1].style.display="block";

}