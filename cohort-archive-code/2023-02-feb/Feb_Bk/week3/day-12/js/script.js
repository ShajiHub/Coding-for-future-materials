// document.getElementById('currentYear').innerHTML="Hello";
// document.getElementsByClassName('currentYear').innerHTML="Hello";


// const element = document.getElementById('currentYear');
// element.innerHTML="Hello";

const element = document.getElementById('currentYear');
const currentYr = new Date();

element.innerHTML=currentYr.getFullYear();


