// =========================================
// CREATOR — CINEMATIC IDENTITY REVEAL
// =========================================

function creatorRevealAnimation() {

    const section = document.querySelector(".creator-reveal");

    if (!section) return;

    const stage = section.querySelector(".creator-stage");

    if (!stage) return;

    const select = gsap.utils.selector(section);

    const mm = gsap.matchMedia();


    // ========================================
    // DESKTOP REVEAL
    // ========================================

    mm.add(

        "(min-width: 769px) and " +
        "(prefers-reduced-motion: no-preference)",

        () => {

            const tl = gsap.timeline({

                scrollTrigger: {

                    trigger: section,

                    start: "top top",

                    end: "+=2400",

                    pin: stage,

                    scrub: 1,

                    anticipatePin: 1,

                    invalidateOnRefresh: true,

                    onLeave: stopRevealMusic,

                    onLeaveBack: stopRevealMusic

                }

            });


            // Tape enters from the left

            tl.fromTo(select(".creator-tape"), {

                x: () => -window.innerWidth * 1.2,
                rotation: -25,
                autoAlpha: 0

            }, {

                x: 0,
                rotation: -9,
                autoAlpha: 1,
                duration: 1,
                ease: "power3.out"

            });


            // Short typography hold

            tl.to({}, {

                duration: 0.5

            });


            // Tape exits

            tl.to(select(".creator-tape"), {

                x: () => window.innerWidth * 1.3,

                rotation: 15,

                duration: 0.9,

                ease: "power3.inOut"

            });


            // ====================================
            // TORN PAPER REVEAL
            // ====================================

            const tearStart = tl.duration();


            tl.to(select(".paper-top"), {

                yPercent: -115,

                rotation: -4,

                duration: 1.6,

                ease: "power4.inOut"

            }, tearStart);


            tl.to(select(".paper-bottom"), {

                yPercent: 115,

                rotation: 4,

                duration: 1.6,

                ease: "power4.inOut"

            }, tearStart);


            // Name reveal

            tl.from(select(".creator-name h2"), {

                y: 150,

                scale: 1.15,

                opacity: 0,

                stagger: 0.15,

                duration: 1.3,

                ease: "power4.out"

            }, tearStart + 0.4);


            // Portrait rises

            tl.from(select(".creator-portrait"), {

                yPercent: 100,

                duration: 1.5,

                ease: "power3.out"

            }, tearStart + 0.5);


            // Portrait layers separate

            tl.from(select(".ghost-left"), {

                xPercent: 25,

                opacity: 0,

                duration: 0.9

            }, tearStart + 1.5);


            tl.from(select(".ghost-right"), {

                xPercent: -25,

                opacity: 0,

                duration: 0.9

            }, tearStart + 1.5);


            // Handwritten annotations

            tl.from(

                select(".creator-note, .creator-role"),

                {

                    y: 30,

                    opacity: 0,

                    scale: 0.8,

                    stagger: 0.12,

                    duration: 0.8,

                    ease: "power3.out"

                },

                tearStart + 1.8

            );


            // Portrait layers merge

            tl.to(select(".creator-ghost"), {

                x: 0,

                xPercent: 0,

                opacity: 0,

                duration: 1.2,

                ease: "power3.inOut"

            });


            // Final reading hold

            tl.to({}, {

                duration: 1

            });


            // Audio synchronization

            connectRevealAudio(tl, 0.2);


            return () => {

                stopRevealMusic();

            };

        }

    );


    // ========================================
    // MOBILE REVEAL
    // ========================================

    mm.add(

        "(max-width: 768px) and " +
        "(prefers-reduced-motion: no-preference)",

        () => {

            const tape = select(".creator-tape");

            const paperTop = select(".paper-top");

            const paperBottom = select(".paper-bottom");


            // ====================================
            // INITIAL STATES
            // ====================================

            // Keep tape hidden before pinning

            gsap.set(tape, {

                xPercent: -50,

                yPercent: -50,

                x: () => -window.innerWidth * 1.5,

                y: 0,

                rotation: -25,

                autoAlpha: 0

            });


            gsap.set(paperTop, {

                yPercent: 0,

                rotation: 0

            });


            gsap.set(paperBottom, {

                yPercent: 0,

                rotation: 0

            });


            // ====================================
            // MOBILE MASTER TIMELINE
            // ====================================

            const tl = gsap.timeline({

                scrollTrigger: {

                    trigger: section,

                    start: "top top",

                    end: "+=2400",

                    pin: stage,

                    scrub: 1,

                    anticipatePin: 1,

                    invalidateOnRefresh: true,

                    onLeave: stopRevealMusic,

                    onLeaveBack: stopRevealMusic

                }

            });


            // ====================================
            // ACT 01 — FULLSCREEN BLACK HOLD
            // ====================================

            tl.to({}, {

                duration: 0.35

            });


            // ====================================
            // ACT 02 — TAPE ENTRANCE
            // ====================================

            tl.fromTo(tape, {

                xPercent: -50,
                yPercent: -50,
                x: () => -window.innerWidth * 1.5,
                rotation: -25,
                autoAlpha: 0

            }, {

                xPercent: -50,
                yPercent: -50,
                x: 0,
                y: 0,
                rotation: -9,
                autoAlpha: 1,
                duration: 0.8,
                ease: "power3.out",
                immediateRender: false

            });
            // ====================================
            // ACT 03 — TYPOGRAPHY HOLD
            // ====================================

            tl.to({}, {

                duration: 0.5

            });


            // ====================================
            // ACT 04 — TAPE EXIT
            // ====================================

            tl.to(tape, {

                x: () => window.innerWidth * 1.5,

                rotation: 15,

                duration: 0.65,

                ease: "power3.inOut"

            });


            tl.set(tape, {

                autoAlpha: 0

            });


            // ====================================
            // ACT 05 — TORN PAPER REVEAL
            // ====================================

            const tearStart = tl.duration();


            tl.to(paperTop, {

                yPercent: -120,

                rotation: -3,

                duration: 1.2,

                ease: "power4.inOut"

            }, tearStart);


            tl.to(paperBottom, {

                yPercent: 120,

                rotation: 3,

                duration: 1.2,

                ease: "power4.inOut"

            }, tearStart);


            // ====================================
            // ACT 06 — PORTRAIT REVEAL
            // ====================================

            tl.from(select(".creator-portrait"), {

                yPercent: 80,

                duration: 1,

                ease: "power3.out"

            }, tearStart + 0.2);


            // ====================================
            // ACT 07 — NOTES REVEAL
            // ====================================

            tl.from(select(".creator-note"), {

                opacity: 0,

                y: 20,

                stagger: 0.1,

                duration: 0.6,

                ease: "power3.out"

            }, tearStart + 0.7);


            // ====================================
            // AUDIO SYNCHRONIZATION
            // ====================================

            connectRevealAudio(tl, 0.35);


            return () => {

                stopRevealMusic();

            };

        }

    );

}


// =========================================
// CREATOR STORY INITIALIZATION
// =========================================

function creatorStoryAnimation() {

    const section =
        document.querySelector(".creator-story");

    if (!section) return;

    if (section.dataset.initialized) return;

    section.dataset.initialized = "true";


    creatorRevealAnimation();

    creatorOS();

    creatorArtboardAnimation();


    // Stacking always comes last

    creatorStackTransition();

    creatorOSMotion();


    ScrollTrigger.sort();

    ScrollTrigger.refresh();

}


// =========================================
// CINEMATIC REVEAL AUDIO
// =========================================

const revealAudio = {

    enabled: true,

    active: false,

    request: 0

};


// =========================================
// GET ELEMENTS
// =========================================

function getRevealMusic() {

    return document.getElementById("revealMusic");

}


function getSoundButton() {

    return document.getElementById("soundToggle");

}


// =========================================
// UPDATE SOUND BUTTON
// =========================================

function updateSoundButton() {

    const button = getSoundButton();

    if (!button) return;


    button.innerHTML = revealAudio.enabled

        ? '<i class="ri-volume-up-line"></i>'

        : '<i class="ri-volume-mute-line"></i>';


    button.setAttribute(

        "aria-pressed",

        String(revealAudio.enabled)

    );


    button.setAttribute(

        "aria-label",

        revealAudio.enabled

            ? "Mute sound"

            : "Enable sound"

    );

}


// =========================================
// PLAY MUSIC
// =========================================

async function playRevealMusic() {

    const audio = getRevealMusic();

    if (!audio) return;


    if (!revealAudio.enabled || !revealAudio.active) {

        return;

    }


    if (!audio.paused) return;


    const request = ++revealAudio.request;


    audio.muted = false;

    audio.volume = 0.55;

    audio.currentTime = 19;


    try {

        await audio.play();

        updateSoundButton();

    } catch (error) {

        if (request !== revealAudio.request) return;


        revealAudio.enabled = false;

        updateSoundButton();


        console.warn(

            "Audio playback blocked:",

            error

        );

    }

}


// =========================================
// STOP MUSIC
// =========================================

function stopRevealMusic() {

    revealAudio.active = false;

    revealAudio.request++;


    const audio = getRevealMusic();

    const button = getSoundButton();


    if (audio) {

        audio.pause();

        audio.currentTime = 0;

    }


    button?.classList.remove("sound-visible");

}


// =========================================
// ENTER REVEAL SECTION
// =========================================

function enterRevealMusic() {

    revealAudio.active = true;


    const button = getSoundButton();


    button?.classList.add("sound-visible");


    updateSoundButton();


    if (revealAudio.enabled) {

        playRevealMusic();

    }

}


// =========================================
// CONNECT AUDIO WITH GSAP TIMELINE
// =========================================

function connectRevealAudio(tl, startTime) {

    function updateReveal() {

        const trigger = tl.scrollTrigger;

        if (!trigger) return;


        const active =

            trigger.isActive &&

            tl.time() >= startTime;


        if (active === revealAudio.active) return;


        if (active) {

            enterRevealMusic();

        } else {

            stopRevealMusic();

        }

    }


    tl.eventCallback(

        "onUpdate",

        updateReveal

    );


    updateReveal();

}


// =========================================
// SOUND TOGGLE BUTTON
// =========================================

document.addEventListener("click", event => {

    const button = event.target.closest("#soundToggle");

    if (!button) return;

    if (!revealAudio.active) return;


    const audio = getRevealMusic();

    if (!audio) return;


    revealAudio.enabled = !revealAudio.enabled;

    revealAudio.request++;


    updateSoundButton();


    if (revealAudio.enabled) {

        playRevealMusic();

    } else {

        audio.pause();

    }

});


// =========================================
// CREATOR STACK TRANSITION
// =========================================

function creatorStackTransition() {

    const mm = gsap.matchMedia();


    mm.add(

        "(min-width: 769px) and " +
        "(prefers-reduced-motion: no-preference)",

        () => {

            const transitions = [

                {

                    current: ".creator-reveal .creator-stage",

                    next: ".persona-section"

                },

                {

                    current: ".persona-stage",

                    next: ".creator-os"

                }

            ];


            transitions.forEach(item => {

                const current = document.querySelector(

                    item.current

                );


                const next = document.querySelector(

                    item.next

                );


                if (!current || !next) return;


                gsap.fromTo(current, {

                    scale: 1,

                    filter: "brightness(1)"

                }, {

                    scale: 0.96,

                    filter: "brightness(0.85)",

                    transformOrigin: "center bottom",

                    ease: "none",

                    scrollTrigger: {

                        trigger: next,

                        start: "top 38%",

                        end: "top 5%",

                        scrub: 0.8,

                        invalidateOnRefresh: true

                    }

                });

            });

        }

    );

}