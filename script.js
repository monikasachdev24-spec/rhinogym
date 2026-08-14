"use strict";


/* =========================================================
   MEDIA FILE ORDER REFERENCE

   index.html    : video1.mp4, image2.jpg, image3.jpg
   about.html    : image4.jpg, image5.jpg, image6.jpg, image7.jpg
   programs.html : image8.jpg, image9.jpg, image10.jpg, image11.jpg
   contact.html  : image12.jpg

   Media filenames remain inside the HTML files.

   Image placeholder handling below applies only to images
   that use the data-placeholder-image attribute.

   video1.mp4 is handled directly by the <video> element
   inside index.html.
   ========================================================= */


/* =========================================================
   MOBILE NAVIGATION
   ========================================================= */

const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".main-navigation");

function closeNavigation() {
    if (!menuButton || !navigation) {
        return;
    }

    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Open navigation");

    navigation.classList.remove("open");
    document.body.classList.remove("menu-open");
}

if (menuButton && navigation) {
    menuButton.addEventListener("click", () => {
        const menuIsOpen =
            menuButton.getAttribute("aria-expanded") === "true";

        menuButton.setAttribute(
            "aria-expanded",
            String(!menuIsOpen)
        );

        menuButton.setAttribute(
            "aria-label",
            menuIsOpen
                ? "Open navigation"
                : "Close navigation"
        );

        navigation.classList.toggle("open", !menuIsOpen);
        document.body.classList.toggle("menu-open", !menuIsOpen);
    });

    navigation.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", closeNavigation);
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
            closeNavigation();
        }
    });

    window.addEventListener("resize", () => {
        if (window.innerWidth > 1020) {
            closeNavigation();
        }
    });
}


/* =========================================================
   MISSING IMAGE HANDLING
   ========================================================= */

document
    .querySelectorAll("img[data-placeholder-image]")
    .forEach((image) => {
        function hideMissingImage() {
            image.classList.add("is-missing");
        }

        if (image.complete && image.naturalWidth === 0) {
            hideMissingImage();
        }

        image.addEventListener("error", hideMissingImage);

        image.addEventListener("load", () => {
            image.classList.remove("is-missing");
        });
    });


/* =========================================================
   FAQ ACCORDION
   ========================================================= */

const faqQuestions = document.querySelectorAll(".faq-question");

faqQuestions.forEach((question) => {
    question.addEventListener("click", () => {
        const currentItem = question.closest(".faq-item");

        const isOpen =
            question.getAttribute("aria-expanded") === "true";

        document.querySelectorAll(".faq-item").forEach((item) => {
            item.classList.remove("open");

            const itemQuestion =
                item.querySelector(".faq-question");

            if (itemQuestion) {
                itemQuestion.setAttribute(
                    "aria-expanded",
                    "false"
                );
            }
        });

        if (!isOpen && currentItem) {
            currentItem.classList.add("open");

            question.setAttribute(
                "aria-expanded",
                "true"
            );
        }
    });
});


/* =========================================================
   SCROLL REVEAL
   ========================================================= */

const revealElements =
    document.querySelectorAll(".reveal");

const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;

if (
    reducedMotion ||
    !("IntersectionObserver" in window)
) {
    revealElements.forEach((element) => {
        element.classList.add("visible");
    });
} else {
    const revealObserver = new IntersectionObserver(
        (entries, observer) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    observer.unobserve(entry.target);
                }
            });
        },
        {
            threshold: 0.12,
            rootMargin: "0px 0px -35px 0px"
        }
    );

    revealElements.forEach((element) => {
        revealObserver.observe(element);
    });
}


/* =========================================================
   CURRENT YEAR
   ========================================================= */

document
    .querySelectorAll("[data-current-year]")
    .forEach((element) => {
        element.textContent =
            String(new Date().getFullYear());
    });