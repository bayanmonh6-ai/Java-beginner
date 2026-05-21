let message = document.getElementById("Dark");
let message1 = document.getElementById("Switch");

function change1() {
    Dark.style.backgroundColor = "white";
    Switch.style.color = "black";
    const newText = "Light mode";
    const newSrc = "/moon.png";
    Switch.textContent = newText;
}

function change2() {
    Dark.style.backgroundColor = "black";
    Switch.style.color = "white";
    const newText = "Dark mode";

    Switch.textContent = newText;
}