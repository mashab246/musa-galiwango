document.addEventListener("DOMContentLoaded", () => {
  const root = document.documentElement;
  const themeButton = document.querySelector(".theme-toggle");
  const menuButton = document.querySelector(".menu-toggle");
  const navLinks = document.querySelector(".nav-links");
  const year = document.querySelector("#year");
  const themes = ["light", "dark", "umber"];
  const colors = { light: "#f7f4ec", dark: "#0f172b", umber: "#1c1917" };

  if (year) year.textContent = new Date().getFullYear();

  function updateThemeColor(theme) {
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", colors[theme]);
  }

  if (themeButton) {
    themeButton.addEventListener("click", () => {
      const current = root.getAttribute("data-theme") || "light";
      const next = themes[(themes.indexOf(current) + 1) % themes.length];
      root.setAttribute("data-theme", next);
      updateThemeColor(next);
      try { localStorage.setItem("theme", next); } catch (_) {}
      themeButton.setAttribute("aria-label", `Current theme: ${next}. Change color theme`);
    });
  }

  if (menuButton && navLinks) {
    function closeMenu() {
      navLinks.classList.remove("is-open");
      menuButton.setAttribute("aria-expanded", "false");
    }

    menuButton.addEventListener("click", () => {
      const isOpen = menuButton.getAttribute("aria-expanded") === "true";
      menuButton.setAttribute("aria-expanded", String(!isOpen));
      navLinks.classList.toggle("is-open", !isOpen);
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && navLinks.classList.contains("is-open")) {
        closeMenu();
        menuButton.focus();
      }
    });
  }
});