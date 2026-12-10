// ========================================
// LANDING ANIMATION — FIXED VERSION
// ========================================

function landingAnimation() {

    const loader = document.querySelector(".fw-loader");
    const hero = document.querySelector(".museum-hero");
    const navbar = document.querySelector("#hgNavbar");

    const mobile = window.matchMedia(
        "(max-width: 767px)"
    ).matches;

    const tablet = window.matchMedia(
        "(min-width: 768px) and (max-width: 1023px)"
    ).matches;

    const lightweight = mobile || tablet;

    const reduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    let completed = false;
    let introTriggered = false;
    let experienceSelected = false;

    let tl;
    let openingTl;
    let experienceTl;
    let experienceExitTl;
    let fallbackTimer;

    const select = gsap.utils.selector(loader || document);
    const heroSelect = gsap.utils.selector(hero || document);


    // ========================================
    // HERO ELEMENTS
    // ========================================

    const heroElements = heroSelect(
        ".museum-environment, " +
        ".museum-portal, " +
        ".museum-eyebrow, " +
        ".museum-title-frame, " +
        ".museum-handwriting, " +
        ".museum-footer"
    );


    // ========================================
    // GLOBAL NAVBAR INITIAL STATE
    // ========================================

    if (navbar) {
        navbar.classList.add("is-hidden");
    }


    // ========================================
    // FINISH LANDING
    // ========================================

    function finishLanding(mode = "immersive") {

        if (completed) return;

        completed = true;

        const quickMode = mode === "work";

        window.portfolioExperience = quickMode
            ? "quick"
            : "immersive";

        clearTimeout(fallbackTimer);

        window.removeEventListener("keydown", handleSkip);


        // Stop all running intro animations

        experienceTl?.kill();
        experienceExitTl?.kill();
        openingTl?.kill();
        tl?.kill();


        // Quick portfolio mode

        if (quickMode) {

            window.portfolioNavJump = true;

            document.querySelector(
                ".anti-portfolio"
            )?.remove();

        }


        // Stop landing music

        try {

            if (typeof stopLandingMusic === "function") {

                stopLandingMusic(true);

            }

        } catch (error) {

            console.warn("Landing audio cleanup:", error);

        }


        // Restore hero elements

        try {

            if (heroElements.length) {

                gsap.set(heroElements, {
                    autoAlpha: 1,
                    y: 0
                });

            }


            const headline = heroSelect(".headline-line span");

            if (headline.length) {

                gsap.set(headline, {
                    y: 0,
                    yPercent: 0,
                    autoAlpha: 1
                });

            }


            const redCircle = heroSelect(".red-circle");

            if (redCircle.length) {

                gsap.set(redCircle, {
                    scale: 1,
                    autoAlpha: 1
                });

            }

        } catch (error) {

            console.error("Hero restoration error:", error);

        } finally {

            if (loader) {

                loader.style.pointerEvents = "none";

                loader.remove();

            }


            // Restore document scrolling

            document.documentElement.style.removeProperty(
                "overflow"
            );

            document.documentElement.style.removeProperty(
                "overflow-y"
            );

            document.body.style.removeProperty(
                "overflow"
            );

            document.body.style.removeProperty(
                "overflow-y"
            );

        }


        // Initialize the actual portfolio

        requestAnimationFrame(() => {

            requestAnimationFrame(() => {

                try {

                    initializeScroll();

                    if (quickMode) {
                        window.portfolioNavJump = true;
                    }

                    ScrollTrigger.sort();

                    ScrollTrigger.refresh();


                    // Direct to selected work

                    if (quickMode) {

                        const workSection =

                            document.querySelector(".work-track") ||

                            document.querySelector("#work") ||

                            document.querySelector(".next-section");


                        if (workSection) {

                            const destination =

                                workSection.getBoundingClientRect().top +

                                window.scrollY;


                            window.scrollTo({

                                top: Math.max(0, destination),

                                behavior: "instant"

                            });

                            ScrollTrigger.update();

                        } else {

                            console.warn(
                                "Quick mode: Selected Work section missing"
                            );

                        }

                    }

                } catch (error) {

                    console.error(
                        "Portfolio initialization error:",
                        error
                    );

                } finally {

                    if (navbar) {

                        navbar.classList.remove("is-hidden");

                        gsap.set(navbar, {

                            clearProps:
                                "opacity,visibility,transform"

                        });

                    }


                    if (quickMode) {

                        requestAnimationFrame(() => {

                            requestAnimationFrame(() => {

                                window.portfolioNavJump = false;

                                ScrollTrigger.update();

                            });

                        });

                    }

                }

            });

        });

    }


    // ========================================
    // SKIP HANDLER
    // ========================================

    function handleSkip(event) {

        if (event.key !== "Escape") return;

        event.preventDefault();

        const mode = window.portfolioExperience === "quick"
            ? "work"
            : "immersive";

        finishLanding(mode);

    }


    // ========================================
    // REDUCED MOTION FALLBACK
    // ========================================

    if (!loader || reduced) {

        finishLanding();

        return;

    }


    // ========================================
    // GET INTRO ELEMENTS
    // ========================================

    const fake = select(".fw-fake");

    const creator = select(".fw-creator");

    const comment = select(".fw-comment");

    const rejected = select(".fw-rejected");

    const cursor = select(".fw-cursor");

    const scribbles = select(".fw-scribble path");

    const scribbleContainer = select(".fw-scribble");

    const explosion = select(".fw-explosion");

    const layers = select(".fw-layer");

    const explosionTitle = select(".fw-explosion-title");

    const observer = select(".fw-observer");

    const pupil = select(".fw-eye-pupil");

    const observerEye = select(".fw-eye");

    const observerHeadings = select(".fw-observer-text h2");

    const observerParagraph = select(".fw-observer p");

    const impact = select(".fw-impact");

    const words = select(".fw-impact-word");

    const curtain = select(".fw-curtain");

    const curtainLeft = select(".fw-curtain-left");

    const curtainRight = select(".fw-curtain-right");

    const finalNote = select(".fw-final-note");


    const actionButtons = loader.querySelectorAll(
        "[data-fw-action]"
    );

    const skipButton = loader.querySelector(".fw-skip");


    // ========================================
    // ESSENTIAL ELEMENTS CHECK
    // ========================================

    if (

        !fake.length ||

        !curtain.length ||

        !curtainLeft.length ||

        !curtainRight.length

    ) {

        console.warn("Missing landing elements");

        finishLanding();

        return;

    }


    // ========================================
    // LOCK SCROLL
    // ========================================

    document.documentElement.style.overflow = "hidden";

    document.body.style.overflow = "hidden";


    // ========================================
    // INITIAL HERO STATES
    // ========================================

    if (heroElements.length) {

        gsap.set(heroElements, {

            autoAlpha: 0,

            y: 35

        });

    }


    const heroHeadline = heroSelect(".headline-line > span");

    if (heroHeadline.length) {

        gsap.set(heroHeadline, {

            yPercent: 0,

            y: 0,

            autoAlpha: 1

        });

    }


    const heroRedCircle = heroSelect(".red-circle");

    if (heroRedCircle.length) {

        gsap.set(heroRedCircle, {
            scale: 0
        });

    }


    // ========================================
    // FIX INITIAL RED SCRIBBLE DOTS
    // ========================================

    if (scribbleContainer.length) {

        gsap.set(scribbleContainer, {
            autoAlpha: 0
        });

    }


    scribbles.forEach(path => {

        const length = path.getTotalLength();

        gsap.set(path, {

            strokeDasharray: length,

            strokeDashoffset: length,

            autoAlpha: 0

        });

    });


    // ========================================
    // RESET ALL INTRO STATES
    // ========================================

    gsap.set(fake, {

        autoAlpha: 1,

        scale: 1,

        xPercent: 0,

        rotation: 0

    });


    if (creator.length) {

        gsap.set(creator, {

            xPercent: 115,

            autoAlpha: 0

        });

    }


    gsap.set(comment, {

        scale: 0.4,

        autoAlpha: 0

    });


    gsap.set(rejected, {

        scale: 2.5,

        autoAlpha: 0

    });


    gsap.set(cursor, {

        x: 100,

        y: -100,

        autoAlpha: 0

    });


    // Hide all upcoming scenes immediately

    gsap.set([

        ...explosion,

        ...observer,

        ...impact,

        ...curtain,

        ...finalNote

    ], {

        autoAlpha: 0

    });


    // ========================================
    // FIXED — INITIAL EXPLODED LAYER STATES
    // ========================================

    gsap.set(layers, {

        xPercent: -50,

        yPercent: -50,

        x: 0,

        y: 0,

        z: -400,

        rotationY: -35,

        rotationZ: -8,

        scale: 0.7,

        autoAlpha: 0

    });


    gsap.set(explosionTitle, {

        autoAlpha: 0,

        y: -25

    });


    // ========================================
    // OBSERVER INITIAL STATES
    // ========================================

    gsap.set(observerEye, {

        scale: 0.3,

        autoAlpha: 0

    });


    gsap.set(observerHeadings, {

        y: 65,

        autoAlpha: 0

    });


    gsap.set(observerParagraph, {

        y: 15,

        autoAlpha: 0

    });


    // ========================================
    // CURTAIN INITIAL STATES
    // ========================================

    gsap.set(curtainLeft, {

        xPercent: -101

    });


    gsap.set(curtainRight, {

        xPercent: 101

    });


    gsap.set(finalNote, {

        autoAlpha: 0,

        y: 25

    });


    gsap.set(words, {

        autoAlpha: 0,

        x: 0,

        y: 0,

        xPercent: 0,

        yPercent: 0,

        scale: 1

    });


    // ========================================
    // DISABLE FAKE BUTTONS INITIALLY
    // ========================================

    actionButtons.forEach(button => {

        button.disabled = true;

    });


    // ========================================
    // SKIP INTRO
    // ========================================

    skipButton?.addEventListener("click", event => {

        event.preventDefault();

        finishLanding("immersive");

    }, {

        once: true

    });


    window.addEventListener("keydown", handleSkip);


    // ========================================
    // VISITOR REACTIONS
    // ========================================

    const reactions = {

        home: "This isn't home. Not yet.",

        work: "You call this a portfolio?",

        about: "That's not really me.",

        view: "Who approved this?"

    };


    // ========================================
    // START CINEMATIC EXPERIENCE
    // ========================================

    function beginInterruption(action = "view") {

        if (

            introTriggered ||

            completed ||

            !experienceSelected

        ) return;


        introTriggered = true;

        openingTl?.progress(1);

        openingTl?.kill();


        const commentElement =
            loader.querySelector(".fw-comment");


        if (commentElement) {

            commentElement.textContent =

                reactions[action] || reactions.view;

        }


        actionButtons.forEach(button => {

            button.disabled = true;

        });


        // Ensure second scene cannot flash early

        gsap.set([

            ...explosion,

            ...layers,

            ...explosionTitle

        ], {

            autoAlpha: 0

        });


        // Start cinematic music

        try {

            if (typeof playLandingMusic === "function") {

                playLandingMusic();

            }

        } catch (error) {

            console.warn("Intro music:", error);

        }


        // Play master animation

        try {

            tl.play(0);

            clearTimeout(fallbackTimer);

            fallbackTimer = setTimeout(

                () => finishLanding("immersive"),

                (

                    tl.totalDuration() /

                    tl.timeScale() + 3

                ) * 1000

            );

        } catch (error) {

            console.error("Landing playback error:", error);

            finishLanding("immersive");

        }

    }


    actionButtons.forEach(button => {

        button.addEventListener("click", () => {

            beginInterruption(button.dataset.fwAction);

        });

    });


    // ========================================
    // MASTER CINEMATIC TIMELINE
    // ========================================

    tl = gsap.timeline({

        paused: true,

        defaults: {

            immediateRender: false

        },

        onComplete: () => {

            requestAnimationFrame(() => {

                finishLanding("immersive");

            });

        }

    });


    // ========================================
    // ACT 01 — CURSOR INTERRUPTION
    // ========================================

    tl.to(cursor, {

        autoAlpha: 1,

        x: 0,

        y: 0,

        duration: 0.4,

        ease: "power3.out"

    });


    tl.to(cursor, {

        left: "15%",

        top: "48%",

        duration: 0.45,

        ease: "power2.inOut"

    });


    // Reveal scribble only when drawing begins

    tl.set(scribbleContainer, {

        autoAlpha: 1

    });


    tl.set(scribbles, {

        autoAlpha: 1

    });


    tl.to(scribbles, {

        strokeDashoffset: 0,

        duration: 0.6,

        ease: "power2.inOut"

    });


    tl.to(cursor, {

        left: "75%",

        top: "65%",

        duration: 0.6,

        ease: "power2.inOut"

    }, "<");


    // ========================================
    // ACT 02 — CREATOR TAKES OVER
    // ========================================

    if (creator.length) {

        tl.to(creator, {

            autoAlpha: 1,

            xPercent: 0,

            duration: 0.85,

            ease: "power4.out"

        }, "-=0.15");

    } else {

        tl.to({}, {

            duration: 0.85

        }, "-=0.15");

    }


    tl.to(comment, {

        autoAlpha: 1,

        scale: 1,

        duration: 0.55,

        ease: "back.out(1.5)"

    }, "-=0.45");


    tl.to({}, {

        duration: 0.55

    });


    tl.to(rejected, {

        autoAlpha: 1,

        scale: 1,

        duration: 0.35,

        ease: "power4.out"

    });


    tl.to(cursor, {

        x: -300,

        y: -200,

        autoAlpha: 0,

        duration: 0.45,

        ease: "power3.in"

    }, "<");


    tl.to({}, {

        duration: 0.3

    });


    // ========================================
    // ACT 03 — INTERFACE DECONSTRUCTION
    // ========================================

    tl.addLabel("deconstruct");


    tl.to(fake, {

        scale: 0.65,

        rotation: -12,

        xPercent: -120,

        duration: 1,

        ease: "power4.inOut"

    }, "deconstruct");


    tl.to([...comment, ...rejected], {

        autoAlpha: 0,

        scale: 0.7,

        duration: 0.35

    }, "deconstruct");


    if (creator.length) {

        tl.to(creator, {

            xPercent: -20,

            autoAlpha: 0,

            duration: 0.75

        }, "deconstruct+=0.2");

    } else {

        tl.to({}, {

            duration: 0.75

        }, "deconstruct+=0.2");

    }


    tl.to(scribbleContainer, {

        autoAlpha: 0,

        duration: 0.3

    }, "deconstruct");


    // ========================================
    // PREPARE SECOND SCENE BEFORE REVEAL
    // ========================================

    tl.set(layers, {

        autoAlpha: 0

    }, "deconstruct+=0.64");


    tl.set(explosionTitle, {

        autoAlpha: 0

    }, "deconstruct+=0.64");


    tl.set(explosion, {

        autoAlpha: 1

    }, "deconstruct+=0.65");


    // ========================================
    // ACT 04 — 3D EXPLODED LAYERS
    // SINGLE ANIMATION — NO DUPLICATES
    // ========================================

    tl.to(layers, {

        x: index => {

            const spacing =

                window.innerWidth *
                (mobile ? 0.095 : tablet ? 0.12 : 0.16);

            return (index - 1.5) * spacing;

        },

        y: index => {

            return (1.5 - index) *
                (mobile ? 22 : tablet ? 35 : 45);

        },

        z: index => index * (lightweight ? 20 : 65),

        rotationY: lightweight ? -12 : -25,

        rotationZ: lightweight ? -5 : -8,

        scale: mobile ? 0.8 : tablet ? 0.9 : 1,

        autoAlpha: 1,

        stagger: {

            each: 0.1,

            from: "start"

        },

        duration: lightweight ? 0.8 : 1.1,

        ease: "power4.out"

    }, "deconstruct+=0.7");


    // Explosion title — only one animation

    tl.to(explosionTitle, {

        autoAlpha: 1,

        y: 0,

        duration: 0.5,

        ease: "power3.out"

    }, "deconstruct+=0.8");


    // Single hold

    tl.to({}, {

        duration: 0.65

    });


    // ========================================
    // ACT 05 — FOURTH WALL BREAK
    // ========================================

    tl.addLabel("observer");


    // Exit all exploded cards

    tl.to(layers, {

        z: lightweight ? 100 : 700,

        scale: lightweight ? 1.15 : 1.6,

        autoAlpha: 0,

        rotationY: 0,

        duration: lightweight ? 0.4 : 0.65,

        stagger: 0.05,

        ease: "power3.in"

    }, "observer");


    // Fade explosion title with cards

    tl.to(explosionTitle, {

        autoAlpha: 0,

        y: -15,

        duration: 0.35,

        ease: "power2.in"

    }, "observer");


    // Show observer scene

    tl.set(observer, {

        autoAlpha: 1

    }, "observer+=0.55");


    // Hide previous scene completely

    tl.set(explosion, {

        autoAlpha: 0

    }, "observer+=0.81");


    tl.to(observerEye, {

        scale: 1,

        autoAlpha: 1,

        duration: 0.55,

        ease: "back.out(1.4)"

    }, "observer+=0.55");


    // Eye movement

    tl.to(pupil, {

        x: 12,

        duration: 0.35,

        ease: "power2.inOut"

    }, "observer+=0.85");


    tl.to(pupil, {

        x: -12,

        duration: 0.45,

        ease: "power2.inOut"

    });


    tl.to(pupil, {

        x: 0,

        duration: 0.3,

        ease: "power2.out"

    });


    // Observer typography

    tl.to(observerHeadings, {

        y: 0,

        autoAlpha: 1,

        stagger: 0.12,

        duration: 0.65,

        ease: "power4.out"

    }, "observer+=0.75");


    tl.to(observerParagraph, {

        autoAlpha: 1,

        y: 0,

        duration: 0.45,

        ease: "power3.out"

    });


    tl.to({}, {

        duration: 0.9

    });


    // ========================================
    // ACT 06 — TYPOGRAPHIC IMPACT
    // ========================================

    const impactDesign = select(".impact-design");

    const impactBuild = select(".impact-build");

    const impactBeyond = select(".impact-beyond");

    const impactRed = select(".fw-impact-red");

    const impactRing = select(".fw-impact-ring");

    const impactLine = select(".fw-impact-line");

    const impactGrid = select(".fw-impact-grid");

    const impactLabels = select(
        ".fw-impact-top, .fw-impact-bottom"
    );

    const impactStar = select(".fw-impact-star");

    const designText = select(".impact-design span");

    const buildText = select(".impact-build span");

    const beyondText = select(".impact-beyond span");


    // ========================================
    // IMPACT INITIAL STATES
    // ========================================

    gsap.set([

        ...impactDesign,

        ...impactBuild,

        ...impactBeyond

    ], {

        autoAlpha: 0

    });


    gsap.set(impactRed, {

        scaleX: 0,

        transformOrigin: "left center"

    });


    gsap.set(impactLine, {

        scaleX: 0,

        opacity: 1

    });


    gsap.set(impactRing, {

        xPercent: -50,

        yPercent: -50,

        scale: 0,

        opacity: 0

    });


    gsap.set(impactLabels, {

        opacity: 0,

        y: 10

    });


    gsap.set(impactGrid, {

        opacity: 0

    });


    // Prepare typography before scene begins

    gsap.set(designText, {

        clipPath: "inset(50% 0 50% 0)",

        scale: 1.2,

        skewY: 7,

        filter: "blur(8px)"

    });


    gsap.set(buildText, {

        xPercent: -35,

        clipPath: "inset(0 100% 0 0)",

        skewX: -12,

        scale: 1.2

    });


    gsap.set(beyondText, {

        scale: 0.25,

        autoAlpha: 0,

        filter: "blur(15px)",

        letterSpacing: "0.12em"

    });


    // ========================================
    // DESIGN
    // ========================================

    tl.addLabel("impactStart");


    tl.set(impact, {

        autoAlpha: 1

    }, "impactStart");


    tl.set(observer, {

        autoAlpha: 0

    }, "impactStart");


    tl.to(impactGrid, {

        opacity: 1,

        duration: 0.6

    }, "impactStart");


    tl.to(impactLine, {

        scaleX: 1,

        duration: 0.65,

        ease: "power4.inOut"

    }, "impactStart");


    tl.to(impactLabels, {

        opacity: 1,

        y: 0,

        duration: 0.5,

        stagger: 0.08

    }, "impactStart+=0.15");


    tl.set(impactDesign, {

        autoAlpha: 1

    }, "impactStart+=0.25");


    tl.to(designText, {

        clipPath: "inset(0% 0 0% 0)",

        scale: 1,

        skewY: 0,

        filter: "blur(0px)",

        duration: 0.85,

        ease: "expo.out"

    }, "impactStart+=0.25");


    tl.to(designText, {

        scale: 1.045,

        duration: 0.6,

        ease: "none"

    });


    tl.to(designText, {

        clipPath: "inset(49.8% 0 49.8% 0)",

        scaleX: 1.5,

        duration: 0.45,

        ease: "expo.in"

    });


    tl.set(impactDesign, {

        autoAlpha: 0

    });


    // ========================================
    // BUILD
    // ========================================

    tl.addLabel("impactBuild");


    tl.to(impactRed, {

        scaleX: 1,

        duration: 0.7,

        ease: "power4.inOut"

    }, "impactBuild");


    tl.to(impactLine, {

        opacity: 0,

        duration: 0.2

    }, "impactBuild");


    tl.set(impactBuild, {

        autoAlpha: 1

    }, "impactBuild+=0.2");


    tl.to(buildText, {

        xPercent: 0,

        clipPath: "inset(0 0% 0 0)",

        skewX: 0,

        scale: 1,

        duration: 0.85,

        ease: "expo.out"

    }, "impactBuild+=0.2");


    tl.to(impactStar, {

        rotation: 180,

        duration: 1,

        ease: "power3.inOut"

    }, "impactBuild");


    tl.to({}, {

        duration: 0.6

    });


    tl.addLabel("buildExit");


    tl.to(buildText, {

        xPercent: 70,

        skewX: 15,

        clipPath: "inset(0 0 0 100%)",

        duration: 0.65,

        ease: "power4.inOut"

    }, "buildExit");


    tl.to(impactRed, {

        scaleX: 0,

        transformOrigin: "right center",

        duration: 0.7,

        ease: "power4.inOut"

    }, "buildExit");


    tl.set(impactBuild, {

        autoAlpha: 0

    });


    // ========================================
    // BEYOND
    // ========================================

    tl.addLabel("impactBeyond");


    tl.set(impactBeyond, {

        autoAlpha: 1

    }, "impactBeyond");


    tl.to(impactRing, {

        scale: 1.5,

        opacity: 1,

        duration: 1.1,

        ease: "expo.out"

    }, "impactBeyond");


    tl.to(beyondText, {

        scale: 1,

        autoAlpha: 1,

        filter: "blur(0px)",

        letterSpacing: "-0.035em",

        duration: 1,

        ease: "expo.out"

    }, "impactBeyond+=0.1");


    tl.to(beyondText, {

        scale: 1.04,

        duration: 0.7,

        ease: "none"

    });


    // ========================================
    // FINAL CAMERA ZOOM
    // ========================================

    tl.addLabel("impactExit");


    tl.to(beyondText, {

        scale: 6,

        autoAlpha: 0,

        filter: "blur(10px)",

        duration: 0.85,

        ease: "expo.in"

    }, "impactExit");


    tl.to(impactRing, {

        scale: 6,

        opacity: 0,

        duration: 0.85,

        ease: "expo.in"

    }, "impactExit");


    tl.to(impactLabels, {

        opacity: 0,

        y: -15,

        duration: 0.35

    }, "impactExit");


    tl.to(impactGrid, {

        opacity: 0,

        duration: 0.6

    }, "impactExit");


    tl.set(impactBeyond, {

        autoAlpha: 0

    });


    // ========================================
    // ACT 07 — CREATIVE MISFIT CURTAIN
    // ========================================

    tl.addLabel("curtainEnter");


    tl.set(curtain, {

        autoAlpha: 1

    }, "curtainEnter");


    tl.to(curtainLeft, {

        xPercent: 0,

        duration: 0.65,

        ease: "power4.inOut"

    }, "curtainEnter");


    tl.to(curtainRight, {

        xPercent: 0,

        duration: 0.65,

        ease: "power4.inOut"

    }, "curtainEnter");


    tl.to(finalNote, {

        autoAlpha: 1,

        y: 0,

        duration: 0.55,

        ease: "power3.out"

    });


    tl.to({}, {

        duration: 0.5

    });


    // ========================================
    // REMOVE ALL PREVIOUS SCENES
    // ========================================

    tl.set([

        ...fake,

        ...explosion,

        ...explosionTitle,

        ...layers,

        ...observer,

        ...impact,

        ...creator,

        ...comment,

        ...rejected,

        ...cursor,

        ...scribbleContainer

    ], {

        autoAlpha: 0

    });


    tl.set(loader, {

        backgroundColor: "transparent"

    });


    // ========================================
    // ACT 08 — ACTUAL HERO REVEAL
    // ========================================

    tl.addLabel("heroReveal");


    tl.call(() => {

        try {

            if (typeof stopLandingMusic === "function") {

                stopLandingMusic();

            }

        } catch (error) {

            console.warn("Music fade out:", error);

        }

    }, null, "heroReveal");


    // Remove handwritten note

    tl.to(finalNote, {

        autoAlpha: 0,

        duration: 0.3

    }, "heroReveal");


    // Open both curtains

    tl.to(curtainLeft, {

        xPercent: -101,

        duration: 1.2,

        ease: "power4.inOut"

    }, "heroReveal");


    tl.to(curtainRight, {

        xPercent: 101,

        duration: 1.2,

        ease: "power4.inOut"

    }, "heroReveal");


    // ========================================
    // ORIGINAL MUSEUM HERO SUPPORT
    // ========================================

    const museumEnvironment =
        heroSelect(".museum-environment");

    const museumPortal =
        heroSelect(".museum-portal");

    const museumTitle =
        heroSelect(".museum-title-frame");

    const museumHandwriting =
        heroSelect(".museum-handwriting");

    const museumDetails =
        heroSelect(".museum-eyebrow, .museum-footer");


    if (museumEnvironment.length) {

        tl.to(museumEnvironment, {

            autoAlpha: 1,

            y: 0,

            duration: 1.4,

            ease: "power3.out"

        }, "heroReveal+=0.15");

    }


    if (museumPortal.length) {

        tl.to(museumPortal, {

            autoAlpha: 1,

            y: 0,

            duration: 1.1,

            ease: "power3.out"

        }, "heroReveal+=0.15");

    }


    if (heroRedCircle.length) {

        tl.to(heroRedCircle, {

            scale: 1,

            autoAlpha: 1,

            duration: 1.2,

            ease: "power4.out"

        }, "heroReveal+=0.15");

    }


    if (museumTitle.length) {

        tl.to(museumTitle, {

            autoAlpha: 1,

            y: 0,

            duration: 0.5,

            ease: "power3.out"

        }, "heroReveal+=0.25");

    }


    if (heroHeadline.length) {

        tl.to(heroHeadline, {

            yPercent: 0,

            y: 0,

            autoAlpha: 1,

            duration: 1.1,

            stagger: 0.12,

            ease: "power4.out"

        }, "heroReveal+=0.3");

    }


    if (museumHandwriting.length) {

        tl.to(museumHandwriting, {

            autoAlpha: 1,

            y: 0,

            duration: 0.9,

            ease: "power3.out"

        }, "heroReveal+=0.65");

    }


    if (museumDetails.length) {

        tl.to(museumDetails, {

            autoAlpha: 1,

            y: 0,

            duration: 0.7,

            stagger: 0.1,

            ease: "power3.out"

        }, "heroReveal+=0.65");

    }


    // ========================================
    // HIDE SKIP BUTTON
    // ========================================

    if (skipButton) {

        tl.to(skipButton, {

            autoAlpha: 0,

            duration: 0.3

        }, "heroReveal");

    }


    // Hide curtain after complete reveal

    tl.set(curtain, {

        autoAlpha: 0

    });


    // ========================================
    // ANIMATION SPEED
    // ========================================

    tl.timeScale(

        mobile ? 1.65 :

            tablet ? 1.25 :

                1

    );


    // ========================================
    // FAKE PORTFOLIO OPENING
    // ========================================

    const fakeNav = select(".fw-fake-nav");

    const fakeTitle = select(".fw-fake-title");

    const fakeDetails = select(

        ".fw-fake-eyebrow, " +

        ".fw-fake-content p, " +

        ".fw-fake-btn, " +

        ".fw-fake-footer"

    );


    // Prepare opening elements before selector exits

    gsap.set(fakeNav, {

        opacity: 0,

        y: -15

    });


    gsap.set(fakeTitle, {

        opacity: 0,

        y: 35

    });


    gsap.set(fakeDetails, {

        opacity: 0,

        y: 15

    });


    openingTl = gsap.timeline({

        paused: true,

        defaults: {

            immediateRender: false

        },

        onComplete: () => {

            if (completed || introTriggered) return;


            actionButtons.forEach(button => {

                button.disabled = false;

            });


            if (skipButton) {

                skipButton.disabled = false;

                gsap.set(skipButton, {

                    autoAlpha: 1

                });

            }


            if (!actionButtons.length) {

                beginInterruption("view");

            }

        }

    });


    // Fake navbar entrance

    openingTl.to(fakeNav, {

        opacity: 1,

        y: 0,

        duration: 0.5,

        ease: "power3.out"

    });


    // Fake heading entrance

    openingTl.to(fakeTitle, {

        opacity: 1,

        y: 0,

        duration: 0.8,

        ease: "power3.out"

    }, "-=0.25");


    // Supporting content

    openingTl.to(fakeDetails, {

        opacity: 1,

        y: 0,

        duration: 0.5,

        stagger: 0.08,

        ease: "power3.out"

    }, "-=0.3");


    // ========================================
    // EXPERIENCE SELECTOR
    // ========================================

    const experienceSelector = document.createElement("div");

    experienceSelector.className = "experience-selector";

    experienceSelector.setAttribute(

        "role",

        "dialog"

    );

    experienceSelector.setAttribute(

        "aria-label",

        "Choose your portfolio experience"

    );


    experienceSelector.innerHTML = `

        <div class="experience-top">

            <div class="experience-logo">
                H<span>•</span>G
            </div>

            <span>
                INDEPENDENT CREATIVE PORTFOLIO
            </span>

            <span>01 / 02</span>

        </div>


        <div class="experience-main">

            <p class="experience-eyebrow">
                BEFORE WE BEGIN —
            </p>

            <h1>
                NOT EVERYONE<br>
                TAKES THE SAME<br>
                <span>ROUTE.</span>
            </h1>


            <div class="experience-options">


                <button
                    type="button"
                    class="experience-option experience-immersive"
                    data-experience="immersive">

                    <div class="experience-option-top">

                        <span>01 / IMMERSIVE</span>

                        <span>↗</span>

                    </div>

                    <h2>
                        EXPERIENCE<br>
                        THE CHAOS.
                    </h2>

                    <p>
                        A cinematic journey through
                        design, code and creativity.
                    </p>

                </button>


                <button
                    type="button"
                    class="experience-option experience-direct"
                    data-experience="work">

                    <div class="experience-option-top">

                        <span>02 / DIRECT</span>

                        <span>↗</span>

                    </div>

                    <h2>
                        STRAIGHT<br>
                        TO WORK.
                    </h2>

                    <p>
                        Less storytelling.
                        More projects. No detours.
                    </p>

                </button>

            </div>

        </div>


        <div class="experience-footer">

            <span>
                DESIGN. BUILD. BEYOND.
            </span>

            <span>
                DIFFERENT ROUTES. SAME CREATIVE MIND.
            </span>

        </div>

    `;


    loader.appendChild(experienceSelector);


    // ========================================
    // EXPERIENCE SELECTOR ELEMENTS
    // ========================================

    const experienceTitle =

        experienceSelector.querySelector("h1");


    const experienceOptions =

        experienceSelector.querySelectorAll(

            ".experience-option"

        );


    const experienceDetails =

        experienceSelector.querySelectorAll(

            ".experience-top, " +

            ".experience-eyebrow, " +

            ".experience-footer"

        );


    // ========================================
    // DISABLE UNDERLYING INTERACTIONS
    // ========================================

    const previousInert = fake.map(
        element => element.inert
    );

    const previousHeroInert = hero?.inert ?? false;


    fake.forEach(element => {

        element.inert = true;

    });


    if (hero) {

        hero.inert = true;

    }


    // Restore hero interactivity when loader is removed

    const loaderObserver = new MutationObserver(() => {

        if (!loader.isConnected) {

            if (hero) {

                hero.inert = previousHeroInert;

            }

            loaderObserver.disconnect();

        }

    });


    loaderObserver.observe(document.body, {

        childList: true,

        subtree: true

    });


    // Hide skip button while selecting mode

    if (skipButton) {

        skipButton.disabled = true;

        gsap.set(skipButton, {

            autoAlpha: 0

        });

    }


    // ========================================
    // SELECTOR INITIAL STATES
    // ========================================

    gsap.set(experienceDetails, {

        opacity: 0,

        y: 15

    });


    gsap.set(experienceTitle, {

        y: 80,

        opacity: 0,

        clipPath: "inset(100% 0 0 0)"

    });


    gsap.set(experienceOptions, {

        y: 60,

        opacity: 0

    });


    // ========================================
    // SELECTOR ENTRANCE ANIMATION
    // ========================================

    experienceTl = gsap.timeline();


    experienceTl.to(experienceDetails, {

        opacity: 1,

        y: 0,

        duration: 0.6,

        stagger: 0.08,

        ease: "power3.out"

    }, 0);


    experienceTl.to(experienceTitle, {

        y: 0,

        opacity: 1,

        clipPath: "inset(0% 0 0 0)",

        duration: 1.2,

        ease: "expo.out"

    }, 0);


    experienceTl.to(experienceOptions, {

        y: 0,

        opacity: 1,

        duration: 0.85,

        stagger: 0.12,

        ease: "power4.out"

    }, 0.4);


    // ========================================
    // EXPERIENCE SELECTION CONTROLLER
    // ========================================

    function selectExperience(mode) {

        if (experienceSelected || completed) return;

        experienceSelected = true;

        experienceTl?.progress(1);

        experienceTl?.kill();


        experienceOptions.forEach(button => {

            button.disabled = true;

        });


        window.portfolioExperience =

            mode === "work"

                ? "quick"

                : "immersive";


        // ====================================
        // MODE 01 — IMMERSIVE EXPERIENCE
        // ====================================

        if (mode === "immersive") {

            let immersiveContinued = false;


            function continueImmersive() {

                if (

                    completed ||

                    immersiveContinued

                ) return;


                immersiveContinued = true;

                clearTimeout(fallbackTimer);

                experienceSelector.remove();


                // Restore fake portfolio interaction

                fake.forEach((element, index) => {

                    element.inert = previousInert[index];

                });


                // Restore hero interaction

                if (hero) {

                    hero.inert = previousHeroInert;

                }


                if (skipButton) {

                    skipButton.disabled = false;

                    gsap.set(skipButton, {

                        autoAlpha: 1

                    });

                }


                // Start fake portfolio opening

                openingTl.play(0);

            }


            experienceExitTl = gsap.timeline({

                onComplete: continueImmersive

            });


            // Cards exit

            experienceExitTl.to(experienceOptions, {

                y: 60,

                opacity: 0,

                duration: 0.4,

                stagger: 0.07,

                ease: "power3.in"

            }, 0);


            // Title exit

            experienceExitTl.to(experienceTitle, {

                y: -60,

                opacity: 0,

                duration: 0.5,

                ease: "power3.in"

            }, 0);


            // Editorial details exit

            experienceExitTl.to(experienceDetails, {

                opacity: 0,

                duration: 0.3

            }, 0);


            // Reveal original fake portfolio

            experienceExitTl.to(experienceSelector, {

                clipPath: "inset(0 0 100% 0)",

                duration: 0.75,

                ease: "power4.inOut"

            }, 0.35);


            // Safety fallback

            fallbackTimer = setTimeout(() => {

                if (

                    completed ||

                    immersiveContinued

                ) return;


                experienceExitTl?.kill();

                continueImmersive();

            }, 2500);


            return;

        }


        // ====================================
        // MODE 02 — STRAIGHT TO WORK
        // ====================================

        experienceExitTl = gsap.timeline({

            onComplete: () => {

                finishLanding("work");

            }

        });


        experienceExitTl.to(experienceOptions, {

            opacity: 0,

            y: -40,

            duration: 0.35,

            stagger: 0.05,

            ease: "power3.in"

        }, 0);


        experienceExitTl.to(experienceTitle, {

            opacity: 0,

            scale: 1.05,

            duration: 0.5,

            ease: "power3.in"

        }, 0);


        experienceExitTl.to(experienceDetails, {

            opacity: 0,

            duration: 0.35

        }, 0);


        // Safety fallback

        fallbackTimer = setTimeout(() => {

            finishLanding("work");

        }, 2000);

    }


    // ========================================
    // EXPERIENCE BUTTON EVENTS
    // ========================================

    experienceOptions.forEach(button => {

        button.addEventListener("click", event => {

            event.preventDefault();

            event.stopPropagation();

            selectExperience(

                button.dataset.experience

            );

        });

    });

}


// ========================================
// LANDING MUSIC CONTROLLER
// ========================================

const landingAudioSettings = {

    startTime: 16,

    volume: 0.45,

    fadeOut: 1.2

};


function playLandingMusic() {

    const audio = document.getElementById(

        "landingMusic"

    );


    if (!audio) return;


    gsap.killTweensOf(audio);


    audio.currentTime =

        landingAudioSettings.startTime;


    audio.muted = false;


    audio.volume =

        landingAudioSettings.volume;


    audio.play().catch(error => {

        console.warn(

            "Landing music error:",

            error

        );

    });

}


function stopLandingMusic(immediate = false) {

    const audio = document.getElementById(

        "landingMusic"

    );


    if (!audio) return;


    gsap.killTweensOf(audio);


    // Skip intro / immediate stop

    if (immediate) {

        audio.pause();

        audio.currentTime = 0;

        return;

    }


    // Smooth audio fade out

    gsap.to(audio, {

        volume: 0,

        duration: landingAudioSettings.fadeOut,

        ease: "power2.out",

        onComplete: () => {

            audio.pause();

            audio.currentTime = 0;

        }

    });

}