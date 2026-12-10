// =============================================
// H•G — GLOBAL NAVIGATION CONTROLLER
// =============================================

function globalNavigation() {

    const navbar = document.querySelector("#hgNavbar");
    const menu = document.querySelector("#hgMenu");

    if (!navbar || !menu) return;

    if (navbar.dataset.initialized === "true") return;

    // Keep navigation outside animated sections

    document.body.appendChild(navbar);
    document.body.appendChild(menu);

    const toggle = navbar.querySelector(".hg-menu-toggle");
    const close = menu.querySelector(".hg-menu-close");

    if (!toggle || !close) {

        console.warn("Navigation buttons missing");

        return;

    }

    if (typeof menu.showModal !== "function") {

        console.error("#hgMenu must be a dialog element");

        return;

    }

    navbar.dataset.initialized = "true";

    toggle.type = "button";
    close.type = "button";

    const rows = menu.querySelectorAll(".hg-chapter-link");

    const preview = menu.querySelector(".hg-menu-preview");

    const previewImage = menu.querySelector("#hgPreviewImage");

    const previewTitle = menu.querySelector("#hgPreviewTitle");

    const previewCaption = menu.querySelector(".hg-preview-caption");

    const secondaryElements = menu.querySelectorAll(
        ".hg-menu-top, " +
        ".hg-menu-label, " +
        ".hg-chapter-number, " +
        ".hg-menu-side, " +
        ".hg-menu-footer"
    );

    const reduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;


    const compactNavigation = window.matchMedia("(max-width: 1023px)");
    const previewEnabled = window.matchMedia("(min-width: 1024px) and (hover: hover) and (pointer: fine)");

    function canLoadPreview() {
        return previewEnabled.matches && !compactNavigation.matches;
    }

    // =====================================
    // STATE
    // =====================================

    let closing = false;
    let navigating = false;

    let menuTimeline;
    let menuFallbackTimer;

    let currentPreview = "";
    let previewTween;
    let previewRequest = 0;

    let ticking = false;


    // =====================================
    // SECTION DESTINATIONS
    // =====================================

    const destinations = {

        home: "#home",

        work: "#work",

        uiux: "#ui-ux",

        lab: "#development",

        motion: "#motion-lab",

        about: "#about",

        services: "#services",

        contact: "#contact"

    };

    function getTarget(name) {

        return destinations[name]
            ? document.querySelector(destinations[name])
            : null;

    }

    // =====================================
    // HELPER FUNCTIONS
    // =====================================

    function loaderActive() {

        const loader = document.querySelector(".fw-loader");

        if (!loader) return false;

        const css = getComputedStyle(loader);

        return (

            css.display !== "none" &&

            css.visibility !== "hidden" &&

            Number(css.opacity) > 0 &&

            loader.getClientRects().length > 0

        );

    }


    function cinematicActive() {

        return Boolean(

            document.querySelector(
                '.anti-portfolio[data-playing="true"]'
            )

        );

    }


    function lightboxActive() {

        return typeof isLightboxOpen !== "undefined" &&
            isLightboxOpen;

    }


    // =====================================
    // PROJECT PREVIEWS
    // =====================================

    const projects = {

        graphics: {

            title: "MAKE IT LOUD.",

            caption: "01 / GRAPHIC DESIGN",

            image: document.querySelector(
                ".graphic-card img"
            )?.getAttribute("src") || ""

        },

        uiux: {

            title: "DESIGN FOR PEOPLE.",

            caption: "02 / UI/UX DESIGN",

            image: "assets/images/tnp/tnp-student-app.webp"

        },

        lab: {

            title: "BUILD BEYOND.",

            caption: "03 / CREATIVE DEVELOPMENT",

            image: "assets/images/digital-lab/portfolio-desktop.webp"

        },

        motion: {

            title: "IMAGINATION IN MOTION.",

            caption: "04 / MOTION & AI",

            video: "assets/videos/motion-01.mp4"

        },

        about: {

            title: "STILL EVOLVING.",

            caption: "05 / THE CREATOR",

            image: "assets/images/about/portrait.webp"

        }

    };


    // =====================================
    // ROLLING TEXT GENERATOR
    // =====================================

    navbar.querySelectorAll(".hg-nav-link")
        .forEach(link => {

            if (link.querySelector(".hg-roll-mask")) return;

            const text = link.textContent.trim();

            const mask = document.createElement("span");
            const inner = document.createElement("span");
            const first = document.createElement("span");
            const second = document.createElement("span");

            mask.className = "hg-roll-mask";

            inner.className = "hg-roll-inner";

            first.textContent = text;

            second.textContent = text;

            second.setAttribute("aria-hidden", "true");

            inner.append(first, second);

            mask.appendChild(inner);

            link.replaceChildren(mask);

        });


    // =====================================
    // INITIAL MENU STATE
    // =====================================

    if (menu.open) {

        menu.close();

    }

    menu.removeAttribute("hidden");

    toggle.setAttribute("aria-expanded", "false");

    gsap.set(menu, {

        clipPath: "inset(0 0 100% 0)"

    });

    navbar.classList.toggle(
        "is-hidden",
        loaderActive()
    );


    // =====================================
    // DYNAMIC PROJECT PREVIEW
    // =====================================

    // =====================================
    // CINEMATIC IMAGE / VIDEO PREVIEW
    // =====================================

    // =====================================
    // CINEMATIC IMAGE / VIDEO PREVIEW
    // =====================================

    function showPreview(name) {

        if (!canLoadPreview()) return;

        const project = projects[name];

        if (!project || !preview) return;

        if (currentPreview === name) return;


        currentPreview = name;

        const request = ++previewRequest;

        const video = menu.querySelector("#hgPreviewVideo");


        previewTween?.kill();


        // Stop previous video

        if (video) {

            video.pause();

            video.hidden = true;

            video.onloadeddata = null;
            video.onerror = null;

            video.removeAttribute("src");

            video.load();

        }


        // Hide previous image

        if (previewImage) {

            previewImage.hidden = true;

        }


        // Update text

        if (previewTitle) {

            previewTitle.textContent = project.title;

        }

        if (previewCaption) {

            previewCaption.textContent = project.caption;

        }


        // =================================
        // VIDEO PREVIEW
        // =================================

        if (
            project.video &&
            video &&
            !reduced &&
            window.innerWidth > 900
        ) {

            video.muted = true;

            video.loop = true;

            video.playsInline = true;


            video.onloadeddata = () => {

                if (
                    request !== previewRequest ||
                    !menu.open ||
                    closing
                ) return;


                video.play().then(() => {

                    if (
                        request !== previewRequest ||
                        !menu.open ||
                        closing
                    ) return;

                    video.hidden = false;

                }).catch(() => {

                    video.hidden = true;

                });

            };


            video.onerror = () => {

                if (request !== previewRequest) return;

                video.hidden = true;

            };


            video.src = project.video;

            video.load();

        }


        // =================================
        // IMAGE PREVIEW
        // =================================

        else if (project.image && previewImage) {

            const image = new Image();


            image.onload = () => {

                if (
                    request !== previewRequest ||
                    !menu.open ||
                    closing
                ) return;

                previewImage.src = project.image;

                previewImage.hidden = false;

            };


            image.onerror = () => {

                if (request !== previewRequest) return;

                previewImage.hidden = true;

            };


            image.src = project.image;

        }


        // =================================
        // CINEMATIC PREVIEW REVEAL
        // =================================

        if (reduced) return;


        previewTween = gsap.fromTo(preview, {

            clipPath: "inset(100% 0% 0% 0%)",

            rotation: 5,

            scale: 0.92

        }, {

            clipPath: "inset(0% 0% 0% 0%)",

            rotation: -3,

            scale: 1,

            duration: 0.55,

            ease: "power4.out",

            overwrite: "auto"

        });

    }

    previewEnabled.addEventListener("change", () => {
        if (!canLoadPreview()) {
            previewRequest++;
            currentPreview = "";
            previewTween?.kill();
            const video = menu.querySelector("#hgPreviewVideo");
            if (video) {
                video.pause();
                video.hidden = true;
                video.onloadeddata = null;
                video.onerror = null;
                video.removeAttribute("src");
                video.load();
            }
            if (previewImage) previewImage.hidden = true;
        } else if (menu.open && !closing) {
            showPreview("graphics");
        }
    });

    // =====================================
    // RESET ANIMATED MENU ELEMENTS
    // =====================================

    function resetMenuElements() {

        gsap.set([...rows, ...secondaryElements], {

            clearProps: "transform,opacity,visibility"

        });

    }


    // =====================================
    // FULLSCREEN MENU OPENING
    // =====================================

    // =====================================
    // FULLSCREEN MENU — PREMIUM OPENING
    // =====================================

    function openMenu() {

        if (

            menu.open ||

            closing ||

            navigating ||

            loaderActive() ||

            lightboxActive()

        ) return;


        clearTimeout(menuFallbackTimer);

        menuTimeline?.kill();


        try {

            gsap.set(menu, {

                opacity: 1,

                visibility: "visible",

                x: 0,

                y: 0,

                scale: 1,

                clipPath: "inset(0% 0% 100% 0%)"

            });


            resetMenuElements();


            // =================================
            // OPEN NATIVE DIALOG
            // =================================

            menu.showModal();

            menu.style.pointerEvents = "auto";

            toggle.setAttribute("aria-expanded", "true");

            navbar.classList.add("is-revealed");

            menu.scrollTop = 0;

            currentPreview = "";


            // =================================
            // INITIAL PROJECT PREVIEW
            // =================================

            try {

                showPreview("graphics");

            } catch (error) {

                console.warn("Menu preview:", error);

            }


            // =================================
            // REDUCED MOTION SUPPORT
            // =================================

            if (reduced) {

                gsap.set(menu, {

                    clipPath: "inset(0% 0% 0% 0%)"

                });

                close.focus({

                    preventScroll: true

                });

                return;

            }


            // =================================
            // PREMIUM OPENING TIMELINE
            // =================================

            menuTimeline = gsap.timeline({

                onComplete() {

                    clearTimeout(menuFallbackTimer);

                    resetMenuElements();

                    if (!menu.contains(document.activeElement)) {

                        close.focus({

                            preventScroll: true

                        });

                    }

                }

            });


            // =================================
            // ACT 01 — RED CURTAIN REVEAL
            // =================================

            menuTimeline.fromTo(menu, {

                clipPath: "inset(0% 0% 100% 0%)"

            }, {

                clipPath: "inset(0% 0% 0% 0%)",

                duration: compactNavigation.matches ? 0.4 : 0.65,

                ease: "power4.inOut"

            }, 0);


            // =================================
            // ACT 02 — CHAPTER TYPOGRAPHY
            // =================================

            menuTimeline.fromTo(rows, {

                yPercent: compactNavigation.matches ? 45 : 115,

                rotation: compactNavigation.matches ? 0 : 4,

                scaleY: compactNavigation.matches ? 1 : 1.25,

                opacity: 0

            }, {

                yPercent: 0,

                rotation: 0,

                scaleY: 1,

                opacity: 1,

                duration: compactNavigation.matches ? 0.45 : 0.85,

                stagger: compactNavigation.matches ? 0.045 : 0.065,

                ease: "expo.out",

                clearProps: "transform,opacity"

            }, 0.22);


            // =================================
            // ACT 03 — EDITORIAL ELEMENTS
            // =================================

            menuTimeline.fromTo(secondaryElements, {

                opacity: 0,

                y: compactNavigation.matches ? 10 : 25

            }, {

                opacity: 1,

                y: 0,

                duration: compactNavigation.matches ? 0.35 : 0.6,

                stagger: 0.045,

                ease: "power3.out",

                clearProps: "transform,opacity"

            }, 0.3);


            // =================================
            // SAFETY FALLBACK
            // =================================

            menuFallbackTimer = setTimeout(() => {

                if (!menu.open || closing) return;

                menuTimeline?.kill();

                gsap.set(menu, {

                    clipPath: "inset(0% 0% 0% 0%)",

                    autoAlpha: 1

                });

                resetMenuElements();

            }, 2500);


        } catch (error) {

            console.error("Hamburger opening error:", error);

            menuTimeline?.kill();

            clearTimeout(menuFallbackTimer);


            if (menu.open) {

                menu.style.clipPath = "none";

                menu.style.opacity = "1";

                menu.style.visibility = "visible";

                resetMenuElements();

            } else {

                toggle.setAttribute("aria-expanded", "false");

            }

        }

    }

    // =====================================
    // FULLSCREEN MENU CLOSING
    // =====================================

    function closeMenu(callback) {

        if (closing) return;

        if (!menu.open) {

            callback?.();

            return;

        }


        closing = true;

        clearTimeout(menuFallbackTimer);

        menuTimeline?.kill();


        let finished = false;


        function finish() {

            if (finished) return;

            finished = true;

            clearTimeout(menuFallbackTimer);


            if (menu.open) {

                menu.close();

            }


            closing = false;

            toggle.setAttribute("aria-expanded", "false");

            resetMenuElements();


            gsap.set(menu, {

                clipPath: "inset(0 0 100% 0)"

            });


            if (callback) {

                callback();

            } else {

                toggle.focus({

                    preventScroll: true

                });

            }

        }


        if (reduced) {

            finish();

            return;

        }


        try {

            menuTimeline = gsap.timeline({

                onComplete: finish

            });


            menuTimeline.to(rows, {

                yPercent: -100,

                opacity: 0,

                duration: 0.35,

                stagger: {

                    each: 0.035,

                    from: "end"

                },

                ease: "power3.in"

            }, 0);


            menuTimeline.to(secondaryElements, {

                opacity: 0,

                y: -15,

                duration: 0.3,

                ease: "power2.in"

            }, 0);


            menuTimeline.to(menu, {

                clipPath: "inset(0 0 100% 0)",

                duration: 0.6,

                ease: "power4.inOut"

            }, 0.1);


            menuFallbackTimer = setTimeout(() => {

                menuTimeline?.kill();

                finish();

            }, 2000);


        } catch (error) {

            console.error("Menu closing error:", error);

            finish();

        }

    }


    // =====================================
    // PREVIEW HOVER INTERACTIONS
    // =====================================

    rows.forEach(row => {

        row.addEventListener("pointerenter", () => {

            if (!menu.open || closing) return;

            showPreview(row.dataset.preview);

        });


        row.addEventListener("focus", () => {

            if (!menu.open || closing) return;

            showPreview(row.dataset.preview);

        });

    });


    // =====================================
    // PREVIEW PARALLAX
    // =====================================

    if (

        preview &&

        !reduced &&

        canLoadPreview()

    ) {

        const movePreviewX = gsap.quickTo(preview, "x", {

            duration: 0.6,

            ease: "power3.out"

        });


        const movePreviewY = gsap.quickTo(preview, "y", {

            duration: 0.6,

            ease: "power3.out"

        });


        menu.addEventListener("pointermove", event => {

            if (!menu.open || closing || !canLoadPreview()) return;


            movePreviewX(

                (event.clientX / innerWidth - 0.5) * 18

            );


            movePreviewY(

                (event.clientY / innerHeight - 0.5) * 18

            );

        });


        menu.addEventListener("pointerleave", () => {

            movePreviewX(0);

            movePreviewY(0);

        });

    }


    // =====================================
    // ACTIVE SECTION DETECTION
    // =====================================

    function updateActiveSection() {

        let active = "home";

        const position = innerHeight * 0.5;


        for (const name of Object.keys(destinations)) {

            const target = getTarget(name);

            if (!target) continue;

            const bounds = target.getBoundingClientRect();


            if (

                bounds.top <= position &&

                bounds.bottom > position

            ) {

                active = name;

            }

        }


        const workSections = [
            "work",
            "uiux",
            "lab",
            "motion"
        ];


        document.querySelectorAll(

            "#hgNavbar [data-nav], " +

            "#hgMenu [data-nav]"

        ).forEach(link => {

            const name = link.dataset.nav;


            const selected =

                name === active ||

                (

                    link.closest("#hgNavbar") &&

                    name === "work" &&

                    workSections.includes(active)

                );


            link.classList.toggle("is-active", selected);


            if (selected) {

                link.setAttribute("aria-current", "location");

            } else {

                link.removeAttribute("aria-current");

            }

        });

    }


    // =====================================
    // ADAPTIVE NAVBAR COLORS
    // =====================================

    function updateNavbarColor() {

        navbar.classList.toggle(

            "is-hidden",

            loaderActive()

        );


        if (menu.open || navigating) return;


        const elements = document.elementsFromPoint(

            innerWidth / 2,

            Math.max(1, navbar.offsetHeight / 2)

        );


        let lightBackground = false;


        for (const element of elements) {

            if (

                navbar.contains(element) ||

                menu.contains(element)

            ) continue;


            const section = element.closest(

                ".museum-hero, " +

                ".anti-portfolio, " +

                ".next-section, " +

                ".ux-journey, " +

                ".digital-lab, " +

                ".creator-reveal, " +

                ".creator-story, " +

                ".creator-os, " +

                ".creator-artboard, " +

                ".portfolio-services, " +

                ".portfolio-contact"

            );


            if (!section) continue;


            lightBackground = section.matches(

                ".next-section, " +

                ".anti-portfolio, " +

                ".creator-artboard, " +

                ".portfolio-contact"

            );

            break;

        }


        navbar.classList.toggle(

            "is-dark",

            lightBackground

        );

    }


    // =====================================
    // RELEASE INLINE SCROLL LOCKS
    // =====================================

    function releaseScrollLocks() {

        const elements = [

            document.documentElement,

            document.body

        ];


        elements.forEach(element => {

            const overflow = element.style.overflow;

            const overflowY = element.style.overflowY;


            if (overflow === "hidden" || overflow === "clip") {

                element.style.removeProperty("overflow");

            }


            if (overflowY === "hidden" || overflowY === "clip") {

                element.style.removeProperty("overflow-y");

            }

        });

    }


    // =====================================
    // FIND CORRECT PINNED SECTION POSITION
    // =====================================

    function getNavigationPosition(target, name) {

        if (name === "home") return 0;


        // Use the actual ScrollTrigger start when possible.

        const triggerIds = {

            home: "museum-transition",

            lab: "digital-lab-cinematic"

        };


        const knownId = triggerIds[name];


        if (knownId) {

            const trigger = ScrollTrigger.getById(knownId);

            if (

                trigger &&

                Number.isFinite(trigger.start)

            ) {

                return Math.max(0, trigger.start + 2);

            }

        }


        const matchedTrigger = ScrollTrigger.getAll().find(st => {

            if (!st.pin) return false;

            return (

                st.trigger === target ||

                st.pin === target

            );

        });


        if (

            matchedTrigger &&

            Number.isFinite(matchedTrigger.start)

        ) {

            return Math.max(

                0,

                matchedTrigger.start + 2

            );

        }


        const destination =

            target.getBoundingClientRect().top +

            window.scrollY;


        return Math.max(0, destination);

    }


    // =====================================
    // SMART NAVIGATION — COMPLETE FIX
    // =====================================

    function jumpTo(name) {

        if (

            navigating ||

            loaderActive() ||

            lightboxActive()

        ) return;


        const target = getTarget(name);


        if (!target) {

            console.warn(

                "Navigation target missing:",

                name

            );

            return;

        }


        // Automatic cinematic has its own controller.
        // Do not interrupt it without a safe cleanup handler.

        if (cinematicActive()) {

            console.warn(

                "Navigation temporarily blocked by cinematic playback."

            );

            return;

        }


        // IMPORTANT:
        // Navigation protection must start BEFORE
        // dispatching the section navigation event.

        navigating = true;

        const previousNavJump = window.portfolioNavJump;

        window.portfolioNavJump = true;

        navbar.classList.add("is-revealed");


        const request = {

            target,

            name,

            handled: false

        };


        try {

            // Ask Digital Lab, gallery and other
            // interactive sections to release control.

            document.dispatchEvent(

                new CustomEvent("portfolio:navigate", {

                    detail: request

                })

            );


        } catch (error) {

            console.error("Section release error:", error);

        }


        // Section has handled navigation internally.

        if (request.handled) {

            window.portfolioNavJump = previousNavJump;

            navigating = false;

            updateActiveSection();

            updateNavbarColor();

            return;

        }


        // Release existing inline document scroll locks.

        releaseScrollLocks();


        // =================================
        // NAVIGATION CURTAIN
        // =================================

        const curtain = document.createElement("div");

        curtain.className = "hg-navigation-curtain";

        curtain.setAttribute("aria-hidden", "true");


        Object.assign(curtain.style, {

            position: "fixed",

            inset: "0",

            zIndex: "100000",

            pointerEvents: "none"

        });


        document.body.appendChild(curtain);


        let finished = false;

        let moved = false;

        let transition;

        let transitionFallback;


        // =================================
        // PERFORM SECTION JUMP
        // =================================

        function move() {

            if (finished || moved) return;

            moved = true;


            try {

                releaseScrollLocks();


                // Cancel existing GSAP window scroll tweens

                gsap.killTweensOf(window, "scrollTo");


                // Recalculate all pinned section positions

                ScrollTrigger.sort();

                ScrollTrigger.refresh();


                const destination =

                    getNavigationPosition(target, name);


                window.scrollTo({

                    top: destination,

                    behavior: "instant"

                });


                ScrollTrigger.update();


            } catch (error) {

                console.error("Navigation error:", error);


                // Native fallback

                try {

                    target.scrollIntoView({

                        behavior: "instant",

                        block: "start"

                    });

                } catch (fallbackError) {

                    console.error(

                        "Navigation fallback error:",

                        fallbackError

                    );

                }

            }

        }


        // =================================
        // FINISH NAVIGATION
        // =================================

        function finish() {

            if (finished) return;


            if (!moved) {

                move();

            }


            finished = true;

            clearTimeout(transitionFallback);

            curtain.remove();


            requestAnimationFrame(() => {

                requestAnimationFrame(() => {

                    window.portfolioNavJump = false;

                    navigating = false;


                    ScrollTrigger.update();

                    updateActiveSection();

                    updateNavbarColor();

                    navbar.classList.add("is-revealed");


                    // Let interested sections know
                    // that global navigation has finished.

                    document.dispatchEvent(

                        new CustomEvent(

                            "portfolio:navigation-complete",

                            {

                                detail: {

                                    name,

                                    target

                                }

                            }

                        )

                    );

                });

            });

        }


        // =================================
        // REDUCED MOTION NAVIGATION
        // =================================

        if (reduced) {

            move();

            finish();

            return;

        }


        // =================================
        // CURTAIN TRANSITION
        // =================================

        try {

            gsap.set(curtain, {

                scaleY: 0,

                transformOrigin: "bottom center"

            });


            transition = gsap.timeline({

                onComplete: finish

            });


            transition.to(curtain, {

                scaleY: 1,

                duration: 0.35,

                ease: "power4.inOut"

            });


            transition.call(move);


            transition.set(curtain, {

                transformOrigin: "top center"

            });


            transition.to(curtain, {

                scaleY: 0,

                duration: 0.5,

                ease: "power4.inOut"

            });


            // Prevent navigation from getting stuck.

            transitionFallback = setTimeout(() => {

                if (finished) return;

                transition?.kill();

                move();

                finish();

            }, 3000);


        } catch (error) {

            console.error(

                "Navigation transition error:",

                error

            );

            transition?.kill();

            move();

            finish();

        }

    }


    // =====================================
    // GLOBAL NAVIGATION LINK HANDLERS
    // =====================================

    document.querySelectorAll(

        "#hgNavbar [data-nav], " +

        "#hgMenu [data-nav]"

    ).forEach(link => {

        link.addEventListener("click", event => {

            if (

                event.ctrlKey ||

                event.metaKey ||

                event.shiftKey ||

                event.altKey

            ) return;


            event.preventDefault();

            event.stopImmediatePropagation();


            if (closing || navigating) return;


            const destination = link.dataset.nav;


            if (!destination) return;


            if (menu.open) {

                closeMenu(() => {

                    jumpTo(destination);

                });

            } else {

                jumpTo(destination);

            }

        }, true);

    });


    // =====================================
    // HAMBURGER CLICK
    // =====================================

    toggle.addEventListener("click", event => {

        event.preventDefault();

        event.stopImmediatePropagation();


        if (menu.open) {

            closeMenu();

        } else {

            openMenu();

        }

    }, true);


    // =====================================
    // CLOSE BUTTON
    // =====================================

    close.addEventListener("click", event => {

        event.preventDefault();

        event.stopImmediatePropagation();

        closeMenu();

    }, true);


    // =====================================
    // ESCAPE KEY
    // =====================================

    menu.addEventListener("cancel", event => {

        event.preventDefault();

        event.stopPropagation();

        closeMenu();

    });


    // Synchronize native dialog state

    menu.addEventListener("close", () => {

        if (menu.open) return;

        closing = false;

        clearTimeout(menuFallbackTimer);

        toggle.setAttribute("aria-expanded", "false");

        // Stop video preview

        previewRequest++;

        currentPreview = "";

        const video = menu.querySelector("#hgPreviewVideo");

        if (!video) return;

        video.pause();

        video.hidden = true;

        video.onloadeddata = null;
        video.onerror = null;

        video.removeAttribute("src");

        video.load();

    });


    // =====================================
    // MENU WHEEL CONTROL
    // =====================================

    window.addEventListener("wheel", event => {

        if (event.ctrlKey) return;


        // Block wheel during navigation transition.

        if (navigating) {

            if (event.cancelable) {

                event.preventDefault();

            }

            return;

        }


        if (!menu.open) return;


        const insideMenu = menu.contains(event.target);

        const canScroll =

            menu.scrollHeight > menu.clientHeight;


        if (!insideMenu || !canScroll) {

            if (event.cancelable) {

                event.preventDefault();

            }

        }


        event.stopImmediatePropagation();

    }, {

        capture: true,

        passive: false

    });


    // =====================================
    // PROTECT MENU KEYBOARD INTERACTIONS
    // =====================================

    window.addEventListener("keydown", event => {

        if (!menu.open) return;


        if (event.key === "Escape") {

            event.preventDefault();

            event.stopImmediatePropagation();

            closeMenu();

        }

    }, true);


    // =====================================
    // OPTIMIZED SCROLL UPDATES
    // =====================================

    function update() {

        if (ticking) return;

        ticking = true;


        requestAnimationFrame(() => {

            try {

                updateActiveSection();

                updateNavbarColor();

            } finally {

                ticking = false;

            }

        });

    }


    window.addEventListener("scroll", update, {

        passive: true

    });


    window.addEventListener("resize", update);

    ScrollTrigger.addEventListener("refresh", update);


    const observer = new MutationObserver(update);


    observer.observe(document.body, {

        subtree: true,

        childList: true,

        attributes: true,

        attributeFilter: ["data-playing"]

    });


    // =====================================
    // FINAL INITIALIZATION
    // =====================================

    update();

}


// =============================================
// AUTO HIDE GLOBAL NAVBAR — IMPROVED
// =============================================

function navbarHoverReveal() {

    const navbar = document.querySelector("#hgNavbar");

    const menu = document.querySelector("#hgMenu");


    if (!navbar) return;


    if (navbar.dataset.hoverInitialized === "true") return;


    navbar.dataset.hoverInitialized = "true";


    // Keep navbar outside animated sections

    if (navbar.parentElement !== document.body) {

        document.body.appendChild(navbar);

    }


    // =====================================
    // CONFIGURATION
    // =====================================

    const desktop = window.matchMedia(

        "(min-width: 1024px) and (hover: hover) and (pointer: fine)"

    );


    const revealZone = 60;

    const hideDelay = 1000;


    let hideTimer = null;

    let pointerY = Infinity;

    let pointerInsideNavbar = false;

    let keyboardMode = false;


    // =====================================
    // HELPER FUNCTIONS
    // =====================================

    function clearHideTimer() {

        if (hideTimer !== null) {

            clearTimeout(hideTimer);

            hideTimer = null;

        }

    }


    function loaderActive() {

        const loader = document.querySelector(".fw-loader");

        if (!loader) return false;

        const css = getComputedStyle(loader);

        return (

            css.display !== "none" &&

            css.visibility !== "hidden" &&

            Number(css.opacity) > 0 &&

            loader.getClientRects().length > 0

        );

    }


    function shouldStayVisible() {

        return (

            !desktop.matches ||

            menu?.open ||

            Boolean(window.portfolioNavJump) ||

            pointerInsideNavbar ||

            pointerY <= revealZone ||

            navbar.matches(":hover") ||

            (

                keyboardMode &&

                navbar.contains(document.activeElement)

            )

        );

    }


    // =====================================
    // SHOW NAVBAR
    // =====================================

    function showNavbar() {

        clearHideTimer();


        if (loaderActive()) return;


        navbar.classList.remove("is-hidden");

        navbar.classList.add("is-revealed");

    }


    // =====================================
    // HIDE NAVBAR
    // =====================================

    function hideNavbar(immediate = false) {

        if (shouldStayVisible()) {

            clearHideTimer();

            return;

        }


        if (immediate) {

            clearHideTimer();

            navbar.classList.remove("is-revealed");

            return;

        }


        if (hideTimer !== null) return;


        hideTimer = setTimeout(() => {

            hideTimer = null;


            if (!shouldStayVisible()) {

                navbar.classList.remove("is-revealed");

            }

        }, hideDelay);

    }


    // =====================================
    // GLOBAL TOP EDGE DETECTION
    // =====================================

    window.addEventListener("pointermove", event => {

        if (!desktop.matches) return;

        if (event.pointerType === "touch") return;


        pointerY = event.clientY;

        keyboardMode = false;


        if (loaderActive()) return;


        if (

            menu?.open ||

            window.portfolioNavJump

        ) {

            showNavbar();

            return;

        }


        // Reveal near top edge

        if (pointerY <= revealZone) {

            showNavbar();

            return;

        }


        const bounds = navbar.getBoundingClientRect();


        const insideNavbar =

            navbar.classList.contains("is-revealed") &&

            event.clientX >= bounds.left &&

            event.clientX <= bounds.right &&

            event.clientY >= bounds.top &&

            event.clientY <= bounds.bottom;


        pointerInsideNavbar = insideNavbar;


        if (insideNavbar) {

            showNavbar();

            return;

        }


        if (pointerY > navbar.offsetHeight + 35) {

            hideNavbar();

        }

    }, {

        capture: true,

        passive: true

    });


    // =====================================
    // NAVBAR HOVER
    // =====================================

    navbar.addEventListener("pointerenter", () => {

        pointerInsideNavbar = true;

        showNavbar();

    });


    navbar.addEventListener("pointerleave", event => {

        pointerInsideNavbar = false;

        pointerY = event.clientY;

        hideNavbar();

    });


    // Keep navbar visible when a control is pressed.

    navbar.addEventListener("pointerdown", () => {

        clearHideTimer();

        showNavbar();

    }, true);


    // =====================================
    // KEYBOARD ACCESSIBILITY
    // =====================================

    window.addEventListener("keydown", event => {

        if (event.key === "Tab") {

            keyboardMode = true;

        }

    }, true);


    window.addEventListener("pointerdown", () => {

        keyboardMode = false;

    }, {

        capture: true,

        passive: true

    });


    navbar.addEventListener("focusin", () => {

        showNavbar();

    });


    navbar.addEventListener("focusout", () => {

        requestAnimationFrame(() => {

            hideNavbar();

        });

    });


    // =====================================
    // GLOBAL NAVIGATION INTEGRATION
    // =====================================

    document.addEventListener("portfolio:navigate", () => {

        showNavbar();

        clearHideTimer();

    });


    document.addEventListener(

        "portfolio:navigation-complete",

        () => {

            showNavbar();

            hideNavbar();

        }

    );


    // =====================================
    // MENU OPEN / CLOSE INTEGRATION
    // =====================================

    if (menu) {

        const observer = new MutationObserver(() => {

            clearHideTimer();

            pointerInsideNavbar = false;


            if (menu.open) {

                showNavbar();

            } else {

                hideNavbar();

            }

        });


        observer.observe(menu, {

            attributes: true,

            attributeFilter: ["open"]

        });


        menu.addEventListener("close", () => {

            pointerInsideNavbar = false;

            hideNavbar();

        });

    }


    // =====================================
    // CURSOR LEAVES BROWSER WINDOW
    // =====================================

    document.documentElement.addEventListener(

        "pointerleave",

        () => {

            pointerY = Infinity;

            pointerInsideNavbar = false;

            hideNavbar();

        }

    );


    window.addEventListener("blur", () => {

        pointerY = Infinity;

        pointerInsideNavbar = false;

        hideNavbar();

    });


    // =====================================
    // RESPONSIVE BEHAVIOR
    // =====================================

    function updateDevice() {

        clearHideTimer();

        pointerInsideNavbar = false;

        pointerY = Infinity;


        if (!desktop.matches) {

            showNavbar();

        } else {

            hideNavbar(true);

        }

    }


    desktop.addEventListener("change", updateDevice);


    // =====================================
    // INITIAL STATE
    // =====================================

    updateDevice();

}