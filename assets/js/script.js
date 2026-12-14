/* ==================================================
   NEXORA — CINEMATIC INTRO EXPERIENCE
   File: assets/js/script.js
================================================== */

"use strict";

document.addEventListener("DOMContentLoaded", () => {

    /* Initialize Professional Icons */

    if (window.lucide) {
        window.lucide.createIcons();
    }

    /* Cinematic Intro Elements */

    const intro = document.getElementById("intro-screen");
    const video = document.getElementById("splash-video");
    const skip = document.getElementById("skip-intro");

    if (!intro || !video || !skip) return;

    if (typeof intro.showModal !== "function") return;

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reducedMotion) return;

    let closing = false;
    let loadingTimer;

    /* Close Intro Screen */

    function closeIntro() {

        if (closing) return;

        closing = true;

        clearTimeout(loadingTimer);

        video.pause();

        intro.classList.add("fade-out");

        setTimeout(() => {

            intro.close();

            document.body.classList.remove(
                "intro-playing"
            );

        }, 800);

    }

    /* Video Loading Protection */

    function startLoadingTimer() {

        clearTimeout(loadingTimer);

        loadingTimer = setTimeout(() => {

            closeIntro();

        }, 7000);

    }

    /* Automatic Homepage Display */

    video.addEventListener("ended", closeIntro);

    video.addEventListener("error", closeIntro);

    video.addEventListener("playing", () => {

        clearTimeout(loadingTimer);

    });

    video.addEventListener(
        "waiting",
        startLoadingTimer
    );

    /* Skip Intro Button */

    skip.addEventListener("click", closeIntro);

    intro.addEventListener("cancel", (event) => {

        event.preventDefault();

        closeIntro();

    });

    /* Start Cinematic Experience */

    intro.showModal();

    document.body.classList.add("intro-playing");

    video.muted = true;

    video.loop = false;

    video.playsInline = true;

    video.src = video.dataset.src || "./videointro.mp4";

    startLoadingTimer();

    video.play().catch(() => {

        closeIntro();

    });

});

/* ==================================================
   END OF NEXORA CINEMATIC INTRO JAVASCRIPT
================================================== */

/* ==========================================
   NEXORA SMART STUDENT PHOTO SYSTEM
   THONBURI UNIVERSITY
========================================== */

document.addEventListener("DOMContentLoaded", () => {

    const base = "./assets/images/";

    function addPhotos(selector, folder, files) {

        document.querySelectorAll(selector).forEach((card, i) => {

            if (!files[i]) return;
            if (card.querySelector(".nexora-card-photo")) return;

            const img = new Image();

            img.alt = "";
            img.decoding = "async";

            img.onload = () => {

                const wrapper = document.createElement("div");

                wrapper.className = "nexora-card-photo";

                wrapper.appendChild(img);

                card.prepend(wrapper);

                card.classList.add("has-student-photo");

            };

            img.src = base + folder + "/" + files[i];

        });

    }

    /* HERO BACKGROUND */

    const hero = document.querySelector("#home.hero");

    if (hero) {

        const photo = new Image();

        photo.onload = () => {

            hero.style.backgroundImage = `url("${photo.src}")`;

            hero.classList.add("has-hero-photo");

        };

        photo.src = base + "hero/hero.jpg";

    }

    /* ABOUT PHOTO */

    const about = document.querySelector(".about-image img");

    if (about) {

        const photo = new Image();

        photo.onload = () => {

            about.src = photo.src;

            about.alt = "Student group photo";

            about.classList.add("nexora-team-photo");

        };

        photo.src = base + "about/team.jpg";

    }

    /* SERVICE CARDS */

    addPhotos("#services .service-card", "services", [
        "university.jpg",
        "academic.jpg",
        "scholarship.jpg",
        "application.jpg",
        "consultation.jpg",
        "ai.jpg"
    ]);

    /* UNIVERSITY CARDS */

    addPhotos("#universities .destination-card[data-tru-card]", "university", [
        "history.jpg",
        "faculties.jpg",
        "campus-life.jpg",
        "admissions.jpg"
    ]);

    /* ACADEMIC PROGRAMS */

    addPhotos("#programs .service-card", "programs", [
        "business.jpg",
        "computing.jpg",
        "engineering.jpg"
    ]);

    /* SCHOLARSHIPS */

    addPhotos("#scholarships .service-card", "scholarships", [
        "merit.jpg",
        "financial.jpg",
        "international.jpg"
    ]);

    /* APPLICATION JOURNEY */

    addPhotos("#applications .journey-step", "journey", [
        "discover.jpg",
        "prepare.jpg",
        "apply.jpg",
        "achieve.jpg"
    ]);

});
