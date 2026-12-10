function professionalJourneyAnimation() {

    const section =
        document.querySelector(".professional-journey");

    if (!section) return;

    if (section.dataset.pjInitialized === "true") return;

    section.dataset.pjInitialized = "true";


    // =====================================
    // ELEMENTS
    // =====================================

    const select = gsap.utils.selector(section);

    const experiences =
        section.querySelectorAll(".pj-experience");

    const resume =
        section.querySelector(".pj-resume");

    const reduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    const accordionAnimations = new Map();

    let refreshFrame = null;


    // =====================================
    // SAFE SCROLLTRIGGER REFRESH
    // =====================================

    function refreshLayout() {

        cancelAnimationFrame(refreshFrame);

        refreshFrame = requestAnimationFrame(() => {

            ScrollTrigger.refresh();

        });

    }


    // =====================================
    // EXPERIENCE ACCORDION
    // =====================================

    function toggleExperience(experience, shouldOpen) {

        const button = experience.querySelector(
            ".pj-experience-toggle"
        );

        const content = experience.querySelector(
            ".pj-experience-content"
        );

        const inner = experience.querySelector(
            ".pj-content-inner"
        );

        if (!button || !content || !inner) return;


        // Stop previous animation

        accordionAnimations.get(experience)?.kill();

        gsap.killTweensOf(inner);


        // Update accessibility state

        button.setAttribute(
            "aria-expanded",
            String(shouldOpen)
        );

        experience.classList.toggle(
            "is-expanded",
            shouldOpen
        );


        // =================================
        // REDUCED MOTION
        // =================================

        if (reduced) {

            content.hidden = !shouldOpen;

            content.inert = !shouldOpen;

            gsap.set(content, {
                clearProps: "height,opacity,overflow"
            });

            gsap.set(inner, {
                clearProps: "transform,opacity"
            });

            refreshLayout();

            return;

        }


        // =================================
        // OPEN EXPERIENCE
        // =================================

        if (shouldOpen) {

            const wasHidden = content.hidden;

            content.hidden = false;

            content.inert = false;


            if (wasHidden) {

                gsap.set(content, {

                    height: 0,

                    opacity: 0,

                    overflow: "hidden"

                });

                gsap.set(inner, {

                    y: 20,

                    opacity: 0

                });

            }


            const targetHeight = inner.offsetHeight;


            const tl = gsap.timeline({

                onComplete: () => {

                    gsap.set(content, {

                        height: "auto",

                        clearProps: "overflow"

                    });

                    accordionAnimations.delete(
                        experience
                    );

                    refreshLayout();

                }

            });


            // Expand container

            tl.to(content, {

                height: targetHeight,

                opacity: 1,

                duration: 0.65,

                ease: "power4.inOut"

            }, 0);


            // Reveal contents

            tl.to(inner, {

                y: 0,

                opacity: 1,

                duration: 0.5,

                ease: "power3.out"

            }, 0.15);


            accordionAnimations.set(experience, tl);

            return;

        }


        // =================================
        // CLOSE EXPERIENCE
        // =================================

        content.inert = true;

        gsap.set(content, {

            height: content.offsetHeight,

            overflow: "hidden"

        });


        const tl = gsap.timeline({

            onComplete: () => {

                content.hidden = true;

                gsap.set(content, {

                    clearProps:
                        "height,opacity,overflow"

                });

                gsap.set(inner, {

                    clearProps:
                        "transform,opacity"

                });

                accordionAnimations.delete(
                    experience
                );

                refreshLayout();

            }

        });


        tl.to(inner, {

            y: -12,

            opacity: 0,

            duration: 0.25,

            ease: "power2.in"

        }, 0);


        tl.to(content, {

            height: 0,

            opacity: 0,

            duration: 0.5,

            ease: "power4.inOut"

        }, 0.05);


        accordionAnimations.set(experience, tl);

    }


    // =====================================
    // ACCORDION EVENTS
    // =====================================

    experiences.forEach(experience => {

        const button = experience.querySelector(
            ".pj-experience-toggle"
        );

        const content = experience.querySelector(
            ".pj-experience-content"
        );

        if (!button || !content) return;


        content.inert = content.hidden;


        button.addEventListener("click", () => {

            const isExpanded =

                button.getAttribute(
                    "aria-expanded"
                ) === "true";


            // Close other experience rows

            experiences.forEach(other => {

                if (other === experience) return;

                if (other.classList.contains(
                    "is-expanded"
                )) {

                    toggleExperience(other, false);

                }

            });


            toggleExperience(
                experience,
                !isExpanded
            );

        });

    });


    // Reduced-motion users retain
    // the full interactive accordion.

    if (reduced) return;


    // =====================================
    // PHASE 01 — SECTION HEADER
    // =====================================

    const headingTl = gsap.timeline({

        scrollTrigger: {

            trigger: section,

            start: "top 80%",

            once: true

        }

    });


    headingTl.from(select(".pj-top"), {

        opacity: 0,

        y: 20,

        duration: 0.6,

        ease: "power3.out"

    });


    headingTl.from(select(".pj-eyebrow"), {

        opacity: 0,

        y: 15,

        duration: 0.5,

        ease: "power3.out"

    }, "-=0.3");


    // Masked editorial typography

    headingTl.from(
        select(".pj-title-line > span"),
        {

            yPercent: 115,

            rotation: 3,

            duration: 1.2,

            stagger: 0.14,

            ease: "power4.out"

        },
        "-=0.2"
    );


    // Side star entrance

    headingTl.from(select(".pj-star"), {

        rotation: -120,

        scale: 0,

        opacity: 0,

        duration: 1,

        ease: "back.out(1.4)"

    }, "-=0.85");


    headingTl.from(select(

        ".pj-heading-side p, " +

        ".pj-handwritten"

    ), {

        opacity: 0,

        y: 20,

        duration: 0.6,

        stagger: 0.1,

        ease: "power3.out"

    }, "-=0.6");


    // =====================================
    // PHASE 02 — EXPERIENCE ROW REVEAL
    // =====================================

    experiences.forEach(experience => {

        const rowElements = experience.querySelectorAll(

            ".pj-number, " +

            ".pj-experience-identity, " +

            ".pj-experience-arrow"

        );


        gsap.from(rowElements, {

            scrollTrigger: {

                trigger: experience,

                start: "top 90%",

                once: true

            },

            y: 35,

            opacity: 0,

            stagger: 0.08,

            duration: 0.8,

            ease: "power4.out"

        });

    });


    // =====================================
    // PHASE 03 — RESUME CARD REVEAL
    // =====================================

    if (resume) {

        const resumeTl = gsap.timeline({

            scrollTrigger: {

                trigger: resume,

                start: "top 85%",

                once: true

            }

        });


        // Cream panel reveal

        resumeTl.from(resume, {

            clipPath: "inset(12% 5% 12% 5%)",

            opacity: 0,

            y: 55,

            duration: 1,

            ease: "power4.out"

        });


        // Resume typography

        resumeTl.from(

            resume.querySelectorAll(

                ".pj-resume-label, " +

                ".pj-resume-content h3, " +

                ".pj-resume-content p, " +

                ".pj-resume-actions"

            ),

            {

                y: 40,

                opacity: 0,

                stagger: 0.1,

                duration: 0.8,

                ease: "power3.out"

            },

            "-=0.65"

        );


        // Decorative star

        resumeTl.from(

            resume.querySelector(
                ".pj-resume-decoration"
            ),

            {

                rotation: -25,

                scale: 0.6,

                opacity: 0,

                duration: 1,

                ease: "power4.out"

            },

            "-=0.8"

        );

    }


    // =====================================
    // PHASE 04 — FOOTER
    // =====================================

    gsap.from(select(".pj-footer"), {

        scrollTrigger: {

            trigger: section.querySelector(".pj-footer"),

            start: "top 95%",

            once: true

        },

        y: 15,

        opacity: 0,

        duration: 0.6,

        ease: "power3.out"

    });

}