/* =========================================
   H•G — GLOBAL CUSTOM CURSOR CONTROLLER
========================================= */

function globalCursorAnimation() {

    if (typeof gsap === "undefined") return;

    const root = document.documentElement;

    if (root.dataset.cursorInitialized === "true") return;


    const desktop = window.matchMedia(
        "(hover: hover) and (pointer: fine)"
    );

    const reduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );


    if (!desktop.matches || reduced.matches) return;

    root.dataset.cursorInitialized = "true";


    // =====================================
    // CREATE CURSOR
    // =====================================

    const cursor = document.createElement("div");

    cursor.className = "hg-cursor";

    cursor.setAttribute("aria-hidden", "true");


    cursor.innerHTML = `

        <div class="hg-cursor-inner">

            <span class="hg-cursor-icon"></span>

            <span class="hg-cursor-label"></span>

        </div>

    `;


    document.body.appendChild(cursor);


    const label = cursor.querySelector(
        ".hg-cursor-label"
    );

    const icon = cursor.querySelector(
        ".hg-cursor-icon"
    );


    // =====================================
    // STATE
    // =====================================

    let activeMode = "default";

    let visible = false;

    let firstMovement = true;

    let pointerX = 0;

    let pointerY = 0;


    // =====================================
    // GSAP SMOOTH FOLLOW
    // =====================================

    const moveX = gsap.quickTo(cursor, "x", {

        duration: 0.22,

        ease: "power3.out"

    });


    const moveY = gsap.quickTo(cursor, "y", {

        duration: 0.22,

        ease: "power3.out"

    });


    gsap.set(cursor, {

        xPercent: -50,

        yPercent: -50,

        autoAlpha: 0

    });


    // =====================================
    // CURSOR MODES
    // =====================================

    const modes = {

        default: {
            label: "",
            icon: ""
        },

        view: {
            label: "VIEW",
            icon: "↗"
        },

        play: {
            label: "PLAY",
            icon: "▶"
        },

        drag: {
            label: "DRAG",
            icon: "↔"
        },

        explore: {
            label: "EXPLORE",
            icon: "↓"
        },

        open: {
            label: "OPEN",
            icon: "↗"
        },

        next: {
            label: "NEXT",
            icon: "→"
        },

        back: {
            label: "BACK",
            icon: "←"
        },

        close: {
            label: "CLOSE",
            icon: "×"
        },

        enter: {
            label: "ENTER",
            icon: "↗"
        },

        link: {
            label: "",
            icon: ""
        }

    };


    // =====================================
    // CHECK GLOBAL OVERLAYS
    // =====================================

    function isBlocked() {

        return Boolean(

            document.querySelector(".fw-loader") ||

            document.querySelector("dialog[open]") ||

            window.portfolioNavJump ||

            (
                typeof isLightboxOpen !== "undefined" &&
                isLightboxOpen
            )

        );

    }


    // =====================================
    // SHOW / HIDE CURSOR
    // =====================================

    function showCursor() {

        if (visible) return;

        visible = true;

        root.classList.add("hg-cursor-enabled");

        gsap.to(cursor, {

            autoAlpha: 1,

            duration: 0.2,

            overwrite: "auto"

        });

    }


    function hideCursor() {

        root.classList.remove("hg-cursor-enabled");

        cursor.classList.remove("is-pressed");

        firstMovement = true;

        if (!visible) return;

        visible = false;

        gsap.to(cursor, {

            autoAlpha: 0,

            duration: 0.15,

            overwrite: "auto"

        });

    }


    // =====================================
    // CHANGE CURSOR MODE
    // =====================================

    function setMode(mode) {

        if (!modes[mode]) {

            mode = "default";

        }

        if (activeMode === mode) return;

        activeMode = mode;

        const data = modes[mode];

        label.textContent = data.label;

        icon.textContent = data.icon;


        const expanded =

            mode !== "default" &&

            mode !== "link";


        cursor.classList.toggle(

            "is-expanded",

            expanded

        );


        if (mode === "link") {

            gsap.to(cursor, {

                scale: 1.6,

                duration: 0.3,

                ease: "power3.out",

                overwrite: "auto"

            });

        } else {

            gsap.to(cursor, {

                scale: 1,

                duration: 0.3,

                ease: "power3.out",

                overwrite: "auto"

            });

        }

    }


    // =====================================
    // DETECT HOVER ELEMENT
    // =====================================

    function detectMode(target) {

        if (!(target instanceof Element)) {

            return "default";

        }


        // Manual cursor override

        const custom = target.closest("[data-cursor]");

        if (custom) {

            return custom.dataset.cursor;

        }


        // Keep navbar simple

        if (target.closest("#hgNavbar")) {

            return "link";

        }


        // Motion Multiverse videos

        if (target.closest(".ml-card")) {

            return "play";

        }


        // Graphic project

        if (target.closest(".graphic-card")) {

            return "view";

        }


        // Gallery navigation

        if (target.closest(".gallery-up")) {

            return "back";

        }

        if (target.closest(".gallery-down")) {

            return "next";

        }


        // Radial gallery

        if (

            target.closest(".radial-gallery") ||

            target.closest(".card-wheel")

        ) {

            return "drag";

        }


        // UI/UX case study

        if (target.closest(".tnp-case-link")) {

            return "view";

        }


        // Digital Lab portal

        if (target.closest(".lab-portal")) {

            return "enter";

        }


        // Live websites

        if (target.closest(".lab-live, .lab-source")) {

            return "open";

        }


        // HARSH OS folders

        if (target.closest(".os-folder, .os-dock button")) {

            return "open";

        }


        // Professional experience

        if (target.closest(".pj-experience-toggle")) {

            return "open";

        }


        // Hero scroll button

        if (target.closest(".pi-scroll, .lab-scroll-cue")) {

            return "explore";

        }


        // General interactive elements

        if (

            target.closest(

                "a, button, [role='button']"

            )

        ) {

            return "link";

        }


        return "default";

    }


    // =====================================
    // UPDATE CURSOR CONTRAST
    // =====================================

    function updateContrast(target) {

        if (!(target instanceof Element)) return;


        const redBackground = Boolean(

            target.closest(

                ".lab-intro, " +

                ".lab-exit, " +

                ".ml-exit, " +

                ".creator-reveal"

            )

        );


        cursor.classList.toggle(

            "is-inverted",

            redBackground

        );

    }


    // =====================================
    // MAIN POINTER MOVEMENT
    // =====================================

    window.addEventListener("pointermove", event => {

        if (

            event.pointerType === "touch" ||

            !desktop.matches ||

            reduced.matches ||

            isBlocked()

        ) {

            hideCursor();

            return;

        }


        const target = event.target;


        // Keep native text editing cursor

        if (

            target.closest?.(

                "input, textarea, [contenteditable], select"

            )

        ) {

            hideCursor();

            return;

        }


        pointerX = event.clientX;

        pointerY = event.clientY;


        if (firstMovement) {

            firstMovement = false;

            moveX(pointerX, pointerX);
            moveY(pointerY, pointerY);

            gsap.set(cursor, {

                x: pointerX,

                y: pointerY

            });

        } else {

            moveX(pointerX);

            moveY(pointerY);

        }


        setMode(detectMode(target));

        updateContrast(target);

        showCursor();

    }, {

        passive: true,

        capture: true

    });


    // =====================================
    // CLICK FEEDBACK
    // =====================================

    window.addEventListener("pointerdown", () => {

        if (!visible || isBlocked()) return;

        cursor.classList.add("is-pressed");

    }, true);


    window.addEventListener("pointerup", () => {

        cursor.classList.remove("is-pressed");

    }, true);


    window.addEventListener("pointercancel", () => {

        cursor.classList.remove("is-pressed");

    }, true);


    // =====================================
    // WINDOW EXIT
    // =====================================

    document.documentElement.addEventListener(

        "pointerleave",

        hideCursor

    );


    window.addEventListener("blur", hideCursor);


    // =====================================
    // NAVIGATION INTEGRATION
    // =====================================

    document.addEventListener(

        "portfolio:navigate",

        hideCursor

    );


    // =====================================
    // MODAL / LIGHTBOX PROTECTION
    // =====================================

    const observer = new MutationObserver(() => {

        if (isBlocked()) {

            hideCursor();

        }

    });


    observer.observe(document.body, {

        subtree: true,

        childList: true,

        attributes: true,

        attributeFilter: ["open"]

    });


    // =====================================
    // RESPONSIVE PROTECTION
    // =====================================

    desktop.addEventListener("change", () => {

        hideCursor();

    });


    reduced.addEventListener("change", () => {

        hideCursor();

    });


    document.addEventListener("visibilitychange", () => {

        if (document.hidden) {

            hideCursor();

        }

    });

}