// ==========================================
// PORTFOLIO — THE FINAL CHAPTER
// ==========================================


// =============================================
// THE FINAL ACT
// CINEMATIC PORTFOLIO ENDING
// =============================================

// =============================================
// PORTFOLIO ENDING — SERVICES ANIMATION
// =============================================

function portfolioEndingAnimation() {

    const services = document.querySelector(
        ".portfolio-services"
    );

    const contact = document.querySelector(
        ".portfolio-contact"
    );

    if (!services) return;

    if (services.dataset.endingInitialized) return;

    services.dataset.endingInitialized = "true";


    // =========================================
    // CONFIGURATION
    // =========================================

    const mobile = window.matchMedia(
        "(max-width: 768px)"
    ).matches;

    const settings = {

        entranceStart: "top 98%",

        entranceEnd: mobile
            ? "top 85%"
            : "top 70%",

        exitStart: mobile
            ? "bottom 12%"
            : "bottom 65%",

        exitEnd: mobile
            ? "bottom top"
            : "bottom 20%",

        wordStagger: 0.07,

        scrub: 0.8,

        entranceBlur: 3,

        exitBlur: 2,

        velocityIntensity: 0.0015

    };


    const reduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    const desktop = window.matchMedia(
        "(min-width: 901px) and (hover: hover) and (pointer: fine)"
    ).matches;


    const items = gsap.utils.toArray(
        services.querySelectorAll(".service-item")
    );


    // =========================================
    // COPYRIGHT YEAR
    // =========================================

    contact?.querySelectorAll(".portfolio-year")
        .forEach(element => {

            element.textContent =
                new Date().getFullYear();

        });


    // =========================================
    // OPTIMIZED SCROLLTRIGGER REFRESH
    // =========================================

    let refreshTimer;

    function refreshLayout() {

        clearTimeout(refreshTimer);

        refreshTimer = setTimeout(() => {

            ScrollTrigger.refresh();

        }, 150);

    }


    // =========================================
    // REDUCED MOTION FALLBACK
    // =========================================

    if (reduced) {

        items.forEach(item => {

            item.addEventListener("toggle", () => {

                if (item.open) {

                    items.forEach(other => {

                        if (other !== item) {

                            other.open = false;

                        }

                    });

                }

                refreshLayout();

            });

        });

        return;

    }


    // =========================================
    // AUTOMATIC WORD SPLITTER
    // =========================================

    function splitWords(element) {

        if (!element) return null;

        if (!element.dataset.filmSplit) {

            const walker = document.createTreeWalker(

                element,

                NodeFilter.SHOW_TEXT,

                {

                    acceptNode(node) {

                        if (!node.textContent.trim()) {

                            return NodeFilter.FILTER_REJECT;

                        }

                        if (
                            node.parentElement.closest(
                                "svg, script, style, .film-word"
                            )
                        ) {

                            return NodeFilter.FILTER_REJECT;

                        }

                        return NodeFilter.FILTER_ACCEPT;

                    }

                }

            );


            const nodes = [];

            while (walker.nextNode()) {

                nodes.push(walker.currentNode);

            }


            nodes.forEach(node => {

                const fragment =
                    document.createDocumentFragment();

                const parts =
                    node.textContent.split(/(\s+)/);


                parts.forEach(part => {

                    if (!part) return;


                    if (/^\s+$/.test(part)) {

                        fragment.appendChild(
                            document.createTextNode(part)
                        );

                        return;

                    }


                    const word =
                        document.createElement("span");

                    const exit =
                        document.createElement("span");

                    const inner =
                        document.createElement("span");


                    word.className = "film-word";

                    exit.className = "film-word-out";

                    inner.className = "film-word-in";

                    inner.textContent = part;


                    exit.appendChild(inner);

                    word.appendChild(exit);

                    fragment.appendChild(word);

                });


                node.replaceWith(fragment);

            });


            element.dataset.filmSplit = "true";

        }


        return {

            element,

            words: gsap.utils.toArray(
                element.querySelectorAll(".film-word-in")
            ),

            exits: gsap.utils.toArray(
                element.querySelectorAll(".film-word-out")
            )

        };

    }


    // =========================================
    // ANIMATION 01 — CINEMATIC WORD IN
    // =========================================

    function createEntrance(group, type = "normal") {

        if (!group || !group.words.length) return;

        const headline = type !== "normal";


        return gsap.fromTo(

            group.words,

            {

                xPercent: i => {

                    if (type === "collision") {

                        return i % 2 === 0 ? -65 : 65;

                    }

                    if (type === "horizontal") {

                        return 85;

                    }

                    return 0;

                },

                yPercent: headline ? 95 : 50,

                scaleY: headline ? 1.3 : 1,

                skewX: i => headline

                    ? (i % 2 === 0 ? -12 : 12)

                    : 0,

                rotation: headline ? 2 : 0,

                filter: headline && desktop

                    ? `blur(${settings.entranceBlur}px)`

                    : "blur(0px)",

                autoAlpha: 0

            },

            {

                xPercent: 0,

                yPercent: 0,

                scaleY: 1,

                skewX: 0,

                rotation: 0,

                filter: "blur(0px)",

                autoAlpha: 1,

                duration: 1,

                stagger: settings.wordStagger,

                ease: "power3.out",

                scrollTrigger: {

                    trigger: group.element,

                    start: settings.entranceStart,

                    end: settings.entranceEnd,

                    scrub: settings.scrub,

                    invalidateOnRefresh: true

                }

            }

        );

    }


    // =========================================
    // ANIMATION 02 — CINEMATIC WORD OUT
    // =========================================

    function createExit(group, headline = false) {

        if (!group || !group.exits.length) return;


        return gsap.fromTo(

            group.exits,

            {

                xPercent: 0,

                yPercent: 0,

                scaleY: 1,

                skewX: 0,

                opacity: 1,

                filter: "blur(0px)"

            },

            {

                xPercent: i => headline

                    ? (i % 2 === 0 ? -12 : 12)

                    : 0,

                yPercent: -45,

                scaleY: headline ? 0.45 : 0.85,

                skewX: headline ? 8 : 0,

                opacity: 0,

                filter: headline && desktop

                    ? `blur(${settings.exitBlur}px)`

                    : "blur(0px)",

                stagger: 0.045,

                duration: 1,

                ease: "power1.inOut",

                immediateRender: false,

                scrollTrigger: {

                    trigger: group.element,

                    start: settings.exitStart,

                    end: settings.exitEnd,

                    scrub: settings.scrub,

                    invalidateOnRefresh: true

                }

            }

        );

    }


    // =========================================
    // ACT 01 — THE CAPABILITIES
    // =========================================

    const headings = services.querySelectorAll(
        ".services-title h2"
    );


    const headingTypes = [

        "collision",

        "horizontal",

        "vertical"

    ];


    headings.forEach((heading, index) => {

        const group = splitWords(heading);

        createEntrance(

            group,

            headingTypes[index % headingTypes.length]

        );

        createExit(group, true);

    });


    // =========================================
    // SMALL TEXT — INDIVIDUAL IN / OUT
    // =========================================

    const generalText = services.querySelectorAll(

        ".services-top > span, " +

        ".services-intro-right p, " +

        ".service-number, " +

        ".service-trigger h3, " +

        ".service-category, " +

        ".services-bottom > span, " +

        ".services-bottom a"

    );


    generalText.forEach(element => {

        const group = splitWords(element);

        createEntrance(group);

        createExit(group);

    });


    // =========================================
    // ACT 02 — CINEMATIC SCANLINE
    // =========================================

    const intro = services.querySelector(
        ".services-intro"
    );

    if (intro) {

        intro.style.position = "relative";


        const scanline = document.createElement("div");

        scanline.className = "film-scanline";

        scanline.setAttribute("aria-hidden", "true");

        intro.appendChild(scanline);


        const scanTl = gsap.timeline({

            scrollTrigger: {

                trigger: intro,

                start: "top 95%",

                end: "bottom 45%",

                scrub: 0.8,

                invalidateOnRefresh: true

            }

        });


        scanTl.fromTo(scanline, {

            scaleX: 0,

            opacity: 0,

            y: 0

        }, {

            scaleX: 1,

            opacity: 0.7,

            duration: 0.25

        });


        scanTl.to(scanline, {

            y: () => intro.offsetHeight,

            opacity: 0.35,

            duration: 0.8,

            ease: "none"

        });


        scanTl.to(scanline, {

            scaleX: 0,

            opacity: 0,

            duration: 0.2

        });

    }


    // =========================================
    // ACT 03 — CREATIVE SYMBOL
    // =========================================

    const symbol = services.querySelector(
        ".services-symbol"
    );

    if (symbol) {

        const symbolTl = gsap.timeline({

            scrollTrigger: {

                trigger: symbol,

                start: "top bottom",

                end: "bottom top",

                scrub: 0.8

            }

        });


        symbolTl.fromTo(symbol, {

            rotation: -180,

            scale: 0.15,

            opacity: 0

        }, {

            rotation: 0,

            scale: 1,

            opacity: 1,

            duration: 0.3,

            ease: "power3.out"

        });


        symbolTl.to({}, {

            duration: 0.5

        });


        symbolTl.to(symbol, {

            rotation: 90,

            scale: 1.5,

            opacity: 0,

            duration: 0.2

        });

    }


    // =========================================
    // ACT 04 — SCROLL VELOCITY
    // =========================================

    const servicesTitle = services.querySelector(
        ".services-title"
    );

    if (servicesTitle && desktop) {

        const skew = gsap.quickTo(

            servicesTitle,

            "skewY",

            {

                duration: 0.7,

                ease: "power3.out"

            }

        );


        const resetVelocity = gsap.delayedCall(

            0.12,

            () => skew(0)

        ).pause();


        ScrollTrigger.create({

            trigger: services,

            start: "top bottom",

            end: "bottom top",

            onUpdate(self) {

                const velocity = self.getVelocity();

                const amount = gsap.utils.clamp(

                    -3,

                    3,

                    velocity * settings.velocityIntensity

                );

                skew(amount);

                resetVelocity.restart(true);

            },

            onLeave: () => skew(0),

            onLeaveBack: () => skew(0)

        });

    }


    // =========================================
    // ACT 05 — SERVICE ARROW REVEALS
    // =========================================

    items.forEach(item => {

        const icon = item.querySelector(
            ".service-icon"
        );

        const trigger = item.querySelector(
            ".service-trigger"
        );

        if (!icon || !trigger) return;


        const tl = gsap.timeline({

            scrollTrigger: {

                trigger,

                start: "top bottom",

                end: "bottom top",

                scrub: 0.8

            }

        });


        tl.fromTo(icon, {

            scale: 0.4,

            opacity: 0

        }, {

            scale: 1,

            opacity: 1,

            duration: 0.2

        });


        tl.to({}, {

            duration: 0.65

        });


        tl.to(icon, {

            scale: 0.5,

            opacity: 0,

            duration: 0.15

        });

    });


    // =========================================
    // ACT 06 — SERVICE EXHIBITIONS
    // =========================================

    const bodyAnimations = new Map();


    function clearServiceAnimations(item) {

        const animations =
            bodyAnimations.get(item) || [];


        animations.forEach(animation => {

            animation.scrollTrigger?.kill();

            animation.kill();

        });


        bodyAnimations.delete(item);

    }


    function animateService(item, initial = false) {

        clearServiceAnimations(item);


        const body = item.querySelector(
            ".service-body"
        );

        const art = item.querySelector(
            ".service-art"
        );

        if (!body || !item.open) return;


        const animations = [];


        const groups = Array.from(

            body.querySelectorAll(

                ".service-copy p, " +

                ".service-tags > span"

            ),

            element => splitWords(element)

        ).filter(Boolean);


        const words = groups.flatMap(
            group => group.words
        );

        const exits = groups.flatMap(
            group => group.exits
        );


        // RESET PREVIOUS STATES

        gsap.set(words, {

            autoAlpha: 1,

            xPercent: 0,

            yPercent: 0,

            scaleY: 1,

            rotation: 0,

            skewX: 0,

            filter: "blur(0px)"

        });


        gsap.set(exits, {

            opacity: 1,

            xPercent: 0,

            yPercent: 0,

            scaleY: 1,

            skewX: 0,

            filter: "blur(0px)"

        });


        // INITIAL SERVICE REVEAL

        const timelineOptions = {};

        if (initial) {

            timelineOptions.scrollTrigger = {

                trigger: body,

                start: "top 90%",

                once: true

            };

        }


        const tl = gsap.timeline(timelineOptions);

        animations.push(tl);


        // INDIVIDUAL TEXT REVEAL

        if (words.length) {

            tl.fromTo(words, {

                yPercent: 70,

                autoAlpha: 0,

                skewX: -5

            }, {

                yPercent: 0,

                autoAlpha: 1,

                skewX: 0,

                duration: 0.65,

                stagger: 0.025,

                ease: "expo.out"

            }, 0);

        }


        // =====================================
        // ARTWORK — CAMERA RECONSTRUCTION
        // =====================================

        if (art) {

            gsap.set(art, {

                opacity: 1,

                visibility: "visible",

                x: 0,

                y: 0,

                scale: 1,

                rotationY: 0,

                rotationX: 0

            });


            tl.fromTo(art, {

                x: 80,

                rotationY: -40,

                rotationX: 10,

                scale: 0.55,

                autoAlpha: 0

            }, {

                x: 0,

                rotationY: 0,

                rotationX: 0,

                scale: 1,

                autoAlpha: 1,

                duration: 1.2,

                ease: "expo.out"

            }, 0.1);


            // ARTWORK EXIT

            const artExit = gsap.fromTo(art, {

                y: 0,

                opacity: 1

            }, {

                y: -40,

                opacity: 0,

                immediateRender: false,

                scrollTrigger: {

                    trigger: body,

                    start: "bottom 38%",

                    end: "bottom 5%",

                    scrub: 0.8

                }

            });


            animations.push(artExit);

        }


        // DESCRIPTION WORD EXIT

        groups.forEach(group => {

            const animation = createExit(group);

            if (animation) {

                animations.push(animation);

            }

        });


        // =====================================
        // ANIMATED MOTION GRAPH
        // =====================================

        const curve = body.querySelector(
            ".service-motion-curve"
        );

        if (curve && curve.getTotalLength) {

            const length = curve.getTotalLength();


            tl.fromTo(curve, {

                strokeDasharray: length,

                strokeDashoffset: length

            }, {

                strokeDashoffset: 0,

                duration: 1.5,

                ease: "power3.inOut"

            }, 0.4);

        }


        bodyAnimations.set(item, animations);

    }


    // =========================================
    // ACCORDION CONTROLS
    // =========================================

    items.forEach(item => {

        if (item.open) {

            animateService(item, true);

        }


        item.addEventListener("toggle", () => {

            if (!item.open) {

                clearServiceAnimations(item);

                refreshLayout();

                return;

            }


            // KEEP ONLY ONE SERVICE OPEN

            items.forEach(other => {

                if (other !== item && other.open) {

                    other.open = false;

                }

            });


            animateService(item);

            refreshLayout();

        });

    });


    // =========================================
    // ACT 07 — FLOATING HOVER ARTWORKS
    // =========================================

    if (desktop) {

        const preview = document.createElement("div");

        preview.className = "film-service-preview";

        preview.setAttribute("aria-hidden", "true");

        document.body.appendChild(preview);


        const previewX = gsap.quickTo(

            preview,

            "x",

            {

                duration: 0.65,

                ease: "power3.out"

            }

        );


        const previewY = gsap.quickTo(

            preview,

            "y",

            {

                duration: 0.65,

                ease: "power3.out"

            }

        );


        // HIDE PREVIEW

        function hidePreview() {

            gsap.to(preview, {

                autoAlpha: 0,

                scale: 0.8,

                duration: 0.3,

                overwrite: "auto"

            });

        }


        // CURSOR FOLLOW

        function movePreview(event) {

            const width = 240;

            const height = 205;


            const x = gsap.utils.clamp(

                10,

                window.innerWidth - width - 10,

                event.clientX + 35

            );


            const y = gsap.utils.clamp(

                10,

                window.innerHeight - height - 10,

                event.clientY - height - 20

            );


            previewX(x);

            previewY(y);

        }


        // SERVICE EVENTS

        items.forEach(item => {

            const trigger = item.querySelector(
                ".service-trigger"
            );

            const artwork = item.querySelector(
                ".service-art"
            );

            if (!trigger || !artwork) return;


            trigger.addEventListener(

                "pointerenter",

                event => {

                    if (item.open) return;


                    const clone = artwork.cloneNode(true);

                    clone.removeAttribute("style");


                    clone.querySelectorAll("[style]")
                        .forEach(element => {

                            element.removeAttribute("style");

                        });


                    preview.replaceChildren(clone);


                    const label = document.createElement("span");

                    label.className = "film-preview-label";

                    label.textContent = "EXPLORE CAPABILITY ↗";

                    preview.appendChild(label);


                    movePreview(event);


                    gsap.fromTo(preview, {

                        scale: 0.65,

                        rotation: -8,

                        autoAlpha: 0

                    }, {

                        scale: 1,

                        rotation: 0,

                        autoAlpha: 1,

                        duration: 0.55,

                        ease: "expo.out",

                        overwrite: "auto"

                    });

                }

            );


            trigger.addEventListener(

                "pointermove",

                movePreview

            );


            trigger.addEventListener(

                "pointerleave",

                hidePreview

            );


            trigger.addEventListener(

                "click",

                hidePreview

            );

        });


        ScrollTrigger.create({

            trigger: services,

            start: "top bottom",

            end: "bottom top",

            onLeave: hidePreview,

            onLeaveBack: hidePreview

        });

    }


    // =========================================
    // FINAL REFRESH
    //
    // CONTACT ANIMATION REMOVED FROM HERE.
    // contactCinematicEnding() handles it.
    // =========================================

    if (document.fonts?.ready) {

        document.fonts.ready.then(refreshLayout);

    }

    refreshLayout();

}

