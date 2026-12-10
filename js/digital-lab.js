// ========================================
// DIGITAL LAB — PROJECT DATABASE
// ========================================

const labProjects = [

    {
        title: "PERSONAL PORTFOLIO.",

        titleLines: [
            "PERSONAL",
            "PORTFOLIO."
        ],

        category: "CREATIVE DEVELOPMENT",

        description:
            "An experimental portfolio exploring bold typography, cinematic motion and interactive storytelling.",

        desktop:
            "assets/images/digital-lab/portfolio-desktop.webp",

        mobile:
            "assets/images/digital-lab/portfolio-mobile.webp",

        domain: "personal-portfolio",

        url: "#home",

        symbol: "✳",

        accent: "#ed101b",

        foreground: "#080808",

        background: "#242424",

        font: "Anton",

        fontFamily: "'Anton', sans-serif",

        colors: [
            "#ed101b",
            "#080808",
            "#e8e4da"
        ],

        tech: [
            "HTML",
            "CSS",
            "JAVASCRIPT",
            "GSAP"
        ],

        code: `gsap.timeline()
    .from(".heading", {
        y: 100,
        opacity: 0,
        duration: 1
    });`

    },


    // ====================================
    // MEDIRUSH
    // ====================================

    {
        title: "MEDIRUSH.",

        titleLines: [
            "MEDI",
            "RUSH."
        ],

        category: "HEALTHCARE EXPERIENCE",

        description:
            "A healthcare-focused digital project exploring clear interfaces, accessible information and responsive design.",

        // IMAGE FILENAMES UNCHANGED

        desktop:
            "assets/images/digital-lab/tea-desktop.webp",

        mobile:
            "assets/images/digital-lab/tea-mobile.webp",

        domain: "medirush",

        url: "https://medirush-mu.vercel.app/",

        symbol: "✚",

        accent: "#164fce",

        foreground: "#ffffff",

        background: "#102344",

        font: "DM Sans",

        fontFamily: "'DM Sans', sans-serif",

        colors: [
            "#164fce",
            "#071b38",
            "#e8f4ff"
        ],

        tech: [
            "HTML",
            "CSS",
            "RESPONSIVE DESIGN"
        ],

        code: `.healthcare-layout {
    display: grid;
    gap: 24px;
    grid-template-columns:
        repeat(auto-fit,
            minmax(240px, 1fr));
}`

    },


    // ====================================
    // RENTNEAR
    // ====================================

    {
        title: "RENTNEAR.",

        titleLines: [
            "RENT",
            "NEAR."
        ],

        category: "RENTAL PLATFORM",

        description:
            "A rental-focused digital experience exploring intuitive browsing, organised information and user-friendly interfaces.",

        // IMAGE FILENAMES UNCHANGED

        desktop:
            "assets/images/digital-lab/themepark-desktop.webp",

        mobile:
            "assets/images/digital-lab/themepark-mobile.webp",

        domain: "rentnear",

        url: "https://rentnear-nine.vercel.app/",

        symbol: "⌂",

        accent: "#d5e968",

        foreground: "#080808",

        background: "#263323",

        font: "DM Sans",

        fontFamily: "'DM Sans', sans-serif",

        colors: [
            "#d5e968",
            "#19251d",
            "#f5f5e8"
        ],

        tech: [
            "HTML",
            "CSS",
            "JAVASCRIPT"
        ],

        code: `const visibleListings =
    listings.filter(item =>
        item.available
    );

renderListings(
    visibleListings
);`

    }

];
// ========================================
// DIGITAL LAB — INTERACTIVE ARCHIVE
// ========================================

function digitalLabAnimation() {

    const section =
        document.querySelector("#development");

    if (!section) return;

    if (
        section.dataset.dlaInitialized === "true"
    ) return;


    // ====================================
    // DOM ELEMENTS
    // ====================================

    const $ = selector =>
        section.querySelector(selector);

    const $$ = selector =>
        Array.from(
            section.querySelectorAll(selector)
        );


    const container = $(".dla-container");

    const archive = $(".dla-archive");

    const deck = $("#dlaDeck");

    const workbench = $(".dla-workbench");

    const stage = $(".dla-stage");

    const scene = $(".dla-scene");

    const browser = $(".dla-browser");

    const phone = $(".dla-phone");

    const number = $(".dla-stage-number");

    const blueprint = $(".dla-blueprint");

    const layers = $$(".dla-layer");

    const pieces = $$(".dla-piece");

    const curtain = $(".dla-curtain");

    const shutters = $$(".dla-curtain > div");

    const projectInfo = $(".dla-project-info");

    const closeButton = $(".dla-close");

    const modeButtons = $$("[data-dla-mode]");


    if (

        !container ||
        !archive ||
        !deck ||
        !workbench ||
        !stage ||
        !scene

    ) return;


    section.dataset.dlaInitialized = "true";


    // ====================================
    // ANIMATION CONFIGURATION
    // ====================================

    const hasGSAP =
        typeof gsap !== "undefined";

    const hasFlip =
        hasGSAP &&
        typeof Flip !== "undefined";

    const reduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    const finePointer = window.matchMedia(
        "(hover: hover) and (pointer: fine)"
    ).matches;


    if (hasFlip) {

        gsap.registerPlugin(Flip);

    }


    // ====================================
    // LOCAL STATE
    // ====================================

    let currentIndex = 0;

    let isOpen = false;

    let transitioning = false;

    let currentMode = "experience";

    let activeTimeline = null;

    let blueprintTimeline = null;

    let activeGhost = null;

    let returnFocus = null;

    let pointerStart = null;


    // ====================================
    // HELPER FUNCTIONS
    // ====================================

    function formatNumber(number) {

        return String(number)
            .padStart(2, "0");

    }


    function text(selector, value) {

        const element = $(selector);

        if (element) {

            element.textContent = value;

        }

    }


    function setImage(element, source, alt) {

        if (!element) return;

        element.alt = alt || "";

        element.src = source;

    }


    // ====================================
    // IMAGE ERROR FALLBACK
    // ====================================

    section.addEventListener("error", event => {

        const image = event.target;

        if (!(image instanceof HTMLImageElement)) {

            return;

        }

        image.style.opacity = "0";

    }, true);


    section.addEventListener("load", event => {

        const image = event.target;

        if (image instanceof HTMLImageElement) {

            image.style.removeProperty("opacity");

        }

    }, true);


    // ====================================
    // RENDER ARCHIVE CARTRIDGES
    // ====================================

    function renderArchive() {

        deck.replaceChildren();


        labProjects.forEach((project, index) => {

            const card =
                document.createElement("button");

            card.type = "button";

            card.className = "dla-card";

            card.dataset.index = index;

            card.dataset.cursor = "EXTRACT";

            card.setAttribute(
                "aria-label",
                `Extract ${project.title}`
            );


            card.style.setProperty(

                "--card-bg",

                project.accent

            );

            card.style.setProperty(

                "--card-fg",

                project.foreground

            );


            card.innerHTML = `

                <div class="dla-card-top">

                    <span>
                        FILE / 00${index + 1}
                    </span>

                    <span class="dla-card-arrow">
                        ↗
                    </span>

                </div>


                <div
                    class="dla-card-art"
                    aria-hidden="true">

                    ${project.symbol}

                </div>


                <div class="dla-card-preview">

                    <div class="dla-mini-bar">

                        <i></i>
                        <i></i>
                        <i></i>

                    </div>

                    <img
                        src="${project.desktop}"
                        alt=""
                        draggable="false"
                        loading="lazy">

                </div>


                <div class="dla-card-title">

                    ${project.titleLines.map(line =>

                `<span>${line}</span>`

            ).join("")}

                </div>


                <div class="dla-card-footer">

                    <span class="dla-card-category">

                        ${project.category}

                    </span>

                    <div class="dla-card-bottom">

                        <span
                            class="dla-barcode"
                            aria-hidden="true">
                        </span>

                        <span>EXTRACT ↗</span>

                    </div>

                </div>

            `;


            deck.appendChild(card);


            card.addEventListener("click", () => {

                openProject(index);

            });


            setupCardHover(card);

        });

    }


    // ====================================
    // CARTRIDGE 3D HOVER
    // ====================================

    function setupCardHover(card) {

        if (

            !hasGSAP ||
            reduced ||
            !finePointer

        ) return;


        const rotateX = gsap.quickTo(card, "rotationX", {

            duration: 0.5,

            ease: "power3.out"

        });


        const rotateY = gsap.quickTo(card, "rotationY", {

            duration: 0.5,

            ease: "power3.out"

        });


        const moveY = gsap.quickTo(card, "y", {

            duration: 0.5,

            ease: "power3.out"

        });


        card.addEventListener("pointermove", event => {

            if (

                transitioning ||
                isOpen ||
                event.pointerType === "touch"

            ) return;


            const rect =
                card.getBoundingClientRect();

            const x =

                (event.clientX - rect.left) /
                rect.width;

            const y =

                (event.clientY - rect.top) /
                rect.height;


            rotateX((0.5 - y) * 12);

            rotateY((x - 0.5) * 14);

            moveY(-10);


            card.style.setProperty(

                "--mx",

                `${x * 100}%`

            );

            card.style.setProperty(

                "--my",

                `${y * 100}%`

            );

        });


        card.addEventListener("pointerleave", () => {

            rotateX(0);

            rotateY(0);

            moveY(0);

        });


        card.resetTilt = () => {

            rotateX(0);

            rotateY(0);

            moveY(0);

        };

    }


    // ====================================
    // POPULATE PROJECT WORKBENCH
    // ====================================

    function renderProject(index) {

        const project = labProjects[index];

        if (!project) return;


        currentIndex = index;


        workbench.style.setProperty(

            "--project-color",

            project.accent

        );

        workbench.style.setProperty(

            "--project-bg",

            project.background

        );


        text(

            "#dlaFileNumber",

            `EXTRACTED FILE / 00${index + 1}`

        );


        text(

            ".dla-stage-number",

            `${formatNumber(index + 1)}.`

        );


        text("#dlaDomain", project.domain);


        text(

            "#dlaCategory",

            `${formatNumber(index + 1)} / ${project.category}`

        );


        text("#dlaProjectTitle", project.title);

        text("#dlaDescription", project.description);

        text("#dlaCode", project.code);

        text("#dlaFontName", project.font);


        text(

            "#dlaCounter",

            `${formatNumber(index + 1)} / ${formatNumber(labProjects.length)}`

        );


        setImage(

            $("#dlaDesktop"),

            project.desktop,

            `${project.title} desktop preview`

        );


        setImage(

            $("#dlaMobile"),

            project.mobile,

            `${project.title} mobile preview`

        );


        setImage(

            $("#dlaLayerImage"),

            project.desktop,

            ""

        );


        $("#dlaFontPreview").style.fontFamily =
            project.fontFamily;


        // TECHNOLOGIES

        const techContainer = $("#dlaTech");

        techContainer.replaceChildren();


        project.tech.forEach(technology => {

            const span =
                document.createElement("span");

            span.textContent = technology;

            techContainer.appendChild(span);

        });


        // COLOR PALETTE

        const colorContainer = $("#dlaColors");

        colorContainer.replaceChildren();


        project.colors.forEach(color => {

            const swatch =
                document.createElement("div");

            swatch.className = "dla-swatch";

            swatch.style.backgroundColor = color;

            swatch.title = color;

            swatch.setAttribute(
                "aria-label",
                color
            );

            colorContainer.appendChild(swatch);

        });


        // LIVE PROJECT LINK

        const live = $("#dlaLive");

        live.hidden = !project.url;


        if (project.url) {

            live.href = project.url;


            if (project.url.startsWith("#")) {

                live.removeAttribute("target");

            } else {

                live.target = "_blank";

            }

        } else {

            live.removeAttribute("href");

        }

    }


    // ====================================
    // RESET ANIMATION STATES
    // ====================================

    function resetScene() {

        if (!hasGSAP) return;


        gsap.set(scene, {

            rotationX: 0,

            rotationY: 0

        });


        gsap.set(browser, {

            x: 0,
            y: 0,

            scale: 1,
            xPercent: 0,
            rotationX: 0,
            rotationY: 0,
            rotationZ: 0,

            autoAlpha: 1


        });


        gsap.set(phone, {

            x: 0,
            y: 0,
            z: 60,

            rotation: 0,

            scale: 1,

            autoAlpha: 1

        });


        gsap.set(layers, {

            x: 0,
            y: 0,
            z: 0,

            scale: 1,

            rotationX: 0,
            rotationY: 0,
            rotationZ: 0,

            autoAlpha: 0

        });


        gsap.set(blueprint, {

            autoAlpha: 0

        });


        gsap.set(pieces, {

            x: 0,
            y: 0,

            scale: 1,

            autoAlpha: 1

        });


        gsap.set(number, {

            x: 0,

            y: 0

        });

    }


    function resetMode() {

        blueprintTimeline?.kill();

        blueprintTimeline = null;


        currentMode = "experience";

        blueprint.inert = true;


        modeButtons.forEach(button => {

            const active =

                button.dataset.dlaMode ===
                "experience";

            button.classList.toggle(

                "active",

                active

            );

            button.setAttribute(

                "aria-pressed",

                String(active)

            );

        });


        stage.classList.remove("is-blueprint");


        resetScene();


        if (!hasGSAP) {

            blueprint.style.visibility = "hidden";

            blueprint.style.opacity = "0";

            layers.forEach(layer => {

                layer.style.visibility = "hidden";

                layer.style.opacity = "0";

            });

        }

    }


    // ====================================
    // CREATE FLIP EXTRACTION CLONE
    // ====================================

    function placeGhost(ghost, rect) {

        const bounds =
            container.getBoundingClientRect();


        Object.assign(ghost.style, {

            left: `${rect.left - bounds.left}px`,

            top: `${rect.top - bounds.top}px`,

            width: `${rect.width}px`,

            height: `${rect.height}px`

        });

    }


    function createGhost(card, rect) {

        activeGhost?.remove();


        const ghost = card.cloneNode(true);


        ghost.classList.add("dla-ghost");

        ghost.removeAttribute("data-index");

        ghost.removeAttribute("data-cursor");

        ghost.setAttribute("aria-hidden", "true");

        ghost.inert = true;

        ghost.tabIndex = -1;


        container.appendChild(ghost);


        if (hasGSAP) {

            gsap.set(ghost, {

                clearProps: "transform"

            });

        }


        placeGhost(ghost, rect);


        activeGhost = ghost;


        return ghost;

    }


    function removeGhost() {

        activeGhost?.remove();

        activeGhost = null;

    }


    // ====================================
    // OPEN PROJECT — FLIP EXTRACTION
    // ====================================

    function openProject(index) {

        if (

            isOpen ||
            transitioning ||
            !labProjects[index]

        ) return;


        transitioning = true;

        currentIndex = index;


        const card = deck.querySelector(

            `[data-index="${index}"]`

        );


        if (!card) {

            transitioning = false;

            return;

        }


        returnFocus = card;


        const cardRect =
            card.getBoundingClientRect();


        let ghost = null;

        let flipState = null;


        if (hasFlip && !reduced) {

            ghost = createGhost(card, cardRect);

            flipState = Flip.getState(ghost);

        }


        resetMode();

        renderProject(index);


        archive.hidden = true;

        workbench.hidden = false;


        isOpen = true;


        function finishOpen() {

            removeGhost();

            transitioning = false;


            closeButton?.focus({

                preventScroll: true

            });

        }


        if (!hasGSAP || reduced) {

            finishOpen();

            return;

        }


        gsap.set(stage, {

            autoAlpha: 0

        });


        gsap.set(projectInfo, {

            autoAlpha: 0,

            y: 30

        });


        const tl = gsap.timeline({

            onComplete: finishOpen

        });


        activeTimeline = tl;


        if (ghost && flipState) {

            const stageRect =
                stage.getBoundingClientRect();


            placeGhost(ghost, stageRect);


            tl.add(

                Flip.from(flipState, {

                    duration: 0.8,

                    ease: "power4.inOut",

                    absolute: false,

                    paused: true

                }).paused(false),

                0

            );


            tl.to(ghost, {

                autoAlpha: 0,

                duration: 0.35

            }, 0.65);

        }


        const revealTime = ghost ? 0.55 : 0;


        tl.to(stage, {

            autoAlpha: 1,

            duration: 0.4

        }, revealTime);


        tl.fromTo(browser, {

            y: 65,

            scale: 0.8,

            rotationY: -15,

            autoAlpha: 0

        }, {

            y: 0,

            scale: 1,

            rotationY: 0,

            autoAlpha: 1,

            duration: 1,

            ease: "expo.out"

        }, revealTime + 0.1);


        tl.fromTo(phone, {

            x: 90,

            y: 50,

            rotation: 12,

            autoAlpha: 0

        }, {

            x: 0,

            y: 0,

            rotation: 0,

            autoAlpha: 1,

            duration: 0.9,

            ease: "power4.out"

        }, revealTime + 0.25);


        tl.to(projectInfo, {

            autoAlpha: 1,

            y: 0,

            duration: 0.7,

            ease: "power3.out"

        }, revealTime + 0.2);

    }


    // ====================================
    // CLOSE PROJECT — RETURN TO ARCHIVE
    // ====================================

    function closeProject() {

        if (!isOpen || transitioning) return;


        transitioning = true;


        resetMode();


        function finishClose() {

            removeGhost();


            workbench.hidden = true;

            archive.hidden = false;


            isOpen = false;

            transitioning = false;


            if (hasGSAP) {

                gsap.set(deck.children, {

                    clearProps: "transform,opacity,visibility"

                });

            }


            const focusTarget = deck.querySelector(

                `[data-index="${currentIndex}"]`

            ) || returnFocus;


            focusTarget?.focus({

                preventScroll: true

            });

        }


        if (!hasGSAP || reduced) {

            finishClose();

            return;

        }


        const card = deck.querySelector(

            `[data-index="${currentIndex}"]`

        );


        if (!card || !hasFlip) {

            activeTimeline = gsap.to(workbench, {

                autoAlpha: 0,

                duration: 0.35,

                onComplete() {

                    gsap.set(workbench, {

                        clearProps: "opacity,visibility"

                    });

                    finishClose();

                }

            });

            return;

        }


        const stageRect =
            stage.getBoundingClientRect();


        const ghost =
            createGhost(card, stageRect);


        const flipState =
            Flip.getState(ghost);


        // Return to the normal document layout.

        workbench.hidden = true;

        archive.hidden = false;


        const cardRect =
            card.getBoundingClientRect();


        placeGhost(ghost, cardRect);


        gsap.set(card, {

            autoAlpha: 0

        });


        activeTimeline = Flip.from(flipState, {

            duration: 0.85,

            ease: "power4.inOut",

            absolute: false,

            onComplete() {

                gsap.set(card, {

                    autoAlpha: 1

                });


                finishClose();

            }

        });

    }


    // ====================================
    // PROJECT SWITCHING — SHUTTER WIPE
    // ====================================

    function switchProject(direction) {

        if (!isOpen || transitioning) return;


        const nextIndex =

            (

                currentIndex +

                direction +

                labProjects.length

            ) % labProjects.length;


        if (nextIndex === currentIndex) return;


        transitioning = true;


        resetMode();


        if (!hasGSAP || reduced) {

            renderProject(nextIndex);

            transitioning = false;

            return;

        }


        gsap.set(curtain, {

            autoAlpha: 1

        });


        gsap.set(shutters, {

            scaleY: 0,

            transformOrigin: direction > 0

                ? "bottom"

                : "top",

            backgroundColor:
                labProjects[nextIndex].accent

        });


        const tl = gsap.timeline({

            onComplete() {

                gsap.set(curtain, {

                    autoAlpha: 0

                });


                transitioning = false;

            }

        });


        activeTimeline = tl;


        // PHASE 01 — OLD PROJECT EXITS

        tl.to(browser, {

            x: direction * -80,

            scale: 0.92,

            duration: 0.45,

            ease: "power3.in"

        }, 0);


        tl.to(phone, {

            x: direction * -60,

            rotation: -8 * direction,

            duration: 0.45

        }, 0);


        // PHASE 02 — SHUTTERS CLOSE

        tl.to(shutters, {

            scaleY: 1,

            duration: 0.4,

            stagger: {

                each: 0.05,

                from: direction > 0

                    ? "start"

                    : "end"

            },

            ease: "power4.inOut"

        }, 0);


        tl.to(projectInfo, {

            autoAlpha: 0,

            y: -12,

            duration: 0.25

        }, 0.1);


        // PHASE 03 — CHANGE PROJECT DATA

        tl.call(() => {

            renderProject(nextIndex);

            resetScene();

        });


        tl.addLabel("reveal");


        // PHASE 04 — SHUTTERS OPEN

        tl.set(shutters, {

            transformOrigin: direction > 0

                ? "top"

                : "bottom"

        }, "reveal");


        tl.to(shutters, {

            scaleY: 0,

            duration: 0.5,

            stagger: {

                each: 0.05,

                from: direction > 0

                    ? "start"

                    : "end"

            },

            ease: "power4.inOut"

        }, "reveal");


        // PHASE 05 — NEW PROJECT RECONSTRUCTS

        tl.fromTo(browser, {

            x: direction * 90,

            scale: 0.85,

            rotationY: direction * -12

        }, {

            x: 0,

            scale: 1,

            rotationY: 0,

            duration: 0.85,

            ease: "expo.out",

            immediateRender: false

        }, "reveal+=0.1");


        tl.fromTo(phone, {

            x: direction * 100,

            y: 40,

            rotation: direction * 10

        }, {

            x: 0,

            y: 0,

            rotation: 0,

            duration: 0.8,

            ease: "expo.out",

            immediateRender: false

        }, "reveal+=0.18");


        tl.fromTo(projectInfo, {

            y: 25,

            autoAlpha: 0

        }, {

            y: 0,

            autoAlpha: 1,

            duration: 0.65,

            ease: "power3.out",

            immediateRender: false

        }, "reveal");

    }


    // ====================================
    // BLUEPRINT MODE
    // ====================================

    function setMode(mode) {

        if (

            !isOpen ||
            transitioning ||
            currentMode === mode

        ) return;


        const isBlueprint =

            mode === "blueprint";


        currentMode = mode;


        stage.classList.toggle(

            "is-blueprint",

            isBlueprint

        );


        blueprint.inert = !isBlueprint;


        modeButtons.forEach(button => {

            const active =

                button.dataset.dlaMode === mode;


            button.classList.toggle(

                "active",

                active

            );


            button.setAttribute(

                "aria-pressed",

                String(active)

            );

        });


        if (!hasGSAP) {

            blueprint.style.opacity =
                isBlueprint ? "1" : "0";

            blueprint.style.visibility =
                isBlueprint ? "visible" : "hidden";

            return;

        }


        blueprintTimeline?.kill();


        const duration = reduced ? 0 : 0.85;


        const tl = gsap.timeline({

            defaults: {

                duration,

                ease: "power3.inOut",

                overwrite: "auto"

            }

        });


        blueprintTimeline = tl;


        if (isBlueprint) {

            // DECONSTRUCT BROWSER

            tl.to(browser, {

                xPercent: -12,

                scale: 0.75,

                rotationY: -28,

                rotationX: 12,

                autoAlpha: 0.35

            }, 0);


            // EXPLODE DESIGN LAYERS

            layers.forEach((layer, index) => {

                tl.to(layer, {

                    autoAlpha: 0.85,

                    x: -(index + 1) * 35,

                    y: (index - 1) * 45,

                    z: (index + 1) * 85,

                    scale: 0.75,

                    rotationY: -28,

                    rotationX: 12,

                    rotationZ: -5

                }, index * 0.08);

            });


            // MOBILE MOVES TO SIDE

            tl.to(phone, {

                x: 30,

                rotation: 12,

                scale: 0.8,

                autoAlpha: 0.3

            }, 0);


            // SHOW TECHNICAL INFORMATION

            tl.to(blueprint, {

                autoAlpha: 1,

                duration: reduced ? 0 : 0.4

            }, 0.2);


            tl.fromTo(pieces, {

                y: 35,

                scale: 0.85,

                autoAlpha: 0

            }, {

                y: 0,

                scale: 1,

                autoAlpha: 1,

                stagger: reduced ? 0 : 0.08,

                ease: "expo.out"

            }, 0.2);


        } else {

            // REASSEMBLE WEBSITE

            tl.to(blueprint, {

                autoAlpha: 0,

                duration: reduced ? 0 : 0.3

            }, 0);


            tl.to(layers, {

                x: 0,

                y: 0,

                z: 0,

                scale: 1,

                rotationX: 0,

                rotationY: 0,

                rotationZ: 0,

                autoAlpha: 0

            }, 0);


            tl.to(browser, {

                x: 0,

                xPercent: 0,

                y: 0,

                scale: 1,

                rotationX: 0,

                rotationY: 0,

                autoAlpha: 1

            }, 0);


            tl.to(phone, {

                x: 0,

                y: 0,

                rotation: 0,

                scale: 1,

                autoAlpha: 1

            }, 0);

        }

    }


    // ====================================
    // WORKBENCH MOUSE PARALLAX
    // ====================================

    function setupWorkbenchHover() {

        if (

            !hasGSAP ||
            reduced ||
            !finePointer

        ) return;


        const sceneX = gsap.quickTo(

            scene,

            "rotationX",

            {

                duration: 0.7,

                ease: "power3.out"

            }

        );


        const sceneY = gsap.quickTo(

            scene,

            "rotationY",

            {

                duration: 0.7,

                ease: "power3.out"

            }

        );


        const numberX = gsap.quickTo(

            number,

            "x",

            {

                duration: 0.8,

                ease: "power3.out"

            }

        );


        const numberY = gsap.quickTo(

            number,

            "y",

            {

                duration: 0.8,

                ease: "power3.out"

            }

        );


        stage.addEventListener(

            "pointermove",

            event => {

                if (

                    !isOpen ||
                    transitioning ||
                    event.pointerType === "touch"

                ) return;


                const rect =
                    stage.getBoundingClientRect();


                const x =

                    (event.clientX - rect.left) /
                    rect.width - 0.5;


                const y =

                    (event.clientY - rect.top) /
                    rect.height - 0.5;


                sceneY(x * 14);

                sceneX(y * -10);


                numberX(x * -40);

                numberY(y * -25);

            }

        );


        stage.addEventListener(

            "pointerleave",

            () => {

                sceneX(0);

                sceneY(0);

                numberX(0);

                numberY(0);

            }

        );

    }


    // ====================================
    // MAGNETIC BUTTON
    // ====================================

    function setupMagneticButton() {

        if (

            !hasGSAP ||
            reduced ||
            !finePointer

        ) return;


        const button = $("#dlaLive");

        if (!button) return;


        const xTo = gsap.quickTo(button, "x", {

            duration: 0.4,

            ease: "power3.out"

        });


        const yTo = gsap.quickTo(button, "y", {

            duration: 0.4,

            ease: "power3.out"

        });


        button.addEventListener(

            "pointermove",

            event => {

                const rect =
                    button.getBoundingClientRect();


                xTo(

                    (

                        event.clientX -

                        rect.left -

                        rect.width / 2

                    ) * 0.22

                );


                yTo(

                    (

                        event.clientY -

                        rect.top -

                        rect.height / 2

                    ) * 0.22

                );

            }

        );


        button.addEventListener(

            "pointerleave",

            () => {

                xTo(0);

                yTo(0);

            }

        );

    }


    // ====================================
    // LOCAL HORIZONTAL SWIPE
    // NO WHEEL INTERCEPTION
    // ====================================

    stage.addEventListener("pointerdown", event => {

        if (

            !isOpen ||
            transitioning ||
            event.button !== 0 ||
            !event.isPrimary ||
            event.target.closest("button, a")

        ) return;


        pointerStart = {

            id: event.pointerId,

            x: event.clientX,

            y: event.clientY

        };

    });


    stage.addEventListener("pointerup", event => {

        if (

            !pointerStart ||
            pointerStart.id !== event.pointerId

        ) return;


        const dx =

            event.clientX - pointerStart.x;

        const dy =

            event.clientY - pointerStart.y;


        pointerStart = null;


        // Ignore vertical gestures.

        if (

            Math.abs(dx) < 65 ||

            Math.abs(dx) <
            Math.abs(dy) * 1.5

        ) return;


        switchProject(dx < 0 ? 1 : -1);

    });


    stage.addEventListener(

        "pointercancel",

        () => {

            pointerStart = null;

        }

    );


    stage.addEventListener(

        "pointerleave",

        () => {

            pointerStart = null;

        }

    );


    // ====================================
    // PROJECT CONTROLS
    // ====================================

    closeButton.addEventListener(

        "click",

        closeProject

    );


    $(".dla-next").addEventListener(

        "click",

        () => switchProject(1)

    );


    $(".dla-prev").addEventListener(

        "click",

        () => switchProject(-1)

    );


    modeButtons.forEach(button => {

        button.addEventListener("click", () => {

            setMode(button.dataset.dlaMode);

        });

    });


    // LOCAL KEYBOARD CONTROLS ONLY

    workbench.addEventListener("keydown", event => {

        if (!isOpen || transitioning) return;


        if (event.key === "Escape") {

            event.preventDefault();

            closeProject();

        }


        if (event.key === "ArrowRight") {

            event.preventDefault();

            switchProject(1);

        }


        if (event.key === "ArrowLeft") {

            event.preventDefault();

            switchProject(-1);

        }

    });


    // ========================================
    // DIGITAL LAB — SCROLL TRANSITIONS
    // ========================================

    function setupEntryAnimation() {

        if (

            !hasGSAP ||

            reduced ||

            typeof ScrollTrigger === "undefined"

        ) return;


        gsap.registerPlugin(ScrollTrigger);


        const introScreen = $(".dla-intro-screen");

        const heading = $(".dla-heading");

        const exhibition = $(".dla-exhibition-screen");

        const scrollCue = $(".dla-intro-scroll");


        if (!introScreen || !heading || !exhibition) {

            return;

        }


        // ====================================
        // PHASE 01 — INTRO HEADING REVEAL
        // ====================================

        const introTimeline = gsap.timeline({

            scrollTrigger: {

                trigger: introScreen,

                start: "top 85%",

                once: true

            }

        });


        introTimeline.from(

            $$(".dla-heading-title h2"),

            {

                yPercent: 115,

                rotation: 3,

                duration: 1.2,

                stagger: 0.12,

                ease: "expo.out"

            },

            0

        );


        introTimeline.from(

            $(".dla-heading-meta"),

            {

                y: 30,

                opacity: 0,

                duration: 0.9,

                ease: "power3.out"

            },

            0.3

        );


        if (scrollCue) {

            introTimeline.from(

                scrollCue,

                {

                    opacity: 0,

                    y: 15,

                    duration: 0.6

                },

                0.6

            );

        }


        // ====================================
        // PHASE 02 — INTRO SCROLL EXIT
        // ====================================

        const exitTimeline = gsap.timeline({

            scrollTrigger: {

                id: "dla-intro-exit",

                trigger: introScreen,

                start: "top top",

                end: "bottom 30%",

                scrub: true,

                invalidateOnRefresh: true

            }

        });


        exitTimeline.fromTo(

            heading,

            {

                y: 0,

                scale: 1,

                autoAlpha: 1

            },

            {

                y: () => -window.innerHeight * 0.20,

                scale: 0.82,

                autoAlpha: 0,

                duration: 1,

                ease: "none",

                immediateRender: false

            },

            0

        );


        if (scrollCue) {

            exitTimeline.to(

                scrollCue,

                {

                    autoAlpha: 0,

                    duration: 0.4,

                    ease: "none"

                },

                0

            );

        }


        // ====================================
        // PHASE 03 — CARTRIDGE ARRIVAL
        // ====================================

        gsap.fromTo(

            Array.from(deck.children),

            {

                opacity: 0

            },

            {

                opacity: 1,

                duration: 0.9,

                stagger: 0.12,

                ease: "power4.out",

                scrollTrigger: {

                    trigger: exhibition,

                    start: "top 65%",

                    once: true

                },

                onComplete() {

                    gsap.set(deck.children, {

                        clearProps: "opacity"

                    });

                }

            }

        );

    }

    // ====================================
    // LOCAL LAYOUT REFRESH
    // ====================================

    let refreshFrame = 0;


    if (

        typeof ResizeObserver !== "undefined" &&

        typeof ScrollTrigger !== "undefined"

    ) {

        let previousHeight = Math.round(

            container.getBoundingClientRect().height

        );


        const observer = new ResizeObserver(() => {

            const height = Math.round(

                container.getBoundingClientRect().height

            );


            if (Math.abs(height - previousHeight) < 2) {

                return;

            }


            previousHeight = height;


            cancelAnimationFrame(refreshFrame);


            function refreshLayout() {

                if (

                    transitioning ||

                    window.portfolioNavJump ||

                    document.querySelector("#hgMenu")?.open ||

                    ScrollTrigger.isRefreshing

                ) {

                    refreshFrame =
                        requestAnimationFrame(refreshLayout);

                    return;

                }


                ScrollTrigger.refresh();

            }


            refreshFrame =
                requestAnimationFrame(refreshLayout);

        });


        observer.observe(container);

    }


    // ====================================
    // INITIALIZATION
    // ====================================

    renderArchive();

    setupWorkbenchHover();

    setupMagneticButton();

    setupEntryAnimation();


    // No pinning.
    // No global wheel listeners.
    // No document overflow manipulation.
    // No forced scrolling.

}