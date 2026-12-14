(function () {
  const grid = document.getElementById("projects-grid");
  const filterButtons = document.querySelectorAll(".filter-btn");
  const modal = document.getElementById("project-modal");
  const modalBody = document.getElementById("modal-body");
  const closeModalBtn = document.getElementById("close-modal");
  const themeToggle = document.getElementById("theme-toggle");
  const themeIcon = document.getElementById("theme-icon");
  const mobileMenuBtn = document.getElementById("mobile-menu-btn");
  const mobileMenu = document.getElementById("mobile-menu");

  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener("click", () => {
      const isHidden = mobileMenu.classList.toggle("hidden");
      mobileMenuBtn.setAttribute("aria-expanded", String(!isHidden));
    });
    mobileMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mobileMenu.classList.add("hidden");
        mobileMenuBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  const projects = window.PORTFOLIO_PROJECTS || [];
  let activeTrack = "all";

  function applyTheme(mode) {
    const html = document.documentElement;
    if (mode === "light") {
      html.classList.add("light");
      themeIcon.textContent = "🌙";
      themeToggle.setAttribute("aria-label", "Alternar para tema escuro");
    } else {
      html.classList.remove("light");
      themeIcon.textContent = "☀️";
      themeToggle.setAttribute("aria-label", "Alternar para tema claro");
    }
    localStorage.setItem("portfolio-theme", mode);
  }

  const savedTheme = localStorage.getItem("portfolio-theme") || "dark";
  applyTheme(savedTheme);

  themeToggle.addEventListener("click", () => {
    const isLight = document.documentElement.classList.contains("light");
    applyTheme(isLight ? "dark" : "light");
  });

  function renderCards(track) {
    const filtered = track === "all" ? projects : projects.filter((p) => p.track === track);
    grid.innerHTML = "";

    filtered.forEach((project) => {
      const isUpcoming = project.status === "upcoming";
      const card = document.createElement("article");
      card.className = "surface-card rounded-2xl overflow-hidden flex flex-col";

      const mediaHtml = project.image
        ? `<div class="relative aspect-[16/9] bg-slate-950/60 overflow-hidden border-b border-slate-800/40">
             <img src="${project.image}" alt="${project.imageAlt}" loading="lazy" class="w-full h-full object-cover object-top transition-transform duration-300 hover:scale-[1.02]" />
           </div>`
        : `<div class="relative aspect-[16/9] blueprint-grid bg-slate-900/50 border-b border-slate-800/40 flex flex-col items-center justify-center p-6 text-center">
             <span class="font-mono-tech text-xs uppercase tracking-widest px-3 py-1 rounded-full border border-amber-400/30 bg-amber-400/10 text-amber-300 mb-3">
               Próxima Entrega — Fase 3
             </span>
             <p class="text-sm text-sec max-w-xs">${project.imageAlt}</p>
           </div>`;

      const statusBadge = isUpcoming
        ? `<span class="font-mono-tech text-[11px] px-2.5 py-0.5 rounded-full bg-amber-500/15 text-amber-300 border border-amber-500/30">Próxima Entrega — Fase 3</span>`
        : `<span class="font-mono-tech text-[11px] px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">Concluído</span>`;

      const stackTags = project.stack
        .slice(0, 5)
        .map(
          (tech) =>
            `<span class="font-mono-tech text-[11px] px-2 py-0.5 rounded-md surface-elevated text-sec">${tech}</span>`
        )
        .join("");

      const demoQuickLink = project.demoUrl
        ? `<a href="${project.demoUrl}" target="_blank" rel="noopener noreferrer" class="font-mono-tech text-xs font-medium text-emerald-400 hover:underline">Demo ao vivo ↗</a>`
        : "";

      card.innerHTML = `
        ${mediaHtml}
        <div class="p-6 flex flex-col flex-1">
          <div class="flex items-center justify-between gap-2 mb-3 flex-wrap">
            <span class="text-xs font-medium text-sky-400">${project.area}</span>
            ${statusBadge}
          </div>
          <h3 class="text-lg font-bold leading-snug mb-2">${project.title}</h3>
          <p class="text-sm text-sec leading-relaxed mb-4 flex-1">${project.impact}</p>

          <div class="surface-elevated rounded-xl px-3.5 py-2.5 mb-4">
            <div class="text-[11px] uppercase tracking-wider text-mut font-medium">${project.metricLabel}</div>
            <div class="font-mono-tech text-sm font-semibold text-sky-400 mt-0.5">${project.metricValue}</div>
          </div>

          <div class="flex flex-wrap gap-1.5 mb-5">
            ${stackTags}
          </div>

          <div class="flex items-center justify-between gap-3 pt-3 border-t border-slate-700/30">
            <button
              type="button"
              data-project-id="${project.id}"
              class="open-modal-btn text-xs font-semibold px-3.5 py-2 rounded-lg bg-sky-500/15 text-sky-400 border border-sky-500/30 hover:bg-sky-500 hover:text-slate-950 transition-colors cursor-pointer"
            >
              Ver Detalhes Técnicos & Negócio
            </button>
            ${demoQuickLink}
          </div>
        </div>
      `;

      grid.appendChild(card);
    });

    document.querySelectorAll(".open-modal-btn").forEach((btn) => {
      btn.addEventListener("click", () => openModal(btn.getAttribute("data-project-id")));
    });
  }

  function openModal(projectId) {
    const project = projects.find((p) => p.id === projectId);
    if (!project) return;

    const resultsHtml = project.results
      .map((item) => `<li class="flex items-start gap-2.5"><span class="text-emerald-400 mt-1">•</span><span>${item}</span></li>`)
      .join("");

    const stackHtml = project.stack
      .map((tech) => `<span class="font-mono-tech text-xs px-2.5 py-1 rounded-md surface-elevated text-sec">${tech}</span>`)
      .join("");

    const demoButton = project.demoUrl
      ? `<a href="${project.demoUrl}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-500 text-slate-950 font-semibold text-sm hover:bg-emerald-400 transition-colors">
           ${project.demoLabel} ↗
         </a>`
      : `<span class="inline-flex items-center justify-center px-4 py-2.5 rounded-xl surface-elevated text-mut text-sm font-medium">
           ${project.demoLabel}
         </span>`;

    const imageBlock = project.image
      ? `<div class="rounded-xl overflow-hidden border border-slate-700/40 bg-slate-950/50 mb-5">
           <img src="${project.image}" alt="${project.imageAlt}" class="w-full max-h-72 object-contain mx-auto" />
         </div>`
      : "";

    modalBody.innerHTML = `
      <div class="flex items-center justify-between gap-3 flex-wrap mb-2 pr-12">
        <span class="text-xs font-semibold uppercase tracking-wider text-sky-400">${project.area}</span>
        <span class="font-mono-tech text-xs px-2.5 py-1 rounded-full surface-elevated text-sec">${project.metricValue}</span>
      </div>
      <h3 class="text-2xl font-bold mb-4 pr-8">${project.title}</h3>
      ${imageBlock}

      <div class="space-y-4 text-sm leading-relaxed">
        <div class="surface-elevated rounded-xl p-4">
          <h4 class="font-semibold text-sky-400 mb-1.5">Problema de Negócio</h4>
          <p class="text-sec">${project.problem}</p>
        </div>

        <div class="surface-elevated rounded-xl p-4">
          <h4 class="font-semibold text-sky-400 mb-1.5">Arquitetura & Decisões Técnicas</h4>
          <p class="text-sec">${project.architecture}</p>
        </div>

        <div class="surface-elevated rounded-xl p-4">
          <h4 class="font-semibold text-emerald-400 mb-2">Resultados Comprovados</h4>
          <ul class="space-y-1.5 text-sec">${resultsHtml}</ul>
        </div>

        <div>
          <h4 class="text-xs uppercase tracking-wider text-mut font-semibold mb-2">Stack Utilizada</h4>
          <div class="flex flex-wrap gap-2">${stackHtml}</div>
        </div>
      </div>

      <div class="flex flex-wrap items-center gap-3 mt-6 pt-5 border-t border-slate-700/40">
        <a href="${project.repoUrl}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-sky-500 text-slate-950 font-semibold text-sm hover:bg-sky-400 transition-colors">
          Ver Repositório no GitHub ↗
        </a>
        ${demoButton}
      </div>
    `;

    modal.classList.remove("hidden");
    modal.classList.add("flex");
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    modal.classList.add("hidden");
    modal.classList.remove("flex");
    document.body.style.overflow = "";
  }

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activeTrack = btn.getAttribute("data-track");
      renderCards(activeTrack);
    });
  });

  closeModalBtn.addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modal.classList.contains("hidden")) {
      closeModal();
    }
  });

  renderCards("all");
})();
