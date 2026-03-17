// Mobile Menu
const menuBtn = document.getElementById("menu-btn");
const menu = document.getElementById("menu");

menuBtn.onclick = () => {
    menu.style.display = menu.style.display === "flex" ? "none" : "flex";
};

// Typing Effect
const text = ["Web Developer", "Frontend Developer", "UI Designer"];
let i = 0, j = 0, currentText = "", isDeleting = false;

function type() {
    currentText = text[i];
    if (isDeleting) {
        j--;
    } else {
        j++;
    }

    document.querySelector(".typing").textContent = currentText.substring(0, j);

    if (!isDeleting && j === currentText.length) {
        isDeleting = true;
        setTimeout(type, 1000);
    } else if (isDeleting && j === 0) {
        isDeleting = false;
        i = (i + 1) % text.length;
        setTimeout(type, 200);
    } else {
        setTimeout(type, isDeleting ? 50 : 100);
    }
}

type();