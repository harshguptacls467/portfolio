/* ========================================
   PORTFOLIO — MAIN CONTROLLER
======================================== */


/* ========================================
   SAFE SECTION INITIALIZATION
======================================== */

function initializeSection(name, callback) {

    try {

        return callback();

    } catch (error) {

        console.error(
            `[Portfolio] ${name} initialization failed:`,
            error
        );

    }

}


/* ========================================
   RESTORE DOCUMENT SCROLLING
======================================== */

function restorePortfolioScrolling() {

    const elements = [
        document.documentElement,
        document.body
    ];

    elements.forEach(element => {

        element.style.removeProperty("overflow");

        element.style.removeProperty("overflow-y");

    });

}


/* ========================================
   SAFE SCROLLTRIGGER REFRESH
======================================== */

let portfolioRefreshFrame = null;

function refreshPortfolioScroll() {

    cancelAnimationFrame(portfolioRefreshFrame);

    portfolioRefreshFrame = requestAnimationFrame(() => {

        portfolioRefreshFrame = null;

        if (

            typeof ScrollTrigger === "undefined"

        ) return;


        if (

            window.portfolioNavJump ||

            document.querySelector("#hgMenu")?.open ||

            ScrollTrigger.isRefreshing

        ) return;


        try {

            ScrollTrigger.sort();

            ScrollTrigger.refresh();

            ScrollTrigger.update();

        } catch (error) {

            console.error(
                "[Portfolio] ScrollTrigger refresh failed:",
                error
            );

        }

    });

}


/* ========================================
   INITIALIZE SCROLL EXPERIENCE
======================================== */

function initializeScroll() {

    if (
        document.body.dataset.scrollInitialized === "true"
    ) return;


    document.body.dataset.scrollInitialized = "true";


    // =====================================
    // RESTORE DOCUMENT SCROLLING
    // =====================================

    restorePortfolioScrolling();


    window.scrollTo({

        top: 0,

        behavior: "instant"

    });


    document.querySelector(".next-section1")?.remove();


    // =====================================
    // 01 / GLOBAL NAVIGATION
    // INITIALIZE BEFORE INTERACTIVE SECTIONS
    // =====================================

    initializeSection(

        "Global Navigation",

        () => globalNavigation()

    );


    // =====================================
    // 02 / NAVBAR HOVER REVEAL
    // =====================================

    initializeSection(

        "Navbar Hover Reveal",

        () => navbarHoverReveal()

    );


    // =====================================
    // 03 / GRAPHIC PROJECT LIGHTBOX
    // =====================================

    const lightbox = initializeSection(

        "Lightbox",

        () => initLightbox()

    );


    // =====================================
    // 04 / ANTI-PORTFOLIO
    // =====================================

    initializeSection(

        "Anti-Portfolio",

        () => antiPortfolioAnimation()

    );


    // =====================================
    // 05 / PERFECTLY IMPERFECT HERO
    // =====================================

    initializeSection(

        "Creative Hero",

        () => perfectHeroAnimation()

    );


    // =====================================
    // 06 / GRAPHIC DESIGN GALLERY
    // =====================================

    initializeSection(

        "Radial Gallery",

        () => radialGallery(lightbox)

    );


    // =====================================
    // 07 / UI/UX JOURNEY
    // =====================================

    initializeSection(

        "UI/UX Journey",

        () => uxJourneyAnimation()

    );


    // =====================================
    // 08 / UX CASE STUDIES
    // =====================================

    initializeSection(

        "UX Case Studies",

        () => initUXCaseStudies()

    );


    // =====================================
    // 09 / DIGITAL LAB
    // =====================================

    initializeSection(

        "Digital Lab",

        () => digitalLabAnimation()

    );


    // =====================================
    // 10 / MOTION MULTIVERSE
    // =====================================

    initializeSection(

        "Motion Lab",

        () => motionLabAnimation()

    );


    // =====================================
    // 11 / MOTION LAB EXIT
    // =====================================

    initializeSection(

        "Motion Lab Exit",

        () => motionLabExitAnimation()

    );


    // =====================================
    // 12 / CREATOR STORY
    // =====================================

    initializeSection(

        "Creator Story",

        () => creatorStoryAnimation()

    );


    // =====================================
    // 13 / PROFESSIONAL EXPERIENCE
    // =====================================

    initializeSection(

        "Professional Journey",

        () => professionalJourneyAnimation()

    );


    // =====================================
    // 14 / SERVICES
    // =====================================

    initializeSection(

        "Services",

        () => portfolioEndingAnimation()

    );


    // =====================================
    // 15 / CONTACT
    // =====================================

    initializeSection(

        "Contact",

        () => contactCinematicEnding()

    );

    // =====================================
    // GLOBAL CUSTOM CURSOR
    // =====================================


    // =====================================
    // RESTORE GLOBAL NAVBAR
    // =====================================

    const navbar = document.querySelector("#hgNavbar");

    const menu = document.querySelector("#hgMenu");


    if (navbar) {

        navbar.classList.remove("is-hidden");

        navbar.inert = false;


        gsap.set(navbar, {

            clearProps: "opacity,visibility,transform"

        });


        // Keep navbar outside animated sections

        if (navbar.parentElement !== document.body) {

            document.body.appendChild(navbar);

        }

    }


    if (menu && menu.parentElement !== document.body) {

        document.body.appendChild(menu);

    }
    if (

        portfolioDevice.isDesktop &&
        !portfolioDevice.isTouch

    ) {

        initializeSection(

            "Global Custom Cursor",

            () => globalCursorAnimation()

        );

    }
    // =====================================
    // GHOST CHAPTER INDICATOR
    // =====================================

    if (portfolioDevice.isDesktop) {

        initializeSection(

            "Chapter Indicator",

            () => chapterIndicatorAnimation()

        );

    }
    // =====================================
    // FINAL SCROLLTRIGGER REFRESH
    // =====================================

    refreshPortfolioScroll();


    // =====================================
    // REFRESH AFTER FONT LOADING
    // =====================================

    if (document.fonts?.ready) {

        document.fonts.ready.then(() => {

            refreshPortfolioScroll();

        });

    }


    // =====================================
    // REFRESH AFTER GLOBAL NAVIGATION
    // =====================================

    document.addEventListener(

        "portfolio:navigation-complete",

        () => {

            if (typeof ScrollTrigger === "undefined") return;

            ScrollTrigger.update();

        }

    );


    // =====================================
    // REFRESH AFTER MENU CLOSE
    // =====================================

    if (menu) {

        menu.addEventListener("close", () => {

            requestAnimationFrame(() => {

                if (

                    window.portfolioNavJump ||

                    menu.open

                ) return;


                if (typeof ScrollTrigger !== "undefined") {

                    ScrollTrigger.update();

                }

            });

        });

    }

}


/* ========================================
   START PORTFOLIO
======================================== */

function startPortfolio() {

    if (
        document.body.dataset.portfolioStarted === "true"
    ) return;


    document.body.dataset.portfolioStarted = "true";
    applyPortfolioDevice();


    // =====================================
    // CHECK REQUIRED LIBRARIES
    // =====================================

    if (

        typeof gsap === "undefined" ||

        typeof ScrollTrigger === "undefined"

    ) {

        console.error(

            "[Portfolio] GSAP or ScrollTrigger is missing."

        );

        restorePortfolioScrolling();

        document.querySelector(".fw-loader")?.remove();

        document.querySelector(".intro-loader")?.remove();

        document.querySelector("#hgNavbar")
            ?.classList.remove("is-hidden");

        return;

    }


    gsap.registerPlugin(ScrollTrigger);


    window.portfolioNavJump = false;


    window.scrollTo({

        top: 0,

        behavior: "instant"

    });


    // =====================================
    // REDUCED MOTION DETECTION
    // =====================================

    const prefersReducedMotion = window.matchMedia(

        "(prefers-reduced-motion: reduce)"

    ).matches;


    // =====================================
    // REDUCED MOTION EXPERIENCE
    // =====================================

    if (prefersReducedMotion) {

        document.querySelector(".intro-loader")?.remove();

        document.querySelector(".fw-loader")?.remove();


        gsap.set([

            ".navbar",

            ".hero-content .eyebrow",

            ".description",

            ".work-btn",

            ".side-text",

            ".side-line",

            ".bottom-line",

            ".museum-environment",

            ".museum-portal",

            ".museum-title-frame",

            ".museum-handwriting",

            ".museum-annotation",

            ".museum-footer",

            ".pi-content",

            ".pi-line",

            ".pi-kicker",

            ".pi-description",

            ".pi-aside",

            ".pi-footer",

            ".pi-scroll",

            ".pi-grid",

            ".pi-glow",

            ".pi-frame"

        ], {

            autoAlpha: 1,

            y: 0

        });


        gsap.set(".headline-line > span", {

            yPercent: 0,

            y: 0,

            autoAlpha: 1

        });


        gsap.set(".red-circle", {

            scale: 1,

            autoAlpha: 1

        });


        restorePortfolioScrolling();


        initializeScroll();


        document.querySelector("#hgNavbar")
            ?.classList.remove("is-hidden");


        return;

    }


    // =====================================
    // IMMERSIVE LANDING EXPERIENCE
    // =====================================

    document.documentElement.style.overflowY = "hidden";


    try {

        landingAnimation();

    } catch (error) {

        console.error(

            "[Portfolio] Landing animation failed:",

            error

        );


        document.querySelector(".fw-loader")?.remove();

        document.querySelector(".intro-loader")?.remove();


        restorePortfolioScrolling();

        initializeScroll();

    }

}


/* ========================================
   OPTIMIZED WEBSITE BOOTSTRAP
======================================== */

if (document.readyState === "loading") {

    document.addEventListener(
        "DOMContentLoaded",
        startPortfolio,
        { once: true }
    );

} else {

    startPortfolio();

}