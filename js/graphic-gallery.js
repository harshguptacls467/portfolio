// ========================================
// 4. INFINITE RADIAL GALLERY
// ========================================

function radialGallery(lightbox) {

    const section = document.querySelector(".next-section");

    const gallery = section?.querySelector(".radial-gallery");

    const wheel = gallery?.querySelector(".card-wheel");

    const cards = gallery
        ? [...gallery.querySelectorAll(".graphic-card")]
        : [];

    const up = section?.querySelector(".gallery-up");
    const down = section?.querySelector(".gallery-down");
    const heading = section?.querySelector(".gallery-heading");
    const nav = section?.querySelector(".gallery-navigation");

    if (
        !section ||
        !gallery ||
        !wheel ||
        !cards.length ||
        !up ||
        !down ||
        !heading
    ) return;

    if (section.dataset.galleryInitialized === "true") return;

    section.dataset.galleryInitialized = "true";

    const ui = section.querySelectorAll(".gallery-center");
    const root = document.documentElement;


    // =====================================
    // SELECTED WORK HEADING
    // =====================================

    heading.innerHTML = `
        <h2>SELECTED<br>WORK.</h2>
        <p>01 / GRAPHIC DESIGN</p>
    `;

    document.querySelector(".next-section1")?.remove();

    section.id = "work";


    // =====================================
    // CREATE GALLERY TRACK
    // =====================================

    let track = section.closest(".work-track");

    if (!track) {

        track = document.createElement("div");

        track.className = "work-track";

        section.before(track);

        track.append(section);

    }


    const travel = () => reducedMotion ? 0 : 150;

    track.style.setProperty(
        "--work-travel",
        travel() + "px"
    );

    const topOf = el =>
        el.getBoundingClientRect().top + window.scrollY;

    const galleryStop = () =>
        topOf(track) + travel();


    // =====================================
    // HELPER FUNCTIONS
    // =====================================

    function menuIsOpen() {

        return Boolean(
            document.querySelector("#hgMenu")?.open
        );

    }


    function lightboxIsOpen() {

        return typeof isLightboxOpen !== "undefined" &&
            isLightboxOpen;

    }


    function cinematicIsPlaying() {

        return Boolean(

            document.querySelector(".fw-loader") ||

            document.querySelector(
                '.anti-portfolio[data-playing="true"]'
            )

        );

    }


    function interactionBlocked() {

        return (

            menuIsOpen() ||

            lightboxIsOpen() ||

            cinematicIsPlaying() ||

            window.portfolioNavJump

        );

    }


    // =====================================
    // SMOOTH SELECTED WORK HEADING
    // =====================================

    let headingTimeline = null;


    function updateHeading() {

        if (headingTimeline) return;

        const title = heading.querySelector("h2");

        const center = section.querySelector(
            ".gallery-center"
        );

        if (!title) return;


        const mobile = () =>
            window.innerWidth <= 767;


        const compact = () => Math.min(

            1,

            (mobile() ? 44 : 64) /
            (title.offsetHeight || 32)

        );


        gsap.set(heading, {

            left: 0,

            top: 0,

            autoAlpha: 1,

            filter: "none",

            transformOrigin: "top left",

            pointerEvents: "none"

        });


        headingTimeline = gsap.timeline({

            scrollTrigger: {

                id: "selected-work-heading",

                trigger: track,

                start: "top top",

                end: () =>
                    "+=" + Math.max(1, travel()),

                scrub: reducedMotion ? true : 0.35,

                invalidateOnRefresh: true

            }

        });


        headingTimeline.fromTo(heading, {

            x: () =>
                (section.clientWidth -
                    heading.offsetWidth) / 2,

            y: () =>
                (section.clientHeight -
                    heading.offsetHeight) / 2,

            scale: 1

        }, {

            x: () => {

                if (!mobile()) {

                    return section.clientWidth * 0.045;

                }

                return (

                    section.clientWidth -
                    heading.offsetWidth * compact()

                ) / 2;

            },


            y: () => {

                if (!mobile()) {

                    return section.clientHeight * 0.025;

                }

                return (

                    (center?.offsetTop ||
                        section.clientHeight * 0.8)

                    - heading.offsetHeight * compact()

                    - 18

                );

            },


            scale: compact,

            duration: 1,

            ease: "none"

        });

    }


    // =====================================
    // CARD POSITION & RADIUS
    // =====================================

    // ========================================
    // RESPONSIVE RADIAL GEOMETRY
    // ========================================

    const isMobileGallery = () =>
        window.matchMedia("(max-width: 767px)").matches;


    const radius = () => {

        if (isMobileGallery()) {

            return gallery.clientWidth * 0.65;

        }

        // Original desktop radius
        return gallery.clientHeight * 0.77;

    };


    const angle = i =>
        i * 360 / cards.length;


    const x = i =>
        Math.sin(angle(i) * Math.PI / 180) * radius();


    const y = i =>
        -Math.cos(angle(i) * Math.PI / 180) * radius();

    const stackX = i =>

        (i - (cards.length - 1) / 2) * 2;


    const stackR = i =>

        (i - (cards.length - 1) / 2) * 1.5;


    // =====================================
    // GALLERY STATE
    // =====================================

    let state = "idle";

    let rotation = 0;

    let previousY = window.scrollY;

    let animation;

    let scrollTween;

    let pointer = null;

    let lastX = 0;

    let pointerStartX = 0;

    let pointerStartY = 0;

    let pressedCard = null;

    let hasDragged = false;

    let savedOverflow = "";

    let savedScrollBehavior = "";

    let savedTouchAction = "";

    let locked = false;


    // =====================================
    // OPTIMIZED WHEEL ROTATION
    // =====================================

    const rotate = gsap.quickTo(

        wheel,

        "rotation",

        {

            duration: time(0.65),

            ease: "power3.out"

        }

    );


    function pauseRotation() {

        rotate.tween.pause();

        rotation = Number(
            gsap.getProperty(wheel, "rotation")
        );

    }


    function applyRotation() {

        if (reducedMotion) {

            gsap.set(wheel, {
                rotation
            });

        } else {

            rotate(rotation);

        }

    }


    // =====================================
    // CARD ACCESSIBILITY
    // =====================================

    cards.forEach((card, index) => {

        card.setAttribute("role", "button");

        card.setAttribute("tabindex", "-1");

        card.setAttribute("aria-haspopup", "dialog");

        const image = card.querySelector("img");

        card.setAttribute(

            "aria-label",

            `Preview ${image?.alt || `project ${index + 1}`}`

        );


        card.addEventListener("keydown", e => {

            if (

                state !== "ready" ||

                interactionBlocked()

            ) return;


            if (

                e.key !== "Enter" &&

                e.key !== " "

            ) return;


            e.preventDefault();

            e.stopPropagation();

            pauseRotation();

            lightbox?.open(card);

        });

    });


    // =====================================
    // RESET DRAG STATE
    // =====================================

    function resetPointer() {

        const oldPointer = pointer;

        pointer = null;

        pressedCard = null;

        hasDragged = false;


        if (

            oldPointer !== null &&

            gallery.hasPointerCapture(oldPointer)

        ) {

            gallery.releasePointerCapture(oldPointer);

        }

    }


    // =====================================
    // RESET CARDS
    // =====================================

    function reset() {

        rotate.tween.pause();

        resetPointer();

        rotation = 0;


        gsap.set(wheel, {

            rotation: 0

        });


        gsap.set(cards, {

            xPercent: -50,

            yPercent: -50,

            x: stackX,

            y: 250,

            rotation: stackR,

            scale: 0.85,

            opacity: 0

        });


        gsap.set(ui, {

            autoAlpha: 0

        });


        if (nav) {

            gsap.set(nav, {

                autoAlpha: 0

            });

        }


        cards.forEach(card => {

            card.tabIndex = -1;

        });

    }


    reset();

    updateHeading();


    // =====================================
    // SMOOTH SECTION NAVIGATION
    // =====================================

    function moveTo(destination, duration, done) {

        scrollTween?.kill();


        if (reducedMotion) {

            window.scrollTo({

                top: destination,

                behavior: "instant"

            });

            done?.();

            return;

        }


        const pos = {

            y: window.scrollY

        };


        scrollTween = gsap.to(pos, {

            y: destination,

            duration: time(duration),

            ease: "power3.inOut",

            onUpdate: () => {

                window.scrollTo({

                    top: pos.y,

                    behavior: "instant"

                });

            },

            onComplete: () => {

                done?.();

            }

        });

    }


    // =====================================
    // GALLERY SCROLL LOCK
    // =====================================

    function lock() {

        if (locked) return;

        savedOverflow = root.style.overflowY;

        savedScrollBehavior = root.style.scrollBehavior;

        savedTouchAction = gallery.style.touchAction;


        root.style.scrollBehavior = "auto";

        root.style.overflowY = "hidden";

        gallery.style.touchAction = "none";

        locked = true;

    }


    // =====================================
    // RESTORE SCROLL
    // =====================================

    function unlock() {

        if (!locked) return;

        root.style.overflowY = savedOverflow;

        root.style.scrollBehavior = savedScrollBehavior;

        gallery.style.touchAction = savedTouchAction;

        locked = false;

    }


    // =====================================
    // GALLERY LANDING ANIMATION
    // =====================================

    function enter() {

        if (

            state !== "idle" ||

            interactionBlocked()

        ) return;


        state = "entering";

        updateHeading();

        reset();

        lock();


        moveTo(galleryStop(), 0.45, () => {

            if (state !== "entering") return;


            // Complete heading shrink animation

            headingTimeline
                ?.scrollTrigger
                ?.getTween()
                ?.progress(1);

            headingTimeline?.progress(1);


            if (nav) {

                gsap.set(nav, {

                    autoAlpha: 1

                });

            }


            // Reduced motion fallback

            if (reducedMotion) {

                gsap.set(ui, {

                    autoAlpha: 1

                });

                gsap.set(cards, {

                    x: x,

                    y: y,

                    rotation: angle,

                    scale: 1,

                    opacity: 1

                });

                state = "ready";

                cards.forEach(card => {

                    card.tabIndex = 0;

                });

                return;

            }


            animation = gsap.timeline({

                onComplete: () => {

                    if (state !== "entering") return;

                    state = "ready";

                    cards.forEach(card => {

                        card.tabIndex = 0;

                    });

                }

            });


            // Gallery typography

            animation.to(ui, {

                autoAlpha: 1,

                duration: time(0.4)

            }, 0)


                // All cards enter together

                .to(cards, {

                    x: stackX,

                    y: () => -radius(),

                    rotation: stackR,

                    scale: 1,

                    opacity: 1,

                    duration: time(0.85),

                    ease: "power3.out"

                }, 0)


                // Stacked hold

                .to({}, {

                    duration: time(0.3)

                })


                // Circular formation

                .to(cards, {

                    x: x,

                    y: y,

                    rotation: angle,

                    duration: time(1.15),

                    ease: "power3.inOut"

                });

        });

    }


    // =====================================
    // INDEPENDENT GALLERY ENTRY
    // =====================================

    function checkGalleryEntry() {

        const now = window.scrollY;

        const top = galleryStop();

        const oldY = previousY;

        previousY = now;


        if (interactionBlocked()) return;

        if (state !== "idle") return;


        const downCross =

            now > oldY &&

            oldY < top &&

            now >= top - 2;


        const upCross =

            now < oldY &&

            oldY > top &&

            now <= top + 2;


        const aligned =

            Math.abs(now - top) <= 2 &&

            now !== oldY;


        if (downCross || upCross || aligned) {

            enter();

        }

    }


    window.addEventListener(

        "scroll",

        checkGalleryEntry,

        {

            passive: true

        }

    );


    // =====================================
    // DIRECT GALLERY ACTIVATION
    // =====================================

    section.addEventListener("gallery:enter", () => {

        previousY = window.scrollY;

        if (state === "idle" && !interactionBlocked()) {

            enter();

        }

    });


    // =====================================
    // INFINITE MOUSE WHEEL ROTATION
    // =====================================

    window.addEventListener("wheel", e => {

        // IMPORTANT:
        // Disable gallery controls during navbar menu

        if (menuIsOpen()) return;

        if (lightboxIsOpen()) return;

        if (window.portfolioNavJump) return;

        if (cinematicIsPlaying()) return;

        if (e.ctrlKey) return;


        // Entry when already aligned with gallery

        if (state === "idle") {

            const aligned =

                Math.abs(window.scrollY - galleryStop()) <= 2;


            if (aligned && e.deltaY > 0) {

                e.preventDefault();

                enter();

            }

            return;

        }


        e.preventDefault();


        if (state !== "ready") return;


        const unit =

            e.deltaMode === 1

                ? 16

                : e.deltaMode === 2

                    ? innerHeight

                    : 1;


        rotation += gsap.utils.clamp(

            -120,

            120,

            (e.deltaY || e.deltaX) * unit

        ) * 0.055;


        applyRotation();

    }, {

        passive: false

    });


    // =====================================
    // DRAG & IMAGE CLICK INTERACTION
    // =====================================

    gallery.addEventListener("pointerdown", e => {

        if (

            interactionBlocked() ||

            state !== "ready" ||

            e.button !== 0 ||

            pointer !== null

        ) return;


        // Do not drag gallery navigation buttons

        if (

            e.target.closest(

                ".gallery-navigation, button, a, input"

            )

        ) return;


        pauseRotation();

        pointer = e.pointerId;

        lastX = e.clientX;

        pointerStartX = e.clientX;

        pointerStartY = e.clientY;

        hasDragged = false;

        pressedCard = e.target.closest(".graphic-card");

        gallery.setPointerCapture(pointer);

    });


    gallery.addEventListener("pointermove", e => {

        if (

            interactionBlocked() ||

            state !== "ready" ||

            pointer !== e.pointerId

        ) return;


        const distance = Math.hypot(

            e.clientX - pointerStartX,

            e.clientY - pointerStartY

        );


        // Distinguish click from drag

        if (!hasDragged && distance < 8) {

            return;

        }


        hasDragged = true;

        rotation += (e.clientX - lastX) * 0.3;

        lastX = e.clientX;

        applyRotation();

    });


    // =====================================
    // POINTER RELEASE & OPEN LIGHTBOX
    // =====================================

    gallery.addEventListener("pointerup", e => {

        if (pointer !== e.pointerId) return;


        const selectedCard = pressedCard;


        const distance = Math.hypot(

            e.clientX - pointerStartX,

            e.clientY - pointerStartY

        );


        const shouldOpen =

            !hasDragged &&

            distance < 8 &&

            selectedCard &&

            state === "ready" &&

            !interactionBlocked();


        resetPointer();


        if (shouldOpen) {

            pauseRotation();

            selectedCard.focus({

                preventScroll: true

            });

            lightbox?.open(selectedCard);

        }

    });


    // =====================================
    // CANCEL INTERRUPTED GESTURES
    // =====================================

    for (const event of [

        "pointercancel",

        "lostpointercapture"

    ]) {

        gallery.addEventListener(event, e => {

            if (pointer === e.pointerId) {

                resetPointer();

            }

        });

    }


    // =====================================
    // GALLERY EXIT ANIMATION
    // =====================================

    function leave(target, options = {}) {

        if (

            lightboxIsOpen() ||

            !target ||

            !["ready", "entering"].includes(state)

        ) return false;


        const globalExit = options.global === true;

        const previousNavJump = window.portfolioNavJump;


        // Prevent automatic cinematic activation
        // during direct navbar navigation

        if (globalExit) {

            window.portfolioNavJump = true;

        }


        state = "leaving";

        resetPointer();

        animation?.kill();

        scrollTween?.kill();

        rotate.tween.pause();


        updateHeading();


        cards.forEach(card => {

            card.tabIndex = -1;

        });


        const nearest = Math.round(

            Number(

                gsap.getProperty(wheel, "rotation")

            ) / 360

        ) * 360;


        // =====================================
        // FINISH EXIT
        // =====================================

        function finishExit() {

            reset();

            previousY = window.scrollY;

            state = "idle";

            updateHeading();

            ScrollTrigger.update();


            if (globalExit) {

                requestAnimationFrame(() => {

                    requestAnimationFrame(() => {

                        previousY = window.scrollY;

                        window.portfolioNavJump = false;

                    });

                });

            }

        }


        // =====================================
        // NAVIGATE TO DESTINATION
        // =====================================

        function navigateAfterExit() {

            unlock();


            if (!target.isConnected) {

                finishExit();

                return;

            }


            const destination =

                target.matches(".hero, .museum-hero")

                    ? 0

                    : topOf(target);


            // Global navbar links jump directly.
            // Gallery arrows retain smooth scrolling.

            if (globalExit) {

                try {

                    ScrollTrigger.refresh();

                    window.scrollTo({

                        top: target.matches(".hero, .museum-hero")

                            ? 0

                            : topOf(target),

                        behavior: "instant"

                    });

                } finally {

                    finishExit();

                }

                return;

            }


            moveTo(destination, 0.95, finishExit);

        }


        // =====================================
        // REDUCED MOTION EXIT
        // =====================================

        if (reducedMotion) {

            navigateAfterExit();

            return true;

        }


        // =====================================
        // MASTER GALLERY EXIT TIMELINE
        // =====================================

        animation = gsap.timeline({

            onComplete: navigateAfterExit

        });


        const exitUI = [

            ...ui,

            ...(nav ? [nav] : [])

        ];


        // Hide gallery navigation

        animation.to(exitUI, {

            autoAlpha: 0,

            duration: time(0.25)

        }, 0)


            // Straighten wheel

            .to(wheel, {

                rotation: nearest,

                duration: time(0.4),

                ease: "power2.inOut"

            }, 0)


            // Stack all cards

            .to(cards, {

                x: stackX,

                y: () => -radius(),

                rotation: stackR,

                duration: time(0.65),

                ease: "power3.inOut"

            })


            // Exit all cards

            .to(cards, {

                y: 250,

                opacity: 0,

                scale: 0.85,

                duration: time(0.5),

                ease: "power3.in"

            });


        return true;

    }


    // =====================================
    // GLOBAL NAVIGATION INTEGRATION
    // =====================================

    document.addEventListener(

        "portfolio:navigate",

        event => {

            const request = event.detail;


            if (

                !request?.target ||

                request.handled ||

                state === "idle"

            ) return;


            // Gallery owns navigation while active

            request.handled = true;


            if (

                lightboxIsOpen() ||

                state === "leaving"

            ) return;


            // Already viewing graphic design

            if (

                request.name === "work" &&

                ["ready", "entering"].includes(state)

            ) return;


            // Exit gallery before navigating

            leave(request.target, {

                global: true

            });

        }

    );


    // =====================================
    // ARROW NAVIGATION
    // =====================================

    up.addEventListener("click", () => {

        if (interactionBlocked()) return;


        leave(

            document.querySelector(".anti-portfolio")

            || track

        );

    });


    down.addEventListener("click", () => {

        if (interactionBlocked()) return;


        leave(

            document.querySelector(".ux-journey")

        );

    });


    // =====================================
    // KEYBOARD NAVIGATION
    // =====================================

    window.addEventListener("keydown", e => {

        if (menuIsOpen()) return;

        if (lightboxIsOpen()) return;

        if (window.portfolioNavJump) return;

        if (cinematicIsPlaying()) return;

        if (state === "idle") return;


        // Escape returns to Selected Work

        if (e.key === "Escape") {

            e.preventDefault();

            leave(track);

            return;

        }


        // Preserve keyboard accessibility
        // for links, buttons and form controls

        if (

            e.target instanceof Element &&

            e.target.closest(

                "button, a, input, textarea, select, " +

                "[contenteditable='true']"

            )

        ) return;


        const galleryKeys = [

            "ArrowLeft",

            "ArrowRight",

            "ArrowUp",

            "ArrowDown",

            "PageUp",

            "PageDown",

            "Home",

            "End",

            " "

        ];


        if (!galleryKeys.includes(e.key)) return;


        e.preventDefault();


        if (state !== "ready") return;


        switch (e.key) {

            case "ArrowLeft":

            case "ArrowUp":

            case "PageUp":

                rotation -= 360 / cards.length;

                break;


            case "ArrowRight":

            case "ArrowDown":

            case "PageDown":

            case " ":

                rotation += 360 / cards.length;

                break;


            case "Home":

                rotation = 0;

                break;


            case "End":

                rotation =

                    (cards.length - 1) *

                    360 / cards.length;

                break;

        }


        applyRotation();

    });

    // KEYBOARD LISTENER COMPLETELY CLOSED HERE.


    // =====================================
    // RESPONSIVE GALLERY
    // =====================================

    window.addEventListener("resize", () => {

        track.style.setProperty(

            "--work-travel",

            travel() + "px"

        );


        updateHeading();


        if (

            state !== "ready" ||

            interactionBlocked()

        ) return;


        gsap.set(cards, {

            x: x,

            y: y,

            rotation: angle

        });


        window.scrollTo({

            top: galleryStop(),

            behavior: "instant"

        });

        previousY = window.scrollY;

    });


    // =====================================
    // VIEW MY WORK BUTTON
    // =====================================

    document.querySelectorAll('a[href="#work"]')

        .forEach(link => {

            // Global navbar has its own click controller.
            // Do not attach a second handler.

            if (

                link.closest("#hgNavbar, #hgMenu") ||

                link.hasAttribute("data-nav")

            ) return;


            link.addEventListener("click", e => {

                if (

                    e.ctrlKey ||

                    e.metaKey ||

                    e.shiftKey ||

                    e.altKey

                ) return;


                e.preventDefault();


                if (

                    state !== "idle" ||

                    interactionBlocked()

                ) return;


                const previousNavJump =
                    window.portfolioNavJump;

                window.portfolioNavJump = true;


                moveTo(topOf(track), 0.9, () => {

                    previousY = window.scrollY;

                    window.portfolioNavJump =
                        previousNavJump;

                    updateHeading();


                    if (reducedMotion) {

                        enter();

                    }

                });

            });

        });

}