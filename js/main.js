/*
=========================================
Portfolio - Gabriel Parra
=========================================
*/

document.addEventListener("DOMContentLoaded", () => {

    initYear();

    initNavbar();

    initScrollSpy();

    initRevealAnimation();

    initBackToTop();

    initMobileMenu();

});

/*
=========================================
AÑO AUTOMÁTICO
=========================================
*/

function initYear() {

    const year = document.querySelector("#year");

    year.textContent = new Date().getFullYear();

}

/*
=========================================
NAVBAR SCROLL
=========================================
*/

function initNavbar() {

    const navbar = document.querySelector("#navbar");

    window.addEventListener("scroll", () => {

        if (window.scrollY > 80) {

            navbar.classList.add("scrolled");

        } else {

            navbar.classList.remove("scrolled");

        }

    });

}

/*
=========================================
BOTÓN VOLVER ARRIBA
=========================================
*/

function initBackToTop() {

    const button = document.querySelector("#backToTop");

    window.addEventListener("scroll", () => {

        if (window.scrollY > 400) {

            button.classList.add("show");

        } else {

            button.classList.remove("show");

        }

    });

    button.addEventListener("click", () => {

        window.scrollTo({

            top: 0,

            behavior: "smooth"

        });

    });

}

/*
=========================================
SCROLL SPY
=========================================
*/

function initScrollSpy() {

    const sections = document.querySelectorAll("section, header");

    const links = document.querySelectorAll(".nav-link");

    window.addEventListener("scroll", () => {

        let current = "";

        sections.forEach(section => {

            const top = section.offsetTop - 150;

            const height = section.offsetHeight;

            if (window.scrollY >= top &&
                window.scrollY < top + height) {

                current = section.getAttribute("id");

            }

        });

        links.forEach(link => {

            link.classList.remove("active");

            if (link.getAttribute("href") === "#" + current) {

                link.classList.add("active");

            }

        });

    });

}

/*
=========================================
ANIMACIÓN AL HACER SCROLL
=========================================
*/

function initRevealAnimation() {

    const elements = document.querySelectorAll(

        ".skill-card, .project-card, .section-title, #sobre-mi p"

    );

    elements.forEach(element => {

        element.classList.add("hidden");

    });

    const observer = new IntersectionObserver(entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("show");

            }

        });

    }, {

        threshold: .15

    });

    elements.forEach(element => {

        observer.observe(element);

    });

}

/*
=========================================
MENÚ RESPONSIVE
=========================================
*/

function initMobileMenu() {

    const menu = document.querySelector(".navbar-collapse");

    const links = document.querySelectorAll(".nav-link");

    links.forEach(link => {

        link.addEventListener("click", () => {

            if (menu.classList.contains("show")) {

                const bsCollapse = bootstrap.Collapse.getInstance(menu);

                bsCollapse.hide();

            }

        });

    });

}