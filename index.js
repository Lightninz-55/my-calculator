const display = document.getElementById("inputs");
function appendValue(value) {
    let screen = document.getElementById("inputs");
    screen.value +=value;
}
function clearA() {
    document.getElementById("inputs").value="";
}
function calculatE() {
    try {
        const result = eval(document.getElementById("inputs").value);
        document.getElementById("inputs").value = result;
    } catch (error) {
        document.getElementById("inputs").value = error;
    }
}