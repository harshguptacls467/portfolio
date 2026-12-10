// ========================================
// 3. CINEMATIC IMAGE LIGHTBOX
// ========================================

function initLightbox() {

    const modal = document.querySelector("#imageLightbox");

    if (!modal) return null;


    // =====================================
    // ELEMENTS
    // =====================================

    const backdrop = modal.querySelector(".lightbox-backdrop");

    const frame = modal.querySelector(".lightbox-frame");

    const media = modal.querySelector(".lightbox-media");

    const details = modal.querySelector(".lightbox-details");

    const projectTitle = modal.querySelector(".project-title");

    const projectDescription = modal.querySelector(".project-description");

    const projectCategory = modal.querySelector(".project-category");

    const projectType = modal.querySelector(".project-type");

    const projectClient = modal.querySelector(".project-client");

    const projectTags = modal.querySelector(".project-tags");

    const closeBtn = modal.querySelector(".lightbox-close");

    const footer = modal.querySelector(".lightbox-footer");

    const root = document.documentElement;

    if (!backdrop || !frame || !media || !details || !closeBtn) {

        console.warn("Lightbox elements missing");

        return null;

    }

    if (modal.parentElement !== document.body) {

        document.body.appendChild(modal);

    }


    // =====================================
    // STATE MANAGEMENT
    // =====================================

    let status = "closed";

    let activeCard = null;

    let activeImage = null;

    let preview = null;

    let previousFocus = null;

    let previousOverflow = "";

    let previousVisibility = "";

    let previousImageId = null;

    let timeline = null;

    let zoomLevel = 1;

    let currentIndex = 0;

    let galleryCards = [];

    let closeRequested = false;

    let fallbackTimer = null;

    const inertElements = new Map();


    const reduced = window.matchMedia(

        "(prefers-reduced-motion: reduce)"

    ).matches;


    function duration(value) {

        if (reduced) return 0;

        return typeof time === "function"

            ? time(value)

            : value;

    }


    // =====================================
    // ACCESSIBILITY INITIALIZATION
    // =====================================

    modal.setAttribute("role", "dialog");

    modal.setAttribute("aria-modal", "true");

    modal.setAttribute("aria-hidden", "true");

    modal.setAttribute("aria-label", "Project preview");

    modal.inert = true;

    closeBtn.type = "button";

    closeBtn.setAttribute("aria-label", "Close project preview");


    // =====================================
    // CREATE PROJECT NAVIGATION
    // =====================================

    const controls = document.createElement("div");

    controls.className = "lb-project-controls";

    controls.innerHTML = `

        <div class="lb-project-navigation">

            <button
                type="button"
                class="lb-control lb-prev"
                aria-label="Previous project"
            >
                <span>←</span>
            </button>

            <span
                class="lb-project-counter"
                aria-live="polite"
            >
                01 / 01
            </span>

            <button
                type="button"
                class="lb-control lb-next"
                aria-label="Next project"
            >
                <span>→</span>
            </button>

        </div>

        <div class="lb-zoom-controls">

            <button
                type="button"
                class="lb-control lb-zoom-out"
                aria-label="Zoom out"
            >
                −
            </button>

            <button
                type="button"
                class="lb-zoom-value"
                aria-label="Reset image zoom"
            >
                100%
            </button>

            <button
                type="button"
                class="lb-control lb-zoom-in"
                aria-label="Zoom in"
            >
                +
            </button>

        </div>

    `;


    if (footer) {

        footer.appendChild(controls);

    } else {

        frame.appendChild(controls);

    }


    const prevBtn = controls.querySelector(".lb-prev");

    const nextBtn = controls.querySelector(".lb-next");

    const countLabel = controls.querySelector(".lb-project-counter");

    const zoomInBtn = controls.querySelector(".lb-zoom-in");

    const zoomOutBtn = controls.querySelector(".lb-zoom-out");

    const zoomValue = controls.querySelector(".lb-zoom-value");


    // =====================================
    // ADDITIONAL PROJECT INFORMATION
    // =====================================

    const projectMeta = document.createElement("div");

    projectMeta.className = "lb-project-meta";

    projectMeta.innerHTML = `

        <div class="lb-meta-item">

            <span>ROLE</span>

            <p data-meta="role"></p>

        </div>

        <div class="lb-meta-item">

            <span>TOOLS</span>

            <p data-meta="tools"></p>

        </div>

        <div class="lb-meta-item">

            <span>YEAR</span>

            <p data-meta="year"></p>

        </div>

    `;


    details.appendChild(projectMeta);


    const roleValue = projectMeta.querySelector('[data-meta="role"]');

    const toolsValue = projectMeta.querySelector('[data-meta="tools"]');

    const yearValue = projectMeta.querySelector('[data-meta="year"]');


    const animatedControls = [

        closeBtn,

        footer || controls

    ].filter(Boolean);


    // =====================================
    // BACKGROUND ACCESSIBILITY
    // =====================================

    function disableBackground() {

        inertElements.clear();

        [...document.body.children].forEach(element => {

            if (

                element === modal ||

                element.contains(modal) ||

                ["SCRIPT", "STYLE", "LINK"].includes(
                    element.tagName
                )

            ) return;


            inertElements.set(element, element.inert);

            element.inert = true;

        });

    }


    function restoreBackground() {

        inertElements.forEach((value, element) => {

            element.inert = value;

        });

        inertElements.clear();

    }


    // =====================================
    // COLLECT GALLERY PROJECTS
    // =====================================

    function collectProjects(card) {

        const gallery =

            card.closest(".radial-gallery") ||

            card.closest(".card-wheel") ||

            card.parentElement;


        galleryCards = [...gallery.querySelectorAll(".graphic-card")]

            .filter(item => {

                return Boolean(item.querySelector("img"));

            });


        if (!galleryCards.includes(card)) {

            galleryCards = [card];

        }


        currentIndex = galleryCards.indexOf(card);

    }


    // =====================================
    // UPDATE PROJECT COUNTER
    // =====================================

    function updateCounter() {

        countLabel.textContent =

            String(currentIndex + 1).padStart(2, "0") +

            " / " +

            String(galleryCards.length).padStart(2, "0");


        prevBtn.disabled = galleryCards.length <= 1;

        nextBtn.disabled = galleryCards.length <= 1;

    }


    // =====================================
    // UPDATE PROJECT INFORMATION
    // =====================================

    function updateProjectDetails(card) {

        const image = card.querySelector("img");


        if (projectTitle) {

            projectTitle.textContent =

                card.dataset.title ||

                image?.alt ||

                "Selected Project";

        }


        if (projectDescription) {

            projectDescription.textContent =

                card.dataset.description || "";

        }


        if (projectCategory) {

            projectCategory.textContent =

                card.dataset.category || "GRAPHIC DESIGN";

        }


        if (projectType) {

            projectType.textContent =

                card.dataset.type || "Visual Design";

        }


        if (projectClient) {

            projectClient.textContent =

                card.dataset.client || "Portfolio";

        }


        // Role

        roleValue.textContent = card.dataset.role || "";


        // Tools

        toolsValue.textContent = card.dataset.tools || "";


        // Year

        yearValue.textContent = card.dataset.year || "";


        // Hide metadata that is not provided

        [roleValue, toolsValue, yearValue].forEach(element => {

            element.parentElement.hidden =

                !element.textContent.trim();

        });


        projectMeta.hidden =

            !roleValue.textContent &&

            !toolsValue.textContent &&

            !yearValue.textContent;


        // Dynamic tags

        if (projectTags) {

            projectTags.replaceChildren();


            const tags = (card.dataset.tags || "")

                .split(",")

                .map(tag => tag.trim())

                .filter(Boolean);


            tags.forEach(tag => {

                const span = document.createElement("span");

                span.textContent = tag;

                projectTags.appendChild(span);

            });

        }


        details.scrollTop = 0;

        updateCounter();

    }


    // =====================================
    // CREATE IMAGE PREVIEW
    // =====================================

    function createPreview(image) {

        const element = image.cloneNode(false);

        element.removeAttribute("id");

        element.removeAttribute("style");

        element.removeAttribute("srcset");

        element.removeAttribute("sizes");

        element.removeAttribute("data-flip-id");

        element.src = image.currentSrc || image.src;

        element.className = "lightbox-image";

        element.loading = "eager";

        element.draggable = false;

        element.setAttribute(

            "data-flip-id",

            "active-project-preview"

        );

        return element;

    }


    // =====================================
    // RESTORE ORIGINAL GALLERY IMAGE
    // =====================================

    function restoreActiveImage() {

        if (activeCard) {

            activeCard.classList.remove("is-previewing");

        }


        if (!activeImage) return;


        activeImage.style.visibility = previousVisibility;


        if (previousImageId === null) {

            activeImage.removeAttribute("data-flip-id");

        } else {

            activeImage.setAttribute(

                "data-flip-id",

                previousImageId

            );

        }

    }


    // =====================================
    // SET ACTIVE GALLERY IMAGE
    // =====================================

    function setActiveImage(card) {

        activeCard = card;

        activeImage = card.querySelector("img");

        previousVisibility = activeImage.style.visibility;

        previousImageId = activeImage.getAttribute("data-flip-id");


        activeImage.setAttribute(

            "data-flip-id",

            "active-project-preview"

        );

        activeCard.classList.add("is-previewing");

    }


    // =====================================
    // IMAGE ZOOM
    // =====================================

    function updateZoomControls() {

        zoomValue.textContent =

            Math.round(zoomLevel * 100) + "%";


        zoomOutBtn.disabled = zoomLevel <= 1;

        zoomInBtn.disabled = zoomLevel >= 2.5;


        media.classList.toggle(

            "is-zoomed",

            zoomLevel > 1

        );

    }


    function resetZoom(animate = true) {

        zoomLevel = 1;


        if (preview) {

            gsap.killTweensOf(preview);


            if (animate) {

                gsap.to(preview, {

                    scale: 1,

                    transformOrigin: "50% 50%",

                    duration: duration(0.35),

                    ease: "power3.out",

                    overwrite: true

                });

            } else {

                gsap.set(preview, {

                    scale: 1,

                    transformOrigin: "50% 50%"

                });

            }

        }

        updateZoomControls();

    }


    function changeZoom(amount, originX = 50, originY = 50) {

        if (status !== "open" || !preview) return;


        zoomLevel = Math.min(

            2.5,

            Math.max(1, zoomLevel + amount)

        );


        if (zoomLevel === 1) {

            originX = 50;

            originY = 50;

        }


        gsap.to(preview, {

            scale: zoomLevel,

            transformOrigin: `${originX}% ${originY}%`,

            duration: duration(0.35),

            ease: "power3.out",

            overwrite: true

        });


        updateZoomControls();

    }


    // =====================================
    // OPEN LIGHTBOX
    // =====================================

    function open(card) {

        if (

            status !== "closed" ||

            window.portfolioNavJump ||

            document.querySelector("#hgMenu")?.open

        ) return;


        const image = card?.querySelector("img");

        if (!image || !image.naturalWidth) return;


        status = "opening";

        isLightboxOpen = true;

        closeRequested = false;

        previousFocus = document.activeElement;

        previousOverflow = root.style.overflowY;


        collectProjects(card);

        setActiveImage(card);


        // Capture original card position

        try {

            const sourceState = Flip.getState(image, {

                props: "borderRadius"

            });


            // Create image preview

            preview = createPreview(image);


            // Activate modal

            modal.inert = false;

            modal.classList.add("is-active");

            modal.setAttribute("aria-hidden", "false");


            root.style.overflowY = "hidden";

            document.body.classList.add("lightbox-open");


            media.appendChild(preview);

            updateProjectDetails(card);


            image.style.visibility = "hidden";


            resetZoom(false);


            // Initial animation states

            gsap.set(frame, {

                opacity: 1

            });


            gsap.set(preview, {

                opacity: 1

            });


            gsap.set(backdrop, {

                opacity: 0,

                backdropFilter: "blur(0px)",

                webkitBackdropFilter: "blur(0px)"

            });


            gsap.set(animatedControls, {

                opacity: 0,

                y: 10

            });


            disableBackground();


            closeBtn.focus({

                preventScroll: true

            });


            // =================================
            // REDUCED MOTION FALLBACK
            // =================================

            if (reduced) {

                gsap.set(backdrop, {

                    opacity: 1,

                    backdropFilter: "blur(14px)",

                    webkitBackdropFilter: "blur(14px)"

                });


                gsap.set(frame, {

                    backgroundColor: "rgba(16,16,16,1)"

                });


                gsap.set(

                    [...details.children, ...animatedControls],

                    {

                        opacity: 1,

                        y: 0

                    }

                );


                status = "open";

                return;

            }


            // =================================
            // OPENING TIMELINE
            // =================================

            timeline = gsap.timeline({

                paused: true,

                onComplete: finishOpening

            });


            // Shared element animation

            const flipAnimation = Flip.from(sourceState, {

                targets: preview,

                scale: false,

                absolute: false,

                simple: false,

                duration: duration(0.8),

                ease: "power4.inOut",

                props: "borderRadius"

            });


            timeline.add(flipAnimation, 0);


            // Background blur

            timeline.to(backdrop, {

                opacity: 1,

                backdropFilter: "blur(14px)",

                webkitBackdropFilter: "blur(14px)",

                duration: duration(0.8),

                ease: "power3.inOut"

            }, 0);


            // Rectangular modal background

            timeline.fromTo(frame, {

                backgroundColor: "rgba(16,16,16,0)",

                boxShadow: "0 0 0 rgba(0,0,0,0)"

            }, {

                backgroundColor: "rgba(16,16,16,1)",

                boxShadow: "0 30px 100px rgba(0,0,0,0.4)",

                duration: duration(0.65),

                ease: "power3.inOut"

            }, 0);


            // Project details reveal

            timeline.fromTo(details.children, {

                opacity: 0,

                y: 25

            }, {

                opacity: 1,

                y: 0,

                duration: duration(0.45),

                stagger: duration(0.055),

                ease: "power3.out"

            }, duration(0.25));


            // Controls reveal

            timeline.to(animatedControls, {

                opacity: 1,

                y: 0,

                duration: duration(0.3),

                ease: "power2.out"

            }, duration(0.45));


            timeline.play();


            // Prevent permanently stuck opening state

            fallbackTimer = setTimeout(() => {

                if (status !== "opening") return;

                timeline?.progress(1);

                if (status === "opening") {

                    finishOpening();

                }

            }, Math.max(

                2500,

                timeline.totalDuration() * 1000 + 1000

            ));


        } catch (error) {

            console.error("Lightbox opening error:", error);

            finishClose();

        }

    }


    // =====================================
    // FINISH OPENING
    // =====================================

    function finishOpening() {

        clearTimeout(fallbackTimer);

        status = "open";


        if (preview) {

            gsap.set(preview, {

                clearProps: "transform",

                opacity: 1

            });

        }


        gsap.set(details.children, {

            opacity: 1,

            y: 0

        });


        gsap.set(animatedControls, {

            opacity: 1,

            y: 0

        });


        if (closeRequested) {

            closeRequested = false;

            close();

        }

    }


    // =====================================
    // SWITCH PROJECT
    // =====================================

    function switchProject(direction) {

        if (

            status !== "open" ||

            galleryCards.length <= 1

        ) return;


        const nextIndex = (

            currentIndex +

            direction +

            galleryCards.length

        ) % galleryCards.length;


        const nextCard = galleryCards[nextIndex];

        const nextImage = nextCard.querySelector("img");

        if (!nextImage) return;


        const incoming = createPreview(nextImage);

        status = "switching";

        closeRequested = false;


        function finishSwitching() {

            clearTimeout(fallbackTimer);

            status = "open";


            if (preview) {

                gsap.set(preview, {

                    clearProps: "transform,filter",

                    opacity: 1

                });

            }


            gsap.set(details.children, {

                opacity: 1,

                y: 0

            });


            if (closeRequested) {

                closeRequested = false;

                close();

            }

        }


        function startTransition() {

            if (status !== "switching") return;


            timeline?.kill();

            resetZoom(false);


            const oldPreview = preview;


            if (!oldPreview) {

                status = "open";

                return;

            }


            function swapContent() {

                restoreActiveImage();

                oldPreview.remove();


                currentIndex = nextIndex;

                setActiveImage(nextCard);


                preview = incoming;

                media.appendChild(preview);

                activeImage.style.visibility = "hidden";


                updateProjectDetails(nextCard);

                zoomLevel = 1;

                updateZoomControls();

            }


            if (reduced) {

                swapContent();

                finishSwitching();

                return;

            }


            // Image and information exit

            timeline = gsap.timeline({

                onComplete: finishSwitching

            });


            timeline.to(oldPreview, {

                x: direction * -45,

                opacity: 0,

                scale: 0.97,

                filter: "blur(6px)",

                duration: duration(0.3),

                ease: "power3.in"

            }, 0);


            timeline.to(details.children, {

                opacity: 0,

                y: -12,

                duration: duration(0.2),

                stagger: duration(0.02),

                ease: "power2.in"

            }, 0);


            // Change content while hidden

            timeline.call(swapContent);


            // New artwork enters

            timeline.fromTo(incoming, {

                x: direction * 50,

                opacity: 0,

                scale: 0.96,

                filter: "blur(6px)"

            }, {

                x: 0,

                opacity: 1,

                scale: 1,

                filter: "blur(0px)",

                duration: duration(0.65),

                ease: "expo.out",

                immediateRender: false

            });


            // New project details enter

            timeline.fromTo(details.children, {

                opacity: 0,

                y: 22

            }, {

                opacity: 1,

                y: 0,

                duration: duration(0.45),

                stagger: duration(0.045),

                ease: "power3.out",

                immediateRender: false

            }, "<0.1");


            fallbackTimer = setTimeout(() => {

                if (status !== "switching") return;

                timeline?.progress(1);

            }, Math.max(

                2500,

                timeline.totalDuration() * 1000 + 1000

            ));

        }


        // Keep existing image visible until next image loads

        if (incoming.complete && incoming.naturalWidth) {

            startTransition();

        } else {

            incoming.onload = () => {

                clearTimeout(fallbackTimer);

                startTransition();

            };


            incoming.onerror = () => {

                clearTimeout(fallbackTimer);

                finishSwitching();

            };


            fallbackTimer = setTimeout(() => {

                incoming.onload = null;

                incoming.onerror = null;

                finishSwitching();

            }, 8000);

        }

    }


    // =====================================
    // RESTORE ORIGINAL GALLERY
    // =====================================

    function finishClose() {

        clearTimeout(fallbackTimer);

        timeline?.kill();

        if (preview) {

            gsap.killTweensOf(preview);

            preview.remove();

        }


        restoreActiveImage();


        // Reset modal styling

        gsap.set(backdrop, {

            opacity: 0,

            backdropFilter: "blur(0px)",

            webkitBackdropFilter: "blur(0px)"

        });


        gsap.set(

            [frame, ...animatedControls],

            {

                opacity: 0

            }

        );


        gsap.set(frame, {

            clearProps: "backgroundColor,boxShadow"

        });


        gsap.set(details.children, {

            clearProps: "transform,opacity,visibility"

        });


        modal.classList.remove("is-active");

        modal.setAttribute("aria-hidden", "true");

        modal.inert = true;


        // Restore background accessibility

        restoreBackground();


        // Restore the previous scroll lock
        // Do not unlock the radial gallery accidentally

        root.style.overflowY = previousOverflow;

        document.body.classList.remove("lightbox-open");


        const focusTarget =

            previousFocus?.isConnected &&

                previousFocus !== document.body

                ? previousFocus

                : activeCard;


        // Reset internal state

        preview = null;

        activeCard = null;

        activeImage = null;

        previousFocus = null;

        previousImageId = null;

        closeRequested = false;

        status = "closed";

        isLightboxOpen = false;

        zoomLevel = 1;


        updateZoomControls();


        focusTarget?.focus({

            preventScroll: true

        });

    }


    // =====================================
    // CLOSE LIGHTBOX
    // =====================================

    function close() {

        if (

            status === "closed" ||

            status === "closing"

        ) return;


        // Wait for ongoing transition to complete

        if (

            status === "opening" ||

            status === "switching"

        ) {

            closeRequested = true;

            return;

        }


        status = "closing";

        clearTimeout(fallbackTimer);

        timeline?.kill();


        if (

            !preview ||

            !activeImage ||

            reduced

        ) {

            finishClose();

            return;

        }


        try {

            resetZoom(false);


            // Capture destination card geometry

            const destinationState = Flip.getState(

                activeImage,

                {

                    props: "borderRadius"

                }

            );


            timeline = gsap.timeline({

                paused: true,

                onComplete: finishClose

            });


            // Return artwork to its original card

            const returnAnimation = Flip.fit(

                preview,

                destinationState,

                {

                    scale: false,

                    duration: duration(0.6),

                    ease: "power3.inOut"

                }

            );


            if (returnAnimation) {

                timeline.add(returnAnimation, 0);

            }


            // Restore card border radius

            timeline.to(preview, {

                borderRadius:

                    getComputedStyle(activeImage).borderRadius,

                duration: duration(0.6),

                ease: "power3.inOut"

            }, 0);


            // Remove background blur

            timeline.to(backdrop, {

                opacity: 0,

                backdropFilter: "blur(0px)",

                webkitBackdropFilter: "blur(0px)",

                duration: duration(0.6),

                ease: "power3.inOut"

            }, 0);


            // Remove modal background

            timeline.to(frame, {

                backgroundColor: "rgba(16,16,16,0)",

                boxShadow: "0 0 0 rgba(0,0,0,0)",

                duration: duration(0.45),

                ease: "power2.out"

            }, 0);


            // Correct location for details exit animation

            timeline.to(details.children, {

                opacity: 0,

                y: -12,

                duration: duration(0.2),

                stagger: duration(0.025),

                ease: "power2.in"

            }, 0);


            // Hide navigation and zoom controls

            timeline.to(animatedControls, {

                opacity: 0,

                y: 8,

                duration: duration(0.2)

            }, 0);


            timeline.play();


            fallbackTimer = setTimeout(() => {

                if (status === "closing") {

                    finishClose();

                }

            }, Math.max(

                2000,

                timeline.totalDuration() * 1000 + 1000

            ));


        } catch (error) {

            console.error("Lightbox closing error:", error);

            finishClose();

        }

    }


    // =====================================
    // PREVIOUS / NEXT BUTTONS
    // =====================================

    prevBtn.addEventListener("click", () => {

        switchProject(-1);

    });


    nextBtn.addEventListener("click", () => {

        switchProject(1);

    });


    // =====================================
    // ZOOM BUTTONS
    // =====================================

    zoomInBtn.addEventListener("click", () => {

        changeZoom(0.25);

    });


    zoomOutBtn.addEventListener("click", () => {

        changeZoom(-0.25);

    });


    zoomValue.addEventListener("click", () => {

        if (status !== "open") return;

        resetZoom();

    });


    // =====================================
    // DOUBLE CLICK TO ZOOM
    // =====================================

    media.addEventListener("dblclick", event => {

        if (status !== "open" || !preview) return;

        if (event.target !== preview) return;


        event.preventDefault();


        if (zoomLevel > 1) {

            resetZoom();

            return;

        }


        const rect = preview.getBoundingClientRect();

        const x =

            (event.clientX - rect.left) / rect.width * 100;

        const y =

            (event.clientY - rect.top) / rect.height * 100;


        changeZoom(

            1,

            Math.max(0, Math.min(100, x)),

            Math.max(0, Math.min(100, y))

        );

    });


    // =====================================
    // MOBILE SWIPE NAVIGATION
    // =====================================

    let touchStartX = 0;

    let touchStartY = 0;


    media.addEventListener("touchstart", event => {

        if (

            event.touches.length !== 1 ||

            zoomLevel > 1

        ) return;


        touchStartX = event.touches[0].clientX;

        touchStartY = event.touches[0].clientY;

    }, {

        passive: true

    });


    media.addEventListener("touchend", event => {

        if (

            status !== "open" ||

            zoomLevel > 1 ||

            !event.changedTouches.length

        ) return;


        const deltaX =

            event.changedTouches[0].clientX - touchStartX;


        const deltaY =

            event.changedTouches[0].clientY - touchStartY;


        if (

            Math.abs(deltaX) > 65 &&

            Math.abs(deltaX) > Math.abs(deltaY) * 1.5

        ) {

            switchProject(deltaX < 0 ? 1 : -1);

        }

    }, {

        passive: true

    });


    // =====================================
    // MODAL CLOSE EVENTS
    // =====================================

    backdrop.addEventListener("click", close);


    closeBtn.addEventListener("click", event => {

        event.preventDefault();

        close();

    });


    modal.addEventListener("click", event => {

        if (event.target === modal) {

            close();

        }

    });


    // =====================================
    // KEYBOARD SUPPORT
    // =====================================

    window.addEventListener("keydown", event => {

        if (status === "closed") return;


        // Escape closes lightbox

        if (event.key === "Escape") {

            event.preventDefault();

            event.stopImmediatePropagation();

            close();

            return;

        }


        // Previous project

        if (event.key === "ArrowLeft") {

            event.preventDefault();

            event.stopImmediatePropagation();

            switchProject(-1);

            return;

        }


        // Next project

        if (event.key === "ArrowRight") {

            event.preventDefault();

            event.stopImmediatePropagation();

            switchProject(1);

            return;

        }


        // Zoom in

        if (event.key === "+" || event.key === "=") {

            if (event.ctrlKey || event.metaKey) return;

            event.preventDefault();

            changeZoom(0.25);

            return;

        }


        // Zoom out

        if (event.key === "-") {

            if (event.ctrlKey || event.metaKey) return;

            event.preventDefault();

            changeZoom(-0.25);

            return;

        }


        // Reset zoom

        if (event.key === "0") {

            if (event.ctrlKey || event.metaKey) return;

            if (status !== "open") return;

            event.preventDefault();

            resetZoom();

            return;

        }


        // =================================
        // ACCESSIBLE FOCUS TRAP
        // =================================

        if (event.key === "Tab") {

            const focusable = [

                ...modal.querySelectorAll(

                    'button:not([disabled]), ' +

                    'a[href], input:not([disabled]), ' +

                    'select:not([disabled]), ' +

                    'textarea:not([disabled]), ' +

                    '[tabindex]:not([tabindex="-1"])'

                )

            ].filter(element => {

                return element.getClientRects().length > 0;

            });


            if (!focusable.length) {

                event.preventDefault();

                return;

            }


            const first = focusable[0];

            const last = focusable[focusable.length - 1];


            if (

                event.shiftKey &&

                (

                    document.activeElement === first ||

                    !modal.contains(document.activeElement)

                )

            ) {

                event.preventDefault();

                last.focus({

                    preventScroll: true

                });

            } else if (

                !event.shiftKey &&

                (

                    document.activeElement === last ||

                    !modal.contains(document.activeElement)

                )

            ) {

                event.preventDefault();

                first.focus({

                    preventScroll: true

                });

            }

        }

    }, true);


    // =====================================
    // PREVENT BACKGROUND SCROLLING
    // =====================================

    modal.addEventListener("wheel", event => {

        if (event.ctrlKey) return;

        event.stopPropagation();


        if (!event.target.closest(".lightbox-details")) {

            event.preventDefault();

        }

    }, {

        passive: false

    });


    modal.addEventListener("touchmove", event => {

        event.stopPropagation();


        if (!event.target.closest(".lightbox-details")) {

            event.preventDefault();

        }

    }, {

        passive: false

    });


    // =====================================
    // INITIAL CONTROLS
    // =====================================

    updateZoomControls();


    // =====================================
    // PUBLIC API
    // =====================================

    return {

        open,

        close,

        next: () => switchProject(1),

        previous: () => switchProject(-1)

    };

}

