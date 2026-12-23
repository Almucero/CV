/* ==========================================================================
   Almucero/CV — Lógica e interacciones congeladas (ver AGENTS.md).
   No modificar salvo petición explícita. Los datos del CV viven en js/data.js.
   ========================================================================== */
(() => {
  const LANG_KEY = "cv-lang";
  const THEME_KEY = "cv-theme";
  const SUPPORTED = ["es", "en"];

  const state = {
    lang: "es",
    certFilter: "all",
    lastTrigger: null,
    navClickLockUntil: 0,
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

  function renderProjects(d) {
    const el = $("#projects-list");
    if (!el) return;

    el.innerHTML = d.projects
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
    syncHorizontalFade(el);
  }

  function syncHorizontalFade(el) {
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    if (maxScroll <= 2) {
      el.removeAttribute("data-scroll-fade");
      return;
    }
    const atStart = el.scrollLeft <= 2;
    const atEnd = el.scrollLeft >= maxScroll - 2;
    if (atStart) el.setAttribute("data-scroll-fade", "right");
    else if (atEnd) el.setAttribute("data-scroll-fade", "left");
    else el.setAttribute("data-scroll-fade", "both");
  }

  function syncAllHorizontalFades() {
    syncHorizontalFade($(".section-nav__links"));
    syncHorizontalFade($("#cert-filters"));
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
        </div>
        <p class="cert-card__issuer">${escapeHtml(c.issuer)}</p>
        <div class="cert-card__meta">
          <div class="cert-card__badges">
            <span class="chip ${c.highlight ? "chip--amber" : ""}">${escapeHtml(c.meta)}</span>
            <span class="chip cert-card__date">${escapeHtml(c.date)}</span>
          </div>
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

  function syncNavIndicator(instant = false) {
    const nav = $(".section-nav__links") || $(".section-nav");
    const indicator = $(".section-nav__indicator", nav || document);
    const active = $(".section-nav__link.is-active", nav || document);
    if (!nav || !indicator || !active) return;

    if (instant) {
      indicator.classList.remove("is-ready");
    }

    indicator.style.setProperty("--ind-x", `${active.offsetLeft}px`);
    indicator.style.setProperty("--ind-y", `${active.offsetTop}px`);
    indicator.style.setProperty("--ind-w", `${active.offsetWidth}px`);
    indicator.style.setProperty("--ind-h", `${active.offsetHeight}px`);

    if (instant || !indicator.classList.contains("is-ready")) {
      void indicator.offsetWidth;
      indicator.classList.add("is-ready");
    }

    if (nav.scrollWidth > nav.clientWidth) {
      const targetLeft = active.offsetLeft - (nav.clientWidth - active.offsetWidth) / 2;
      nav.scrollTo({ left: Math.max(0, targetLeft), behavior: instant ? "auto" : "smooth" });
    }
    syncHorizontalFade(nav);
  }

  function setActiveNav(hash, instant = false) {
    const navLinks = $$(".section-nav__link");
    let changed = false;
    navLinks.forEach((a) => {
      const match = a.getAttribute("href") === hash;
      if (a.classList.contains("is-active") !== match) changed = true;
      a.classList.toggle("is-active", match);
    });
    if (changed || instant) {
      syncNavIndicator(instant);
    }
  }

  function syncLangIndicators(instant = false) {
    $$(".lang-switch").forEach((sw) => {
      const indicator = $(".lang-switch__indicator", sw);
      const active = $('button[aria-pressed="true"]', sw);
      if (!indicator || !active || active.offsetWidth === 0) return;

      if (instant) {
        indicator.classList.remove("is-ready");
      }

      indicator.style.setProperty("--lang-ind-x", `${active.offsetLeft}px`);
      indicator.style.setProperty("--lang-ind-w", `${active.offsetWidth}px`);

      if (instant || !indicator.classList.contains("is-ready")) {
        void indicator.offsetWidth;
        indicator.classList.add("is-ready");
      }
    });
  }

  function syncNavBorderGeometry() {
    const nav = $(".section-nav");
    const svg = $(".nav-progress-svg", nav || document);
    const rect = $("#scroll-progress-rect");
    const mask = $("#nav-progress-mask");
    const maskRect = $("#nav-progress-mask-rect");
    if (!nav || !svg || !rect || !mask || !maskRect) return;

    const w = nav.offsetWidth;
    const h = nav.offsetHeight;
    if (w <= 0 || h <= 0) return;

    const r = parseFloat(getComputedStyle(nav).borderTopLeftRadius) || 20;
    const inset = 0.75;
    const rx = Math.max(0, Math.min(r - inset, (h - inset * 2) / 2));
    const pad = 14;

    svg.setAttribute("viewBox", `0 0 ${w} ${h}`);
    rect.setAttribute("x", String(inset));
    rect.setAttribute("y", String(inset));
    rect.setAttribute("width", String(Math.max(0, w - inset * 2)));
    rect.setAttribute("height", String(Math.max(0, h - inset * 2)));
    rect.setAttribute("rx", String(rx));
    rect.setAttribute("ry", String(rx));

    mask.setAttribute("x", String(-pad));
    mask.setAttribute("y", String(-pad));
    mask.setAttribute("width", String(w + pad * 2));
    mask.setAttribute("height", String(h + pad * 2));
    maskRect.setAttribute("x", String(-pad));
    maskRect.setAttribute("y", String(-pad));
    maskRect.setAttribute("width", String(w + pad * 2));
    maskRect.setAttribute("height", String(h + pad * 2));
  }

  function syncScrollProgress() {
    const group = $("#scroll-progress-group");
    const solidStop = $("#nav-mask-solid");
    const midStop = $("#nav-mask-mid");
    const endStop = $("#nav-mask-end");
    if (!group || !solidStop || !midStop || !endStop) return;

    const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    const ratio = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;

    const F = 14;
    const lead = ratio * (100 + F);
    const solidPct = Math.max(0, Math.min(100, lead - F));
    const endPct = Math.max(0, Math.min(100, lead));
    const midPct = (solidPct + endPct) / 2;

    solidStop.setAttribute("offset", `${solidPct.toFixed(2)}%`);
    midStop.setAttribute("offset", `${midPct.toFixed(2)}%`);
    endStop.setAttribute("offset", `${endPct.toFixed(2)}%`);

    if (ratio >= 0.998) {
      midStop.setAttribute("stop-opacity", "1");
      endStop.setAttribute("stop-opacity", "1");
    } else {
      midStop.setAttribute("stop-opacity", "0.42");
      endStop.setAttribute("stop-opacity", "0");
    }

    group.style.opacity = ratio > 0.002 ? "1" : "0";
    group.style.setProperty("--scroll-p", ratio.toFixed(4));

    const navDock = $(".nav-dock");
    if (navDock) {
      navDock.classList.toggle("is-scrolled", window.scrollY > 4);
      const navHalo = $(".nav-halo", navDock);
      if (navHalo) {
        const topFade = Math.min(1, Math.max(0, (window.scrollY - 4) / 32));
        navHalo.style.opacity = topFade.toFixed(3);
      }
    }

    const bottomFade = $("#bottom-fade");
    if (bottomFade) {
      const remaining = Math.max(
        0,
        document.documentElement.scrollHeight - window.innerHeight - window.scrollY
      );
      const fadeOpacity = Math.min(1, Math.max(0, (remaining - 12) / 56));
      bottomFade.style.opacity = fadeOpacity.toFixed(3);
    }
  }

  function animateFilterRender(el, renderFn) {
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      renderFn();
      syncScrollProgress();
      return;
    }

    const startH = el.getBoundingClientRect().height;
    const savedScrollY = window.scrollY;
    const docMinH = document.documentElement.scrollHeight;

    if (el._heightTimer) {
      clearTimeout(el._heightTimer);
      el._heightTimer = null;
    }
    if (el._heightRaf) {
      cancelAnimationFrame(el._heightRaf);
      el._heightRaf = null;
    }
    if (el._progressRaf) {
      cancelAnimationFrame(el._progressRaf);
      el._progressRaf = null;
    }

    document.body.style.minHeight = `${docMinH}px`;
    el.style.transition = "none";
    el.style.height = "auto";
    el.classList.add("is-filter-animating");
    renderFn();
    const endH = el.getBoundingClientRect().height;

    if (Math.abs(startH - endH) < 2) {
      el.style.height = "";
      el.style.overflow = "";
      el.style.transition = "";
      document.body.style.minHeight = "";
      syncScrollProgress();
      el._heightTimer = setTimeout(() => {
        el.classList.remove("is-filter-animating");
        el._heightTimer = null;
      }, 300);
      return;
    }

    el.style.height = `${startH}px`;
    el.style.overflow = "hidden";
    void el.offsetHeight;
    document.body.style.minHeight = "";

    if (window.scrollY !== savedScrollY) {
      window.scrollTo({ top: savedScrollY, behavior: "instant" });
    }

    const animStart = performance.now();
    const tickProgress = () => {
      syncScrollProgress();
      if (performance.now() - animStart < 520) {
        el._progressRaf = requestAnimationFrame(tickProgress);
      } else {
        el._progressRaf = null;
      }
    };

    el._heightRaf = requestAnimationFrame(() => {
      el._heightRaf = null;
      el.style.transition = "height 0.46s cubic-bezier(0.4, 0, 0.2, 1)";
      el.style.height = `${endH}px`;
      el._progressRaf = requestAnimationFrame(tickProgress);
    });

    el._heightTimer = setTimeout(() => {
      if (el._progressRaf) {
        cancelAnimationFrame(el._progressRaf);
        el._progressRaf = null;
      }
      el.style.height = "";
      el.style.overflow = "";
      el.style.transition = "";
      el.classList.remove("is-filter-animating");
      el._heightTimer = null;
      syncScrollProgress();
    }, 500);
  }

  function applyLang(lang, instant = false) {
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
    syncLangIndicators(instant);

    $$("[data-i18n]").forEach((el) => {
      const value = getNested(d, el.dataset.i18n);
      if (typeof value === "string") el.textContent = value;
    });

    const footerCopy = $("#footer-copy");
    if (footerCopy) footerCopy.textContent = d.footerCopy;

    renderLanguages();
    renderExperience(d);
    renderProjects(d);
    renderEducation(d);
    renderSkills(d);
    renderCertFilters(d);
    renderCerts(d);
    syncNavIndicator(true);
    syncNavBorderGeometry();
    syncScrollProgress();
    syncAllHorizontalFades();
  }

  function toggleTheme(triggerEl) {
    const html = document.documentElement;
    const next = html.getAttribute("data-theme") === "dark" ? "light" : "dark";
    const apply = () => {
      html.setAttribute("data-theme", next);
      try {
        localStorage.setItem(THEME_KEY, next);
      } catch {}
    };

    if (triggerEl) {
      triggerEl.classList.remove("is-theme-switching");
      void triggerEl.offsetWidth;
      triggerEl.classList.add("is-theme-switching");
      setTimeout(() => triggerEl.classList.remove("is-theme-switching"), 440);
    }

    if (
      !document.startViewTransition ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      apply();
      return;
    }

    let x = window.innerWidth / 2;
    let y = window.innerHeight / 2;
    if (triggerEl) {
      const rect = triggerEl.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        x = rect.left + rect.width / 2;
        y = rect.top + rect.height / 2;
      }
    }
    const endRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    );

    const transition = document.startViewTransition(apply);
    transition.ready
      .then(() => {
        document.documentElement.animate(
          {
            clipPath: [
              `circle(0px at ${x}px ${y}px)`,
              `circle(${endRadius}px at ${x}px ${y}px)`,
            ],
          },
          {
            duration: 560,
            easing: "cubic-bezier(0.22, 1, 0.36, 1)",
            pseudoElement: "::view-transition-new(root)",
          }
        );
      })
      .catch(() => {});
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

    const updateActiveSectionOnScroll = () => {
      if (!sections.length) return;
      if (performance.now() < state.navClickLockUntil) return;

      const scrollY = window.scrollY;
      const docH = document.documentElement.scrollHeight;
      const winH = window.innerHeight;

      if (scrollY <= 20) {
        setActiveNav(`#${sections[0].id}`);
        return;
      }
      if (winH + scrollY >= docH - 20) {
        setActiveNav(`#${sections[sections.length - 1].id}`);
        return;
      }

      const triggerY = Math.max(145, winH * 0.28);
      let current = sections[0];
      for (const sec of sections) {
        if (sec.getBoundingClientRect().top <= triggerY) {
          current = sec;
        } else {
          break;
        }
      }
      setActiveNav(`#${current.id}`);
    };

    let spyTicking = false;
    window.addEventListener(
      "scroll",
      () => {
        if (!spyTicking) {
          spyTicking = true;
          window.requestAnimationFrame(() => {
            updateActiveSectionOnScroll();
            syncScrollProgress();
            spyTicking = false;
          });
        }
      },
      { passive: true }
    );

    window.addEventListener(
      "scrollend",
      () => {
        if (state.navClickLockUntil > 0) {
          state.navClickLockUntil = 0;
        }
      },
      { passive: true }
    );

    window.addEventListener(
      "resize",
      () => {
        syncNavIndicator(true);
        syncNavBorderGeometry();
        syncLangIndicators(true);
        syncScrollProgress();
        syncAllHorizontalFades();
      },
      { passive: true }
    );
    const navLinksEl = $(".section-nav__links");
    if (navLinksEl) {
      navLinksEl.addEventListener("scroll", () => syncHorizontalFade(navLinksEl), { passive: true });
    }
    const certFiltersEl = $("#cert-filters");
    if (certFiltersEl) {
      certFiltersEl.addEventListener("scroll", () => syncHorizontalFade(certFiltersEl), { passive: true });
    }
    const navEl = $(".section-nav");
    if (navEl && "ResizeObserver" in window) {
      const navResizeObserver = new ResizeObserver(() => {
        syncNavBorderGeometry();
        syncScrollProgress();
        syncAllHorizontalFades();
      });
      navResizeObserver.observe(navEl);
    }
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready
        .then(() => {
          syncNavIndicator(true);
          syncNavBorderGeometry();
          syncLangIndicators(true);
          syncScrollProgress();
          syncAllHorizontalFades();
        })
        .catch(() => {});
    }
    syncNavIndicator(true);
    syncNavBorderGeometry();
    syncLangIndicators(true);
    syncScrollProgress();
    syncAllHorizontalFades();
  }

  function bindEvents() {
    document.addEventListener("click", (e) => {
      const langBtn = e.target.closest("[data-lang]");
      if (langBtn) {
        if (state.lang === langBtn.dataset.lang) return;
        applyLang(langBtn.dataset.lang, false);
        return;
      }

      const topLink = e.target.closest(".mobile-bar__brand, .section-nav__link");
      if (topLink) {
        const hash = topLink.getAttribute("href");
        if (hash && hash.startsWith("#")) {
          if (hash === "#perfil") {
            e.preventDefault();
            state.navClickLockUntil = performance.now() + 850;
            setActiveNav("#perfil");
            window.scrollTo({ top: 0, behavior: "smooth" });
            if (window.location.hash) {
              try {
                history.replaceState(null, "", window.location.pathname + window.location.search);
              } catch {}
            }
          } else if (topLink.classList.contains("section-nav__link")) {
            state.navClickLockUntil = performance.now() + 850;
            setActiveNav(hash);
          }
        }
        return;
      }

      const certFilter = e.target.closest("[data-cert-filter]");
      if (certFilter) {
        if (state.certFilter === certFilter.dataset.certFilter) return;
        state.certFilter = certFilter.dataset.certFilter;
        renderCertFilters(data());
        const activeFilterBtn = $(`#cert-filters [data-cert-filter="${state.certFilter}"]`);
        const filtersBar = $("#cert-filters");
        if (activeFilterBtn && filtersBar && filtersBar.scrollWidth > filtersBar.clientWidth) {
          activeFilterBtn.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
        }
        animateFilterRender($("#certs-list"), () => renderCerts(data()));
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
        if (action === "theme") toggleTheme(actionBtn);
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
  }

  function ensureTopOnLoad() {
    const hash = window.location.hash;
    if (!hash || hash === "#perfil") {
      window.scrollTo({ top: 0, behavior: "instant" });
      if (hash === "#perfil") {
        try {
          history.replaceState(null, "", window.location.pathname + window.location.search);
        } catch {}
      }
    }
  }

  if ("scrollRestoration" in history) {
    history.scrollRestoration = "manual";
  }

  function init() {
    applyLang(detectLang(), true);
    ensureTopOnLoad();
    setupPhotoFallback();
    setupObservers();
    bindEvents();
    syncScrollProgress();
    if (
      window.matchMedia &&
      window.matchMedia("(pointer: coarse)").matches &&
      screen.orientation &&
      typeof screen.orientation.lock === "function"
    ) {
      screen.orientation.lock("portrait").catch(() => {});
    }
  }

  window.addEventListener("load", () => {
    ensureTopOnLoad();
    syncScrollProgress();
  });
  window.addEventListener("pageshow", () => {
    ensureTopOnLoad();
    syncScrollProgress();
  });

  document.addEventListener("DOMContentLoaded", init);
})();
