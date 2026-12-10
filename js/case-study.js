function initUXCaseStudies() {

    if (document.querySelector("#uxCaseStudy")) return;

    const links = document.querySelectorAll(
        ".ux-journey .tnp-case-link"
    );

    if (!links.length) return;

    const root = document.documentElement;

    const reduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;


    // =====================================
    // PROJECT DATABASE
    // =====================================

    const projects = {

        tnp: {

            number: "01",

            name: "T&P PORTAL.",

            headline: "REIMAGINING",

            highlight: "PLACEMENTS.",

            category: "DIGITAL PRODUCT DESIGN",

            accent: "#7195ff",

            subtitle: "Training & Placement Cell — RGPV",

            description:
                "A unified digital product designed to bring " +
                "placement opportunities and student workflows " +
                "into a cohesive experience.",

            role: "UI/UX Designer",

            platform: "Mobile App & Website",

            tools: "Figma",

            year: "2026",

            challengeTitle:
                "SIMPLIFYING THE PLACEMENT JOURNEY.",

            challenge:
                "The project explores how students can access " +
                "placement information, job opportunities, " +
                "academic details and assessment results " +
                "through a more organised digital interface.",

            approachTitle:
                "DESIGNING A CONNECTED EXPERIENCE.",

            approach:
                "The design focuses on clear navigation, " +
                "consistent interface components and an " +
                "accessible visual hierarchy across the " +
                "student application and web experience.",

            features: [

                {
                    title: "Student Dashboard",
                    text: "A central overview of important student information."
                },

                {
                    title: "Placement Opportunities",
                    text: "A structured interface for discovering available opportunities."
                },

                {
                    title: "Academic Information",
                    text: "Organised presentation of academic details."
                },

                {
                    title: "Test Reports",
                    text: "A clear visual presentation of assessment results."
                }

            ],

            contribution:
                "Contributed to interface design, wireframes, " +
                "prototyping and high-fidelity screens for " +
                "the student app and web experience.",

            outcome:
                "A cohesive interface design concept connecting " +
                "placement-related student workflows across " +
                "mobile and desktop platforms."

        },


        rozgar: {

            number: "02",

            name: "ROZGARPASS.",

            headline: "SKILLS MEET",

            highlight: "OPPORTUNITY.",

            category: "HUMAN-CENTRED PRODUCT DESIGN",

            accent: "#ed101b",

            subtitle: "Employment & Skill Development",

            description:
                "A mobile platform concept connecting " +
                "blue-collar workers with employment " +
                "opportunities through accessible digital design.",

            role: "UI/UX Design — Team Project",

            platform: "Mobile Application",

            tools: "Figma",

            year: "2025",

            challengeTitle:
                "MAKING OPPORTUNITIES MORE ACCESSIBLE.",

            challenge:
                "The project explores the challenges involved " +
                "in discovering suitable employment opportunities " +
                "and communicating practical skills through " +
                "digital platforms.",

            approachTitle:
                "DESIGNING AROUND THE WORKFORCE.",

            approach:
                "The proposed experience combines simplified " +
                "onboarding, worker profiles, skill assessment " +
                "and employment discovery within an accessible " +
                "mobile interface.",

            features: [

                {
                    title: "Simplified Onboarding",
                    text: "An approachable entry point for new workers."
                },

                {
                    title: "Skill Assessment",
                    text: "A proposed way to demonstrate practical capabilities."
                },

                {
                    title: "Digital Certification",
                    text: "A concept for communicating verified skills."
                },

                {
                    title: "Job Discovery",
                    text: "A dedicated experience for exploring relevant opportunities."
                }

            ],

            contribution:
                "Contributed to the collaborative design process " +
                "for a worker-focused digital product, with an " +
                "emphasis on interface and visual experience.",

            outcome:
                "A mobile product concept bringing together " +
                "skill discovery, worker profiles, certification " +
                "and employment opportunities."

        }

    };


    // =====================================
    // CREATE NATIVE FULLSCREEN DIALOG
    // =====================================

    const modal = document.createElement("dialog");

    modal.id = "uxCaseStudy";

    modal.className = "ux-case-study";

    modal.setAttribute(
        "aria-labelledby",
        "csHeadline"
    );


    modal.innerHTML = `

        <header class="cs-header">

            <div class="cs-logo">
                H<span>•</span>G
            </div>

            <span class="cs-header-label">
                SELECTED WORK / UI-UX
            </span>

            <button
                type="button"
                class="cs-close"
                aria-label="Close case study"
            >
                CLOSE <span>×</span>
            </button>

        </header>


        <main class="cs-scroll">

            <section class="cs-hero">

                <div class="cs-container">

                    <div class="cs-eyebrow"></div>

                    <h1 id="csHeadline">

                        <span class="cs-headline-main"></span>

                        <span class="cs-headline-accent"></span>

                    </h1>

                    <p class="cs-subtitle"></p>

                    <p class="cs-description"></p>

                    <div class="cs-hero-images"></div>

                    <div class="cs-meta"></div>

                </div>

            </section>


            <section class="cs-content-section">

                <div class="cs-container cs-editorial-grid">

                    <div class="cs-section-label">

                        <span>01 / THE CHALLENGE</span>

                    </div>

                    <div>

                        <h2 class="cs-challenge-title"></h2>

                        <p class="cs-challenge-text"></p>

                    </div>

                </div>

            </section>


            <section class="cs-content-section">

                <div class="cs-container cs-editorial-grid">

                    <div class="cs-section-label">

                        <span>02 / THE APPROACH</span>

                    </div>

                    <div>

                        <h2 class="cs-approach-title"></h2>

                        <p class="cs-approach-text"></p>

                    </div>

                </div>

            </section>


            <section class="cs-features-section">

                <div class="cs-container">

                    <span class="cs-section-label">
                        03 / PRODUCT FEATURES
                    </span>

                    <h2 class="cs-large-title">
                        BUILT WITH PURPOSE.
                    </h2>

                    <div class="cs-feature-grid"></div>

                </div>

            </section>


            <section class="cs-gallery-section">

                <div class="cs-container">

                    <span class="cs-section-label">
                        04 / FINAL INTERFACE
                    </span>

                    <h2 class="cs-large-title">
                        DESIGN IN ACTION.
                    </h2>

                    <div class="cs-gallery-grid"></div>

                </div>

            </section>


            <section class="cs-content-section">

                <div class="cs-container cs-editorial-grid">

                    <div class="cs-section-label">

                        <span>05 / MY CONTRIBUTION</span>

                    </div>

                    <div>

                        <h2>
                            BEHIND THE PIXELS.
                        </h2>

                        <p class="cs-contribution"></p>

                    </div>

                </div>

            </section>


            <section class="cs-content-section">

                <div class="cs-container cs-editorial-grid">

                    <div class="cs-section-label">

                        <span>06 / DESIGN OUTCOME</span>

                    </div>

                    <div>

                        <h2>
                            FROM IDEA TO INTERFACE.
                        </h2>

                        <p class="cs-outcome"></p>

                    </div>

                </div>

            </section>


            <footer class="cs-footer">

                <div class="cs-container">

                    <span>END OF CASE STUDY.</span>

                    <button
                        type="button"
                        class="cs-back-button"
                    >
                        BACK TO PORTFOLIO ↗
                    </button>

                </div>

            </footer>

        </main>

    `;

    document.body.appendChild(modal);


    // =====================================
    // ELEMENTS
    // =====================================

    const scrollArea = modal.querySelector(".cs-scroll");

    const closeBtn = modal.querySelector(".cs-close");

    const backBtn = modal.querySelector(".cs-back-button");

    const heroImages = modal.querySelector(".cs-hero-images");

    const gallery = modal.querySelector(".cs-gallery-grid");

    const featureGrid = modal.querySelector(".cs-feature-grid");

    const meta = modal.querySelector(".cs-meta");


    // =====================================
    // STATE MANAGEMENT
    // =====================================

    let status = "closed";

    let timeline = null;

    let fallbackTimer = null;

    let revealObserver = null;

    let previousOverflow = "";

    let previousScrollBehavior = "";

    let previousScroll = 0;

    let previousFocus = null;

    let previousLightboxState = false;


    function setText(selector, value) {

        const element = modal.querySelector(selector);

        if (element) {

            element.textContent = value;

        }

    }


    // =====================================
    // GENERATE PROJECT IMAGE
    // =====================================

    function createImage(source, eager = false) {

        const image = document.createElement("img");

        image.src = source.currentSrc || source.src;

        image.alt = source.alt || "Project interface";

        image.loading = eager ? "eager" : "lazy";

        image.decoding = "async";

        image.draggable = false;

        return image;

    }


    // =====================================
    // RENDER PROJECT CONTENT
    // =====================================

    function renderProject(key, section) {

        const project = projects[key];

        if (!project) return false;


        modal.style.setProperty(
            "--cs-accent",
            project.accent
        );


        setText(
            ".cs-header-label",
            `SELECTED WORK / PROJECT ${project.number}`
        );

        setText(
            ".cs-eyebrow",
            `${project.number} / ${project.category}`
        );

        setText(
            ".cs-headline-main",
            project.headline
        );

        setText(
            ".cs-headline-accent",
            project.highlight
        );

        setText(".cs-subtitle", project.subtitle);

        setText(".cs-description", project.description);

        setText(".cs-challenge-title", project.challengeTitle);

        setText(".cs-challenge-text", project.challenge);

        setText(".cs-approach-title", project.approachTitle);

        setText(".cs-approach-text", project.approach);

        setText(".cs-contribution", project.contribution);

        setText(".cs-outcome", project.outcome);


        // =================================
        // PROJECT METADATA
        // =================================

        meta.replaceChildren();

        const metadata = [

            ["ROLE", project.role],

            ["PLATFORM", project.platform],

            ["TOOLS", project.tools],

            ["YEAR", project.year]

        ];


        metadata.forEach(([label, value]) => {

            const item = document.createElement("div");

            item.className = "cs-meta-item";

            const heading = document.createElement("span");

            heading.textContent = label;

            const paragraph = document.createElement("p");

            paragraph.textContent = value;

            item.append(heading, paragraph);

            meta.appendChild(item);

        });


        // =================================
        // PROJECT FEATURES
        // =================================

        featureGrid.replaceChildren();


        project.features.forEach((feature, index) => {

            const card = document.createElement("article");

            card.className = "cs-feature-card";


            const number = document.createElement("span");

            number.textContent =
                String(index + 1).padStart(2, "0");


            const title = document.createElement("h3");

            title.textContent = feature.title;


            const description = document.createElement("p");

            description.textContent = feature.text;


            card.append(number, title, description);

            featureGrid.appendChild(card);

        });


        // =================================
        // USE EXISTING PROJECT MOCKUPS
        // =================================

        const images = [

            ...section.querySelectorAll(".tnp-screen img")

        ];

        heroImages.replaceChildren();

        gallery.replaceChildren();


        // Hero composition

        const featuredImages = key === "tnp"

            ? [

                section.querySelector(".screen-4 img"),

                section.querySelector(".screen-1 img"),

                section.querySelector(".screen-5 img")

            ].filter(Boolean)

            : images.slice(0, 3);


        featuredImages.forEach(image => {

            heroImages.appendChild(
                createImage(image, true)
            );

        });


        // All interface screens

        images.forEach((image, index) => {

            const figure = document.createElement("figure");

            figure.className = "cs-gallery-item";

            figure.appendChild(createImage(image));


            const caption = document.createElement("figcaption");

            caption.textContent =

                String(index + 1).padStart(2, "0") +

                " / " +

                (image.alt || "Interface Preview");

            figure.appendChild(caption);

            gallery.appendChild(figure);

        });


        return true;

    }


    // =====================================
    // SCROLL REVEAL SYSTEM
    // =====================================

    function setupContentReveal() {

        revealObserver?.disconnect();

        const elements = modal.querySelectorAll(

            ".cs-editorial-grid, " +

            ".cs-feature-card, " +

            ".cs-gallery-item, " +

            ".cs-large-title"

        );


        gsap.killTweensOf(elements);


        if (reduced) {

            gsap.set(elements, {
                autoAlpha: 1,
                y: 0
            });

            return;

        }


        gsap.set(elements, {

            autoAlpha: 0,

            y: 45

        });


        revealObserver = new IntersectionObserver(entries => {

            entries.forEach(entry => {

                if (!entry.isIntersecting) return;

                gsap.to(entry.target, {

                    autoAlpha: 1,

                    y: 0,

                    duration: 0.85,

                    ease: "power3.out",

                    overwrite: true

                });


                revealObserver.unobserve(entry.target);

            });

        }, {

            root: scrollArea,

            threshold: 0.08

        });


        elements.forEach(element => {

            revealObserver.observe(element);

        });

    }


    // =====================================
    // OPEN CASE STUDY
    // =====================================

    function openCaseStudy(key, section) {

        if (status !== "closed") return false;

        if (document.querySelector("#hgMenu")?.open) return false;

        if (window.portfolioNavJump) return false;

        if (
            typeof isLightboxOpen !== "undefined" &&
            isLightboxOpen
        ) return false;


        if (!renderProject(key, section)) return false;


        status = "opening";

        previousFocus = document.activeElement;

        previousScroll = window.scrollY;

        previousOverflow = root.style.overflowY;

        previousScrollBehavior = root.style.scrollBehavior;


        try {

            modal.showModal();

        } catch (error) {

            status = "closed";

            console.error("Case study opening error:", error);

            return false;

        }


        // Lock background without destroying previous state

        root.style.overflowY = "hidden";

        root.style.scrollBehavior = "auto";

        document.body.classList.add("ux-case-open");


        // Integrate with existing portfolio controllers

        if (typeof isLightboxOpen !== "undefined") {

            previousLightboxState = isLightboxOpen;

            isLightboxOpen = true;

        }


        scrollArea.scrollTop = 0;

        timeline?.kill();

        clearTimeout(fallbackTimer);


        const heroContent = modal.querySelectorAll(

            ".cs-eyebrow, " +

            ".cs-subtitle, " +

            ".cs-description, " +

            ".cs-meta-item"

        );


        function finishOpen() {

            clearTimeout(fallbackTimer);

            status = "open";

            closeBtn.focus({
                preventScroll: true
            });

        }


        if (reduced) {

            gsap.set(modal, {

                clipPath: "inset(0 0 0 0)",

                opacity: 1

            });

            finishOpen();

            setupContentReveal();

            return true;

        }


        timeline = gsap.timeline({

            onComplete: finishOpen

        });


        // Fullscreen curtain

        timeline.fromTo(modal, {

            clipPath: "inset(100% 0 0 0)",

            opacity: 1

        }, {

            clipPath: "inset(0 0 0 0)",

            duration: 0.85,

            ease: "power4.inOut"

        }, 0);


        // Headline reveal

        timeline.fromTo(

            modal.querySelectorAll("#csHeadline span"),

            {

                y: 100,

                opacity: 0,

                clipPath: "inset(100% 0 0 0)"

            },

            {

                y: 0,

                opacity: 1,

                clipPath: "inset(0 0 0 0)",

                duration: 1.1,

                stagger: 0.12,

                ease: "expo.out"

            },

            0.35

        );


        // Device mockups

        timeline.fromTo(heroImages.children, {

            y: 80,

            scale: 0.8,

            opacity: 0

        }, {

            y: 0,

            scale: 1,

            opacity: 1,

            duration: 1,

            stagger: 0.12,

            ease: "power4.out"

        }, 0.65);


        // Supporting information

        timeline.fromTo(heroContent, {

            y: 25,

            opacity: 0

        }, {

            y: 0,

            opacity: 1,

            duration: 0.65,

            stagger: 0.06,

            ease: "power3.out"

        }, 0.45);


        setupContentReveal();


        fallbackTimer = setTimeout(() => {

            if (status === "opening") {

                timeline?.progress(1);

            }

        }, 3500);


        return true;

    }


    // =====================================
    // RESTORE PORTFOLIO
    // =====================================

    function finishClose() {

        if (status === "closed") return;

        clearTimeout(fallbackTimer);

        timeline?.kill();

        revealObserver?.disconnect();

        gsap.killTweensOf(modal.querySelectorAll("*"));


        status = "closed";


        if (modal.open) {

            modal.close();

        }


        root.style.overflowY = previousOverflow;

        root.style.scrollBehavior = "auto";

        document.body.classList.remove("ux-case-open");


        window.scrollTo({

            top: previousScroll,

            behavior: "instant"

        });


        root.style.scrollBehavior = previousScrollBehavior;


        if (typeof isLightboxOpen !== "undefined") {

            isLightboxOpen = previousLightboxState;

        }


        gsap.set(modal, {

            clearProps: "clipPath,opacity"

        });


        ScrollTrigger.update();


        if (previousFocus?.isConnected) {

            previousFocus.focus({

                preventScroll: true

            });

        }


        previousFocus = null;

    }


    // =====================================
    // CLOSE CASE STUDY
    // =====================================

    function closeCaseStudy() {

        if (

            status === "closed" ||

            status === "closing"

        ) return;


        status = "closing";

        clearTimeout(fallbackTimer);

        timeline?.kill();

        revealObserver?.disconnect();


        if (reduced) {

            finishClose();

            return;

        }


        timeline = gsap.timeline({

            onComplete: finishClose

        });


        // Curtain exits upwards

        timeline.to(modal, {

            clipPath: "inset(0 0 100% 0)",

            duration: 0.75,

            ease: "power4.inOut"

        });


        fallbackTimer = setTimeout(() => {

            if (status === "closing") {

                finishClose();

            }

        }, 2000);

    }

    // =====================================
    // PROJECT LINK EVENTS
    // =====================================

    document.addEventListener("click", event => {

        const link = event.target.closest?.(
            ".ux-journey .tnp-case-link"
        );

        if (!link) return;

        event.preventDefault();
        event.stopImmediatePropagation();

        const section = link.closest(".ux-journey");

        if (!section) return;

        const key = section.classList.contains(
            "rozgar-journey"
        )
            ? "rozgar"
            : "tnp";

        console.log("Opening case study:", key);

        const opened = openCaseStudy(key, section);

        if (!opened) {

            console.warn("Case study opening blocked:", {
                status,
                menuOpen: document.querySelector("#hgMenu")?.open,
                navigationActive: window.portfolioNavJump,
                lightboxActive:
                    typeof isLightboxOpen !== "undefined"
                        ? isLightboxOpen
                        : false
            });

        }

    }, true);

    // =====================================
    // CLOSE EVENTS
    // =====================================

    closeBtn.addEventListener(
        "click",
        closeCaseStudy
    );

    backBtn.addEventListener(
        "click",
        closeCaseStudy
    );


    modal.addEventListener("cancel", event => {

        event.preventDefault();

        closeCaseStudy();

    });


    modal.addEventListener("close", () => {

        if (status !== "closed") {

            finishClose();

        }

    });


    // =====================================
    // INDEPENDENT CASE STUDY SCROLLING
    // =====================================

    modal.addEventListener("wheel", event => {

        if (event.ctrlKey) return;

        event.stopPropagation();

    }, {

        passive: true

    });


    modal.addEventListener("touchmove", event => {

        event.stopPropagation();

    }, {

        passive: true

    });


    // =====================================
    // KEYBOARD PROTECTION
    // =====================================

    window.addEventListener("keydown", event => {

        if (!modal.open) return;

        if (event.key === "Escape") {

            event.preventDefault();

            event.stopImmediatePropagation();

            closeCaseStudy();

        }

    }, true);

}