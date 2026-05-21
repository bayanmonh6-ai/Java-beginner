let container = document.getElementById("container");

function change1() {
  container.classList.toggle("bg-black");
}

function showInfo() {
    let image = document.getElementById("myImage");
    let info = document.getElementById("info");

    let alt = image.getAttribute("alt");
    info.innerHTML = `Tailbar: ${alt}`;
}

const img = document.getElementById("animal");
const caption = document.getElementById("caption");

function changeAnimal() {
    const newSrc = "/giraffe.png";
    const newAlt = "Anaash";
    const newText = "Ene bol anaash";

    img.setAttribute("src", newSrc);
    img.setAttribute("alt", newAlt);
    caption.textContent = newText;
}