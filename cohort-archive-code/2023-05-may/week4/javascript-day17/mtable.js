
//for loop

function tableFunction(){
    var i;
    let tables= document.getElementById('user_input').value;
    let res=document.getElementById('result');
    
    // res.innerHTML=tables;
    for(i=1; i<=12; i++){//1,2,3...12,13
        result=i*tables;//3,6,9,...36
        // + concat / concatination
        res.innerHTML+=(i+" &nbsp; * "+tables+" &nbsp; = "+result+"<br>");
    }
}

