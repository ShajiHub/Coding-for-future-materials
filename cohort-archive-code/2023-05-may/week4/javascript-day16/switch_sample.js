//switch case
// let day = 5;

var d = prompt("Enter the day..."); //  user input
var res = document.getElementById('displayDay');
// res.innerHTML=d;
// let day = 5; hard coded
// if(day==1){
//     res.innerHTML= "It's Monday and day "+day;
// }else if (day==2){
//     res.innerHTML= "It's Tuesday and day "+day;
// }else if (day==3){
//     res.innerHTML= "It's wednesday and day "+day;
// }


switch(d){
    case 1:
        res.innerHTML="It's Monday and day ";
        break;
    case 2:
        console.log("It's Tuesday and day "+d);
        break;
    case 3:
        console.log("It's Wednesday and day "+d);
        break;
    case 4:
        console.log("It's Thursday and day "+d);
        break;
    case 5:
        console.log("It's Friday and day "+d);
        break;
    case 6:
        console.log("It's Saturday and day "+d);
        break;
    case 7:
        console.log("It's Sunday and day "+d);
        break;
    default:
        console.log("Not valid");
}

