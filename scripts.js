// MOBILE MENU

const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

if (menuToggle && navMenu) {

    menuToggle.addEventListener("click", function () {

        navMenu.classList.toggle("active");

        if (navMenu.classList.contains("active")) {
            menuToggle.textContent = "✕";
        } else {
            menuToggle.textContent = "☰";
        }

    });

}


// CLOSE MOBILE MENU AFTER CLICKING A LINK

if (navMenu) {

    const navLinks = navMenu.querySelectorAll("a");

    navLinks.forEach(function (link) {

        link.addEventListener("click", function () {

            navMenu.classList.remove("active");

            if (menuToggle) {
                menuToggle.textContent = "☰";
            }

        });

    });

}


// AUTOMATIC COPYRIGHT YEAR

const yearElement = document.getElementById("year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}


// CHECK IMAGE LOADING

document.querySelectorAll("img").forEach(function (image) {

    image.addEventListener("error", function () {
        console.error("Image not found:", image.src);
    });

});


console.log("Kumar Cement Agency website loaded successfully!");