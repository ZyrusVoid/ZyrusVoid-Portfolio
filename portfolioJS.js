
/* Mobile Navigation */

const menuButton = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuButton && navLinks) {
    menuButton.addEventListener("click", () => {
        const open = navLinks.classList.toggle("open");

        menuButton.setAttribute("aria-expanded", String(open));
        menuButton.setAttribute(
            "aria-label",
            open ? "Close navigation" : "Open navigation"
        );
    });

    navLinks.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {
            navLinks.classList.remove("open");

            menuButton.setAttribute("aria-expanded", "false");
            menuButton.setAttribute("aria-label", "Open navigation");
        });
    });
}


/* Automatic Copyright Year */

const year = document.getElementById("year");

if (year) {
    year.textContent = new Date().getFullYear();
}


/* Dark and Light Theme */

const themeButton = document.getElementById("theme-toggle");

if (themeButton) {
    themeButton.setAttribute("aria-pressed", "false");

    themeButton.addEventListener("click", () => {
        const isDark = document.body.classList.toggle("dark");

        themeButton.textContent = isDark ? "☀" : "☾";

        themeButton.setAttribute("aria-pressed", String(isDark));
    });
}
