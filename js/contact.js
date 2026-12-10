function contactCinematicEnding() {

    const section = document.querySelector(".portfolio-contact");

    if (!section || section.dataset.endingInit) return;

    section.dataset.endingInit = "true";


    const headings = gsap.utils.toArray(
        section.querySelectorAll(".contact-heading h2")
    );

    const orb = section.querySelector(".contact-orb");
    const main = section.querySelector(".contact-main");

    const bars = gsap.utils.toArray(
        section.querySelectorAll(".contact-frame-bar")
    );

    const details = gsap.utils.toArray(
        section.querySelectorAll(
            ".contact-top, .contact-info, .contact-footer"
        )
    );


    // =====================================
    // RESET OLD ANIMATION STATES
    // =====================================

    const elements = [
        ...headings,
        ...details,
        ...bars,
        orb,
        main
    ].filter(Boolean);

    gsap.killTweensOf(elements);

    gsap.set(elements, {
        clearProps: "transform,opacity,visibility,filter"
    });


    // =====================================
    // SPLIT INDIVIDUAL WORDS
    // =====================================

    const words = [];

    headings.forEach(heading => {

        const text = heading.textContent.trim();

        heading.textContent = "";

        text.split(/\s+/).forEach((word, index) => {

            if (index > 0) {
                heading.appendChild(
                    document.createTextNode(" ")
                );
            }

            const span = document.createElement("span");

            span.className = "film-word-in";
            span.textContent = word;

            heading.appendChild(span);

            words.push(span);

        });

    });


    // =====================================
    // REDUCED MOTION
    // =====================================

    if (
        window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches
    ) {

        gsap.set(bars, { scaleY: 0 });

        return;

    }


    // =====================================
    // CINEMATIC TIMELINE
    // =====================================

    const tl = gsap.timeline({

        scrollTrigger: {

            trigger: section,

            start: "top 95%",

            end: "clamp(top top)",

            scrub: 0.8,

            invalidateOnRefresh: true

        }

    });


    // =====================================
    // 01 — CINEMATIC FRAME OPENS
    // =====================================

    if (bars.length) {

        tl.fromTo(bars, {

            scaleY: 1

        }, {

            scaleY: 0,

            duration: 0.9,

            ease: "power3.inOut"

        }, 0);

    }


    // =====================================
    // 02 — CAMERA PULLBACK
    // =====================================

    tl.fromTo(main, {

        scale: 1.12,

        rotationY: -7,

        rotationX: 4

    }, {

        scale: 1,

        rotationY: 0,

        rotationX: 0,

        duration: 1.3,

        ease: "power3.out"

    }, 0);


    // =====================================
    // 03 — CONTACT ORB
    // =====================================

    tl.fromTo(orb, {

        scale: 0.15,

        rotation: -60,

        opacity: 0

    }, {

        scale: 1,

        rotation: 0,

        opacity: 1,

        duration: 1,

        ease: "power3.out"

    }, 0.1);


    // =====================================
    // 04 — MAGNETIC WORD ASSEMBLY
    // =====================================

    tl.fromTo(words, {

        x: (index, word) => {

            const a = word.getBoundingClientRect();
            const b = orb.getBoundingClientRect();

            return (
                b.left + b.width / 2 -
                a.left - a.width / 2
            );

        },

        y: (index, word) => {

            const a = word.getBoundingClientRect();
            const b = orb.getBoundingClientRect();

            return (
                b.top + b.height / 2 -
                a.top - a.height / 2
            );

        },

        scale: 0.12,

        rotation: index => index % 2 ? -15 : 15,

        opacity: 0,

        filter: "blur(5px)"

    }, {

        x: 0,

        y: 0,

        scale: 1,

        rotation: 0,

        opacity: 1,

        filter: "blur(0px)",

        duration: 1.2,

        stagger: 0.18,

        ease: "power3.out"

    }, 0.35);


    // =====================================
    // 05 — FINAL DETAILS
    // =====================================

    tl.fromTo(details, {

        y: 25,

        opacity: 0

    }, {

        y: 0,

        opacity: 1,

        duration: 0.65,

        stagger: 0.12,

        ease: "power2.out"

    }, 0.85);


    // =====================================
    // 06 — ARROW DRAWING
    // =====================================

    const arrow = orb.querySelector("svg path");

    if (arrow) {

        const length = arrow.getTotalLength();

        tl.fromTo(arrow, {

            strokeDasharray: length,

            strokeDashoffset: length

        }, {

            strokeDashoffset: 0,

            duration: 0.8,

            ease: "power2.inOut"

        }, 1);

    }


    // Final screen stays visible.
    // Reverse scrolling automatically
    // reverses the complete timeline.

}