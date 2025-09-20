function toggleMenu() {
    document.querySelector('.nav-links').classList.toggle('show');
    document.querySelector('.toggle-menu').classList.toggle('active');
}
document.addEventListener("click", (e) => {
    const navLinks = document.querySelector('.nav-links');
    const toggleBtn = document.querySelector('.toggle-menu');


    if (navLinks.classList.contains('show') &&
        !navLinks.contains(e.target) &&
        !toggleBtn.contains(e.target)) {

        navLinks.classList.remove('show');
        toggleBtn.classList.remove('active');
    }
});
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener("click", () => {
        document.querySelector('.nav-links').classList.remove('show');
        document.querySelector('.toggle-menu').classList.remove('active');
    });
});


window.addEventListener("scroll", () => {
    const nav = document.querySelector(".navbar");
    nav.classList.toggle("scrolled", window.scrollY > 50);
});

let span = document.getElementById('typing')
let texts = ["Web Developer", "JavaScript Developer", "Software Engineering Student"];

let count = 0;
let currentText = '';
let index = 0;
let isDeleting = false;
function TypingEffect() {
    currentText = texts[count]
    if (isDeleting) {
        --index
    }
    else {
        ++index;
    }
    span.textContent = currentText.slice(0, index)
    if (!isDeleting && index === currentText.length) {
        isDeleting = true;
        setTimeout(TypingEffect, 1000)
        return

    }
    if (isDeleting && index === 0) {
        isDeleting = false;
        count = (count + 1) % texts.length;
    }
    setTimeout(TypingEffect, isDeleting ? 80 : 120)
}
TypingEffect()


const sections = document.querySelectorAll(".section-animate");

const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.2 });

sections.forEach(section => {
    observer.observe(section);
});

const skillsContainer = document.getElementById("skillsContainer");
const leftArrow = document.getElementById("leftArrow");
const rightArrow = document.getElementById("rightArrow");

leftArrow.addEventListener("click", () => {
    skillsContainer.scrollBy({ left: -250, behavior: "smooth" });
});

rightArrow.addEventListener("click", () => {
    skillsContainer.scrollBy({ left: 250, behavior: "smooth" });
});


const circles = document.querySelectorAll(".skill-circle");

const observer2 = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                const circle = entry.target.querySelector("circle:last-child");
                const percent = entry.target.getAttribute("data-percent");
                const offset = 440 - (440 * percent) / 100;
                circle.style.strokeDashoffset = offset;
                observer2.unobserve(entry.target);
            }
        });
    },
    { threshold: 0.5 }
);

circles.forEach((circle) => observer2.observe(circle));
