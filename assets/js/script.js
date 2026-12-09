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