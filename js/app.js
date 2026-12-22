(() => {
  const LANG_KEY = "cv-lang";
  const THEME_KEY = "cv-theme";
  const SUPPORTED = ["es", "en"];

  const state = {
    lang: "es",
    projectFilter: "all",
    certFilter: "all",
    lastTrigger: null,
  };

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

  const ICONS = {
    arrowRight:
      '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>',
    ext: '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/></svg>',
    play: '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><polygon points="6 3 20 12 6 21 6 3"/></svg>',
    globe:
      '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>',
    code: '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>',
  };

  function getNested(obj, path) {
    return path.split(".").reduce((acc, part) => (acc ? acc[part] : undefined), obj);
  }

  function detectLang() {
    try {
      const saved = localStorage.getItem(LANG_KEY);
      if (SUPPORTED.includes(saved)) return saved;
    } catch {}
    const nav = (navigator.language || "es").slice(0, 2).toLowerCase();
    return SUPPORTED.includes(nav) ? nav : "es";
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function data() {
    return window.CV_DATA.i18n[state.lang];
  }

  function renderLanguages() {
    const el = $("#languages-list");
    if (!el) return;
    el.innerHTML = window.CV_DATA.languages
      .map(
        (l) => `
      <li>
        <div class="lang-bar__row">
          <span class="lang-bar__name">${escapeHtml(l.name[state.lang])}</span>
          <span class="lang-bar__level ${l.highlight ? "is-highlight" : ""}">${escapeHtml(l.level[state.lang])}</span>
        </div>
        <div class="lang-bar__track" aria-hidden="true">
          <div class="lang-bar__fill ${l.highlight ? "is-highlight" : ""}" style="width:${l.pct}%"></div>
        </div>
      </li>`
      )
      .join("");
  }

  function renderMetrics(d) {
    const el = $("#metrics-grid");
    if (!el) return;
    el.innerHTML = d.metrics
      .map(
        (m) => `
      <div class="metric">
        <span class="metric__value">${escapeHtml(m.value)}</span>
        <span class="metric__label">${escapeHtml(m.label)}</span>
      </div>`
      )
      .join("");
  }

  function renderExperience(d) {
    const el = $("#experience-list");
    if (!el) return;
    el.innerHTML = d.experience
      .map(
        (job) => `
      <article class="exp-card">
        <div class="exp-card__head">
          <h3 class="exp-card__title">
            ${escapeHtml(job.title)} · <span class="exp-card__company">${escapeHtml(job.company)}</span>
          </h3>
          <span class="date-pill">${escapeHtml(job.dates)}</span>
        </div>
        <p class="exp-card__meta">${escapeHtml(job.meta)}</p>
        <ul class="exp-card__bullets">
          ${job.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join("")}
        </ul>
        <div class="exp-card__footer">
          <div class="chip-group">
            ${job.tags.map((t) => `<span class="chip">${escapeHtml(t)}</span>`).join("")}
          </div>
          <div class="inline-actions">
            ${
              job.repoUrl
                ? `<a class="text-link" href="${escapeHtml(job.repoUrl)}" target="_blank" rel="noopener">${escapeHtml(job.repoLabel)}${ICONS.ext}</a>`
                : ""
            }
            ${
              job.drawer
                ? `<button type="button" class="text-btn" data-open-exp="${escapeHtml(job.id)}">${escapeHtml(d.viewDetails)}${ICONS.arrowRight}</button>`
                : ""
            }
          </div>
        </div>
      </article>`
      )
      .join("");
  }

  function projectLinkIcon(type) {
    if (type === "demo") return ICONS.globe;
    if (type === "video") return ICONS.play;
    return ICONS.code;
  }

  function renderProjectFilters(d) {
    const el = $("#project-filters");
    if (!el) return;
    el.innerHTML = d.projectFilters
      .map(
        (f) => `
      <button
        type="button"
        class="filter-pill"
        data-project-filter="${escapeHtml(f.key)}"
        aria-pressed="${String(state.projectFilter === f.key)}"
      >${escapeHtml(f.label)}</button>`
      )
      .join("");
  }

  function renderProjects(d) {
    const el = $("#projects-list");
    if (!el) return;
    const items =
      state.projectFilter === "all"
        ? d.projects
        : d.projects.filter((p) => p.category === state.projectFilter);

    el.innerHTML = items
      .map(
        (p) => `
      <article class="project-card ${p.featured ? "is-featured" : ""}">
        <div class="project-card__top">
          <span class="project-card__kicker">${escapeHtml(p.kicker)}</span>
          <span class="project-card__year">${escapeHtml(p.year)}</span>
        </div>
        <h3 class="project-card__title">${escapeHtml(p.title)}</h3>
        <p class="project-card__desc">${escapeHtml(p.desc)}</p>
        <div class="chip-group">
          ${p.tags.map((t) => `<span class="chip">${escapeHtml(t)}</span>`).join("")}
        </div>
        <div class="project-card__links">
          ${p.links
            .map(
              (l) => `
            <a class="text-link" href="${escapeHtml(l.url)}" target="_blank" rel="noopener">
              ${projectLinkIcon(l.type)}
              <span>${escapeHtml(l.label)}</span>
            </a>`
            )
            .join("")}
        </div>
      </article>`
      )
      .join("");
  }

  function renderEducation(d) {
    const el = $("#education-list");
    if (!el) return;
    el.innerHTML = d.education
      .map(
        (e) => `
      <article class="edu-card">
        <div class="edu-card__head">
          <div>
            <h3 class="edu-card__title">${escapeHtml(e.title)}</h3>
            <p class="edu-card__school">${escapeHtml(e.school)}</p>
          </div>
          <span class="date-pill">${escapeHtml(e.dates)}</span>
        </div>
        <p class="edu-card__detail">${escapeHtml(e.detail)}</p>
        <div class="chip-group">
          ${e.tags.map((t) => `<span class="chip chip--accent">${escapeHtml(t)}</span>`).join("")}
        </div>
      </article>`
      )
      .join("");
  }

  function renderSkills(d) {
    const skillsEl = $("#skills-list");
    if (skillsEl) {
      skillsEl.innerHTML = d.skills
        .map(
          (g) => `
        <article class="skill-card">
          <h3 class="skill-card__title">
            <span>${escapeHtml(g.label)}</span>
            <span class="chip">${g.items.length}</span>
          </h3>
          <div class="chip-group">
            ${g.items.map((item) => `<span class="chip">${escapeHtml(item)}</span>`).join("")}
          </div>
        </article>`
        )
        .join("");
    }

    const softEl = $("#soft-list");
    if (softEl) {
      softEl.innerHTML = d.softSkills
        .map((s) => `<span class="chip chip--soft">${escapeHtml(s)}</span>`)
        .join("");
    }

    const intEl = $("#interests-list");
    if (intEl) {
      intEl.innerHTML = d.interests
        .map((s) => `<span class="chip chip--soft chip--accent">${escapeHtml(s)}</span>`)
        .join("");
    }
  }

  function renderCertFilters(d) {
    const el = $("#cert-filters");
    if (!el) return;
    el.innerHTML = d.certFilters
      .map(
        (f) => `
      <button
        type="button"
        class="filter-pill"
        data-cert-filter="${escapeHtml(f.key)}"
        aria-pressed="${String(state.certFilter === f.key)}"
      >${escapeHtml(f.label)}</button>`
      )
      .join("");
  }

  function renderCerts(d) {
    const el = $("#certs-list");
    if (!el) return;
    const items =
      state.certFilter === "all"
        ? d.certs
        : d.certs.filter((c) => c.category === state.certFilter);

    el.innerHTML = items
      .map(
        (c) => `
      <article class="cert-card ${c.highlight ? "is-highlight" : ""}">
        <div class="cert-card__head">
          <h3 class="cert-card__title">${escapeHtml(c.title)}</h3>
          <span class="date-pill">${escapeHtml(c.date)}</span>
        </div>
        <p class="cert-card__issuer">${escapeHtml(c.issuer)}</p>
        <div class="cert-card__meta">
          <span class="chip ${c.highlight ? "chip--amber" : ""}">${escapeHtml(c.meta)}</span>
          ${
            c.url
              ? `<a class="text-link" href="${escapeHtml(c.url)}" target="_blank" rel="noopener">${escapeHtml(d.viewCredential)}${ICONS.ext}</a>`
              : ""
          }
        </div>
      </article>`
      )
      .join("");
  }

  function applyLang(lang) {
    if (!SUPPORTED.includes(lang)) return;
    state.lang = lang;
    try {
      localStorage.setItem(LANG_KEY, lang);
    } catch {}

    const d = data();
    document.documentElement.lang = lang;
    document.title = d.metaTitle;

    $$(".lang-switch button").forEach((btn) => {
      btn.setAttribute("aria-pressed", String(btn.dataset.lang === lang));
    });

    $$("[data-i18n]").forEach((el) => {
      const value = getNested(d, el.dataset.i18n);
      if (typeof value === "string") el.textContent = value;
    });

    const footerCopy = $("#footer-copy");
    if (footerCopy) footerCopy.textContent = d.footerCopy;

    renderLanguages();
    renderMetrics(d);
    renderExperience(d);
    renderProjectFilters(d);
    renderProjects(d);
    renderEducation(d);
    renderSkills(d);
    renderCertFilters(d);
    renderCerts(d);
  }

  function toggleTheme() {
    const html = document.documentElement;
    const next = html.getAttribute("data-theme") === "dark" ? "light" : "dark";
    html.setAttribute("data-theme", next);
    try {
      localStorage.setItem(THEME_KEY, next);
    } catch {}
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = $("#toast");
    if (!el) return;
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.hidden = true;
    }, 2200);
  }

  async function copyEmail() {
    const email = window.CV_DATA.email;
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      const input = document.createElement("textarea");
      input.value = email;
      input.style.position = "fixed";
      input.style.opacity = "0";
      document.body.appendChild(input);
      input.select();
      document.execCommand("copy");
      input.remove();
    }
    showToast(data().emailCopied);
  }

  function openExpDrawer(id, triggerEl) {
    const d = data();
    const job = d.experience.find((j) => j.id === id);
    if (!job || !job.drawer) return;

    state.lastTrigger = triggerEl || null;
    $("#drawer-eyebrow").textContent = job.drawer.eyebrow;
    $("#drawer-title").textContent = `${job.title} · ${job.company}`;

    const phasesHtml = job.drawer.phases
      ? `<div>
           <h3>${state.lang === "es" ? "Cronograma por fases" : "Phase timeline"}</h3>
           <div class="drawer__phases">
             ${job.drawer.phases
               .map(
                 (p) => `
               <div class="phase-row">
                 <div class="phase-row__top">
                   <span>${escapeHtml(p.title)}</span>
                   <span class="phase-row__period">${escapeHtml(p.period)}</span>
                 </div>
                 <p>${escapeHtml(p.desc)}</p>
               </div>`
               )
               .join("")}
           </div>
         </div>`
      : "";

    const highlightsHtml = job.drawer.highlights
      ? `<div>
           <h3>${state.lang === "es" ? "Aportaciones clave" : "Key highlights"}</h3>
           <ul>${job.drawer.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join("")}</ul>
         </div>`
      : "";

    const linkHtml = job.repoUrl
      ? `<a class="btn-primary" href="${escapeHtml(job.repoUrl)}" target="_blank" rel="noopener" style="align-self:flex-start">${escapeHtml(job.repoLabel)}${ICONS.ext}</a>`
      : "";

    $("#drawer-body").innerHTML = `
      <p>${escapeHtml(job.drawer.summary)}</p>
      <div class="chip-group">${job.tags.map((t) => `<span class="chip">${escapeHtml(t)}</span>`).join("")}</div>
      ${phasesHtml}
      ${highlightsHtml}
      ${linkHtml}
    `;

    const drawer = $("#detail-drawer");
    drawer.hidden = false;
    document.body.classList.add("drawer-open");
    $(".drawer__panel")?.focus();
  }

  function closeDrawer() {
    const drawer = $("#detail-drawer");
    if (!drawer || drawer.hidden) return;
    drawer.hidden = true;
    document.body.classList.remove("drawer-open");
    $("#drawer-body").innerHTML = "";
    state.lastTrigger?.focus?.();
    state.lastTrigger = null;
  }

  function setupPhotoFallback() {
    const img = $("#profile-photo");
    const wrap = img?.closest(".avatar-wrap");
    if (!img || !wrap) return;
    const markMissing = () => wrap.classList.add("is-empty");
    img.addEventListener("error", markMissing);
    if (img.complete && img.naturalWidth === 0) markMissing();
  }

  function setupObservers() {
    const reveals = $$(".reveal");
    if (!("IntersectionObserver" in window)) {
      reveals.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const revealObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -24px 0px" }
    );
    reveals.forEach((el) => revealObserver.observe(el));

    const navLinks = $$(".section-nav__link");
    const sections = navLinks
      .map((a) => document.querySelector(a.getAttribute("href")))
      .filter(Boolean);

    const spy = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (!visible) return;
        const id = `#${visible.target.id}`;
        navLinks.forEach((a) => {
          a.classList.toggle("is-active", a.getAttribute("href") === id);
        });
      },
      { rootMargin: "-18% 0px -65% 0px", threshold: 0 }
    );
    sections.forEach((s) => spy.observe(s));
  }

  function bindEvents() {
    document.addEventListener("click", (e) => {
      const langBtn = e.target.closest("[data-lang]");
      if (langBtn) {
        applyLang(langBtn.dataset.lang);
        return;
      }

      const projFilter = e.target.closest("[data-project-filter]");
      if (projFilter) {
        state.projectFilter = projFilter.dataset.projectFilter;
        renderProjectFilters(data());
        renderProjects(data());
        return;
      }

      const certFilter = e.target.closest("[data-cert-filter]");
      if (certFilter) {
        state.certFilter = certFilter.dataset.certFilter;
        renderCertFilters(data());
        renderCerts(data());
        return;
      }

      const expBtn = e.target.closest("[data-open-exp]");
      if (expBtn) {
        openExpDrawer(expBtn.dataset.openExp, expBtn);
        return;
      }

      const actionBtn = e.target.closest("[data-action]");
      if (actionBtn) {
        const action = actionBtn.dataset.action;
        if (action === "theme") toggleTheme();
        else if (action === "print") window.print();
        else if (action === "copy-email") copyEmail();
        return;
      }

      if (e.target.closest("[data-close-drawer]")) {
        closeDrawer();
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeDrawer();
    });

    const navDock = $(".nav-dock");
    if (navDock) {
      const syncNavScroll = () => {
        navDock.classList.toggle("is-scrolled", window.scrollY > 6);
      };
      window.addEventListener("scroll", syncNavScroll, { passive: true });
      syncNavScroll();
    }
  }

  function init() {
    applyLang(detectLang());
    setupPhotoFallback();
    setupObservers();
    bindEvents();
  }

  document.addEventListener("DOMContentLoaded", init);
})();
