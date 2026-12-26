// =====================================
// 1. MOBILE NAVIGATION
// =====================================

const menuBtn = document.getElementById("menu-btn");

const navLinks = document.getElementById("nav-links");

menuBtn.addEventListener("click", function () {

    navLinks.classList.toggle("active");

    const isOpen = navLinks.classList.contains("active");

    menuBtn.textContent = isOpen ? "✕" : "☰";

    menuBtn.setAttribute("aria-expanded", isOpen);

});


// =====================================
// 2. CLOSE MENU AFTER CLICKING A LINK
// =====================================

const navItems = document.querySelectorAll(".nav-links a");

navItems.forEach(function (item) {

    item.addEventListener("click", function () {

        navLinks.classList.remove("active");

        menuBtn.textContent = "☰";

        menuBtn.setAttribute("aria-expanded", "false");

    });

});


// =====================================
// 3. AUTOMATIC COPYRIGHT YEAR
// =====================================

const year = document.getElementById("year");

year.textContent = new Date().getFullYear();


// =====================================
// 4. SCROLL REVEAL ANIMATION
// =====================================

const sections = document.querySelectorAll(".section");

const observer = new IntersectionObserver(function (entries) {

    entries.forEach(function (entry) {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

            observer.unobserve(entry.target);

        }

    });

}, {

    threshold: 0.10

});


// Add animation to sections

sections.forEach(function (section) {

    section.classList.add("reveal");

    observer.observe(section);

});