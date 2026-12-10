function creatorArtboardAnimation() {

    const section = document.querySelector(".creator-artboard");
    if (!section || section.dataset.artboardInit) return;
    section.dataset.artboardInit = "true";

    const reduce = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    const top = section.querySelector(".artboard-top");
    const chapter = section.querySelector(".artboard-chapter");
    const heading = section.querySelector(".artboard-content > h2");
    const selection = section.querySelector(".artboard-selection");
    const word = section.querySelector(".artboard-word");
    const cursor = section.querySelector(".artboard-cursor");
    const handwriting = section.querySelector(".artboard-handwriting");

    if (reduce) {
        word.textContent = "EVOLVING.";
        gsap.set(
            [top, chapter, heading, selection, cursor, handwriting],
            { opacity: 1, y: 0, x: 0, scale: 1 }
        );
        return;
    }

    gsap.set([top, chapter], {
        opacity: 0,
        y: -20
    });

    gsap.set(heading, {
        opacity: 0,
        y: 80,
        filter: "blur(10px)"
    });

    gsap.set(selection, {
        opacity: 0,
        y: 90,
        scale: 0.92,
        rotationX: -12,
        filter: "blur(8px)"
    });

    gsap.set(cursor, {
        opacity: 0,
        x: 180,
        y: 100,
        rotate: -14
    });

    gsap.set(handwriting, {
        opacity: 0,
        y: 30,
        clipPath: "inset(0 100% 0 0)"
    });

    word.textContent = "CREATING.";

    const tl = gsap.timeline({
        scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "+=130%",
            scrub: 1,
            pin: true,
            anticipatePin: 1,
            invalidateOnRefresh: true
        }
    });

    // IN
    tl.to([top, chapter], {
        opacity: 1,
        y: 0,
        stagger: 0.04,
        duration: 0.18,
        ease: "none"
    }, 0);

    tl.to(heading, {
        opacity: 1,
        y: 0,
        filter: "blur(0px)",
        duration: 0.35,
        ease: "none"
    }, 0.08);

    tl.to(selection, {
        opacity: 1,
        y: 0,
        scale: 1,
        rotationX: 0,
        filter: "blur(0px)",
        duration: 0.45,
        ease: "none"
    }, 0.18);

    tl.to(cursor, {
        opacity: 1,
        x: 0,
        y: 0,
        rotate: 0,
        duration: 0.32,
        ease: "none"
    }, 0.4);

    // Cursor movement + word change
    tl.to(cursor, {
        x: -110,
        y: -18,
        duration: 0.16,
        ease: "none"
    }, 0.82);

    tl.call(() => {
        word.textContent = "EVOLVING.";
    }, null, 0.92);

    tl.to(handwriting, {
        opacity: 1,
        y: 0,
        clipPath: "inset(0 0% 0 0)",
        duration: 0.26,
        ease: "none"
    }, 0.96);

    // HOLD थोड़ा नीचे तक
    tl.to({}, { duration: 0.25 });

    // OUT
    tl.to([heading, selection], {
        y: -80,
        opacity: 0,
        filter: "blur(10px)",
        stagger: 0.04,
        duration: 0.28,
        ease: "none"
    }, 1.4);

    tl.to([cursor, handwriting], {
        y: -40,
        opacity: 0,
        duration: 0.22,
        ease: "none"
    }, 1.45);

    tl.to([top, chapter], {
        opacity: 0,
        y: -12,
        duration: 0.18,
        ease: "none"
    }, 1.5);
}