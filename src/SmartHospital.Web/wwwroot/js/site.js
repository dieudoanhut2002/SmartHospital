(function () {
    "use strict";

    // Highlight active navigation link in sidebar based on current URL
    function highlightActiveNav() {
        var sidebar = document.getElementById("shSidebar");
        if (!sidebar) return;

        var currentPath = window.location.pathname.toLowerCase();
        var links = sidebar.querySelectorAll("nav a.nav-link[href]");
        var bestMatch = null;
        var bestLen = -1;

        links.forEach(function (link) {
            link.classList.remove("active");
            var href = link.getAttribute("href");
            if (!href) return;

            var linkPath = href.split("?")[0].toLowerCase();
            if (linkPath === "/" && (currentPath === "/" || currentPath === "/home" || currentPath === "/home/index")) {
                if (bestLen < 1) {
                    bestMatch = link;
                    bestLen = 1;
                }
                return;
            }

            if (linkPath !== "/" && (currentPath === linkPath || currentPath.startsWith(linkPath + "/"))) {
                if (linkPath.length > bestLen) {
                    bestMatch = link;
                    bestLen = linkPath.length;
                }
            }
        });

        // Fallback: match by area/controller prefix if exact action differs (e.g. Create/Edit/Detail)
        if (!bestMatch) {
            var currentSegments = currentPath.split("/").filter(Boolean);
            if (currentSegments.length >= 2) {
                var areaCtrlPrefix = "/" + currentSegments[0] + "/" + currentSegments[1];
                links.forEach(function (link) {
                    var href = (link.getAttribute("href") || "").split("?")[0].toLowerCase();
                    if (href.startsWith(areaCtrlPrefix) && areaCtrlPrefix.length > bestLen) {
                        bestMatch = link;
                        bestLen = areaCtrlPrefix.length;
                    }
                });
            }
        }

        if (bestMatch) {
            bestMatch.classList.add("active");
            if (typeof bestMatch.scrollIntoView === "function") {
                bestMatch.scrollIntoView({ block: "nearest" });
            }
        }
    }

    // Mobile sidebar drawer toggle + backdrop
    function setupMobileSidebar() {
        var sidebar = document.getElementById("shSidebar");
        var backdrop = document.getElementById("shSidebarBackdrop");
        var toggleBtn = document.getElementById("shSidebarToggle");
        if (!sidebar) return;

        function closeDrawer() {
            sidebar.classList.remove("show");
            if (backdrop) backdrop.classList.remove("show");
        }

        function openDrawer() {
            sidebar.classList.add("show");
            if (backdrop) backdrop.classList.add("show");
        }

        if (toggleBtn) {
            toggleBtn.addEventListener("click", function () {
                if (sidebar.classList.contains("show")) {
                    closeDrawer();
                } else {
                    openDrawer();
                }
            });
        }

        if (backdrop) {
            backdrop.addEventListener("click", closeDrawer);
        }

        document.addEventListener("keydown", function (e) {
            if (e.key === "Escape") closeDrawer();
        });
    }

    // Live Vietnam clock (Asia/Ho_Chi_Minh)
    function setupClock() {
        var clockEl = document.getElementById("shLiveClock");
        if (!clockEl) return;

        function updateClock() {
            try {
                var now = new Date();
                var formatted = new Intl.DateTimeFormat("vi-VN", {
                    timeZone: "Asia/Ho_Chi_Minh",
                    hour: "2-digit",
                    minute: "2-digit",
                    day: "2-digit",
                    month: "2-digit",
                    year: "numeric"
                }).format(now);
                clockEl.textContent = formatted;
            } catch (_) {
                // Fallback if Intl timezone unsupported
            }
        }

        updateClock();
        setInterval(updateClock, 30000);
    }

    // Password visibility toggle buttons
    function setupPasswordToggles() {
        document.querySelectorAll("[data-toggle-password]").forEach(function (btn) {
            btn.addEventListener("click", function () {
                var targetId = btn.getAttribute("data-toggle-password");
                var input = document.getElementById(targetId);
                if (!input) return;
                var isPassword = input.type === "password";
                input.type = isPassword ? "text" : "password";
                btn.setAttribute("aria-label", isPassword ? "Ẩn mật khẩu" : "Hiện mật khẩu");
                btn.textContent = isPassword ? "Ẩn" : "Hiện";
            });
        });
    }

    document.addEventListener("DOMContentLoaded", function () {
        highlightActiveNav();
        setupMobileSidebar();
        setupClock();
        setupPasswordToggles();
    });
})();
