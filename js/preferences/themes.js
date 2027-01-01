
// ORBIT - Theme Management

const THEMES = [
    "violet-light",
    "emerald-light",
    "emerald-dark",
    "rose-light",
    "sunset-dark"
];

export function initTheme() {
    const themeButtons = document.querySelectorAll("[data-theme-choice]");

    // Stop if the current page has no theme buttons.
    if (!themeButtons.length) return;

    const root = document.documentElement;

    function applyTheme(theme, animate = false) {
        // Ignore theme names that are not supported.
        if (!THEMES.includes(theme)) return;

        // Update the theme and selected button states.
        function updateTheme() {
            root.setAttribute("data-theme", theme);

            themeButtons.forEach(button => {
                const isSelected = button.dataset.themeChoice === theme;

                button.classList.toggle("is-selected", isSelected);
                button.setAttribute("aria-pressed", String(isSelected));
            });
        }

        try {
            localStorage.setItem("theme", theme);
        } catch (error) {
            console.warn("Could not save theme preference:", error);
        }

        // Animate the visual transition when changing themes.
        if (
            animate &&
            root.getAttribute("data-theme") !== theme &&
            typeof document.startViewTransition === "function"
        ) {
            document.startViewTransition(updateTheme);
        } else {
            updateTheme();
        }
    }

    // Apply the chosen theme whenever a theme button is clicked.
    themeButtons.forEach(button => {
        button.addEventListener("click", () => {
            applyTheme(button.dataset.themeChoice, true);
        });
    });

    // Restore the current theme, or use Premium as the default.
    const currentTheme = root.getAttribute("data-theme");

    applyTheme(
        THEMES.includes(currentTheme) ? currentTheme : "violet-light"
    );
}
