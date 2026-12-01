/* ------------------------------------------------------------
   PatientLab — behaviour shared by every page
   1. Mobile navigation menu
   2. "Expand all" for test information sections
   3. Open a section when a link points to it (e.g. #preparation)
   4. Print the full content, including closed sections
   ------------------------------------------------------------ */
(function () {
    /* 1. MOBILE NAVIGATION
       Without JavaScript the links are always visible. With it, small
       screens get a Menu button that shows and hides them. */
    const toggle = document.querySelector(".nav-toggle");
    const nav = document.getElementById("site-nav");

    if (toggle && nav) {
        toggle.hidden = false;

        // The header is sticky, so an open menu would otherwise stay over
        // the page while it scrolls behind. While the menu is open, close it
        // once the page has scrolled more than SCROLL_CLOSE_PX from where it
        // was when the menu opened. Listening for scroll catches every method
        // (wheel, touch, keyboard, scrollbar). Opening the menu can make the
        // browser shift the page to keep content in place, so scrolls during
        // the first two frames only move the starting point. Scrolling inside
        // the menu itself does not scroll the page (overscroll-behavior), and
        // the listeners exist only while the menu is open.
        const SCROLL_CLOSE_PX = 32;
        const header = toggle.closest(".site-header");
        let startY = 0;
        let settling = false;

        function onScroll() {
            if (settling) {
                startY = window.scrollY;
            } else if (Math.abs(window.scrollY - startY) > SCROLL_CLOSE_PX) {
                setMenu(false);
            }
        }

        // A tap or click on the page outside the header also closes the menu.
        function onPointerDown(event) {
            if (header && !header.contains(event.target)) setMenu(false);
        }

        function setMenu(open) {
            const wasOpen = nav.classList.contains("is-open");
            nav.classList.toggle("is-open", open);
            toggle.setAttribute("aria-expanded", String(open));
            if (open === wasOpen) return;

            if (open) {
                startY = window.scrollY;
                settling = true;
                requestAnimationFrame(function () {
                    requestAnimationFrame(function () {
                        settling = false;
                        startY = window.scrollY;
                    });
                });
                window.addEventListener("scroll", onScroll, { passive: true });
                document.addEventListener("pointerdown", onPointerDown);
            } else {
                settling = false;
                window.removeEventListener("scroll", onScroll);
                document.removeEventListener("pointerdown", onPointerDown);
            }
        }

        toggle.addEventListener("click", function () {
            setMenu(toggle.getAttribute("aria-expanded") !== "true");
        });

        document.addEventListener("keydown", function (event) {
            if (event.key === "Escape" && nav.classList.contains("is-open")) {
                setMenu(false);
                toggle.focus();
            }
        });

        // Following a menu link closes the menu, including links to a
        // section on the same page.
        nav.addEventListener("click", function (event) {
            if (event.target.closest("a")) setMenu(false);
        });
    }

    /* 2. EXPAND / COLLAPSE ALL SECTIONS */
    const accordion = document.querySelector("[data-accordion]");
    const expandAll = document.querySelector("[data-expand-all]");

    if (accordion && expandAll) {
        const sections = Array.from(accordion.querySelectorAll("details"));
        expandAll.hidden = false;

        function allOpen() {
            return sections.every(function (d) { return d.open; });
        }

        function updateLabel() {
            expandAll.textContent = allOpen() ? "Collapse all sections" : "Expand all sections";
        }

        expandAll.addEventListener("click", function () {
            const open = !allOpen();
            sections.forEach(function (d) { d.open = open; });
            updateLabel();
        });

        // Keep the button label right when people open sections one by one
        sections.forEach(function (d) {
            d.addEventListener("toggle", updateLabel);
        });
        updateLabel();
    }

    /* 3. OPEN THE SECTION A LINK POINTS TO */
    function openTarget() {
        if (!location.hash) return;
        let target;
        try {
            target = document.querySelector(decodeURIComponent(location.hash));
        } catch (e) {
            return; // not a valid selector, ignore
        }
        const details = target && target.closest("details");
        if (details && !details.open) {
            details.open = true;
            target.scrollIntoView();
        }
    }
    openTarget();
    window.addEventListener("hashchange", openTarget);

    /* 4. PRINT: open every section so nothing is missed on paper */
    window.addEventListener("beforeprint", function () {
        document.querySelectorAll("details").forEach(function (d) { d.open = true; });
    });
})();
