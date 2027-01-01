
// ORBIT - Navigation Management

export function initNavigation() {
    const header = document.getElementById("siteHeader");
    const menuToggle = document.getElementById("mobileMenuToggle");
    const mainNav = document.getElementById("mainNav");

    // Stop if navigation elements are not available.
    if (!header || !menuToggle || !mainNav) return;

    const dropdownItems = mainNav.querySelectorAll(".has-dropdown");
    const dropdownTriggers = mainNav.querySelectorAll(".dropdown-trigger");
    const navLinks = mainNav.querySelectorAll("a");

    const mobileBreakpoint = window.matchMedia("(max-width: 1024px)");

    // Close one dropdown.
    function closeDropdown(item) {
        const trigger = item.querySelector(".dropdown-trigger");

        item.classList.remove("is-open");

        if (trigger) {
            trigger.setAttribute("aria-expanded", "false");
        }
    }

    // Close all dropdowns.
    function closeAllDropdowns() {
        dropdownItems.forEach(closeDropdown);
    }

    // Close the mobile navigation.
    function closeMobileMenu() {
        header.classList.remove("menu-open");
        menuToggle.setAttribute("aria-expanded", "false");
        closeAllDropdowns();
    }

    // Toggle mobile navigation.
    menuToggle.addEventListener("click", () => {
        const isOpen = header.classList.toggle("menu-open");

        menuToggle.setAttribute("aria-expanded", String(isOpen));

        if (!isOpen) {
            closeAllDropdowns();
        }
    });

    // Handle dropdown buttons.
    dropdownTriggers.forEach((trigger) => {
        trigger.addEventListener("click", () => {
            const currentItem = trigger.closest(".has-dropdown");

            if (!currentItem) return;

            const isAlreadyOpen = currentItem.classList.contains("is-open");

            closeAllDropdowns();

            if (!isAlreadyOpen) {
                currentItem.classList.add("is-open");
                trigger.setAttribute("aria-expanded", "true");
            }
        });
    });

    // Close mobile navigation after selecting a link.
    navLinks.forEach((link) => {
        link.addEventListener("click", () => {
            if (mobileBreakpoint.matches) {
                closeMobileMenu();
            }
        });
    });

    // Close menus when clicking outside the header.
    document.addEventListener("click", (event) => {
        if (!header.contains(event.target)) {
            closeMobileMenu();
        }
    });

    // Close menus with Escape.
    document.addEventListener("keydown", (event) => {
        if (event.key !== "Escape") return;

        const openDropdown = mainNav.querySelector(".has-dropdown.is-open");
        const mobileMenuIsOpen = header.classList.contains("menu-open");

        closeMobileMenu();

        if (openDropdown) {
            openDropdown.querySelector(".dropdown-trigger")?.focus();
        } else if (mobileMenuIsOpen) {
            menuToggle.focus();
        }
    });

    // Reset navigation when switching between mobile and desktop.
    mobileBreakpoint.addEventListener("change", () => {
        closeMobileMenu();
    });
}
