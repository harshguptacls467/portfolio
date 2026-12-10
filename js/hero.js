
// ============================================
// PERFECTLY IMPERFECT — CREATIVE HERO
// ============================================

function perfectHeroAnimation() {

    const root = document.querySelector("#home");
    const hero = root?.querySelector("#perfectHero");

    if (!hero || hero.dataset.initialized) return;

    hero.dataset.initialized = "true";


    // ========================================
    // ELEMENTS
    // ========================================

    const select = selector => hero.querySelector(selector);

    const lines = [...hero.querySelectorAll(".pi-line")];

    const content = select(".pi-content");
    const kicker = select(".pi-kicker");
    const description = select(".pi-description");
    const accent = select(".pi-accent");
    const aside = select(".pi-aside");
    const scroll = select(".pi-scroll");
    const footer = select(".pi-footer");
    const grid = select(".pi-grid");
    const frame = select(".pi-frame");
    const glow = select(".pi-glow");

    const reduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );

    let trigger;
    let entry;


    // ========================================
    // SCROLL BUTTON
    // ========================================

    function goToWork() {

        if (trigger) {

            window.scrollTo({

                top: trigger.end + 2,

                behavior: reduced.matches
                    ? "instant"
                    : "smooth"

            });

        } else {

            root.nextElementSibling?.scrollIntoView({

                behavior: reduced.matches
                    ? "instant"
                    : "smooth"

            });

        }

    }

    scroll?.addEventListener("click", goToWork);


    // ========================================
    // GSAP VALIDATION
    // ========================================

    if (
        typeof gsap === "undefined" ||
        typeof ScrollTrigger === "undefined"
    ) return;

    const mm = gsap.matchMedia();


    // ========================================
    // MAIN HERO ANIMATION
    // ========================================

    // ============================================
    // HERO — REVERSIBLE ANIMATION FIX
    // ============================================

    mm.add(
        "(prefers-reduced-motion: no-preference)",

        () => {

            const supportingText = [
                kicker,
                description,
                aside
            ].filter(Boolean);

            const background = [
                grid,
                frame,
                glow
            ].filter(Boolean);

            const controls = [
                scroll,
                footer
            ].filter(Boolean);


            // ====================================
            // RESET ALL ELEMENTS
            // ====================================

            function resetHero() {

                gsap.set(content, {
                    autoAlpha: 1
                });

                gsap.set(lines, {
                    xPercent: 0,
                    yPercent: 0,
                    rotation: 0,
                    scale: 1,
                    autoAlpha: 1
                });

                gsap.set(
                    [...supportingText, ...controls],
                    {
                        y: 0,
                        autoAlpha: 1
                    }
                );

                gsap.set(background, {
                    scale: 1,
                    autoAlpha: 1
                });

            }

            resetHero();


            // ====================================
            // SCROLL TIMELINE
            // Explicit starting and ending values
            // ====================================

            const tl = gsap.timeline({

                defaults: {
                    ease: "none"
                },

                scrollTrigger: {

                    id: "museum-transition",

                    trigger: root,

                    start: "top top",

                    end: () =>
                        "+=" + window.innerHeight * 0.8,

                    pin: true,

                    pinSpacing: true,

                    scrub: 0.7,

                    anticipatePin: 1,

                    invalidateOnRefresh: false,

                    onLeaveBack() {

                        resetHero();

                    }

                }

            });

            trigger = tl.scrollTrigger;


            // ====================================
            // HEADING EXIT
            // ====================================

            tl.fromTo(lines[0], {

                xPercent: 0,
                scale: 1,
                opacity: 1

            }, {

                xPercent: -35,
                scale: 1.08,
                opacity: 0,
                duration: 1,

                immediateRender: false

            }, 0);


            tl.fromTo(lines[1], {

                xPercent: 0,
                scale: 1,
                opacity: 1

            }, {

                xPercent: 35,
                scale: 1.08,
                opacity: 0,
                duration: 1,

                immediateRender: false

            }, 0);


            // ====================================
            // SUPPORTING TEXT
            // ====================================

            tl.fromTo(supportingText, {

                y: 0,
                autoAlpha: 1

            }, {

                y: -30,
                autoAlpha: 0,
                duration: 0.65,

                immediateRender: false

            }, 0);


            // ====================================
            // BACKGROUND
            // ====================================

            tl.fromTo(background, {

                scale: 1,
                autoAlpha: 1

            }, {

                scale: 1.25,
                autoAlpha: 0,
                duration: 1,

                immediateRender: false

            }, 0);


            // ====================================
            // SCROLL BUTTON AND FOOTER
            // ====================================

            tl.fromTo(controls, {

                y: 0,
                autoAlpha: 1

            }, {

                y: 30,
                autoAlpha: 0,
                duration: 0.65,

                immediateRender: false

            }, 0);


            // ====================================
            // CLEANUP
            // ====================================

            return () => {

                trigger = undefined;

            };

        }
    );


    // ========================================
    // CURSOR REACTIVE EXPERIENCE
    // ========================================

    mm.add(

        "(hover: hover) and " +
        "(pointer: fine) and " +
        "(prefers-reduced-motion: no-preference)",

        () => {

            if (!accent || !aside) return;


            // ====================================
            // CURSOR TRACKING
            // ====================================
            let pointerFrame = 0;
            let pointerX = 0;
            let pointerY = 0;

            function move(e) {

                pointerX = e.clientX;
                pointerY = e.clientY;

                if (pointerFrame) return;

                pointerFrame = requestAnimationFrame(() => {

                    pointerFrame = 0;

                    const rect = hero.getBoundingClientRect();

                    const accentRect =
                        accent.getBoundingClientRect();

                    if (!rect.width || !rect.height) return;

                    const x =
                        (pointerX - rect.left) /
                        rect.width * 100;

                    const y =
                        (pointerY - rect.top) /
                        rect.height * 100;

                    hero.style.setProperty(
                        "--px",
                        `${x}%`
                    );

                    hero.style.setProperty(
                        "--py",
                        `${y}%`
                    );

                    accent.style.setProperty(
                        "--lx",
                        `${pointerX - accentRect.left}px`
                    );

                    accent.style.setProperty(
                        "--ly",
                        `${pointerY - accentRect.top}px`
                    );

                });

            }

            // ====================================
            // CONTROLLED GLITCH
            // ====================================

            function enter() {

                accent.classList.add(
                    "is-distorted"
                );

                aside.textContent =
                    "Oh. You found the glitch.";

            }


            function leave() {

                accent.classList.remove(
                    "is-distorted"
                );

                aside.textContent =
                    "Go ahead. Move your cursor.";

            }


            // ====================================
            // CLICK INTERACTION
            // ====================================

            function click() {

                aside.textContent =
                    "Normal is just a default setting.";

            }


            // ====================================
            // EVENT LISTENERS
            // ====================================

            hero.addEventListener(
                "pointermove",
                move,
                { passive: true }
            );

            accent.addEventListener(
                "pointerenter",
                enter
            );

            accent.addEventListener(
                "pointerleave",
                leave
            );

            accent.addEventListener(
                "click",
                click
            );


            // ====================================
            // CLEANUP
            // ====================================

            return () => {
                cancelAnimationFrame(pointerFrame);

                pointerFrame = 0;

                hero.removeEventListener(
                    "pointermove",
                    move
                );

                accent.removeEventListener(
                    "pointerenter",
                    enter
                );

                accent.removeEventListener(
                    "pointerleave",
                    leave
                );

                accent.removeEventListener(
                    "click",
                    click
                );

                leave();

            };

        }

    );

}
// ========================================
// RESTORE HERO ON REVERSE SCROLL
// ========================================

function restoreHero() {

    if (entry?.isActive()) {
        entry.progress(1);
    }

    gsap.set(content, {
        autoAlpha: 1
    });

    gsap.set(lines, {
        xPercent: 0,
        yPercent: 0,
        rotation: 0,
        scale: 1,
        autoAlpha: 1
    });

    gsap.set([grid, frame, glow], {
        scale: 1,
        autoAlpha: 1
    });

    gsap.set([kicker, description, aside], {
        y: 0,
        autoAlpha: 1
    });

    gsap.set([scroll, footer], {
        y: 0,
        autoAlpha: 1
    });

}