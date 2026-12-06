//switch case



function dayFunction(){
    let day_info = document.getElementById('inputDate').value;
    let res = document.getElementById('displayDay');
var info;
switch(parseInt(day_info)){

    case 1:
        info="It's Monday and day ";
        break;
    case 2:
        info="It's Tuesday and day "+day_info;
        break;
    case 3:
        info="It's Wednesday and day "+day_info;
        break;
    case 4:
        info="It's Thursday and day "+day_info;
        break;
    case 5:
        res.innerHTML="It's Friday and day "+day_info;
        break;
    case 6:
        info="It's Saturday and day "+day_info;
        break;
    case 7:
        info="It's Sunday and day "+day_info;
        break;
    default:
        info="Not valid";
}
    res.innerHTML=String(info);
}
