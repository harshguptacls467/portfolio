// ========================================
// 2. HERO SCROLL TRANSITION
// ========================================


// =========================================
// THE CREATIVE MUSEUM — SCROLL EXPERIENCE
// =========================================


function scrollAnimation() {

    const hero = document.querySelector(".museum-hero");

    if (!hero || hero.dataset.museumInitialized) return;

    const circle = hero.querySelector(".red-circle");

    if (!circle) return;

    hero.dataset.museumInitialized = "true";

    const select = gsap.utils.selector(hero);

    const mm = gsap.matchMedia();

    let handoverStarted = false;
    let handoverPending = false;


    // =====================================
    // AUTOMATIC ANTI-PORTFOLIO HANDOVER
    // =====================================

    function startAntiPortfolio() {

        if (
            window.portfolioNavJump ||
            handoverStarted ||
            handoverPending ||
            ScrollTrigger.isRefreshing
        ) return;

        const anti = document.querySelector(
            ".anti-portfolio"
        );

        if (!anti) return;

        if (anti.dataset.playing === "true") return;

        handoverPending = true;

        requestAnimationFrame(() => {

            handoverPending = false;

            // Recheck before starting the cinematic

            if (
                window.portfolioNavJump ||
                handoverStarted ||
                !anti.isConnected ||
                ScrollTrigger.isRefreshing
            ) return;

            if (anti.dataset.playing === "true") return;

            const museumTrigger =
                ScrollTrigger.getById("museum-transition");

            if (
                !museumTrigger ||
                museumTrigger.progress < 0.999
            ) return;

            handoverStarted = true;

            anti.dispatchEvent(
                new CustomEvent("anti:play")
            );

        });

    }


    // =====================================
    // RESPONSIVE MUSEUM ANIMATION
    // =====================================

    mm.add({

        desktop: "(min-width: 769px)",

        mobile: "(max-width: 768px)",

        reduced: "(prefers-reduced-motion: reduce)"

    }, context => {

        const { desktop, reduced } = context.conditions;

        if (reduced) return;


        // =====================================
        // CALCULATE COMPLETE PORTAL COVERAGE
        // =====================================

        function portalScale() {

            const rect = circle.getBoundingClientRect();

            const width = circle.offsetWidth || 1;

            const bounds = hero.getBoundingClientRect();

            const cx = rect.left + rect.width / 2;
            const cy = rect.top + rect.height / 2;

            const dx = Math.max(

                Math.abs(cx - bounds.left),

                Math.abs(bounds.right - cx)

            );

            const dy = Math.max(

                Math.abs(cy - bounds.top),

                Math.abs(bounds.bottom - cy)

            );

            return Math.hypot(dx, dy) * 2 / width * 1.08;

        }


        // =====================================
        // MASTER MUSEUM TIMELINE
        // =====================================

        const tl = gsap.timeline({

            defaults: {

                ease: "none"

            },

            scrollTrigger: {

                id: "museum-transition",

                trigger: hero,

                start: "top top",

                end: () => "+=" + Math.round(

                    window.innerHeight *
                    (desktop ? 1.2 : 0.75)

                ),

                pin: true,

                pinSpacing: true,

                scrub: true,

                anticipatePin: 1,

                invalidateOnRefresh: true,


                // =================================
                // AUTOMATIC CINEMATIC HANDOVER
                // =================================

                onUpdate(self) {

                    if (window.portfolioNavJump) return;

                    if (ScrollTrigger.isRefreshing) return;

                    if (

                        self.progress >= 0.999 &&

                        self.direction === 1 &&

                        !handoverStarted

                    ) {

                        startAntiPortfolio();

                    }

                },


                // Fast scrolling fallback

                onLeave() {

                    if (window.portfolioNavJump) return;

                    if (ScrollTrigger.isRefreshing) return;

                    startAntiPortfolio();

                }

            }

        });


        // =================================
        // 01 / REMOVE SECONDARY ELEMENTS
        //
        // GLOBAL NAVBAR EXCLUDED
        // =================================

        tl.to(select(

            ".museum-eyebrow, " +
            ".museum-handwriting, " +
            ".museum-footer"

        ), {

            autoAlpha: 0,

            y: -15,

            duration: 0.6

        }, 0);


        // =================================
        // 02 / TYPOGRAPHY OPENS
        // =================================

        tl.to(select(".line-one > span"), {

            xPercent: -115,

            duration: 1.15,

            ease: "power2.inOut"

        }, 0.15);


        tl.to(select(".line-two > span"), {

            xPercent: 115,

            duration: 1.15,

            ease: "power2.inOut"

        }, 0.15);


        // =================================
        // 03 / CAMERA TRAVEL
        // =================================

        tl.to(select(".museum-world"), {

            scale: desktop ? 2.4 : 1.5,

            duration: 2.1,

            ease: "power1.inOut"

        }, 0.2);


        // LEFT ARTWORKS

        tl.to(select(".museum-artworks-left"), {

            xPercent: -25,

            duration: 1.8

        }, 0.3);


        // RIGHT ARTWORKS

        tl.to(select(".museum-artworks-right"), {

            xPercent: 25,

            duration: 1.8

        }, 0.3);


        // =================================
        // 04 / RED PORTAL EXPANDS
        // =================================

        tl.to(circle, {

            scale: portalScale,

            duration: 1.65,

            ease: "power2.inOut"

        }, 0.85);


        // Museum environment dissolves

        tl.to(select(".museum-environment"), {

            autoAlpha: 0,

            duration: 0.5

        }, 1.9);


        // =================================
        // 05 / CINEMATIC HANDOVER
        // =================================

        tl.set(select(".museum-transition"), {

            autoAlpha: 1

        }, 2.5);


        // =================================
        // RESPONSIVE CLEANUP
        // =================================

        return () => {

            handoverPending = false;

        };

    });

}

// ========================================
// MUSEUM — LIVING SKILL ARTIFACTS
// ========================================

function museumArtifactsAnimation() {

    const hero = document.querySelector(".museum-hero");

    if (!hero || hero.dataset.artifactsInitialized) return;

    hero.dataset.artifactsInitialized = "true";

    const artifacts = gsap.utils.toArray(
        hero.querySelectorAll(".museum-artifact")
    );

    const mm = gsap.matchMedia();

    mm.add(
        "(prefers-reduced-motion: no-preference)",
        () => {

            const animations = [];


            // =================================
            // SUBTLE FLOATING OBJECTS
            // =================================

            artifacts.forEach((artifact, index) => {

                const animation = gsap.to(artifact, {

                    y: index % 2 === 0 ? -8 : 8,

                    duration: 3 + index * 0.4,

                    repeat: -1,

                    yoyo: true,

                    ease: "sine.inOut",

                    paused: true

                });

                animations.push(animation);

            });


            // =================================
            // FIGMA CURSOR
            // =================================

            const cursor = hero.querySelector(
                ".artifact-cursor"
            );

            if (cursor) {

                const cursorAnimation = gsap.timeline({

                    repeat: -1,

                    repeatDelay: 1,

                    paused: true

                });

                cursorAnimation
                    .to(cursor, {

                        x: -22,

                        y: -25,

                        duration: 1.1,

                        ease: "power2.inOut"

                    })

                    .to(cursor, {

                        scale: 0.8,

                        duration: 0.15,

                        repeat: 1,

                        yoyo: true

                    })

                    .to(cursor, {

                        x: 0,

                        y: 0,

                        duration: 1.2,

                        ease: "power2.inOut"

                    });

                animations.push(cursorAnimation);

            }


            // =================================
            // GSAP EASING GRAPH
            // =================================

            const curve = hero.querySelector(
                ".motion-curve"
            );

            const point = hero.querySelector(
                ".motion-point"
            );

            if (curve && point) {

                const length = curve.getTotalLength();

                const graph = {
                    progress: 0
                };

                function updatePoint() {

                    const position = curve.getPointAtLength(
                        graph.progress * length
                    );

                    point.setAttribute("cx", position.x);
                    point.setAttribute("cy", position.y);

                }

                updatePoint();

                const graphAnimation = gsap.to(graph, {

                    progress: 1,

                    duration: 2.8,

                    repeat: -1,

                    repeatDelay: 0.5,

                    ease: "power2.inOut",

                    paused: true,

                    onUpdate: updatePoint

                });

                animations.push(graphAnimation);

            }


            // =================================
            // PERFORMANCE OPTIMIZATION
            // =================================

            const observer = new IntersectionObserver(
                entries => {

                    entries.forEach(entry => {

                        animations.forEach(animation => {

                            if (entry.isIntersecting) {

                                animation.resume();

                            } else {

                                animation.pause();

                            }

                        });

                    });

                },

                {
                    threshold: 0.1
                }
            );

            observer.observe(hero);


            // CLEANUP

            return () => {

                observer.disconnect();

                animations.forEach(animation => {

                    animation.kill();

                });

            };

        }
    );

}



