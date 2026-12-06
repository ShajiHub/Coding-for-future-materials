let set_index=1;

dispSlide(set_index);

function changeSlides(click_val){
    dispSlide(set_index += click_val);
}

function dispSlide(current_index){
    let i;
    let all_slides = document.getElementsByClassName("slides");
    
    if(current_index < 1){
        set_index = all_slides.length;
    }
    
    if(current_index > all_slides.length){
        set_index = 1;
    }

    for(i=0; i< all_slides.length; i++){
        all_slides[i].style.display="none";
    }
    all_slides[set_index-1].style.display="block";

}