
/* =========================================
   SAKETH PORTFOLIO - JAVASCRIPT
========================================= */

// MOBILE NAVIGATION

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", () => {

        const isOpen = navLinks.classList.toggle("open");

        menuToggle.textContent = isOpen ? "✕" : "☰";
        menuToggle.setAttribute("aria-expanded", String(isOpen));

    });

    document.querySelectorAll(".nav-links a").forEach(link => {

        link.addEventListener("click", () => {

            navLinks.classList.remove("open");
            menuToggle.textContent = "☰";
            menuToggle.setAttribute("aria-expanded", "false");

        });

    });

}


// ACTIVE NAVIGATION

const sections = document.querySelectorAll("main section[id]");
const navigationLinks = document.querySelectorAll(".nav-links a");

const navObserver = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            navigationLinks.forEach(link => {

                link.classList.toggle(
                    "active",
                    link.getAttribute("href") === "#" + entry.target.id
                );

            });

        }

    });

}, {
    rootMargin: "-30% 0px -60% 0px"
});

sections.forEach(section => navObserver.observe(section));


// SCROLL REVEAL ANIMATIONS

const revealElements = document.querySelectorAll(
    ".section-heading, .about-heading, .about-content, " +
    ".skill-card, .timeline-item, .project-card, " +
    ".achievement-box"
);

const revealObserver = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("visible");
            revealObserver.unobserve(entry.target);

        }

    });

}, {
    threshold: 0.12
});

revealElements.forEach((element, index) => {

    element.classList.add("reveal");

    // Slight stagger between cards
    if (
        element.classList.contains("skill-card") ||
        element.classList.contains("project-card")
    ) {
        element.style.transitionDelay = `${(index % 4) * 100}ms`;
    }

    revealObserver.observe(element);

});


// ANIMATED ROLE CHANGER

const changingRole = document.getElementById("changingRole");

if (changingRole && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {

    const roles = [
        "AI & ML Enthusiast",
        "Machine Learning Explorer",
        "Computer Vision Developer",
        "Software Developer"
    ];

    let currentRole = 0;

    setInterval(() => {

        changingRole.classList.add("fade-out");

        setTimeout(() => {

            currentRole = (currentRole + 1) % roles.length;

            changingRole.textContent = roles[currentRole];

            changingRole.classList.remove("fade-out");

        }, 300);

    }, 2800);

}


// SCROLL PROGRESS BAR

const progressBar = document.getElementById("scrollProgress");

function updateProgress() {

    if (!progressBar) return;

    const scrollableHeight =
        document.documentElement.scrollHeight - window.innerHeight;

    const progress = scrollableHeight > 0
        ? (window.scrollY / scrollableHeight) * 100
        : 0;

    progressBar.style.width = progress + "%";

}

window.addEventListener("scroll", updateProgress);
updateProgress();


// BACK TO TOP

const backToTop = document.getElementById("backToTop");

if (backToTop) {

    window.addEventListener("scroll", () => {

        backToTop.classList.toggle(
            "show",
            window.scrollY > 400
        );

    });

    backToTop.addEventListener("click", () => {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

}


// PROJECT CARD INTERACTIONS

document.querySelectorAll(".project-card").forEach(card => {

    card.addEventListener("mouseenter", () => {
        card.classList.add("hovered");
    });

    card.addEventListener("mouseleave", () => {
        card.classList.remove("hovered");
    });

});


// WELCOME MESSAGE

console.log("Welcome to Grandhi Saketh's Portfolio!");
console.log("Portfolio animations loaded successfully!");
