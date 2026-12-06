
function tableFunction(){
    var i;
    
    var res='<table id="res_table">'
    var tables= document.getElementById('user_input').value;
    var max_val=document.getElementById('user_data').value;
    for(i=1; i<=max_val; i++){//1,2,3...12,13...
        // result=i*tables;//3,6,9,...36...
        res+=`<tr>
                    <td>`+tables+`</td>
                    <td>*</td>
                    <td>`+i+`</td>
                    <td>=</td>
                    <td>`+tables*i+`</td>
              </tr>` 
    }
    res+='</table>'
    document.getElementById("result").innerHTML= res;
}