let num = 10;
function handleButtonClick() {
    for (let i = 0; i < num; i++) {;
        alert(i);
    }
}
function handleButton2Click() {
    let count = 0;
    let x = prompt("Enter a number");
    for (let i = 0; i < x; i++) {
        if (i - x === x + i) {
            count++;
        }
    }
    alert(count);
}