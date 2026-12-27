(function () {
  "use strict";

  const data = window.TCHAN_DATA;
  if (!data) return;

  const ICONS = {
    camera:
      '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/></svg>',
    film:
      '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="18" height="18" x="3" y="3" rx="2"/><path d="M7 3v18"/><path d="M17 3v18"/><path d="M3 12h18"/><path d="M3 7.5h4"/><path d="M3 16.5h4"/><path d="M17 7.5h4"/><path d="M17 16.5h4"/></svg>',
    palette:
      '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/></svg>',
    sparkles:
      '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3L12 3Z"/><path d="M5 3v4"/><path d="M19 17v4"/><path d="M3 5h4"/><path d="M17 19h4"/></svg>',
    arrowUpRight:
      '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17L17 7"/><path d="M8 7h9v9"/></svg>'
  };

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function renderHighlights() {
    const container = document.getElementById("highlightsGrid");
    if (!container || !Array.isArray(data.highlights)) return;

    container.innerHTML = data.highlights
      .map(
        (item) => `
        <div class="highlight-item">
          <span class="highlight-value">${escapeHtml(item.value)}</span>
          <span class="highlight-label">${escapeHtml(item.label)}</span>
          <p class="highlight-detail">${escapeHtml(item.detail)}</p>
        </div>`
      )
      .join("");
  }

  function renderMarquee() {
    const track = document.getElementById("marqueeTrack");
    if (!track || !Array.isArray(data.marqueeItems)) return;

    const repeated = [...data.marqueeItems, ...data.marqueeItems];
    track.innerHTML = repeated
      .map(
        (item) => `
        <span class="marquee-item">
          <span>${escapeHtml(item)}</span>
          <span class="marquee-sep" aria-hidden="true">✦</span>
        </span>`
      )
      .join("");
  }

  function renderClients(filter) {
    const grid = document.getElementById("clientsGrid");
    if (!grid || !Array.isArray(data.clientsAndVenues)) return;

    const items =
      filter === "all"
        ? data.clientsAndVenues
        : data.clientsAndVenues.filter((item) => item.type === filter);

    grid.innerHTML = items
      .map(
        (item) => `
        <a
          href="${escapeHtml(item.instagram)}"
          target="_blank"
          rel="noopener noreferrer"
          class="client-card"
          aria-label="Visitar Instagram de ${escapeHtml(item.name)}"
        >
          <div class="client-card-top">
            <div class="client-mark-wrap">
              <img
                src="${escapeHtml(item.logo)}"
                alt="${escapeHtml(item.name)}"
                class="client-logo"
                loading="lazy"
              />
            </div>
            <div class="client-meta">
              <span class="client-index">${escapeHtml(item.index)}</span>
              <span class="client-badge">${escapeHtml(item.type)}</span>
            </div>
          </div>
          <h3 class="client-name">${escapeHtml(item.name)}</h3>
          <p class="client-segment">${escapeHtml(item.segment)}</p>
          <div class="client-scope">
            <span class="client-handle">${escapeHtml(item.handle)}</span>
            <span class="client-ext" aria-hidden="true">${ICONS.arrowUpRight}</span>
          </div>
        </a>`
      )
      .join("");
  }

  function renderServices() {
    const grid = document.getElementById("servicesGrid");
    if (!grid || !Array.isArray(data.services)) return;

    grid.innerHTML = data.services
      .map(
        (service) => `
        <article class="service-card${service.featured ? " is-featured" : ""}">
          <div>
            <div class="service-head">
              <span class="service-icon">${ICONS[service.icon] || ICONS.sparkles}</span>
              <span class="service-index">${escapeHtml(service.index)}</span>
            </div>
            <h3 class="service-title">${escapeHtml(service.title)}</h3>
            <p class="service-desc">${escapeHtml(service.description)}</p>
          </div>
          <div class="tag-list">
            ${service.tags.map((tag) => `<span class="tag">${escapeHtml(tag)}</span>`).join("")}
          </div>
        </article>`
      )
      .join("");
  }

  function renderProjects(filter) {
    const grid = document.getElementById("portfolioGrid");
    if (!grid || !Array.isArray(data.projects)) return;

    const isFiltered = filter !== "all";
    grid.classList.toggle("is-filtered", isFiltered);

    const items = isFiltered
      ? data.projects.filter((project) => project.category === filter)
      : data.projects;

    grid.innerHTML = items
      .map((project) => {
        const aspectClass =
          project.aspect === "wide"
            ? " aspect-wide"
            : project.aspect === "tall"
            ? " aspect-tall"
            : "";

        return `
        <button
          type="button"
          class="project-card${aspectClass}"
          data-project-id="${escapeHtml(project.id)}"
          aria-label="Abrir projeto: ${escapeHtml(project.title)}"
        >
          <div class="project-media">
            <img
              src="${escapeHtml(project.image)}"
              alt="${escapeHtml(project.title)}"
              loading="lazy"
            />
            <span class="project-overlay-badge">${escapeHtml(project.metrics)}</span>
          </div>
          <div class="project-body">
            <div>
              <span class="project-meta">${escapeHtml(project.categoryLabel)} · ${escapeHtml(project.year)}</span>
              <h3 class="project-title">${escapeHtml(project.title)}</h3>
              <p class="project-client">${escapeHtml(project.client)}</p>
            </div>
            <span class="project-arrow" aria-hidden="true">${ICONS.arrowUpRight}</span>
          </div>
        </button>`;
      })
      .join("");
  }

  function renderProcess() {
    const grid = document.getElementById("processGrid");
    if (!grid || !Array.isArray(data.process)) return;

    grid.innerHTML = data.process
      .map(
        (step) => `
        <article class="process-card">
          <span class="process-step">${escapeHtml(step.step)}</span>
          <h3 class="process-title">${escapeHtml(step.title)}</h3>
          <p class="process-desc">${escapeHtml(step.description)}</p>
        </article>`
      )
      .join("");
  }

  function renderCreators() {
    const grid = document.getElementById("creatorsGrid");
    if (!grid || !Array.isArray(data.creators)) return;

    grid.innerHTML = data.creators
      .map(
        (creator) => `
        <a
          href="${escapeHtml(creator.instagram)}"
          target="_blank"
          rel="noopener noreferrer"
          class="creator-card"
        >
          <div>
            <span class="creator-handle">${escapeHtml(creator.handle)}</span>
            <h3 class="creator-name">${escapeHtml(creator.name)}</h3>
            <p class="creator-role">${escapeHtml(creator.role)}</p>
            <p class="creator-bio">${escapeHtml(creator.bio)}</p>
          </div>
          <span class="creator-link" aria-hidden="true">${ICONS.arrowUpRight}</span>
        </a>`
      )
      .join("");
  }

  function setupFilters() {
    const clientBar = document.getElementById("clientsFilters");
    if (clientBar) {
      clientBar.addEventListener("click", (event) => {
        const btn = event.target.closest("[data-client-filter]");
        if (!btn) return;
        const filter = btn.getAttribute("data-client-filter");

        clientBar.querySelectorAll(".filter-btn").forEach((el) => {
          const active = el === btn;
          el.classList.toggle("is-active", active);
          el.setAttribute("aria-selected", String(active));
        });

        renderClients(filter);
      });
    }

    const portfolioBar = document.getElementById("portfolioFilters");
    if (portfolioBar) {
      portfolioBar.addEventListener("click", (event) => {
        const btn = event.target.closest("[data-filter]");
        if (!btn) return;
        const filter = btn.getAttribute("data-filter");

        portfolioBar.querySelectorAll(".filter-btn").forEach((el) => {
          const active = el === btn;
          el.classList.toggle("is-active", active);
          el.setAttribute("aria-selected", String(active));
        });

        renderProjects(filter);
      });
    }
  }

  function setupModal() {
    const modal = document.getElementById("projectModal");
    const grid = document.getElementById("portfolioGrid");
    const modalImage = document.getElementById("modalImage");
    const modalCategory = document.getElementById("modalCategory");
    const modalYear = document.getElementById("modalYear");
    const modalTitle = document.getElementById("modalTitle");
    const modalClient = document.getElementById("modalClient");
    const modalSummary = document.getElementById("modalSummary");
    const modalDeliverables = document.getElementById("modalDeliverables");
    const closeBtn = document.getElementById("modalClose");

    if (!modal || !grid) return;

    let lastFocused = null;

    function openProject(project) {
      lastFocused = document.activeElement;
      modalImage.src = project.image;
      modalImage.alt = project.title;
      modalCategory.textContent = project.categoryLabel;
      modalYear.textContent = project.year;
      modalTitle.textContent = project.title;
      modalClient.textContent = project.client + " · " + project.metrics;
      modalSummary.textContent = project.summary;
      modalDeliverables.innerHTML = project.deliverables
        .map((item) => `<span class="tag">${escapeHtml(item)}</span>`)
        .join("");

      modal.hidden = false;
      document.body.classList.add("modal-open");
      if (closeBtn) closeBtn.focus();
    }

    function closeModal() {
      modal.hidden = true;
      document.body.classList.remove("modal-open");
      if (lastFocused && typeof lastFocused.focus === "function") {
        lastFocused.focus();
      }
    }

    grid.addEventListener("click", (event) => {
      const card = event.target.closest("[data-project-id]");
      if (!card) return;
      const projectId = card.getAttribute("data-project-id");
      const project = data.projects.find((item) => item.id === projectId);
      if (project) openProject(project);
    });

    modal.addEventListener("click", (event) => {
      if (event.target.closest("[data-close-modal]")) {
        closeModal();
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !modal.hidden) {
        closeModal();
      }
    });
  }

  function setupMobileMenu() {
    const toggle = document.getElementById("menuToggle");
    const nav = document.getElementById("mobileNav");
    if (!toggle || !nav) return;

    function closeMenu() {
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Abrir menu");
      nav.hidden = true;
    }

    toggle.addEventListener("click", () => {
      const expanded = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!expanded));
      toggle.setAttribute("aria-label", expanded ? "Abrir menu" : "Fechar menu");
      nav.hidden = expanded;
    });

    nav.addEventListener("click", (event) => {
      if (event.target.closest("a")) closeMenu();
    });
  }

  function setupSpotlight() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;

    let rafId = 0;
    let nextX = window.innerWidth * 0.5;
    let nextY = window.innerHeight * 0.3;

    window.addEventListener(
      "pointermove",
      (event) => {
        nextX = event.clientX;
        nextY = event.clientY;
        if (!rafId) {
          rafId = window.requestAnimationFrame(() => {
            document.documentElement.style.setProperty("--mx", nextX + "px");
            document.documentElement.style.setProperty("--my", nextY + "px");
            rafId = 0;
          });
        }
      },
      { passive: true }
    );
  }

  function setupReveal() {
    const elements = document.querySelectorAll(".reveal");
    if (!elements.length) return;

    if (!("IntersectionObserver" in window)) {
      elements.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );

    elements.forEach((el) => observer.observe(el));
  }

  function init() {
    const yearEl = document.getElementById("year");
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());

    renderHighlights();
    renderMarquee();
    renderClients("all");
    renderServices();
    renderProjects("all");
    renderProcess();
    renderCreators();
    setupFilters();
    setupModal();
    setupMobileMenu();
    setupSpotlight();
    setupReveal();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
