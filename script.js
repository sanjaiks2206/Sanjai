/* ==========================================================================
   PORTFOLIO INTERACTIVITY (Pure Vanilla JavaScript)
   Customize your details below in PORTFOLIO_CONFIG.
========================================================================== */
const PORTFOLIO_CONFIG = {
  name: "Your Name",
  email: "hello@example.com",
  roles: [
    "Frontend Developer",
    "UI/UX Enthusiast",
    "Creative Problem Solver",
    "Web Designer",
  ],
};

document.addEventListener("DOMContentLoaded", () => {
  initDynamicYear();
  initStickyNavbar();
  initMobileMenu();
  initActiveNavHighlight();
  initTypingEffect();
  initScrollReveal();
  initSkillProgressBars();
  initStatCounters();
  initProjectFilters();
  initResumeDownload();
  initCopyEmail();
  initContactForm();
  initBackToTop();
});

/* --------------------------------------------------------------------------
   1. Dynamic Copyright Year
-------------------------------------------------------------------------- */
function initDynamicYear() {
  const yearEl = document.getElementById("currentYear");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
}

/* --------------------------------------------------------------------------
   2. Sticky Navbar Scroll State
-------------------------------------------------------------------------- */
function initStickyNavbar() {
  const navbar = document.getElementById("navbar");
  if (!navbar) return;

  const updateNavbar = () => {
    navbar.classList.toggle("scrolled", window.scrollY > 24);
  };

  updateNavbar();
  window.addEventListener("scroll", updateNavbar, { passive: true });
}

/* --------------------------------------------------------------------------
   3. Mobile Navigation Menu
-------------------------------------------------------------------------- */
function initMobileMenu() {
  const navToggle = document.getElementById("navToggle");
  const navMenu = document.getElementById("navMenu");
  if (!navToggle || !navMenu) return;

  const setMenuOpen = (isOpen) => {
    navToggle.classList.toggle("open", isOpen);
    navMenu.classList.toggle("open", isOpen);
    navToggle.setAttribute("aria-expanded", String(isOpen));
    document.body.style.overflow = isOpen ? "hidden" : "";
  };

  navToggle.addEventListener("click", () => {
    const isOpen = navMenu.classList.contains("open");
    setMenuOpen(!isOpen);
  });

  // Close drawer when a navigation link is clicked
  navMenu.querySelectorAll("a, button").forEach((el) => {
    el.addEventListener("click", () => setMenuOpen(false));
  });

  // Close drawer on Escape key
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && navMenu.classList.contains("open")) {
      setMenuOpen(false);
      navToggle.focus();
    }
  });
}

/* --------------------------------------------------------------------------
   4. Active Navigation Link Highlighting on Scroll
-------------------------------------------------------------------------- */
function initActiveNavHighlight() {
  const sections = document.querySelectorAll("main section[id]");
  const navLinks = document.querySelectorAll(".nav-link");
  if (!sections.length || !navLinks.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.getAttribute("id");
        navLinks.forEach((link) => {
          link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
        });
      });
    },
    {
      rootMargin: "-40% 0px -50% 0px",
      threshold: 0,
    }
  );

  sections.forEach((section) => observer.observe(section));
}

/* --------------------------------------------------------------------------
   5. Animated Rotating Role Text (Typewriter Effect)
-------------------------------------------------------------------------- */
function initTypingEffect() {
  const roleEl = document.getElementById("typedRole");
  if (!roleEl) return;

  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;
  const { roles } = PORTFOLIO_CONFIG;

  if (prefersReducedMotion || !roles.length) {
    roleEl.textContent = roles[0] || "Frontend Developer";
    return;
  }

  let roleIndex = 0;
  let charIndex = roles[0].length;
  let isDeleting = true;

  const tick = () => {
    const currentRole = roles[roleIndex];

    if (isDeleting) {
      charIndex -= 1;
      roleEl.textContent = currentRole.slice(0, charIndex);
    } else {
      charIndex += 1;
      roleEl.textContent = currentRole.slice(0, charIndex);
    }

    let delay = isDeleting ? 48 : 85;

    if (!isDeleting && charIndex === currentRole.length) {
      delay = 1800;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      delay = 320;
    }

    window.setTimeout(tick, delay);
  };

  window.setTimeout(tick, 1800);
}

/* --------------------------------------------------------------------------
   6. Scroll Reveal Animations
-------------------------------------------------------------------------- */
function initScrollReveal() {
  const revealEls = document.querySelectorAll(".reveal");
  if (!revealEls.length) return;

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14 }
  );

  revealEls.forEach((el) => observer.observe(el));
}

/* --------------------------------------------------------------------------
   7. Animated Skill Progress Bars
-------------------------------------------------------------------------- */
function initSkillProgressBars() {
  const bars = document.querySelectorAll(".progress-bar");
  if (!bars.length) return;

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const bar = entry.target;
        const value = bar.getAttribute("data-progress") || "0";
        bar.style.width = `${value}%`;
        obs.unobserve(bar);
      });
    },
    { threshold: 0.35 }
  );

  bars.forEach((bar) => observer.observe(bar));
}

/* --------------------------------------------------------------------------
   8. Animated Statistic Counters
-------------------------------------------------------------------------- */
function initStatCounters() {
  const counters = document.querySelectorAll(".stat-number[data-target]");
  if (!counters.length) return;

  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  const animateCounter = (el) => {
    const target = Number(el.getAttribute("data-target")) || 0;
    const suffix = el.getAttribute("data-suffix") || "";

    if (prefersReducedMotion) {
      el.textContent = `${target}${suffix}`;
      return;
    }

    const duration = 1100;
    const startTime = performance.now();

    const step = (now) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const value = Math.round(target * eased);
      el.textContent = `${value}${suffix}`;

      if (progress < 1) {
        requestAnimationFrame(step);
      }
    };

    requestAnimationFrame(step);
  };

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        animateCounter(entry.target);
        obs.unobserve(entry.target);
      });
    },
    { threshold: 0.5 }
  );

  counters.forEach((counter) => observer.observe(counter));
}

/* --------------------------------------------------------------------------
   9. Project Category Filters
-------------------------------------------------------------------------- */
function initProjectFilters() {
  const filterBtns = document.querySelectorAll(".filter-btn");
  const cards = document.querySelectorAll(".project-card");
  if (!filterBtns.length || !cards.length) return;

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.getAttribute("data-filter");

      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      cards.forEach((card) => {
        const categories = (card.getAttribute("data-category") || "").split(" ");
        const matches = filter === "all" || categories.includes(filter);
        card.classList.toggle("is-hidden", !matches);
      });
    });
  });
}

/* --------------------------------------------------------------------------
   10. Download Resume Button
   Generates a clean starter resume text file on the fly so the button works
   out of the box. Replace with `<a href="assets/resume.pdf" download>` once
   you add your own PDF resume.
-------------------------------------------------------------------------- */
function initResumeDownload() {
  const btn = document.getElementById("downloadResumeBtn");
  if (!btn) return;

  btn.addEventListener("click", () => {
    const resumeContent = [
      `${PORTFOLIO_CONFIG.name.toUpperCase()} — CREATIVE DEVELOPER`,
      `Email: ${PORTFOLIO_CONFIG.email}`,
      "GitHub: https://github.com/yourusername",
      "LinkedIn: https://linkedin.com/in/yourusername",
      "",
      "SUMMARY",
      "Creative developer specializing in HTML5, CSS3, Vanilla JavaScript,",
      "responsive web design, and modern UI/UX experiences.",
      "",
      "SKILLS",
      "- HTML5, CSS3, JavaScript (ES6+)",
      "- Responsive Web Design, Git & GitHub, UI/UX Design",
      "",
      "EXPERIENCE",
      "- Frontend Developer at [Company Name] (2024 - Present)",
      "",
      "EDUCATION",
      "- B.S. in Computer Science, [University Name] (2021 - 2024)",
      "",
      "(Tip: Replace this generated file with your actual resume PDF link.)",
    ].join("\n");

    const blob = new Blob([resumeContent], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "Your-Name-Resume.txt";
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);

    showToast("Sample resume downloaded! Replace with your PDF anytime.");
  });
}

/* --------------------------------------------------------------------------
   11. Copy Email Address Helper
-------------------------------------------------------------------------- */
function initCopyEmail() {
  const copyBtn = document.getElementById("copyEmailBtn");
  const emailValue = document.getElementById("emailValue");
  if (!copyBtn || !emailValue) return;

  copyBtn.addEventListener("click", async () => {
    const email = emailValue.textContent.trim();
    try {
      await navigator.clipboard.writeText(email);
      showToast(`Copied ${email} to clipboard`);
    } catch {
      showToast(`Email: ${email}`);
    }
  });
}

/* --------------------------------------------------------------------------
   12. Contact Form Validation & mailto: Submission
-------------------------------------------------------------------------- */
function initContactForm() {
  const form = document.getElementById("contactForm");
  const nameInput = document.getElementById("contactName");
  const emailInput = document.getElementById("contactEmail");
  const messageInput = document.getElementById("contactMessage");
  const nameError = document.getElementById("nameError");
  const emailError = document.getElementById("emailError");
  const messageError = document.getElementById("messageError");
  const formStatus = document.getElementById("formStatus");

  if (!form || !nameInput || !emailInput || !messageInput) return;

  const setError = (input, errorEl, message) => {
    errorEl.textContent = message;
    input.classList.toggle("invalid", Boolean(message));
  };

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    formStatus.textContent = "";

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const message = messageInput.value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    let isValid = true;

    if (name.length < 2) {
      setError(nameInput, nameError, "Please enter your name.");
      isValid = false;
    } else {
      setError(nameInput, nameError, "");
    }

    if (!emailPattern.test(email)) {
      setError(emailInput, emailError, "Please enter a valid email address.");
      isValid = false;
    } else {
      setError(emailInput, emailError, "");
    }

    if (message.length < 10) {
      setError(
        messageInput,
        messageError,
        "Please write a brief message (at least 10 characters)."
      );
      isValid = false;
    } else {
      setError(messageInput, messageError, "");
    }

    if (!isValid) return;

    const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
    );

    window.location.href = `mailto:${PORTFOLIO_CONFIG.email}?subject=${subject}&body=${body}`;
    formStatus.textContent =
      "Opening your email client with your pre-filled message…";
    showToast("Ready to send in your email app!");
    form.reset();
  });
}

/* --------------------------------------------------------------------------
   13. Back-to-Top Button
-------------------------------------------------------------------------- */
function initBackToTop() {
  const btn = document.getElementById("backToTop");
  if (!btn) return;

  btn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

/* --------------------------------------------------------------------------
   14. Toast Helper
-------------------------------------------------------------------------- */
let toastTimer;
function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) return;

  toast.textContent = message;
  toast.classList.add("show");

  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => {
    toast.classList.remove("show");
  }, 3200);
}
