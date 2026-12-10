// ============================================
// PORTFOLIO — GHOST CHAPTER INDICATOR
// ============================================

function chapterIndicatorAnimation() {

    if (
        document.querySelector("#hgChapterIndicator")
    ) return;


    // ========================================
    // CHAPTER CONFIGURATION
    // ========================================

    const chapters = [

        {
            name: "INTRO",
            number: "01",
            target: "#home",
            nav: "home"
        },

        {
            name: "GRAPHICS",
            number: "02",
            target: "#work",
            nav: "work"
        },

        {
            name: "UI/UX",
            number: "03",
            target: "#ui-ux",
            nav: "uiux"
        },

        {
            name: "DIGITAL LAB",
            number: "04",
            target: "#development",
            nav: "lab"
        },

        {
            name: "MOTION & AI",
            number: "05",
            target: "#motion-lab",
            nav: "motion"
        },

        {
            name: "CREATOR",
            number: "06",
            target: "#about",
            nav: "about"
        },

        {
            name: "SERVICES",
            number: "07",
            target: "#services",
            nav: "services"
        },

        {
            name: "CONTACT",
            number: "08",
            target: "#contact",
            nav: "contact"
        }

    ];


    // Only include existing sections.

    const availableChapters = chapters.filter(
        chapter => document.querySelector(chapter.target)
    );


    if (!availableChapters.length) return;


    // ========================================
    // CREATE CHAPTER INDICATOR
    // ========================================

    const indicator = document.createElement("nav");

    indicator.id = "hgChapterIndicator";

    indicator.className = "hg-chapter-indicator";

    indicator.setAttribute(
        "aria-label",
        "Portfolio chapter navigation"
    );

    indicator.inert = true;


    indicator.innerHTML = availableChapters.map(
        (chapter, index) => `

        <a
            class="hg-chapter-item"
            href="${chapter.target}"
            data-chapter="${index}"
            aria-label="Go to ${chapter.name}">

            <span class="hg-chapter-name">

                <span class="hg-chapter-count">
                    ${chapter.number} /
                </span>

                ${chapter.name}

            </span>

            <span
                class="hg-chapter-dot"
                aria-hidden="true">
            </span>

        </a>

    `).join("");


    document.body.appendChild(indicator);


    const links = Array.from(

        indicator.querySelectorAll(
            ".hg-chapter-item"
        )

    );


    // ========================================
    // STATE MANAGEMENT
    // ========================================

    let activeIndex = -1;

    let hideTimer = null;

    let updateFrame = null;

    let hovering = false;

    let focused = false;

    let lastScrollTime = 0;


    const settings = {

        hideDelay: 1200,

        detectionPoint: 0.45

    };


    // ========================================
    // OVERLAY PROTECTION
    // ========================================

    function isBlocked() {

        const openDialog =
            document.querySelector("dialog[open]");

        if (openDialog) return true;


        if (window.portfolioNavJump) return true;


        if (

            typeof isLightboxOpen !== "undefined" &&

            isLightboxOpen

        ) return true;


        if (

            document.querySelector(
                '.anti-portfolio[data-playing="true"]'
            )

        ) return true;


        const loader = document.querySelector(
            ".fw-loader"
        );


        if (loader) {

            const style = getComputedStyle(loader);

            if (

                style.display !== "none" &&

                style.visibility !== "hidden" &&

                Number(style.opacity) > 0.01 &&

                loader.getClientRects().length

            ) return true;

        }


        return false;

    }


    // ========================================
    // SHOW INDICATOR
    // ========================================

    function showIndicator() {

        if (isBlocked()) {

            hideIndicator();

            return;

        }


        indicator.classList.remove("is-blocked");

        indicator.classList.add("is-visible");

        indicator.inert = false;

    }


    // ========================================
    // HIDE INDICATOR
    // ========================================

    function hideIndicator() {

        clearTimeout(hideTimer);

        indicator.classList.remove("is-visible");

        indicator.inert = true;

    }


    // ========================================
    // AUTO HIDE
    // ========================================

    function scheduleHide() {

        clearTimeout(hideTimer);


        if (hovering || focused) return;


        hideTimer = setTimeout(() => {

            if (!hovering && !focused) {

                hideIndicator();

            }

        }, settings.hideDelay);

    }


    // ========================================
    // DETECT ACTIVE CHAPTER
    // ========================================

    function getActiveChapter() {

        const detectionY =

            window.innerHeight *
            settings.detectionPoint;


        let index = 0;


        availableChapters.forEach((chapter, i) => {

            const section =
                document.querySelector(chapter.target);

            if (!section) return;


            const rect =
                section.getBoundingClientRect();


            if (rect.top <= detectionY) {

                index = i;

            }

        });


        return index;

    }


    // ========================================
    // UPDATE ACTIVE CHAPTER
    // ========================================

    function updateActiveChapter() {

        const nextIndex = getActiveChapter();


        if (nextIndex === activeIndex) return;


        activeIndex = nextIndex;


        links.forEach((link, index) => {

            const active = index === activeIndex;


            link.classList.toggle(

                "is-active",

                active

            );


            if (active) {

                link.setAttribute(

                    "aria-current",

                    "location"

                );

            } else {

                link.removeAttribute("aria-current");

            }

        });

    }


    // ========================================
    // ADAPTIVE COLOR DETECTION
    // ========================================

    function updateTheme() {

        const bounds =
            indicator.getBoundingClientRect();


        const x = Math.max(

            0,

            Math.min(

                window.innerWidth - 1,

                bounds.right - 4

            )

        );


        const y = window.innerHeight / 2;


        const elements =
            document.elementsFromPoint(x, y);


        let darkText = false;


        for (const element of elements) {

            if (indicator.contains(element)) {

                continue;

            }


            const color = getComputedStyle(
                element
            ).backgroundColor;


            const values =
                color.match(/[\d.]+/g);


            if (!values || values.length < 3) {

                continue;

            }


            const [r, g, b, alpha = 1] =
                values.map(Number);


            if (alpha < 0.8) continue;


            const isRed =

                r > 150 &&

                g < 90 &&

                b < 90;


            const luminance =

                r * 0.299 +

                g * 0.587 +

                b * 0.114;


            darkText = isRed || luminance > 150;

            break;

        }


        indicator.classList.toggle(

            "is-dark-theme",

            darkText

        );

    }


    // ========================================
    // UPDATE INDICATOR
    // ========================================

    function updateIndicator() {

        updateFrame = null;


        if (isBlocked()) {

            indicator.classList.add("is-blocked");

            hideIndicator();

            return;

        }


        updateActiveChapter();

        updateTheme();

        showIndicator();

        scheduleHide();

    }


    // ========================================
    // PASSIVE SCROLL LISTENER
    // ========================================

    function handleScroll() {

        lastScrollTime = performance.now();


        if (updateFrame !== null) return;


        updateFrame = requestAnimationFrame(

            updateIndicator

        );

    }


    window.addEventListener(

        "scroll",

        handleScroll,

        { passive: true }

    );


    // ========================================
    // HOVER AND KEYBOARD FOCUS
    // ========================================

    indicator.addEventListener(

        "pointerenter",

        () => {

            hovering = true;

            clearTimeout(hideTimer);

        }

    );


    indicator.addEventListener(

        "pointerleave",

        () => {

            hovering = false;

            scheduleHide();

        }

    );


    indicator.addEventListener(

        "focusin",

        () => {

            focused = true;

            clearTimeout(hideTimer);

        }

    );


    indicator.addEventListener(

        "focusout",

        event => {

            if (

                indicator.contains(
                    event.relatedTarget
                )

            ) return;


            focused = false;

            scheduleHide();

        }

    );


    // ========================================
    // EXISTING NAVBAR INTEGRATION
    // ========================================

    links.forEach((link, index) => {

        link.addEventListener("click", event => {

            event.preventDefault();


            if (isBlocked()) return;


            const chapter =
                availableChapters[index];


            const target =
                document.querySelector(chapter.target);


            if (!target) return;


            // Use the existing navigation controller
            // instead of creating another scroll system.

            const existingLink =

                document.querySelector(

                    `#hgNavbar [data-nav="${chapter.nav}"]`

                ) ||

                document.querySelector(

                    `#hgMenu [data-nav="${chapter.nav}"]`

                );


            hovering = false;

            focused = false;


            if (existingLink) {

                hideIndicator();

                existingLink.click();

                return;

            }


            // Safe fallback when a navbar link is absent.

            const detail = {

                target,

                name: chapter.nav,

                handled: false

            };


            document.dispatchEvent(

                new CustomEvent(

                    "portfolio:navigate",

                    { detail }

                )

            );


            if (!detail.handled) {

                target.scrollIntoView({

                    behavior: "instant",

                    block: "start"

                });

            }


            hideIndicator();

        });

    });


    // ========================================
    // GLOBAL NAVIGATION PROTECTION
    // ========================================

    document.addEventListener(

        "portfolio:navigate",

        () => {

            hovering = false;

            focused = false;

            hideIndicator();

        }

    );


    document.addEventListener(

        "portfolio:navigation-complete",

        () => {

            updateActiveChapter();

            hideIndicator();

        }

    );


    // ========================================
    // OBSERVE FULLSCREEN DIALOGS
    // ========================================

    const observer = new MutationObserver(() => {

        if (isBlocked()) {

            hovering = false;

            focused = false;

            indicator.classList.add("is-blocked");

            hideIndicator();

        } else {

            indicator.classList.remove("is-blocked");

        }

    });


    observer.observe(document.body, {

        subtree: true,

        attributes: true,

        attributeFilter: ["open"]

    });


    // ========================================
    // RESIZE HANDLING
    // ========================================

    window.addEventListener(

        "resize",

        () => {

            updateActiveChapter();

            updateTheme();

            hideIndicator();

        },

        { passive: true }

    );


    // ========================================
    // INITIAL STATE
    // ========================================

    updateActiveChapter();

    updateTheme();

    hideIndicator();


    // No pinning.
    // No wheel interception.
    // No overflow changes.
    // No continuous scroll correction.

}