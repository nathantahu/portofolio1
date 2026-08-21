/* =====================================================
   TYPING EFFECT
===================================================== */

const nameElement = document.getElementById("typing-name");

const text = "Raynathan Haidar";

let textIndex = 0;
let deleting = false;

function typingEffect() {

    if (!deleting) {

        nameElement.textContent = text.substring(
            0,
            textIndex + 1
        );

        textIndex++;

        if (textIndex === text.length) {

            setTimeout(() => {
                deleting = true;
            }, 1800);

        }

    } else {

        nameElement.textContent = text.substring(
            0,
            textIndex - 1
        );

        textIndex--;

        if (textIndex === 0) {
            deleting = false;
        }

    }

    const speed = deleting ? 60 : 110;

    setTimeout(typingEffect, speed);
}

typingEffect();


/* =====================================================
   CURRENT YEAR
===================================================== */

document.getElementById("year").textContent =
    new Date().getFullYear();


/* =====================================================
   POPUP PROJECT
===================================================== */

const popup = document.getElementById("popup");
const popupText = document.getElementById("popupText");

const popupClose = document.getElementById("popupClose");
const popupOk = document.getElementById("popupOk");

const projectButtons =
    document.querySelectorAll(".project-button");


function openPopup(message) {

    popupText.textContent = message;

    popup.classList.add("show");

    document.body.style.overflow = "hidden";
}


function closePopup() {

    popup.classList.remove("show");

    document.body.style.overflow = "";
}


projectButtons.forEach(button => {

    button.addEventListener("click", () => {

        const message =
            button.getAttribute("data-project");

        openPopup(message);

    });

});


popupClose.addEventListener("click", closePopup);

popupOk.addEventListener("click", closePopup);


/* Close popup when clicking outside */

popup.addEventListener("click", (event) => {

    if (event.target === popup) {
        closePopup();
    }

});


/* Close popup with ESC */

document.addEventListener("keydown", (event) => {

    if (
        event.key === "Escape" &&
        popup.classList.contains("show")
    ) {
        closePopup();
    }

});


/* =====================================================
   ACTIVE NAVIGATION
===================================================== */

const sections =
    document.querySelectorAll("section[id]");

const navLinks =
    document.querySelectorAll(".category");


window.addEventListener("scroll", () => {

    let currentSection = "";

    sections.forEach(section => {

        const sectionTop =
            section.offsetTop - 150;

        if (window.scrollY >= sectionTop) {
            currentSection = section.getAttribute("id");
        }

    });


    navLinks.forEach(link => {

        link.classList.remove("active");

        const href =
            link.getAttribute("href");

        if (href === `#${currentSection}`) {
            link.classList.add("active");
        }

    });

});
