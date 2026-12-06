(() => {
  const html = document.documentElement;

  /* ── 1. THEME TOGGLE ───────────────────────────────────── */
  const themeToggle = document.getElementById("themeToggle");
  const applyTheme = (theme) => {
    html.setAttribute("data-theme", theme);
    if (themeToggle) {
      themeToggle.textContent = theme === "light" ? "🌙 Dark Mode" : "☀ Light Mode";
    }
  };

  const savedTheme = localStorage.getItem("skj_editorial_theme") || "light";
  applyTheme(savedTheme);

  themeToggle?.addEventListener("click", () => {
    const next = html.getAttribute("data-theme") === "light" ? "dark" : "light";
    localStorage.setItem("skj_editorial_theme", next);
    applyTheme(next);
  });

  /* ── 2. MOBILE DRAWER ──────────────────────────────────── */
  const menuBtn = document.getElementById("menuBtn");
  const mobileDrawer = document.getElementById("mobileDrawer");

  menuBtn?.addEventListener("click", () => {
    const expanded = menuBtn.getAttribute("aria-expanded") === "true";
    menuBtn.setAttribute("aria-expanded", String(!expanded));
    if (mobileDrawer) mobileDrawer.hidden = expanded;
  });

  mobileDrawer?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      if (mobileDrawer) mobileDrawer.hidden = true;
      menuBtn?.setAttribute("aria-expanded", "false");
    });
  });

  /* ── 3. RESUME MODAL & PDF PRINT ───────────────────────── */
  const resumeModal = document.getElementById("resumeModal");
  const openResume = () => {
    if (!resumeModal) return;
    resumeModal.hidden = false;
    if (mobileDrawer) mobileDrawer.hidden = true;
    menuBtn?.setAttribute("aria-expanded", "false");
  };
  const closeResume = () => {
    if (resumeModal) resumeModal.hidden = true;
  };

  document.getElementById("openResumeBtn")?.addEventListener("click", openResume);
  document.getElementById("heroResumeBtn")?.addEventListener("click", openResume);
  document.getElementById("mobileResumeBtn")?.addEventListener("click", openResume);
  document.querySelectorAll("[data-close-resume]").forEach((el) => {
    el.addEventListener("click", closeResume);
  });
  document.getElementById("printResumeBtn")?.addEventListener("click", () => {
    window.print();
  });

  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && resumeModal && !resumeModal.hidden) {
      closeResume();
    }
  });

  /* ── 4. PROJECT TABS ───────────────────────────────────── */
  const workItems = document.querySelectorAll(".work-item");
  document.querySelectorAll(".tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      document.querySelectorAll(".tab").forEach((t) => t.classList.remove("is-active"));
      tab.classList.add("is-active");
      const filter = tab.dataset.filter;
      workItems.forEach((item) => {
        const cats = (item.dataset.cat || "").split(" ");
        item.hidden = filter !== "all" && !cats.includes(filter);
      });
    });
  });

  /* ── 5. COPY EMAIL ─────────────────────────────────────── */
  const copyBtn = document.getElementById("copyEmail");
  copyBtn?.addEventListener("click", async () => {
    const email = copyBtn.dataset.email || "sagarkumar446@gmail.com";
    const prev = copyBtn.textContent;
    try {
      await navigator.clipboard.writeText(email);
      copyBtn.textContent = "Copied · sagarkumar446@gmail.com ✓";
    } catch {
      copyBtn.textContent = email;
    }
    setTimeout(() => {
      copyBtn.textContent = prev;
    }, 2200);
  });

  /* ── 6. ACTIVE NAV ON SCROLL ───────────────────────────── */
  const navLinks = document.querySelectorAll(".nav a");
  const sections = document.querySelectorAll("main section[id]");

  const spy = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.getAttribute("id");
        navLinks.forEach((link) => {
          link.classList.toggle("is-active", link.getAttribute("href") === `#${id}`);
        });
      });
    },
    { rootMargin: "-35% 0px -55% 0px" }
  );

  sections.forEach((sec) => spy.observe(sec));

  /* ── 7. FOOTER YEAR ────────────────────────────────────── */
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
})();
