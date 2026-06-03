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

const articles = {
  "global-economy": {
    category: "Macro Strategy · 7 min read",
    title: "Global Economy Outlook",
    body: `
      <p>Global allocation is entering a phase where patience, liquidity discipline and policy awareness matter more than reactive positioning. For families and institutions, the central question is not only where returns may emerge, but how portfolios can remain resilient across changing rate expectations, currency pressures and slower growth cycles.</p>

      <h3>Liquidity is strategy</h3>

      <p>When market visibility becomes uneven, liquidity gives decision-makers the ability to act without compromising long-term architecture. Velmont’s fictional framework favors measured exposure, diversified instruments and continuous review of downside scenarios.</p>

      <h3>Allocation with discipline</h3>

      <p>The strongest portfolios are rarely built on aggressive prediction. They are built on governance, risk limits, rebalancing discipline and a clear understanding of capital purpose across generations.</p>
    `,
  },

  "wealth-strategies": {
    category: "Private Wealth · 6 min read",
    title: "Wealth Strategies & Long-Term Preservation",
    body: `
      <p>Private wealth strategy begins with clarity. Before allocation, families need to understand liquidity needs, succession priorities, governance, tax sensitivity and long-term objectives. The portfolio should serve the family architecture, not the other way around.</p>

      <h3>Preservation before complexity</h3>

      <p>High-quality advisory avoids unnecessary complexity. A refined wealth strategy can include global diversification, alternative exposure and private market access, but only when each component has a clear role inside the broader plan.</p>

      <h3>Continuity across generations</h3>

      <p>Multi-generational capital requires communication, documentation and disciplined review. The objective is to preserve optionality, values and decision quality over time.</p>
    `,
  },

  "portfolio-analysis": {
    category: "Portfolio Strategy · 8 min read",
    title: "Portfolio Analysis & Institutional Allocation",
    body: `
      <p>Institutional allocation depends on understanding what each asset class contributes to return, volatility, liquidity and risk concentration. A portfolio is not a collection of products; it is a system of exposures.</p>

      <h3>Attribution creates clarity</h3>

      <p>Performance attribution helps distinguish market beta from manager skill, currency effects, sector concentration and allocation drift. This clarity supports better rebalancing and stronger governance.</p>

      <h3>Risk-aware decision making</h3>

      <p>Scenario analysis, drawdown review and liquidity mapping allow decision-makers to prepare before stress periods instead of reacting after them.</p>
    `,
  },

  "market-outlook": {
    category: "Market Intelligence · 5 min read",
    title: "Market Outlook",
    body: `
      <p>Markets continue to balance earnings resilience, policy uncertainty and shifting capital flows. For long-term investors, the priority is to avoid overreacting to short-term noise while remaining alert to structural changes.</p>

      <h3>Signals over noise</h3>

      <p>Institutional monitoring focuses on liquidity, spreads, earnings quality, credit stress, inflation direction and regional capital rotation.</p>
    `,
  },

  "global-investment-report": {
    category: "Research · 9 min read",
    title: "Global Investment Report",
    body: `
      <p>Global investment strategy requires a broader lens: currencies, rates, political risk, liquidity cycles, private market valuations and capital controls can all affect long-term outcomes.</p>

      <h3>Building global resilience</h3>

      <p>Diversification works best when exposures are intentional. The objective is not to own everything, but to understand how each geography and asset class behaves under different scenarios.</p>
    `,
  },
};

function hideLoader() {
  if (!loader) return;

  loader.classList.add("hidden");

  setTimeout(() => {
    loader.remove();
  }, 600);
}

window.addEventListener("load", () => {
  setTimeout(hideLoader, 650);
});

setTimeout(hideLoader, 1500);

function updateHeader() {
  if (!header) return;

  header.classList.toggle("scrolled", window.scrollY > 16);
}

window.addEventListener("scroll", updateHeader, {
  passive: true,
});

updateHeader();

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
    threshold: 0.15,
  },
);

reveals.forEach((item) => {
  revealObserver.observe(item);
});

const counterObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      const el = entry.target;

      const target = Number(el.dataset.counter || 0);

      const suffix = el.textContent.includes("B")
        ? "B+"
        : el.textContent.includes("+")
          ? "+"
          : "";

      const prefix = el.textContent.includes("$") ? "$" : "";

      let current = 0;

      const steps = 48;

      const increment = target / steps;

      const run = () => {
        current += increment;

        if (current >= target) {
          el.textContent = `${prefix}${target}${suffix}`;

          return;
        }

        el.textContent = `${prefix}${Math.floor(current)}${suffix}`;

        requestAnimationFrame(run);
      };

      run();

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

document.querySelectorAll("form[data-contact-form]").forEach((form) => {
  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const status = form.querySelector("[data-form-status]");

    if (status) {
      status.textContent =
        "Thank you. This fictional advisory request has been registered for the portfolio demo.";
    }

    form.reset();
  });
});
