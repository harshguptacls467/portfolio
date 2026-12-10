// =============================================
// THE ANTI-PORTFOLIO
// CINEMATIC CHAPTER INTRODUCTION
// =============================================

function antiPortfolioAnimation() {

    const section = document.querySelector(".anti-portfolio");

    if (!section || section.dataset.antiInit) return;

    if (
        typeof gsap === "undefined" ||
        typeof ScrollTrigger === "undefined"
    ) return;


    // =========================================
    // ELEMENTS
    // =========================================

    const stage = section.querySelector(".anti-stage");

    const fake = section.querySelector(".anti-fake");

    const interrupt = section.querySelector(".anti-interrupt");

    const manifesto = section.querySelector(".anti-manifesto");

    const final = section.querySelector(".anti-final");

    const strike = section.querySelectorAll(".anti-strike");

    const star = section.querySelectorAll(".anti-star");

    const wipe = section.querySelectorAll(".anti-wipe");

    const counter = section.querySelector(".anti-counter");

    const scrollLabel = section.querySelector(".anti-scroll");

    const progress = section.querySelector(".anti-progress-fill");

    const frames = gsap.utils.toArray(
        section.querySelectorAll(".anti-frame")
    );

    const scenes = [
        fake,
        interrupt,
        manifesto,
        final
    ];

    if (!stage || scenes.some(scene => !scene)) return;

    section.dataset.antiInit = "true";


    // =========================================
    // ACCESSIBILITY
    // =========================================

    const reduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reduced) {

        gsap.set([fake, interrupt, manifesto], {
            autoAlpha: 0
        });

        gsap.set(final, {
            autoAlpha: 1
        });

        if (counter) counter.textContent = "04 / 04";

        if (progress) gsap.set(progress, {
            scaleX: 1
        });

        return;

    }


    // =========================================
    // WORD SPLITTER
    // Preserves existing colored spans
    // =========================================

    function splitWords(element) {

        if (!element) return [];

        const walker = document.createTreeWalker(
            element,
            NodeFilter.SHOW_TEXT
        );

        const nodes = [];

        while (walker.nextNode()) {

            const node = walker.currentNode;

            if (
                node.textContent.trim() &&
                !node.parentElement.closest(".anti-word")
            ) {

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

                    const word =
                        document.createElement("span");

                    word.className = "anti-word";

                    word.textContent = part;

                    fragment.appendChild(word);

                });

            node.replaceWith(fragment);

        });

        return Array.from(
            element.querySelectorAll(".anti-word")
        );

    }


    function getWords(scene) {

        return Array.from(
            scene.querySelectorAll(".anti-line h2")
        ).flatMap(splitWords);

    }


    const fakeWords = getWords(fake);

    const interruptWords = getWords(interrupt);

    const manifestoWords = getWords(manifesto);

    const finalWords = getWords(final);


    // =========================================
    // INITIAL STATES
    // =========================================

    gsap.set(scenes, {

        autoAlpha: 0

    });

    gsap.set(fake, {

        autoAlpha: 1

    });

    gsap.set(frames, {

        scaleY: 0.8

    });

    gsap.set(wipe, {

        scaleY: 0,

        transformOrigin: "bottom center"

    });

    gsap.set(strike, {

        scaleX: 0,

        rotation: -8,

        autoAlpha: 0

    });


    // =========================================
    // MASTER CINEMATIC TIMELINE
    // =========================================

    const tl = gsap.timeline({

        paused: true,

        defaults: {

            ease: "power3.inOut"

        }

    });


    // =========================================
    // ACT 01 — THIS IS WHERE I SHOW OFF
    // =========================================

    tl.addLabel("fake", 0);


    // Cinematic frame opens

    tl.to(frames, {

        scaleY: 0,

        duration: 0.8,

        ease: "power4.inOut"

    }, "fake");


    // Individual word entrance

    tl.fromTo(fakeWords, {

        yPercent: 115,

        scaleY: 1.25,

        opacity: 0

    }, {

        yPercent: 0,

        scaleY: 1,

        opacity: 1,

        duration: 0.9,

        stagger: 0.08,

        ease: "expo.out"

    }, "fake+=0.15");


    // Supporting labels

    tl.fromTo(

        fake.querySelectorAll(
            ".anti-eyebrow, .anti-handwriting"
        ),

        {

            y: 20,

            opacity: 0

        },

        {

            y: 0,

            opacity: 1,

            stagger: 0.15,

            duration: 0.65,

            ease: "power3.out"

        },

        "fake+=0.65"

    );


    // Reading hold

    tl.to({}, {

        duration: 0.75

    });


    // =========================================
    // ACT 02 — REJECTION
    // =========================================

    tl.addLabel("reject");


    // Hand-drawn rejection line

    tl.to(strike, {

        scaleX: 1,

        autoAlpha: 1,

        duration: 0.35,

        ease: "power4.inOut"

    }, "reject");


    // Old typography collapses

    tl.to(fakeWords, {

        yPercent: -35,

        scaleY: 0.15,

        skewX: 12,

        opacity: 0,

        stagger: {

            each: 0.045,

            from: "end"

        },

        duration: 0.65,

        ease: "power3.in"

    }, "reject+=0.15");


    // Camera pulls away from old scene

    tl.to(fake, {

        scale: 0.85,

        rotationX: 8,

        opacity: 0,

        duration: 0.7

    }, "reject+=0.15");


    // Black curtain sweeps upward

    tl.to(wipe, {

        scaleY: 1,

        duration: 0.65,

        ease: "power4.inOut"

    }, "reject+=0.3");


    // Switch scene behind curtain

    tl.set(fake, {

        autoAlpha: 0

    });

    tl.set(interrupt, {

        autoAlpha: 1

    });

    tl.set(wipe, {

        transformOrigin: "top center"

    });

    tl.to(wipe, {

        scaleY: 0,

        duration: 0.55,

        ease: "power4.inOut"

    });


    // =========================================
    // ACT 03 — ACTUALLY...
    // =========================================

    tl.addLabel("actually");

    tl.fromTo(interruptWords, {

        scale: 1.6,

        yPercent: 35,

        opacity: 0,

        filter: "blur(7px)"

    }, {

        scale: 1,

        yPercent: 0,

        opacity: 1,

        filter: "blur(0px)",

        duration: 0.95,

        stagger: 0.08,

        ease: "expo.out"

    }, "actually");


    tl.fromTo(

        interrupt.querySelectorAll("p"),

        {

            y: 20,

            opacity: 0

        },

        {

            y: 0,

            opacity: 1,

            duration: 0.55

        },

        "actually+=0.4"

    );


    // Dramatic pause

    tl.to({}, {

        duration: 0.65

    });


    // Camera zooms through the statement

    tl.to(interruptWords, {

        scale: 2.5,

        opacity: 0,

        filter: "blur(8px)",

        duration: 0.65,

        stagger: 0.04,

        ease: "power3.in"

    });

    tl.to(interrupt, {

        autoAlpha: 0,

        duration: 0.25

    });


    // =========================================
    // ACT 04 — LET THE WORK SPEAK
    // =========================================

    tl.addLabel("speak");

    tl.set(manifesto, {

        autoAlpha: 1

    }, "speak");


    // Alternating directional assembly

    tl.fromTo(manifestoWords, {

        xPercent: index => {

            if (index === 3) return 0;

            return index % 2 === 0 ? -65 : 65;

        },

        yPercent: 100,

        scaleY: 1.45,

        skewX: -10,

        opacity: 0,

        filter: "blur(4px)"

    }, {

        xPercent: 0,

        yPercent: 0,

        scaleY: 1,

        skewX: 0,

        opacity: 1,

        filter: "blur(0px)",

        duration: 1.15,

        stagger: 0.13,

        ease: "expo.out"

    }, "speak");


    // Graphic symbol appears from depth

    tl.fromTo(star, {

        rotation: -180,

        scale: 0,

        opacity: 0

    }, {

        rotation: 0,

        scale: 1,

        opacity: 1,

        duration: 1.2,

        ease: "expo.out"

    }, "speak+=0.65");


    // Reading hold

    tl.to({}, {

        duration: 0.9

    });


    // =========================================
    // ACT 05 — MATCH CUT
    // =========================================

    tl.addLabel("match");


    // Individual word OUT

    tl.to(manifestoWords, {

        yPercent: -65,

        scaleY: 0.2,

        opacity: 0,

        skewX: 10,

        stagger: 0.07,

        duration: 0.65,

        ease: "power3.in"

    }, "match");

    tl.to(star, {

        rotation: 90,

        scale: 2.5,

        opacity: 0,

        duration: 0.75

    }, "match");


    // Cinematic frame closes briefly

    tl.to(frames, {

        scaleY: 1,

        duration: 0.6

    }, "match+=0.15");


    // Reveal red poster behind frame

    tl.set(manifesto, {

        autoAlpha: 0

    });

    tl.set(final, {

        autoAlpha: 1

    });


    // =========================================
    // ACT 06 — VISUAL EVIDENCE
    // =========================================

    tl.addLabel("selected");

    tl.to(frames, {

        scaleY: 0,

        duration: 0.9,

        ease: "power4.inOut"

    }, "selected");


    // Camera pullback

    tl.fromTo(final, {

        scale: 1.25,

        rotationY: -7

    }, {

        scale: 1,

        rotationY: 0,

        duration: 1.2,

        ease: "expo.out"

    }, "selected");


    // Final title assembly

    tl.fromTo(finalWords, {

        xPercent: index => index % 2 ? 35 : -35,

        yPercent: 115,

        scaleY: 1.5,

        opacity: 0,

        filter: "blur(5px)"

    }, {

        xPercent: 0,

        yPercent: 0,

        scaleY: 1,

        opacity: 1,

        filter: "blur(0px)",

        duration: 1.1,

        stagger: 0.15,

        ease: "expo.out"

    }, "selected+=0.15");


    // Supporting text

    tl.fromTo(

        final.querySelectorAll(
            ".anti-eyebrow, .anti-handwriting"
        ),

        {

            y: 25,

            opacity: 0

        },

        {

            y: 0,

            opacity: 1,

            duration: 0.7,

            stagger: 0.15

        },

        "selected+=0.65"

    );


    // Final reading hold

    tl.to({}, {

        duration: 0.85

    });


    // =========================================
    // AUTOMATIC CINEMATIC PLAYBACK CONTROLLER
    // =========================================

    const root = document.documentElement;

    let hasPlayed = false;

    let isPlaying = false;

    let scrollLocked = false;

    let previousOverflow = "";

    let previousScrollBehavior = "";

    let entryTrigger;

    let handover;

    let fallbackTimer;


    // =========================================
    // LOCK SCROLL
    // =========================================

    function lockAntiScroll() {

        if (scrollLocked) return;

        previousOverflow = root.style.overflowY;

        previousScrollBehavior =
            root.style.scrollBehavior;

        root.style.scrollBehavior = "auto";

        root.style.overflowY = "hidden";

        scrollLocked = true;

    }


    // =========================================
    // UNLOCK SCROLL
    // =========================================

    function unlockAntiScroll() {

        if (!scrollLocked) return;

        root.style.overflowY = previousOverflow;

        root.style.scrollBehavior =
            previousScrollBehavior;

        scrollLocked = false;

    }


    // =========================================
    // UPDATE CINEMATIC COUNTER
    // =========================================

    tl.eventCallback("onUpdate", () => {

        const time = tl.time();

        let chapter = "01";


        if (time >= tl.labels.selected) {

            chapter = "04";

        } else if (time >= tl.labels.speak) {

            chapter = "03";

        } else if (time >= tl.labels.reject) {

            chapter = "02";

        }


        if (counter) {

            counter.textContent = chapter + " / 04";

        }


        if (progress) {

            gsap.set(progress, {

                scaleX: tl.progress()

            });

        }

    });


    // =========================================
    // FINISH AND HANDOVER TO SELECTED WORK
    // =========================================

    function finishAntiPortfolio() {

        if (!isPlaying || hasPlayed) return;

        hasPlayed = true;

        clearTimeout(fallbackTimer);

        tl.pause();


        // Remove unnecessary triggers and listeners

        entryTrigger?.kill();

        section.removeEventListener(
            "anti:play",
            handlePlay
        );

        document.removeEventListener(
            "keydown",
            handleEscape
        );


        // =====================================
        // GET SELECTED WORK SECTION
        // =====================================

        const gallery = document.querySelector("#work");

        if (!gallery) {

            isPlaying = false;

            section.dataset.playing = "false";

            unlockAntiScroll();

            return;

        }


        const track =
            gallery.closest(".work-track") || gallery;


        // Prevent accidental gallery activation
        // during cinematic handover

        const previousNavJump = window.portfolioNavJump;

        window.portfolioNavJump = true;


        // =====================================
        // CREATE CINEMATIC CURTAIN
        // =====================================

        const curtain = document.createElement("div");

        curtain.className = "anti-gallery-transition";

        curtain.setAttribute("aria-hidden", "true");

        document.body.appendChild(curtain);

        let cleaned = false;


        // =====================================
        // SAFE HANDOVER CLEANUP
        // =====================================

        function cleanup() {

            if (cleaned) return;

            cleaned = true;

            clearTimeout(fallbackTimer);

            curtain.remove();

            unlockAntiScroll();

            isPlaying = false;

            section.dataset.playing = "false";


            requestAnimationFrame(() => {

                requestAnimationFrame(() => {

                    window.portfolioNavJump =
                        previousNavJump;

                    ScrollTrigger.update();

                });

            });

        }


        // =====================================
        // REMOVE ANTI-PORTFOLIO SECTION
        // =====================================

        function moveToGallery() {

            try {

                // Permanently remove cinematic section

                if (section.isConnected) {

                    section.remove();

                }


                // Restore scrolling

                unlockAntiScroll();


                // Recalculate all section positions

                ScrollTrigger.refresh();


                // Move directly to original Selected Work

                const destination =
                    track.getBoundingClientRect().top +
                    window.scrollY;

                window.scrollTo({

                    top: destination,

                    behavior: "instant"

                });

                ScrollTrigger.update();

            } catch (error) {

                console.error(
                    "Anti-Portfolio handover:",
                    error
                );

            }

        }


        // =====================================
        // HANDOVER TIMELINE
        // =====================================

        handover = gsap.timeline({

            onComplete: cleanup

        });


        // Close black curtain

        handover.fromTo(curtain, {

            scaleY: 0,

            transformOrigin: "bottom center"

        }, {

            scaleY: 1,

            duration: 0.85,

            ease: "power4.inOut"

        });


        // Move while curtain covers the viewport

        handover.call(moveToGallery);


        // Change curtain direction

        handover.set(curtain, {

            transformOrigin: "top center"

        });


        // Reveal original Selected Work heading

        handover.to(curtain, {

            scaleY: 0,

            duration: 1.1,

            ease: "power4.inOut"

        });


        // Safety fallback

        fallbackTimer = setTimeout(() => {

            handover?.kill();

            moveToGallery();

            cleanup();

        }, 5000);

    }


    tl.eventCallback(
        "onComplete",
        finishAntiPortfolio
    );


    // =========================================
    // PLAY ONLY ON NATURAL ARRIVAL
    // =========================================

    function playAntiPortfolio(self) {

        if (

            window.portfolioNavJump ||

            hasPlayed ||

            isPlaying ||

            !section.isConnected ||

            document.querySelector("#hgMenu")?.open ||

            document.querySelector(".fw-loader")

        ) return;


        isPlaying = true;

        section.dataset.playing = "true";


        if (scrollLabel) {

            scrollLabel.textContent =
                "ENJOY THE SHOW";

        }


        try {

            // Lock scrolling

            lockAntiScroll();


            // Align cinematic with viewport

            window.scrollTo({

                top: self.start,

                behavior: "instant"

            });


            // Automatic cinematic playback

            tl.timeScale(1.4).play(0);


            // Prevent permanent cinematic scroll lock

            fallbackTimer = setTimeout(

                finishAntiPortfolio,

                (tl.totalDuration() / 1.4 + 3) * 1000

            );

        } catch (error) {

            console.error(
                "Anti-Portfolio playback:",
                error
            );

            finishAntiPortfolio();

        }

    }


    // =========================================
    // HERO MUSEUM AUTOMATIC HANDOVER EVENT
    // =========================================

    function handlePlay() {

        playAntiPortfolio({

            start:
                section.getBoundingClientRect().top +
                window.scrollY

        });

    }


    section.addEventListener(
        "anti:play",
        handlePlay
    );


    // =========================================
    // VIEWPORT TRIGGER
    // =========================================

    entryTrigger = ScrollTrigger.create({

        trigger: section,

        start: "top top",


        // Do not use once:true.
        // Navbar navigation should not consume the trigger.

        onEnter(self) {

            if (!ScrollTrigger.isRefreshing) {

                playAntiPortfolio(self);

            }

        },


        onRefresh(self) {

            if (

                Math.abs(window.scrollY - self.start) < 10

            ) {

                requestAnimationFrame(() => {

                    if (

                        section.isConnected &&

                        Math.abs(
                            window.scrollY - self.start
                        ) < 10

                    ) {

                        playAntiPortfolio(self);

                    }

                });

            }

        }

    });


    // =========================================
    // ESCAPE — SKIP CINEMATIC SAFELY
    // =========================================

    function handleEscape(event) {

        if (

            event.key !== "Escape" ||

            !isPlaying ||

            hasPlayed ||

            document.querySelector("#hgMenu")?.open

        ) return;


        event.preventDefault();

        finishAntiPortfolio();

    }


    document.addEventListener(
        "keydown",
        handleEscape
    );

}
// ============================================
// ANTI-PORTFOLIO → SELECTED WORK
// REPEATABLE CINEMATIC TRANSITION
// ============================================

// ============================================
// INDEPENDENT ANTI-PORTFOLIO SCROLL MOTION
// ============================================

function antiPortfolioScrollTransition() {

    const section = document.querySelector(".anti-portfolio");

    const final = section?.querySelector(".anti-final");

    if (!section || !final) return;

    if (section.dataset.transitionInit) return;

    section.dataset.transitionInit = "true";

    if (window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches) return;


    // CONFIGURATION

    const settings = {

        entranceStart: "top 90%",
        entranceEnd: "top 50%",

        exitStart: "bottom 60%",
        exitEnd: "bottom 50%",

        scrub: 0.8

    };


    // ELEMENTS

    const elements = gsap.utils.toArray(

        section.querySelectorAll(

            ".anti-final .anti-line, " +
            ".anti-final .anti-eyebrow, " +
            ".anti-final .anti-handwriting, " +
            ".anti-top, " +
            ".anti-bottom"

        )

    );


    // INDEPENDENT ANIMATION LAYERS

    const groups = elements.map(element => {

        const inner = document.createElement("div");

        inner.className = "anti-scroll-in";

        while (element.firstChild) {

            inner.appendChild(element.firstChild);

        }

        element.appendChild(inner);

        return {

            outer: element,
            inner: inner

        };

    });


    // =====================================
    // ENTRANCE — TOP TO CENTER
    // =====================================

    gsap.fromTo(

        groups.map(group => group.inner),

        {

            yPercent: 65,

            scaleY: 1.3,

            opacity: 0,

            filter: "blur(4px)"

        },

        {

            yPercent: 0,

            scaleY: 1,

            opacity: 1,

            filter: "blur(0px)",

            stagger: 0.07,

            ease: "power2.inOut",

            scrollTrigger: {

                id: "anti-independent-in",

                trigger: section,

                start: settings.entranceStart,

                end: settings.entranceEnd,

                scrub: settings.scrub,

                invalidateOnRefresh: true

            }

        }

    );


    // =====================================
    // EXIT — CENTER TO TOP
    // =====================================

    gsap.fromTo(

        groups.map(group => group.outer),

        {

            yPercent: 0,

            scaleY: 1,

            opacity: 1,

            filter: "blur(0px)"

        },

        {

            yPercent: -65,

            scaleY: 0.7,

            opacity: 0,

            filter: "blur(4px)",

            stagger: 0.07,

            ease: "power2.inOut",

            immediateRender: false,

            scrollTrigger: {

                id: "anti-independent-out",

                trigger: section,

                start: settings.exitStart,

                end: settings.exitEnd,

                scrub: settings.scrub,

                invalidateOnRefresh: true

            }

        }

    );

}