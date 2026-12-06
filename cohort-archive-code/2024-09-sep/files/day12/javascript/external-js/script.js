function showSelection() {
    var select = document.getElementById("dropdown");
    var selectedOption = select.options[select.selectedIndex].text;
    document.getElementById("output").innerHTML = "You selected: " + selectedOption;
}