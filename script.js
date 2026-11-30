(function () {
    const savedTheme = localStorage.getItem("theme");

    if (savedTheme === "dark") {
        document.documentElement.classList.add("dark-mode");
    }

    function updateToggleLabel(button) {
        const isDark = document.documentElement.classList.contains("dark-mode");
        button.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
        button.setAttribute("title", isDark ? "Light mode" : "Dark mode");
    }

    document.addEventListener("DOMContentLoaded", function () {
        const toggle = document.querySelector(".theme-toggle");

        if (toggle) {
            updateToggleLabel(toggle);

            toggle.addEventListener("click", function () {
                document.documentElement.classList.toggle("dark-mode");
                const isDark = document.documentElement.classList.contains("dark-mode");
                localStorage.setItem("theme", isDark ? "dark" : "light");
                updateToggleLabel(toggle);
            });
        }

        // Auto-assign frequency color classes to .frequency-group elements
        document.querySelectorAll(".frequency-group").forEach(function (group) {
            var h4 = group.querySelector("h4");
            if (!h4) return;
            var text = h4.textContent.trim().toLowerCase();
            var match = text.match(/repeated\s+(\d+)/);
            if (match) {
                var count = parseInt(match[1], 10);
                if (count >= 5) {
                    group.classList.add("freq-5");
                } else {
                    group.classList.add("freq-" + count);
                }
            } else if (
                text.indexOf("once") !== -1 ||
                text.indexOf("appeared") !== -1 ||
                text.indexOf("one-time") !== -1 ||
                text.indexOf("one time") !== -1
            ) {
                group.classList.add("freq-1");
            }
        });
    });
})();
