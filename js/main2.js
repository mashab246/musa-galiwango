document.addEventListener("DOMContentLoaded", () => {
  const root = document.documentElement;
  const themeButton = document.querySelector(".theme-toggle");
  const menuButton = document.querySelector(".menu-toggle");
  const navLinks = document.querySelector(".nav-links");
  const year = document.querySelector("#year");
  const themes = ["light", "dark", "umber"];
  const colors = { light: "#f7f4ec", dark: "#0f172b", umber: "#1c1917" };
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  if (year) year.textContent = new Date().getFullYear();

  /* ---------- Theme ---------- */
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

  /* ---------- Mobile menu ---------- */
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

    navLinks.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && navLinks.classList.contains("is-open")) {
        closeMenu();
        menuButton.focus();
      }
    });
  }

  /* ---------- Scroll progress bar ---------- */
  const bar = document.querySelector(".scroll-progress");
  if (bar) {
    let ticking = false;
    const update = () => {
      const max = root.scrollHeight - window.innerHeight;
      bar.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
      ticking = false;
    };
    window.addEventListener("scroll", () => {
      if (!ticking) { ticking = true; requestAnimationFrame(update); }
    }, { passive: true });
    update();
  }

  /* ---------- Cursor spotlight ---------- */
  const glow = document.querySelector(".cursor-glow");
  if (glow && finePointer && !reduceMotion) {
    window.addEventListener("pointermove", (e) => {
      glow.style.setProperty("--mx", `${e.clientX}px`);
      glow.style.setProperty("--my", `${e.clientY}px`);
    }, { passive: true });
  }

  /* ---------- Typed text ---------- */
  const typedEl = document.getElementById("typed");
  if (typedEl && !reduceMotion) {
    const words = ["useful software", "Django apps", "data-driven tools", "things that ship"];
    let w = 0, c = 0, deleting = false;
    const tick = () => {
      const word = words[w];
      typedEl.textContent = word.slice(0, c);
      if (!deleting && c === word.length) { deleting = true; return setTimeout(tick, 1600); }
      if (deleting && c === 0) { deleting = false; w = (w + 1) % words.length; return setTimeout(tick, 350); }
      c += deleting ? -1 : 1;
      setTimeout(tick, deleting ? 45 : 85);
    };
    tick();
  }

  /* ---------- Scroll reveal ---------- */
  const revealTargets = document.querySelectorAll(
    ".section-heading, .section-content, .stack-card, .project-card, .faq, .contact-section > *"
  );
  document.querySelectorAll(".contact-section > *").forEach((el, i) => el.style.setProperty("--d", `${i * 80}ms`));
  revealTargets.forEach((el) => el.setAttribute("data-reveal", ""));

  if ("IntersectionObserver" in window && !reduceMotion) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    revealTargets.forEach((el) => io.observe(el));
  } else {
    revealTargets.forEach((el) => el.classList.add("is-visible"));
  }

  /* ---------- Tilt and spotlight (mouse devices only) ---------- */
  if (finePointer && !reduceMotion) {
    document.querySelectorAll(".project-visual").forEach((card) => {
      card.classList.add("tilt");
      card.addEventListener("pointermove", (e) => {
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        card.style.setProperty("--ry", `${x * 8}deg`);
        card.style.setProperty("--rx", `${-y * 8}deg`);
      });
      card.addEventListener("pointerleave", () => {
        card.style.setProperty("--rx", "0deg");
        card.style.setProperty("--ry", "0deg");
      });
    });

      /* ---------- Skill chip icons (Simple Icons) ---------- */
    const ICON_BASE = "https://cdn.jsdelivr.net/npm/simple-icons@11.14.0/icons/";
    document.querySelectorAll(".chip[data-icon]").forEach((chip) => {
        const url = `${ICON_BASE}${chip.dataset.icon}.svg`;
        const probe = new Image();
        probe.onload = () => {
        chip.style.setProperty("--icon", `url("${url}")`);
        chip.classList.add("has-icon");
        };
        probe.src = url;
    });

  }
});