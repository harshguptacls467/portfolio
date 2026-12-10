
// ============================================
// THE MOTION MULTIVERSE
// PINNED DIAGONAL VIDEO EXHIBITION
// ============================================

function motionLabAnimation() {
    console.log("MOTION LAB INITIALIZED");
    const section = document.querySelector("#motion-lab");

    if (!section || section.dataset.mlInitialized) return;

    const stage = section.querySelector(".ml-stage");
    const viewport = section.querySelector(".ml-window");
    const track = section.querySelector(".ml-track");

    const titleLines = section.querySelectorAll(".ml-text-inner");
    const subtitle = section.querySelector(".ml-sub");

    const progress = section.querySelector(".ml-progress i");
    const toggle = section.querySelector(".ml-preview-toggle");

    const dialog = section.querySelector(".ml-dialog");
    const player = dialog?.querySelector(".ml-player");

    if (!stage || !viewport || !track || !dialog || !player || !toggle) {
        return;
    }


    // ========================================
    // KEEP ONLY SIX VIDEOS
    // ========================================

    const allCards = [...track.querySelectorAll(".ml-card")];

    allCards.slice(6).forEach(card => card.remove());

    track.querySelectorAll(".ml-column").forEach(column => {

        if (!column.querySelector(".ml-card")) {

            column.remove();

        }

    });

    const cards = [...track.querySelectorAll(".ml-card")];

    if (!cards.length) return;

    section.dataset.mlInitialized = "true";


    // ========================================
    // ANIMATION SETTINGS
    // ========================================

    const settings = {

        entryOffset: 0.38,

        diagonalGap: 14,

        upwardTravel: 60,

        scrollLength: 2.8,

        scrub: 0.9,

        entryRotation: 3

    };


    // ========================================
    // STATE MANAGEMENT
    // ========================================

    const motionPreference = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );

    let paused = motionPreference.matches;

    let index = 0;
    let previousLock = false;

    let previousOverflow = "";
    let previousHtmlOverflow = "";

    let opener = null;
    let frame = 0;

    const previews = cards.map(card =>
        card.querySelector("video")
    );


    // ========================================
    // VIDEO PREVIEW CONTROLS
    // ========================================

    function updateToggle() {

        toggle.textContent = paused
            ? "PLAY PREVIEWS"
            : "PAUSE PREVIEWS";

        toggle.setAttribute(
            "aria-pressed",
            String(paused)
        );

    }


    function stopPreviews() {

        previews.forEach(video => video?.pause());

    }


    // ========================================
    // SMART VIDEO PLAYBACK
    // ========================================

    function syncPreviews() {

        frame = 0;

        if (
            paused ||
            dialog.open ||
            document.hidden
        ) {

            stopPreviews();

            return;

        }

        const boundary =
            viewport.getBoundingClientRect();


        // Skip video calculations when the
        // entire Motion Lab is outside the viewport.

        if (

            boundary.bottom <= 0 ||

            boundary.top >= window.innerHeight ||

            boundary.right <= 0 ||

            boundary.left >= window.innerWidth

        ) {

            stopPreviews();

            return;

        }


        cards.forEach((card, i) => {

            const video = previews[i];

            if (!video || card.dataset.failed === "true") {

                return;

            }

            const rect = card.getBoundingClientRect();

            const visibleWidth =

                Math.min(
                    rect.right,
                    boundary.right,
                    window.innerWidth
                )

                -

                Math.max(
                    rect.left,
                    boundary.left,
                    0
                );


            const visibleHeight =

                Math.min(
                    rect.bottom,
                    boundary.bottom,
                    window.innerHeight
                )

                -

                Math.max(
                    rect.top,
                    boundary.top,
                    0
                );


            const visible =

                visibleWidth > 35 &&
                visibleHeight > 35;


            // Pause invisible videos

            if (!visible) {

                video.pause();

                return;

            }


            // Lazy load video

            if (!video.getAttribute("src")) {

                if (!card.dataset.video) return;

                video.muted = true;

                video.loop = true;

                video.playsInline = true;

                video.src = card.dataset.video;

            }


            // Play visible videos together

            if (video.paused) {

                video.play().catch(() => { });

            }

        });

    }


    // ========================================
    // PLAYBACK SCHEDULER
    // ========================================

    function schedule() {

        if (!frame) {

            frame = requestAnimationFrame(syncPreviews);

        }

    }


    // ========================================
    // VIDEO ERROR HANDLING
    // ========================================

    previews.forEach((video, i) => {

        video?.addEventListener("error", () => {

            cards[i].dataset.failed = "true";

        });

    });


    // ========================================
    // PREVIEW TOGGLE
    // ========================================

    updateToggle();

    toggle.addEventListener("click", () => {

        paused = !paused;

        updateToggle();

        if (paused) {

            stopPreviews();

        } else {

            schedule();

        }

    });


    // ========================================
    // REDUCED MOTION
    // ========================================

    motionPreference.addEventListener("change", event => {

        if (event.matches) {

            paused = true;

            updateToggle();

            stopPreviews();

        }

        schedule();

    });


    // ========================================
    // GLOBAL EVENTS
    // ========================================

    window.addEventListener("scroll", schedule, {
        passive: true
    });

    window.addEventListener("resize", schedule, {
        passive: true
    });

    viewport.addEventListener("scroll", schedule, {
        passive: true
    });

    document.addEventListener(
        "visibilitychange",
        () => {

            if (document.hidden) {

                cancelAnimationFrame(frame);

                frame = 0;

                stopPreviews();

            } else {

                schedule();

            }

        }
    );

    // ========================================
    // INTERSECTION OBSERVER
    // ========================================

    if ("IntersectionObserver" in window) {

        const observer = new IntersectionObserver(

            schedule,

            {
                threshold: [0, 0.15, 0.5]
            }

        );

        cards.forEach(card => observer.observe(card));

    }



    // ============================================
    // GSAP — FULLSCREEN VIDEO TAKEOVER
    // ============================================

    if (
        typeof gsap !== "undefined" &&
        typeof ScrollTrigger !== "undefined"
    ) {

        const mm = gsap.matchMedia();

        mm.add(
            "(prefers-reduced-motion: no-preference)",

            () => {

                stage.classList.add("is-kinetic");

                viewport.scrollLeft = 0;


                // ==================================
                // ELEMENTS
                // ==================================

                const heading =
                    section.querySelector(".ml-title");

                const topBar =
                    section.querySelector(".ml-top");

                const bottomBar =
                    section.querySelector(".ml-bottom");

                const introElements = [
                    heading,
                    subtitle,
                    topBar
                ].filter(Boolean);


                // ==================================
                // SETTINGS
                // ==================================

                const config = {

                    scrollLength: 3.8,

                    scrub: 1.1,

                    entryDistance: 180,

                    upwardMovement: 70,

                    diagonalSpacing: 15,

                    backgroundBlur: 24

                };


                const distance = () => Math.max(

                    0,

                    track.scrollWidth -
                    viewport.clientWidth

                );


                // ==================================
                // INITIAL STATE
                // ==================================

                gsap.set(viewport, {

                    autoAlpha: 0,

                    pointerEvents: "none"

                });

                if (bottomBar) {

                    gsap.set(bottomBar, {
                        autoAlpha: 0
                    });

                }


                // ==================================
                // MASTER PINNED TIMELINE
                // ==================================

                const tl = gsap.timeline({

                    defaults: {
                        ease: "none"
                    },

                    scrollTrigger: {

                        id: "motion-lab-scroll",

                        trigger: stage,

                        start: "top top",

                        end: () => "+=" + Math.max(

                            window.innerHeight *
                            config.scrollLength,

                            distance() * 2

                        ),

                        pin: true,

                        pinSpacing: true,

                        anticipatePin: 1,

                        scrub: config.scrub,

                        invalidateOnRefresh: true,

                        onRefresh: schedule,

                        onUpdate: schedule

                    }

                });


                // ==================================
                // ACT 01 — TYPOGRAPHY REVEAL
                // ==================================

                const textTargets = titleLines.length
                    ? titleLines
                    : heading ? [heading] : [];

                if (textTargets.length) {

                    tl.fromTo(

                        textTargets,

                        {

                            yPercent: 100,

                            opacity: 0

                        },

                        {

                            yPercent: 0,

                            opacity: 1,

                            stagger: 0.035,

                            duration: 0.12,

                            ease: "power4.out"

                        },

                        0

                    );

                }


                if (subtitle) {

                    tl.fromTo(subtitle, {

                        y: 20,

                        opacity: 0

                    }, {

                        y: 0,

                        opacity: 1,

                        duration: 0.1

                    }, 0.06);

                }


                // ==================================
                // ACT 02 — BACKGROUND BLUR
                // ==================================

                if (introElements.length) {

                    tl.to(

                        introElements,

                        {

                            filter:
                                `blur(${config.backgroundBlur}px)`,

                            opacity: 0.12,

                            duration: 0.18,

                            ease: "power2.inOut"

                        },

                        0.22

                    );

                }


                // ==================================
                // ACT 03 — FULLSCREEN VIDEO REVEAL
                // ==================================

                tl.to(

                    viewport,

                    {

                        autoAlpha: 1,

                        duration: 0.15

                    },

                    0.22

                );

                tl.set(viewport, {

                    pointerEvents: "auto"

                }, 0.35);


                // ==================================
                // DIAGONAL CARD ENTRY
                // ==================================

                cards.forEach((card, i) => {

                    tl.fromTo(

                        card,

                        {

                            x: config.entryDistance,

                            y: 100 + i *
                                config.diagonalSpacing,

                            rotation: 5,

                            scale: 0.88,

                            autoAlpha: 0

                        },

                        {

                            x: 0,

                            y: 0,

                            rotation: 0,

                            scale: 1,

                            autoAlpha: 1,

                            duration: 0.22,

                            ease: "power3.out"

                        },

                        0.24 + i * 0.025

                    );

                });


                // Completely hide intro text

                if (introElements.length) {

                    tl.to(

                        introElements,

                        {

                            autoAlpha: 0,

                            duration: 0.1

                        },

                        0.42

                    );

                }


                // ==================================
                // ACT 04 — DIAGONAL VIDEO EXHIBITION
                // ==================================

                tl.fromTo(

                    track,

                    {
                        x: 0
                    },

                    {

                        x: () => -distance(),

                        duration: 0.52,

                        ease: "none"

                    },

                    0.43

                );


                // Videos gradually move upwards

                cards.forEach((card, i) => {

                    tl.to(

                        card,

                        {

                            y: () =>
                                -Math.min(
                                    config.upwardMovement +
                                    (i % 2) * 12,
                                    viewport.clientHeight * 0.08
                                ),

                            duration: 0.4,

                            ease: "sine.inOut"

                        },

                        0.57

                    );

                });


                // ==================================
                // SHOW MINIMAL CONTROLS
                // ==================================

                if (bottomBar) {

                    tl.to(bottomBar, {

                        autoAlpha: 1,

                        duration: 0.1

                    }, 0.45);

                }


                // ==================================
                // PROGRESS BAR
                // ==================================

                if (progress) {

                    tl.fromTo(progress, {

                        scaleX: 0

                    }, {

                        scaleX: 1,

                        duration: 1

                    }, 0);

                }


                // ==================================
                // LIVE VIDEO PLAYBACK
                // ==================================

                tl.eventCallback(

                    "onUpdate",

                    schedule

                );

                schedule();


                // ==================================
                // RESPONSIVE CLEANUP
                // ==================================

                return () => {

                    stage.classList.remove(
                        "is-kinetic"
                    );

                    schedule();

                };

            }

        );

    }

    // ========================================
    // CINEMATIC VIDEO PLAYER
    // ========================================

    const status = dialog.querySelector(
        ".ml-player-status"
    );

    const dialogTitle = dialog.querySelector(
        ".ml-dialog-title"
    );

    const dialogCount = dialog.querySelector(
        ".ml-count"
    );

    const closeButton = dialog.querySelector(
        ".ml-close"
    );

    const prevButton = dialog.querySelector(
        ".ml-prev"
    );

    const nextButton = dialog.querySelector(
        ".ml-next"
    );


    // ========================================
    // LOAD SELECTED FILM
    // ========================================

    function loadFilm(i) {

        index =

            (i + cards.length) % cards.length;


        const card = cards[index];


        if (dialogTitle) {

            dialogTitle.textContent =

                card.dataset.title ||
                "Selected Film";

        }


        if (dialogCount) {

            dialogCount.textContent =

                `${String(index + 1).padStart(2, "0")}` +

                ` / ${cards.length}`;

        }


        if (status) {

            status.textContent = "";

        }


        player.pause();


        if (!card.dataset.video) {

            player.removeAttribute("src");

            player.load();

            if (status) {

                status.textContent = "Video unavailable.";

            }

            return;

        }


        player.src = card.dataset.video;

        player.muted = false;


        player.play().catch(() => {

            if (status && !player.error && dialog.open) {

                status.textContent =

                    "Press play to start the film.";

            }

        });

    }


    // ========================================
    // VIDEO PLAYER ERROR
    // ========================================

    player.addEventListener("error", () => {

        if (status && dialog.open) {

            status.textContent =

                "Video unavailable. Check its file name and path.";

        }

    });


    // ========================================
    // OPEN VIDEO MODAL
    // ========================================

    function openFilm(i) {

        if (dialog.open) {

            loadFilm(i);

            return;

        }


        opener = cards[i];


        stopPreviews();


        // Save original scroll state

        previousOverflow =
            document.body.style.overflow;

        previousHtmlOverflow =
            document.documentElement.style.overflow;


        dialog.showModal();


        // Global lightbox integration

        if (typeof isLightboxOpen !== "undefined") {

            previousLock = isLightboxOpen;

            isLightboxOpen = true;

        }


        // Lock background scrolling

        document.body.style.overflow = "hidden";

        document.documentElement.style.overflow =
            "hidden";


        loadFilm(i);


        closeButton?.focus({

            preventScroll: true

        });

    }


    // ========================================
    // VIDEO CARD INTERACTION
    // ========================================

    cards.forEach((card, i) => {

        card.addEventListener("click", () => {

            openFilm(i);

        });

    });


    // ========================================
    // MODAL CONTROLS
    // ========================================

    closeButton?.addEventListener("click", () => {

        dialog.close();

    });


    prevButton?.addEventListener("click", () => {

        loadFilm(index - 1);

    });


    nextButton?.addEventListener("click", () => {

        loadFilm(index + 1);

    });


    // ========================================
    // KEYBOARD NAVIGATION
    // ========================================

    dialog.addEventListener("keydown", event => {

        if (event.target === player) return;


        if (event.key === "ArrowRight") {

            event.preventDefault();

            loadFilm(index + 1);

        }


        if (event.key === "ArrowLeft") {

            event.preventDefault();

            loadFilm(index - 1);

        }

    });


    // ========================================
    // CLOSE ON BACKDROP CLICK
    // ========================================

    dialog.addEventListener("click", event => {

        if (event.target !== dialog) return;


        const rect = dialog.getBoundingClientRect();


        if (

            event.clientX < rect.left ||

            event.clientX > rect.right ||

            event.clientY < rect.top ||

            event.clientY > rect.bottom

        ) {

            dialog.close();

        }

    });


    // ========================================
    // RESTORE ORIGINAL STATE
    // ========================================

    dialog.addEventListener("close", () => {

        player.pause();

        player.removeAttribute("src");

        player.load();


        document.body.style.overflow =
            previousOverflow;

        document.documentElement.style.overflow =
            previousHtmlOverflow;


        if (typeof isLightboxOpen !== "undefined") {

            isLightboxOpen = previousLock;

        }


        opener?.focus({

            preventScroll: true

        });


        schedule();

    });


    // ========================================
    // INITIALIZE
    // ========================================

    schedule();

}
function motionLabExitAnimation() {

    const section = document.querySelector(".ml-exit");

    if (!section || section.dataset.exitInitialized) return;

    if (reducedMotion) return;

    const lines = section.querySelectorAll(".ml-exit-line");
    const subline = section.querySelector(".ml-exit-subline");

    if (!lines.length || !subline) return;

    section.dataset.exitInitialized = "true";

    const tl = gsap.timeline({

        scrollTrigger: {
            id: "motion-lab-exit",
            trigger: section,
            start: "top top",
            end: "+=120%",
            pin: true,
            scrub: 0.8,
            anticipatePin: 1
        }

    });

    // TEXT ENTRY

    tl.fromTo(lines, {
        yPercent: 120,
        opacity: 0,
        rotation: 4
    }, {
        yPercent: 0,
        opacity: 1,
        rotation: 0,
        stagger: 0.12,
        duration: 0.8,
        ease: "power4.out"
    });

    tl.fromTo(subline, {
        yPercent: 100,
        opacity: 0
    }, {
        yPercent: 0,
        opacity: 1,
        duration: 0.5
    }, "-=0.3");

    // HOLD

    tl.to({}, {
        duration: 0.8
    });

    // TEXT EXIT

    tl.to(lines, {
        yPercent: -120,
        opacity: 0,
        stagger: 0.1,
        duration: 0.6,
        ease: "power3.inOut"
    });

    tl.to(subline, {
        y: -30,
        opacity: 0,
        duration: 0.4
    }, "<");

}