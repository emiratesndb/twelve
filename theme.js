// ===== Ecosystem 123 — theme.js =====
// Day / Night switcher. Stores choice in localStorage under "eco-theme".
// Expects: <html data-theme="night"> and a button with id="theme-toggle".

(function () {
    const STORAGE_KEY = "eco-theme";

    function applyTheme(theme) {
        document.documentElement.setAttribute("data-theme", theme);
        const btn = document.getElementById("theme-toggle");
        if (btn) {
            btn.textContent = theme === "night" ? "☀️ Day" : "🌙 Night";
        }
    }

    function init() {
        const saved = localStorage.getItem(STORAGE_KEY) || "night";
        applyTheme(saved);

        const btn = document.getElementById("theme-toggle");
        if (btn) {
            btn.addEventListener("click", function () {
                const current = document.documentElement.getAttribute("data-theme") || "night";
                const next = current === "night" ? "day" : "night";
                applyTheme(next);
                localStorage.setItem(STORAGE_KEY, next);
            });
        }
    }

    // Expose a global toggle (used by inline onclick in some pages)
    window.toggleTheme = function () {
        const current = document.documentElement.getAttribute("data-theme") || "night";
        const next = current === "night" ? "day" : "night";
        applyTheme(next);
        localStorage.setItem(STORAGE_KEY, next);
    };

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", init);
    } else {
        init();
    }
})();
