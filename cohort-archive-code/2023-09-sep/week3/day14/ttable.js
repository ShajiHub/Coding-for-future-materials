function tableFunction(){
    let i;
    let tables = document.getElementById('user_input').value;
    let max_val = document.getElementById('user_data').value;
    let res = document.getElementById("tabResult");
    // res.style.backgroundColor="yellow";
    // res.style.width = "150px";
    res.setAttribute("style","background-color:yellow; width:150px;");
    for(i=1; i<=max_val; i++){
        
        res.innerHTML+=(tables + " * " + i + " = " + (tables * i) + "<br>");
    }
}