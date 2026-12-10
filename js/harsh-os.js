// =========================================
// HARSH OS — PERSONAL FILE DATABASE
// =========================================

const creatorFiles = {

    education: {

        number: "01",

        title: "THE FOUNDATION.",

        description:
            "I am pursuing B.Tech in Computer Science and Engineering, specializing in Data Science. My academic journey allows me to explore the intersection of analytical thinking, technology and creativity.",

        tags: [
            "B.TECH",
            "CSE",
            "DATA SCIENCE",
            "RGPV"
        ]

    },

    experience: {

        number: "02",

        title: "BEYOND THE CLASSROOM.",

        description:
            "My experience includes graphic design at E-Cell RGPV and UI/UX design with the Training and Placement Cell. These experiences have helped me understand visual communication, collaboration and digital product design.",

        tags: [
            "E-CELL RGPV",
            "T&P CELL",
            "GRAPHIC DESIGN",
            "UI/UX"
        ]

    },

    toolkit: {

        number: "03",

        title: "TOOLS OF EXPRESSION.",

        description:
            "From designing interfaces and visual identities to building interactive websites, I use a combination of design tools and web technologies to bring ideas to life.",

        tags: [
            "FIGMA",
            "PHOTOSHOP",
            "ILLUSTRATOR",
            "HTML",
            "CSS",
            "JAVASCRIPT",
            "GSAP"
        ]

    },

    experiments: {

        number: "04",

        title: "WHAT IF?",

        description:
            "I enjoy experimenting with typography, unconventional layouts, scroll-driven animation and interactive digital experiences. For me, every project is an opportunity to explore something new.",

        tags: [
            "CREATIVE CODING",
            "MOTION",
            "TYPOGRAPHY",
            "INTERACTION"
        ]

    },

    future: {

        number: "05",

        title: "STILL IN BETA.",

        description:
            "I am continuously learning and exploring the possibilities of creative development. My goal is to build digital experiences that combine thoughtful design, meaningful interaction and technology.",

        tags: [
            "LEARNING",
            "EXPERIMENTATION",
            "CREATIVITY",
            "WHAT'S NEXT?"
        ]

    }

};


// =========================================
// HARSH OS — FUNCTIONAL DESKTOP
// =========================================

function creatorOS() {

    const desktop =
        document.querySelector(".os-desktop");

    if (!desktop) return;


    const osWindow =
        desktop.querySelector(".os-window");

    const windowBar =
        desktop.querySelector(".os-window-bar");

    const title =
        desktop.querySelector("#os-window-title");

    const filename =
        desktop.querySelector(".os-filename");

    const fileNumber =
        desktop.querySelector(".os-file-number");

    const description =
        desktop.querySelector(".os-file-description");

    const tags =
        desktop.querySelector(".os-file-tags");

    const closeButton =
        desktop.querySelector(".os-close");

    const minimizeButton =
        desktop.querySelector(".os-minimize");

    const maximizeButton =
        desktop.querySelector(".os-maximize");

    const folders =
        desktop.querySelectorAll("[data-file]");


    const reduce = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;


    let windowTween;

    let lastTrigger = null;


    // =====================================
    // OPEN FILE
    // =====================================

    function openFile(file, trigger) {

        const data = creatorFiles[file];

        if (!data) return;

        windowTween?.kill();

        lastTrigger = trigger || lastTrigger;


        title.textContent = data.title;

        filename.textContent = file + ".txt";

        fileNumber.textContent =
            "FILE / " + data.number;

        description.textContent =
            data.description;


        tags.replaceChildren();

        data.tags.forEach(tag => {

            const span =
                document.createElement("span");

            span.textContent = tag;

            tags.appendChild(span);

        });


        folders.forEach(folder => {

            const active =
                folder.dataset.file === file;

            folder.classList.toggle(
                "active",
                active
            );

            folder.setAttribute(
                "aria-pressed",
                String(active)
            );

        });


        const wasHidden = osWindow.hidden;

        osWindow.hidden = false;


        if (wasHidden && !reduce) {

            windowTween = gsap.fromTo(

                osWindow,

                {

                    scale: 0.8,

                    opacity: 0,

                    y: 40

                },

                {

                    scale: 1,

                    opacity: 1,

                    y: 0,

                    duration: 0.55,

                    ease: "back.out(1.4)"

                }

            );

        } else {

            gsap.set(osWindow, {

                scale: 1,

                opacity: 1,

                y: 0

            });

        }


        if (!reduce) {

            gsap.fromTo(

                [title, description, tags],

                {

                    y: 15,

                    opacity: 0

                },

                {

                    y: 0,

                    opacity: 1,

                    stagger: 0.08,

                    duration: 0.5,

                    ease: "power3.out"

                }

            );

        }

    }


    folders.forEach(folder => {

        folder.addEventListener("click", () => {

            openFile(

                folder.dataset.file,

                folder

            );

        });

    });


    // =====================================
    // CLOSE AND MINIMIZE
    // =====================================

    function hideWindow(minimize = false) {

        windowTween?.kill();


        function finish() {

            osWindow.hidden = true;

            gsap.set(osWindow, {

                scale: 1,

                opacity: 1,

                y: 0

            });

            lastTrigger?.focus({

                preventScroll: true

            });

        }


        if (reduce) {

            finish();

            return;

        }


        windowTween = gsap.to(osWindow, {

            scale: minimize ? 0.4 : 0.85,

            y: minimize ? 150 : 20,

            opacity: 0,

            duration: 0.35,

            ease: "power3.in",

            onComplete: finish

        });

    }


    closeButton.addEventListener("click", () => {

        hideWindow(false);

    });


    minimizeButton.addEventListener("click", () => {

        hideWindow(true);

    });


    // =====================================
    // MAXIMIZE
    // =====================================

    maximizeButton.addEventListener("click", () => {

        const maximized =
            osWindow.classList.toggle(
                "maximized"
            );

        maximizeButton.setAttribute(

            "aria-pressed",

            String(maximized)

        );

        if (!reduce) {

            gsap.fromTo(osWindow, {

                opacity: 0.65

            }, {

                opacity: 1,

                duration: 0.3

            });

        }

    });


    // =====================================
    // DRAGGABLE WINDOW
    // Native Pointer Events
    // =====================================

    let dragging = false;

    let startX = 0;

    let startY = 0;

    let startLeft = 0;

    let startTop = 0;


    windowBar.addEventListener(

        "pointerdown",

        event => {

            if (
                event.target.closest("button") ||
                osWindow.classList.contains(
                    "maximized"
                ) ||
                window.innerWidth <= 768 ||
                event.button !== 0
            ) return;


            dragging = true;

            startX = event.clientX;

            startY = event.clientY;

            startLeft = osWindow.offsetLeft;

            startTop = osWindow.offsetTop;


            windowBar.setPointerCapture(
                event.pointerId
            );

        }

    );


    windowBar.addEventListener(

        "pointermove",

        event => {

            if (!dragging) return;


            const maxX = Math.max(

                0,

                desktop.clientWidth -
                osWindow.offsetWidth

            );


            const maxY = Math.max(

                40,

                desktop.clientHeight -
                osWindow.offsetHeight - 80

            );


            const nextX = gsap.utils.clamp(

                0,

                maxX,

                startLeft +
                event.clientX - startX

            );


            const nextY = gsap.utils.clamp(

                40,

                maxY,

                startTop +
                event.clientY - startY

            );


            osWindow.style.left =
                nextX + "px";

            osWindow.style.top =
                nextY + "px";

        }

    );


    function stopDragging() {

        dragging = false;

    }


    windowBar.addEventListener(
        "pointerup",
        stopDragging
    );

    windowBar.addEventListener(
        "pointercancel",
        stopDragging
    );

    windowBar.addEventListener(
        "lostpointercapture",
        stopDragging
    );


    // Escape closes the window when focused

    desktop.addEventListener("keydown", event => {

        if (
            event.key === "Escape" &&
            !osWindow.hidden
        ) {

            event.stopPropagation();

            hideWindow(false);

        }

    });


    // Reset dragged position on screen resize

    window.addEventListener("resize", () => {

        osWindow.style.removeProperty("left");

        osWindow.style.removeProperty("top");

    });


    // =====================================
    // DESKTOP CLOCK
    // =====================================

    const clock =
        desktop.querySelector(".os-clock");


    function updateClock() {

        clock.textContent =

            new Date().toLocaleTimeString(

                [],

                {

                    hour: "2-digit",

                    minute: "2-digit",

                    hour12: false

                }

            );

    }


    updateClock();

    setInterval(updateClock, 10000);


    // Default window

    openFile("education");


    // =====================================
    // DESKTOP SCROLL REVEAL
    // =====================================

    if (!reduce) {

        gsap.from(desktop, {

            y: 100,

            scale: 0.94,

            opacity: 0,

            duration: 1.2,

            ease: "power3.out",

            scrollTrigger: {

                trigger: desktop,

                start: "top 85%",

                once: true

            }

        });

    }

}
// ============================================
// HARSH OS — CINEMATIC SCROLL TRANSITIONS
// ============================================

function creatorOSMotion() {

    const section = document.querySelector(".creator-os");

    if (!section || section.dataset.osMotionInit) return;

    section.dataset.osMotionInit = "true";

    const desktop = section.querySelector(".os-desktop");

    const reduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;


    // ========================================
    // CONFIGURATION
    // ========================================

    const settings = {

        entranceStart: "top 98%",

        entranceEnd: "top 70%",

        exitStart: "bottom 38%",

        exitEnd: "bottom 5%",

        scrub: 0.8,

        stagger: 0.12,

        blur: 4

    };


    if (reduced) return;


    // ========================================
    // AUTOMATIC WORD SPLITTER
    // Preserves existing red dot and br tags
    // ========================================

    function splitWords(element) {

        const walker = document.createTreeWalker(

            element,

            NodeFilter.SHOW_TEXT

        );

        const nodes = [];

        while (walker.nextNode()) {

            const node = walker.currentNode;

            if (node.textContent.trim()) {

                nodes.push(node);

            }

        }


        nodes.forEach(node => {

            const fragment =
                document.createDocumentFragment();

            node.textContent.split(/(\s+)/)
                .forEach(part => {

                    if (!part) return;

                    if (/^\s+$/.test(part)) {

                        fragment.appendChild(
                            document.createTextNode(part)
                        );

                        return;

                    }


                    const outer =
                        document.createElement("span");

                    const exit =
                        document.createElement("span");

                    const inner =
                        document.createElement("span");


                    outer.className = "os-film-word";

                    exit.className = "os-film-out";

                    inner.className = "os-film-in";

                    inner.textContent = part;


                    exit.appendChild(inner);

                    outer.appendChild(exit);

                    fragment.appendChild(outer);

                });


            node.replaceWith(fragment);

        });


        return {

            words: Array.from(
                element.querySelectorAll(".os-film-in")
            ),

            exits: Array.from(
                element.querySelectorAll(".os-film-out")
            )

        };

    }


    // ========================================
    // WORD IN / OUT ANIMATION
    // ========================================

    function animateText(element, cinematic = false) {

        if (!element) return;

        const group = splitWords(element);

        if (!group.words.length) return;


        // ------------------------------
        // ENTRANCE
        // ------------------------------

        gsap.fromTo(group.words, {

            xPercent: i => cinematic
                ? (i % 2 === 0 ? -35 : 35)
                : 0,

            yPercent: cinematic ? 110 : 50,

            scaleY: cinematic ? 1.4 : 1,

            skewX: cinematic ? -12 : 0,

            filter: cinematic
                ? `blur(${settings.blur}px)`
                : "none",

            autoAlpha: 0

        }, {

            xPercent: 0,

            yPercent: 0,

            scaleY: 1,

            skewX: 0,

            filter: "none",

            autoAlpha: 1,

            duration: 1,

            stagger: cinematic
                ? settings.stagger
                : 0.035,

            ease: "power3.out",

            scrollTrigger: {

                trigger: element,

                start: settings.entranceStart,

                end: settings.entranceEnd,

                scrub: settings.scrub,

                invalidateOnRefresh: true

            }

        });


        // ------------------------------
        // EXIT
        // ------------------------------

        gsap.fromTo(group.exits, {

            yPercent: 0,

            xPercent: 0,

            scaleY: 1,

            skewX: 0,

            opacity: 1,

            filter: "none"

        }, {

            yPercent: -65,

            xPercent: i => cinematic
                ? (i % 2 === 0 ? -15 : 15)
                : 0,

            scaleY: cinematic ? 0.35 : 0.85,

            skewX: cinematic ? 8 : 0,

            opacity: 0,

            filter: cinematic
                ? "blur(3px)"
                : "none",

            duration: 1,

            stagger: 0.06,

            ease: "power2.inOut",

            immediateRender: false,

            scrollTrigger: {

                trigger: element,

                start: settings.exitStart,

                end: settings.exitEnd,

                scrub: settings.scrub,

                invalidateOnRefresh: true

            }

        });

    }


    // ========================================
    // ACT 01 — INSIDE MY SYSTEM.
    // ========================================

    animateText(

        section.querySelector(".os-heading h2"),

        true

    );


    // ========================================
    // ACT 02 — SMALL TEXT AND DESCRIPTION
    // ========================================

    section.querySelectorAll(

        ".os-heading > span, " +

        ".os-heading > p, " +

        ".os-caption > span"

    ).forEach(element => {

        animateText(element);

    });


    // ========================================
    // ACT 03 — OS DESKTOP
    // ========================================

    if (desktop) {

        // Stable parent used as scroll trigger.
        // Animated desktop uses its own transforms.

        const wrapper = document.createElement("div");

        wrapper.className = "os-motion-wrapper";

        desktop.before(wrapper);

        wrapper.appendChild(desktop);


        // ------------------------------
        // CINEMATIC DESKTOP ENTRANCE
        // ------------------------------

        gsap.fromTo(desktop, {

            scale: 0.92,

            y: 55,

            rotationX: -5,

            transformPerspective: 1600,

            opacity: 0

        }, {

            scale: 1,

            y: 0,

            rotationX: 0,

            opacity: 1,

            duration: 1,

            ease: "power3.out",

            scrollTrigger: {

                trigger: wrapper,

                start: "top 98%",

                end: "top 55%",

                scrub: 0.8,

                invalidateOnRefresh: true

            }

        });


        // ------------------------------
        // CINEMATIC DESKTOP EXIT
        //
        // No premature brightness reduction.
        // Begins when desktop bottom reaches 38%.
        // ------------------------------

        gsap.fromTo(wrapper, {

            scale: 1,

            y: 0,

            opacity: 1

        }, {

            scale: 0.86,

            y: -35,

            opacity: 0,

            duration: 1,

            ease: "power2.inOut",

            immediateRender: false,

            scrollTrigger: {

                trigger: section,

                start: "bottom 38%",

                end: "bottom 5%",

                scrub: 0.8,

                invalidateOnRefresh: true

            }

        });

    }

}
