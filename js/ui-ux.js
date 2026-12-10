
// ========================================
// REUSABLE CINEMATIC PROJECT JOURNEY
// ========================================

// ========================================
// REUSABLE CINEMATIC PROJECT JOURNEY
// ========================================

function uxJourneyAnimation() {

    if (reducedMotion) return;


    const sections =
        document.querySelectorAll(".ux-journey");


    sections.forEach(section => {


        // ========================================
        // PREVENT DUPLICATE INITIALIZATION
        // ========================================

        if (
            section.dataset.uxInitialized === "true"
        ) return;


        const stage =
            section.querySelector(".journey-stage");

        const liquid =
            section.querySelector(".journey-liquid");

        const playground =
            section.querySelector(".tnp-playground");

        const intro =
            section.querySelector(".journey-intro");

        const screens =
            section.querySelectorAll(".tnp-screen");

        const words =
            section.querySelectorAll(".playground-word");


        if (
            !stage ||
            !liquid ||
            !playground ||
            !intro
        ) return;


        section.dataset.uxInitialized = "true";


        const select = gsap.utils.selector(section);

        const isRozgar = section.classList.contains(
            "rozgar-journey"
        );


        // ========================================
        // INITIAL STATES
        // ========================================

        gsap.set(intro, {

            autoAlpha: 1

        });


        gsap.set(playground, {

            autoAlpha: 0,

            clipPath: "inset(0% 0% 0% 0%)"

        });


        gsap.set(stage, {


            backgroundColor: isRozgar
                ? "#080808"
                : "#ed101b"

        });


        // ========================================
        // MAIN SCROLL TIMELINE
        // ========================================

        const tl = gsap.timeline({

            defaults: {

                ease: "power2.inOut"

            },

            scrollTrigger: {

                id: isRozgar

                    ? "rozgar-ux-journey"

                    : "tnp-ux-journey",


                trigger: section,

                start: "top top",

                end: "+=4800",

                pin: stage,

                pinSpacing: true,

                scrub: 1.2,

                anticipatePin: 1,

                invalidateOnRefresh: true

            }

        });


        // ========================================
        // PHASE 01 — INTRODUCTION
        // ========================================

        tl.to(select(".journey-intro-content"), {

            y: -100,

            opacity: 0.3,

            duration: 1

        }, 0);


        // ========================================
        // PHASE 02 — ORGANIC SHAPE RISES
        // ========================================

        tl.to(liquid, {

            bottom: "50%",

            yPercent: 50,

            rotation: isRozgar ? -35 : 35,

            duration: 1.2,

            ease: "power2.inOut"

        }, 0);


        tl.to(select(".liquid-number"), {

            opacity: 0,

            scale: 0.5,

            duration: 0.3

        }, 0.7);


        // ========================================
        // PHASE 03 — FULLSCREEN TRANSITION
        // ========================================

        tl.to(liquid, {

            scale: () => {

                const diagonal = Math.hypot(

                    stage.clientWidth,

                    stage.clientHeight

                );

                return diagonal /

                    Math.max(1, liquid.offsetWidth)

                    * 2.5;

            },

            rotation: isRozgar ? -110 : 110,

            duration: 1.6,

            ease: "power2.inOut"

        }, 1);


        // Keep intro visible until playground appears

        tl.to(playground, {

            autoAlpha: 1,

            duration: 0.6

        }, 2.3);


        tl.to(intro, {

            autoAlpha: 0,

            duration: 0.5

        }, 2.6);


        // ========================================
        // PHASE 04 — SCREENS SPREAD FROM CENTER
        // ========================================

        tl.from(screens, {

            x: (i, element) =>

                stage.clientWidth / 2

                - element.offsetLeft

                - element.offsetWidth / 2,


            y: (i, element) =>

                stage.clientHeight / 2

                - element.offsetTop

                - element.offsetHeight / 2,


            scale: 0.25,

            rotation: 0,

            opacity: 0,

            stagger: 0.12,

            duration: 1.8,

            ease: "power3.out"

        }, 2.9);


        // ========================================
        // PHASE 05 — PROJECT TYPOGRAPHY
        // ========================================

        tl.from(select(".tnp-center h2"), {

            y: 100,

            opacity: 0,

            clipPath: "inset(100% 0% 0% 0%)",

            duration: 1.2,

            ease: "power4.out"

        }, 3.2);


        tl.from(select(".tnp-eyebrow"), {

            opacity: 0,

            y: 20,

            duration: 0.6

        }, 3.4);


        tl.from(select(".tnp-center p, .tnp-case-link"), {

            opacity: 0,

            y: 30,

            stagger: 0.15,

            duration: 0.8

        }, 3.8);


        tl.from(words, {

            opacity: 0,

            scale: 0.5,

            y: 40,

            stagger: 0.15,

            duration: 0.8

        }, 3.6);


        tl.from(

            select(".playground-top, .playground-bottom"),

            {

                opacity: 0,

                duration: 0.8

            },

            4

        );


        // ========================================
        // PHASE 06 — CINEMATIC PARALLAX
        // ========================================

        tl.to(screens, {

            y: i => i % 2 === 0 ? -45 : 45,

            rotation: i => i % 2 === 0 ? -8 : 8,

            duration: 1.8,

            ease: "none"

        }, 4.8);


        // ========================================
        // HOLD FINAL SHOWCASE
        // ========================================

        tl.to({}, {

            duration: 1.2

        });


        const exitStart = tl.duration();


        // ========================================
        // PHASE 07 — TYPOGRAPHY EXIT
        // ========================================

        tl.to(select(".tnp-center > *"), {

            y: -60,

            opacity: 0,

            scale: 0.95,

            duration: 0.8,

            stagger: 0.08,

            ease: "power3.inOut"

        }, exitStart);


        tl.to(words, {

            opacity: 0,

            scale: 0.5,

            duration: 0.6,

            stagger: 0.06,

            ease: "power2.inOut"

        }, exitStart);


        tl.to(

            select(".playground-top, .playground-bottom"),

            {

                opacity: 0,

                duration: 0.6

            },

            exitStart

        );


        // ========================================
        // PHASE 08 — SCREENS STACK AT CENTER
        // ========================================

        tl.to(screens, {

            x: (i, element) =>

                stage.clientWidth / 2

                - element.offsetLeft

                - element.offsetWidth / 2

                + i * 4,


            y: (i, element) =>

                stage.clientHeight / 2

                - element.offsetTop

                - element.offsetHeight / 2

                + i * 3,


            rotation: i => (i - 2.5) * 2,

            scale: 0.55,

            duration: 1.5,

            stagger: {

                each: 0.1,

                from: "end"

            },

            ease: "power4.inOut"

        }, exitStart + 0.3);


        // ========================================
        // PHASE 09 — CINEMATIC SCREEN EXIT
        // ========================================

        tl.to(screens, {

            scale: 0,

            rotation: 0,

            opacity: 0,

            duration: 0.85,

            stagger: 0.04,

            ease: "power3.inOut"

        }, exitStart + 2.3);


        // ========================================
        // PHASE 10 — BACKGROUND TRANSITION
        // ========================================

        // Remove the playground background
        // while the screens are disappearing.

        tl.to(playground, {

            clipPath: "inset(50% 0% 50% 0%)",

            duration: 1,

            ease: "power4.inOut"

        }, exitStart + 2.3);


        tl.to(playground, {

            autoAlpha: 0,

            duration: 0.2

        }, exitStart + 3.3);
        tl.to(stage, {

            backgroundColor: "#080808",

            duration: 0.8,

            ease: "power2.inOut"

        }, exitStart + 2.3);

        // No unnecessary empty background hold.

    });

}
