
// =========================================
// TKM PRINT & BRAND — WEBSITE INTERACTIONS
// =========================================

// Mobile navigation
const menuToggle = document.querySelector(".menu-toggle");
const navbar = document.querySelector(".navbar");

if (menuToggle && navbar) {
    menuToggle.addEventListener("click", () => {
        navbar.classList.toggle("active");
        menuToggle.classList.toggle("active");
    });

    navbar.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {
            navbar.classList.remove("active");
            menuToggle.classList.remove("active");
        });
    });
}

// Scroll reveal animations
const revealElements = document.querySelectorAll(
    ".section-heading, .service-card, .about-content, .work-card, .contact-card"
);

revealElements.forEach((element, index) => {
    element.classList.add("reveal");

    if (element.classList.contains("service-card") ||
        element.classList.contains("work-card") ||
        element.classList.contains("contact-card")) {
        element.style.transitionDelay = `${(index % 4) * 100}ms`;
    }
});

const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.12
});

revealElements.forEach(element => {
    revealObserver.observe(element);
});
// BACK TO TOP BUTTON

const backToTop = document.getElementById("backToTop");

if (backToTop) {
    window.addEventListener("scroll", () => {
        if (window.scrollY > 400) {
            backToTop.classList.add("show");
        } else {
            backToTop.classList.remove("show");
        }
    });

    backToTop.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}