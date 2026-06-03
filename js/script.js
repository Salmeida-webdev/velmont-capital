const loader = document.querySelector("[data-loader]");
const header = document.querySelector("[data-header]");
const menuToggle = document.querySelector("[data-menu-toggle]");
const mobileMenu = document.querySelector("[data-mobile-menu]");
const reveals = document.querySelectorAll(".reveal");
const counters = document.querySelectorAll("[data-counter]");
const modal = document.querySelector("[data-article-modal]");
const modalTitle = document.querySelector("[data-modal-title]");
const modalCategory = document.querySelector("[data-modal-category]");
const modalBody = document.querySelector("[data-modal-body]");

/* =========================================
   ARTICLE DATABASE
========================================= */

const articles = {
  "global-economy": {
    category: "Macro Strategy · 7 min read",
    title: "Global Economy Outlook",
    body: `
      <p>Global capital markets continue to transition toward a slower, more disciplined cycle of allocation. Liquidity conditions, monetary policy divergence and geopolitical fragmentation are redefining the architecture of institutional investment strategy.</p>

      <h3>Macroeconomic discipline</h3>

      <p>Periods of uncertainty reward governance, patience and strategic diversification. Institutional resilience depends less on prediction and more on the ability to preserve optionality across cycles.</p>

      <h3>Global allocation frameworks</h3>

      <p>Cross-border diversification, currency exposure management and liquidity mapping remain central to preserving long-term purchasing power.</p>
    `,
  },

  "wealth-strategies": {
    category: "Private Wealth · 6 min read",
    title: "Wealth Strategies & Long-Term Preservation",
    body: `
      <p>Private wealth strategy is increasingly focused on succession architecture, tax efficiency and intergenerational continuity rather than short-term performance alone.</p>

      <h3>Legacy over speculation</h3>

      <p>Families with long-term perspective prioritize governance, disciplined allocation and institutional-grade advisory structures.</p>

      <h3>Capital continuity</h3>

      <p>Wealth preservation requires clarity, liquidity planning and long-term strategic alignment between generations.</p>
    `,
  },

  "portfolio-analysis": {
    category: "Portfolio Strategy · 8 min read",
    title: "Portfolio Analysis & Institutional Allocation",
    body: `
      <p>Institutional allocation frameworks depend on risk attribution, liquidity management and long-duration portfolio construction.</p>

      <h3>Strategic exposure analysis</h3>

      <p>Portfolio architecture should balance defensive positioning with selective global growth exposure.</p>

      <h3>Risk intelligence</h3>

      <p>Stress testing, macroeconomic scenario modeling and institutional analytics help preserve strategic discipline during volatility cycles.</p>
    `,
  },
};

/* =========================================
   LOADER
========================================= */

function hideLoader() {
  if (!loader) return;

  loader.classList.add("hidden");

  setTimeout(() => {
    loader.remove();
  }, 600);
}

window.addEventListener("load", () => {
  setTimeout(hideLoader, 500);
});

setTimeout(hideLoader, 1600);

/* =========================================
   HEADER
========================================= */

function updateHeader() {
  if (!header) return;

  header.classList.toggle("scrolled", window.scrollY > 18);
}

window.addEventListener("scroll", updateHeader, {
  passive: true,
});

updateHeader();

/* =========================================
   MOBILE MENU
========================================= */

if (menuToggle && mobileMenu) {
  menuToggle.addEventListener("click", () => {
    const isOpen = mobileMenu.classList.toggle("active");

    menuToggle.classList.toggle("active", isOpen);

    menuToggle.setAttribute("aria-expanded", String(isOpen));

    document.body.classList.toggle("menu-open", isOpen);
  });

  mobileMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mobileMenu.classList.remove("active");

      menuToggle.classList.remove("active");

      menuToggle.setAttribute("aria-expanded", "false");

      document.body.classList.remove("menu-open");
    });
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      mobileMenu.classList.remove("active");

      menuToggle.classList.remove("active");

      menuToggle.setAttribute("aria-expanded", "false");

      document.body.classList.remove("menu-open");

      closeArticleModal();
    }
  });
}

/* =========================================
   REVEAL ANIMATIONS
========================================= */

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");

        revealObserver.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.14,
  },
);

reveals.forEach((item) => {
  revealObserver.observe(item);
});

/* =========================================
   COUNTERS
========================================= */

const counterObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      const el = entry.target;

      const target = Number(el.dataset.counter || 0);

      const suffix = el.dataset.suffix || "";

      const prefix = el.dataset.prefix || "";

      let current = 0;

      const steps = 48;

      const increment = target / steps;

      const updateCounter = () => {
        current += increment;

        if (current >= target) {
          el.textContent = `${prefix}${target}${suffix}`;

          return;
        }

        el.textContent = `${prefix}${Math.floor(current)}${suffix}`;

        requestAnimationFrame(updateCounter);
      };

      updateCounter();

      counterObserver.unobserve(el);
    });
  },
  {
    threshold: 0.45,
  },
);

counters.forEach((counter) => {
  counterObserver.observe(counter);
});

/* =========================================
   ARTICLE MODAL
========================================= */

function openArticleModal(articleKey) {
  if (!modal || !articles[articleKey]) return;

  const article = articles[articleKey];

  modalCategory.textContent = article.category;

  modalTitle.textContent = article.title;

  modalBody.innerHTML = article.body;

  modal.classList.add("active");

  modal.setAttribute("aria-hidden", "false");

  document.body.classList.add("modal-open");
}

function closeArticleModal() {
  if (!modal) return;

  modal.classList.remove("active");

  modal.setAttribute("aria-hidden", "true");

  document.body.classList.remove("modal-open");
}

document.querySelectorAll("[data-article]").forEach((card) => {
  card.addEventListener("click", () => {
    openArticleModal(card.dataset.article);
  });

  card.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      openArticleModal(card.dataset.article);
    }
  });

  card.setAttribute("tabindex", "0");

  card.setAttribute("role", "button");
});

document.querySelectorAll("[data-modal-close]").forEach((button) => {
  button.addEventListener("click", closeArticleModal);
});

/* =========================================
   CONTACT FORM
========================================= */

document.querySelectorAll("form[data-contact-form]").forEach((form) => {
  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const status = form.querySelector("[data-form-status]");

    if (status) {
      status.textContent =
        "Your strategic advisory request has been registered for this fictional portfolio experience.";
    }

    form.reset();
  });
});

/* =========================================
   PREMIUM HOVER MAGNETIC EFFECT
========================================= */

document.querySelectorAll(".btn").forEach((button) => {
  button.addEventListener("mousemove", (event) => {
    const rect = button.getBoundingClientRect();

    const x = event.clientX - rect.left - rect.width / 2;

    const y = event.clientY - rect.top - rect.height / 2;

    button.style.transform = `
      translate(${x * 0.03}px, ${y * 0.03}px)
      translateY(-2px)
    `;
  });

  button.addEventListener("mouseleave", () => {
    button.style.transform = "";
  });
});

/* =========================================
   PARALLAX LIGHT EFFECT
========================================= */

const hero = document.querySelector(".hero");

if (hero) {
  window.addEventListener(
    "scroll",
    () => {
      const offset = window.scrollY * 0.18;

      hero.style.backgroundPositionY = `${offset}px`;
    },
    {
      passive: true,
    },
  );
}
