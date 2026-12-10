/* ========================================
   PORTFOLIO — GLOBAL CONFIGURATION
======================================== */


/* GSAP PLUGINS */

gsap.registerPlugin(ScrollTrigger, Flip);


/* SCROLL RESTORATION */

history.scrollRestoration = "manual";


/* ACCESSIBILITY */

const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;


/* SHARED APPLICATION STATE */

let isLightboxOpen = false;


/* ANIMATION DURATION HELPER */

const time = n => reducedMotion ? 0 : n;
/* ========================================
   PORTFOLIO — RESPONSIVE CONFIGURATION
======================================== */

const portfolioDevice = {

    get isMobile() {

        return window.matchMedia(
            "(max-width: 767px)"
        ).matches;

    },

    get isTablet() {

        return window.matchMedia(
            "(min-width: 768px) and (max-width: 1023px)"
        ).matches;

    },

    get isDesktop() {

        return window.matchMedia(
            "(min-width: 1024px)"
        ).matches;

    },

    get isTouch() {

        return window.matchMedia(
            "(hover: none) and (pointer: coarse)"
        ).matches;

    },

    get reducedMotion() {

        return window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;

    },

    get lightweight() {

        return this.isMobile ||
               this.isTablet ||
               this.reducedMotion;

    }

};


function applyPortfolioDevice() {

    const body = document.body;

    if (!body) return;

    body.classList.toggle(
        "portfolio-mobile",
        portfolioDevice.isMobile
    );

    body.classList.toggle(
        "portfolio-tablet",
        portfolioDevice.isTablet
    );

    body.classList.toggle(
        "portfolio-desktop",
        portfolioDevice.isDesktop
    );

    body.classList.toggle(
        "portfolio-touch",
        portfolioDevice.isTouch
    );

    body.classList.toggle(
        "portfolio-lightweight",
        portfolioDevice.lightweight
    );

}