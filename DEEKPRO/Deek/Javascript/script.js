let num = 24;
document.getElementById("myButton").addEventListener("click", function() {
    for (let i = 0; i < num; i++) {
        console.log(i);
        alert(num/i);
    }   
});
document.getElementById("myButton2").addEventListener("click", function() {
    let count = 0;
    let x = prompt("Enter a number");
    for (let i = 0; i < x; i++) {
        if (i % 2 == 0) {
            count++;
        }
    }
    alert(count);
})