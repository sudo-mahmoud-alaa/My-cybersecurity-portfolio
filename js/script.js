/**
 * ============================================================================
 * MAHMOUD ALAA MOHAMED — CYBERSECURITY & WAPT PORTFOLIO MAIN SCRIPT
 * ============================================================================
 */
(() => {
  "use strict";

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isTouchDevice = window.matchMedia("(hover: none), (pointer: coarse)").matches;

  const state = {
    lang: localStorage.getItem("ma_lang") === "ar" ? "ar" : "en",
    theme: localStorage.getItem("ma_theme") === "light" ? "light" : "dark",
    vulnFilter: "all",
    skillFilter: "all",
    httpIndex: 0,
    httpTimer: null,
    httpPaused: false,
    cmdHistory: [],
    cmdHistoryIdx: -1
  };

  /* --------------------------------------------------------------------------
     SVG ICON LIBRARY
  -------------------------------------------------------------------------- */
  const ICONS = {
    code: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="19" height="19"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>`,
    globe: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="19" height="19"><circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></svg>`,
    database: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="19" height="19"><ellipse cx="12" cy="5" rx="9" ry="3"></ellipse><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"></path><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"></path></svg>`,
    shield: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="19" height="19"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>`,
    terminal: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="19" height="19"><polyline points="4 17 10 11 4 5"></polyline><line x1="12" y1="19" x2="20" y2="19"></line></svg>`,
    radar: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="19" height="19"><circle cx="12" cy="12" r="9"></circle><path d="M12 12l5-5"></path><circle cx="12" cy="12" r="3"></circle></svg>`,
    search: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="19" height="19"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>`,
    network: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="19" height="19"><circle cx="12" cy="5" r="3"></circle><circle cx="5" cy="19" r="3"></circle><circle cx="19" cy="19" r="3"></circle><path d="M10.5 7.5L6.5 16.5M13.5 7.5l4 9"></path></svg>`,
    cpu: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="19" height="19"><rect x="4" y="4" width="16" height="16" rx="2"></rect><rect x="9" y="9" width="6" height="6"></rect><path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3"></path></svg>`,
    linkedin: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="18" height="18"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>`,
    github: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="18" height="18"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>`,
    whatsapp: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="18" height="18"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path></svg>`,
    telegram: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="18" height="18"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>`,
    facebook: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="18" height="18"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>`,
    instagram: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="18" height="18"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>`
  };

  /* --------------------------------------------------------------------------
     HELPERS
  -------------------------------------------------------------------------- */
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

  function getNested(obj, path) {
    return path.split(".").reduce((acc, key) => (acc && acc[key] !== undefined ? acc[key] : null), obj);
  }

  let toastTimer = null;
  function showToast(message) {
    const el = $("#toast");
    if (!el) return;
    el.textContent = message;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2600);
  }

  /* --------------------------------------------------------------------------
     1. PRELOADER
  -------------------------------------------------------------------------- */
  function initPreloader() {
    const preloader = $("#preloader");
    const bar = $("#preloader-bar");
    if (!preloader) return;

    if (prefersReducedMotion) {
      preloader.classList.add("hidden");
      return;
    }

    requestAnimationFrame(() => {
      if (bar) bar.style.width = "65%";
    });

    setTimeout(() => {
      if (bar) bar.style.width = "100%";
    }, 450);

    setTimeout(() => {
      preloader.classList.add("hidden");
    }, 950);
  }

  /* --------------------------------------------------------------------------
     2. THEME MANAGEMENT (DARK / LIGHT)
  -------------------------------------------------------------------------- */
  function applyTheme(theme) {
    state.theme = theme;
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("ma_theme", theme);
    const metaTheme = $('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute("content", theme === "dark" ? "#090C15" : "#F6F8FC");
    }
  }

  function toggleTheme() {
    applyTheme(state.theme === "dark" ? "light" : "dark");
  }

  /* --------------------------------------------------------------------------
     3. BILINGUAL LOCALIZATION (EN / AR + RTL / LTR)
  -------------------------------------------------------------------------- */
  function applyLanguage(lang) {
    state.lang = lang;
    localStorage.setItem("ma_lang", lang);
    const isAr = lang === "ar";
    document.documentElement.lang = lang;
    document.documentElement.dir = isAr ? "rtl" : "ltr";

    const dict = TRANSLATIONS[lang];
    if (!dict) return;

    document.title = dict.pageTitle;

    // Update simple text elements
    $$("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      const val = getNested(dict, key);
      if (typeof val === "string") el.textContent = val;
    });

    // Update input placeholders
    $$("[data-i18n-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-i18n-placeholder");
      const val = getNested(dict, key);
      if (typeof val === "string") el.setAttribute("placeholder", val);
    });

    // Brand & Footer Names
    const navName = $("#nav-brand-name");
    const footerName = $("#footer-name");
    const footerCopy = $("#footer-copy-name");
    const langBtnLabel = $("#lang-code-label");

    if (navName) navName.textContent = isAr ? PORTFOLIO_CONFIG.profile.shortNameAr : PORTFOLIO_CONFIG.profile.shortNameEn;
    if (footerName) footerName.textContent = isAr ? PORTFOLIO_CONFIG.profile.nameAr : PORTFOLIO_CONFIG.profile.nameEn;
    if (footerCopy) footerCopy.textContent = isAr ? PORTFOLIO_CONFIG.profile.nameAr : PORTFOLIO_CONFIG.profile.nameEn;
    if (langBtnLabel) langBtnLabel.textContent = isAr ? "EN" : "AR";

    const themeBtn = $("#theme-toggle");
    const langBtn = $("#lang-toggle");
    if (themeBtn) themeBtn.title = dict.nav.themeTooltip;
    if (langBtn) langBtn.title = dict.nav.langTooltip;

    // Re-render dynamic localized collections
    renderInterests();
    renderPillars();
    renderVulnerabilities();
    renderSkills();
    renderLabs();
    renderFutureProjects();
    renderSocials();
    renderHttpSample(state.httpIndex);
  }

  function toggleLanguage() {
    applyLanguage(state.lang === "en" ? "ar" : "en");
  }

  /* --------------------------------------------------------------------------
     4. DYNAMIC SECTION RENDERERS
  -------------------------------------------------------------------------- */
  function renderInterests() {
    const container = $("#interests-list");
    if (!container) return;
    const list = TRANSLATIONS[state.lang].about.interests;
    container.innerHTML = list.map((item) => `<span class="interest-tag">${item}</span>`).join("");
  }

  function renderPillars() {
    const grid = $("#pillars-grid");
    if (!grid) return;
    const pillars = TRANSLATIONS[state.lang].expertise.pillars;
    grid.innerHTML = pillars
      .map(
        (p) => `
      <article class="pillar-card" data-tilt>
        <span class="pillar-num">${p.num}</span>
        <h3>${p.title}</h3>
        <p>${p.desc}</p>
      </article>`
      )
      .join("");
    bindTiltCards(grid);
  }

  function renderVulnerabilities() {
    const grid = $("#vuln-grid");
    if (!grid) return;
    const items = PORTFOLIO_CONFIG.vulnerabilities.filter(
      (v) => state.vulnFilter === "all" || v.category === state.vulnFilter
    );
    grid.innerHTML = items
      .map(
        (v) => `
      <div class="vuln-card">
        <div class="vuln-head">
          <span class="vuln-name">${v.name}</span>
          <span class="vuln-dot ${v.category}" aria-hidden="true"></span>
        </div>
        <p class="vuln-desc">${state.lang === "ar" ? v.ar : v.en}</p>
      </div>`
      )
      .join("");
  }

  function renderSkills() {
    const grid = $("#skills-grid");
    if (!grid) return;
    const items = PORTFOLIO_CONFIG.skills.filter(
      (s) => state.skillFilter === "all" || s.category === state.skillFilter
    );
    grid.innerHTML = items
      .map(
        (s) => `
      <div class="skill-card" data-cat="${s.category}">
        <div class="skill-card-top">
          <div class="skill-icon" aria-hidden="true">${ICONS[s.icon] || ICONS.code}</div>
          <div>
            <div class="skill-name">${s.name}</div>
            <div class="skill-badge">${state.lang === "ar" ? s.badgeAr : s.badgeEn}</div>
          </div>
        </div>
        <div class="skill-pulse-bar" aria-hidden="true"><span></span></div>
      </div>`
      )
      .join("");
  }

  function renderLabs() {
    const psList = $("#ps-checklist");
    const prList = $("#pr-checklist");
    const dict = TRANSLATIONS[state.lang].labs;
    if (psList) {
      psList.innerHTML = dict.psItems
        .map((txt) => `<li><span class="check-bullet" aria-hidden="true">✓</span><span>${txt}</span></li>`)
        .join("");
    }
    if (prList) {
      prList.innerHTML = dict.prItems
        .map((txt) => `<li><span class="check-bullet" aria-hidden="true">→</span><span>${txt}</span></li>`)
        .join("");
    }
  }

  function renderFutureProjects() {
    const grid = $("#future-projects-grid");
    if (!grid) return;
    const isAr = state.lang === "ar";
    const dict = TRANSLATIONS[state.lang].labs;

    grid.innerHTML = PORTFOLIO_CONFIG.futureProjects
      .map((proj) => {
        const hasUrl = Boolean(proj.repoUrl && proj.repoUrl.trim());
        const footerHtml = hasUrl
          ? `<a href="${proj.repoUrl}" target="_blank" rel="noopener noreferrer">${dict.slotCtaLive} ↗</a>`
          : `<span>${dict.slotCtaPending}</span>`;
        return `
        <article class="project-slot-card">
          <div class="slot-meta">
            <span class="slot-code">${proj.slot}</span>
            <span class="slot-status">${isAr ? proj.statusAr : proj.statusEn}</span>
          </div>
          <h4>${isAr ? proj.titleAr : proj.titleEn}</h4>
          <p>${isAr ? proj.descAr : proj.descEn}</p>
          <div class="slot-tags">
            ${proj.tags.map((t) => `<span class="slot-tag">${t}</span>`).join("")}
          </div>
          <div class="slot-footer">${footerHtml}</div>
        </article>`;
      })
      .join("");
  }

  function renderSocials() {
    const grid = $("#socials-grid");
    const footerSocials = $("#footer-socials");
    const placeholderNotice = TRANSLATIONS[state.lang].contact.placeholderNotice;

    if (grid) {
      grid.innerHTML = PORTFOLIO_CONFIG.socials
        .map(
          (s) => `
        <a href="${s.url}" class="social-card" target="_blank" rel="noopener noreferrer" data-placeholder="${s.isPlaceholder}">
          <span class="social-icon-wrap" aria-hidden="true">${ICONS[s.id] || ICONS.globe}</span>
          <span class="social-info">
            <strong>${s.label}</strong>
            <span dir="ltr">${s.handle}</span>
          </span>
        </a>`
        )
        .join("");

      // Friendly notice if a placeholder social link is clicked before being updated
      $$(".social-card[data-placeholder='true']", grid).forEach((link) => {
        link.addEventListener("click", (e) => {
          e.preventDefault();
          showToast(placeholderNotice);
        });
      });
    }

    if (footerSocials) {
      footerSocials.innerHTML = PORTFOLIO_CONFIG.socials
        .map(
          (s) => `
        <a href="${s.url}" class="footer-social-btn" target="_blank" rel="noopener noreferrer" aria-label="${s.label}" title="${s.label}" data-placeholder="${s.isPlaceholder}">
          ${ICONS[s.id] || ICONS.globe}
        </a>`
        )
        .join("");

      $$(".footer-social-btn[data-placeholder='true']", footerSocials).forEach((link) => {
        link.addEventListener("click", (e) => {
          e.preventDefault();
          showToast(placeholderNotice);
        });
      });
    }
  }

  /* --------------------------------------------------------------------------
     5. HERO LIVE HTTP INSPECTOR
  -------------------------------------------------------------------------- */
  function renderHttpSample(index) {
    const samples = PORTFOLIO_CONFIG.httpSamples;
    const sample = samples[index % samples.length];
    if (!sample) return;

    state.httpIndex = index % samples.length;
    const tag = $("#http-tag");
    const status = $("#http-status");
    const method = $("#http-method");
    const endpoint = $("#http-endpoint");
    const host = $("#http-host");
    const headersList = $("#http-headers-list");
    const note = $("#http-note");

    if (tag) tag.textContent = sample.tag;
    if (status) {
      status.textContent = sample.status;
      status.className = `http-status ${sample.statusClass}`;
    }
    if (method) method.textContent = sample.method;
    if (endpoint) endpoint.textContent = sample.endpoint;
    if (host) host.textContent = sample.host;
    if (headersList) {
      headersList.innerHTML = sample.headers.map((h) => `<li>${h}</li>`).join("");
    }
    if (note) {
      note.textContent = state.lang === "ar" ? sample.noteAr : sample.noteEn;
    }

    $$(".http-dot").forEach((dot, idx) => {
      dot.classList.toggle("active", idx === state.httpIndex);
    });
  }

  function initHttpInspector() {
    const box = $("#http-inspector");
    if (!box) return;

    $$(".http-dot").forEach((dot) => {
      dot.addEventListener("click", () => {
        const idx = Number(dot.getAttribute("data-sample")) || 0;
        renderHttpSample(idx);
      });
    });

    box.addEventListener("mouseenter", () => { state.httpPaused = true; });
    box.addEventListener("mouseleave", () => { state.httpPaused = false; });

    if (!prefersReducedMotion) {
      state.httpTimer = setInterval(() => {
        if (!state.httpPaused) {
          renderHttpSample((state.httpIndex + 1) % PORTFOLIO_CONFIG.httpSamples.length);
        }
      }, 4500);
    }
  }

  /* --------------------------------------------------------------------------
     6. INTERACTIVE TERMINAL
  -------------------------------------------------------------------------- */
  function initTerminal() {
    const output = $("#terminal-output");
    const form = $("#terminal-form");
    const input = $("#terminal-input");
    if (!output || !form || !input) return;

    function appendLine(text, cls = "term-info") {
      const div = document.createElement("div");
      div.className = `term-line ${cls}`;
      div.textContent = text;
      output.appendChild(div);
      output.scrollTop = output.scrollHeight;
    }

    function appendPromptEcho(cmd) {
      const div = document.createElement("div");
      div.className = "term-line term-cmd-echo";
      div.innerHTML = `<span class="term-prompt-tag">mahmoud@websec:~$</span>${escapeHtml(cmd)}`;
      output.appendChild(div);
    }

    function escapeHtml(str) {
      return str.replace(/[&<>"']/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));
    }

    function printWelcome() {
      const dict = TRANSLATIONS[state.lang].terminal;
      appendLine(dict.welcomeLine1, "term-accent");
      appendLine(dict.welcomeLine2, "term-info");
      appendLine("------------------------------------------------------------", "term-info");
    }

    const COMMANDS = {
      help() {
        appendLine("Available commands:", "term-accent");
        appendLine("  whoami   - Display researcher identity & focus");
        appendLine("  about    - Academic background & mission");
        appendLine("  skills   - Programming languages, web stack & fundamentals");
        appendLine("  tools    - Cybersecurity & penetration testing toolkit");
        appendLine("  labs     - PortSwigger Academy & hands-on practice log");
        appendLine("  vulns    - Web vulnerability categories under study");
        appendLine("  contact  - Direct email, phone & social channels");
        appendLine("  theme    - Toggle Dark / Light mode");
        appendLine("  lang     - Switch English / Arabic interface");
        appendLine("  clear    - Clear terminal screen");
      },
      whoami() {
        appendLine("Name:    Mahmoud Alaa Mohamed (محمود علاء محمد)", "term-success");
        appendLine("Field:   Cybersecurity");
        appendLine("Focus:   Web Application Penetration Testing (WAPT)");
        appendLine("Mindset: Learn. Test. Improve.", "term-accent");
      },
      about() {
        appendLine("Student at the Faculty of Science — Information Technology Department.");
        appendLine("Actively developing practical skills in Web Application Penetration Testing,");
        appendLine("HTTP request/response analysis, and vulnerability research through legal labs.");
      },
      skills() {
        appendLine("Programming:  Python, C++, C, Java, JavaScript, PHP", "term-accent");
        appendLine("Web Stack:    HTML, CSS, JavaScript, PHP, SQL");
        appendLine("Fundamentals: Computer Networking, Databases, Linux, HTTP/HTTPS, Problem Solving");
      },
      tools() {
        appendLine("Security Toolkit:", "term-accent");
        appendLine("  • Burp Suite   • Kali Linux   • Nmap        • Wireshark");
        appendLine("  • Metasploit   • Gobuster     • ffuf        • SQLmap");
      },
      labs() {
        appendLine("PortSwigger Web Security Academy:", "term-accent");
        appendLine("  [+] SQL Injection Labs");
        appendLine("  [+] Cross-Site Scripting (XSS) Labs");
        appendLine("  [+] Web Security Fundamentals & Access Control / IDOR Practice");
        appendLine("Personal Practice:", "term-success");
        appendLine("  [+] HTTP Analysis, Burp Repeater, Recon & Vulnerability Validation");
      },
      vulns() {
        appendLine("Vulnerability Categories Under Active Study:", "term-accent");
        appendLine("  SQLi | XSS | IDOR | Broken Access Control | Auth Flaws | CSRF | SSRF");
        appendLine("  Path Traversal | File Upload | Business Logic | Info Disclosure | Misconfig");
      },
      contact() {
        appendLine(`Email:    ${PORTFOLIO_CONFIG.profile.email}`, "term-success");
        appendLine(`Phone:    ${PORTFOLIO_CONFIG.profile.phoneDisplay}`);
        appendLine("Channels: LinkedIn, GitHub, WhatsApp, Telegram, Facebook, Instagram");
      },
      theme() {
        toggleTheme();
        appendLine(`Theme switched to: ${state.theme.toUpperCase()}`, "term-success");
      },
      lang() {
        toggleLanguage();
        appendLine(`Interface language switched to: ${state.lang.toUpperCase()}`, "term-success");
      },
      clear() {
        output.innerHTML = "";
        printWelcome();
      }
    };

    function runCommand(raw) {
      const cmd = raw.trim().toLowerCase();
      if (!cmd) return;

      state.cmdHistory.push(cmd);
      state.cmdHistoryIdx = state.cmdHistory.length;

      if (cmd === "clear") {
        COMMANDS.clear();
        return;
      }

      appendPromptEcho(cmd);
      if (COMMANDS[cmd]) {
        COMMANDS[cmd]();
      } else {
        appendLine(`bash: ${cmd}: command not found. Type 'help' for valid commands.`, "term-error");
      }
    }

    printWelcome();
    // Pre-run whoami once so visitors immediately see the terminal in action
    runCommand("whoami");

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      runCommand(input.value);
      input.value = "";
    });

    input.addEventListener("keydown", (e) => {
      if (e.key === "ArrowUp") {
        e.preventDefault();
        if (state.cmdHistoryIdx > 0) {
          state.cmdHistoryIdx--;
          input.value = state.cmdHistory[state.cmdHistoryIdx];
        }
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        if (state.cmdHistoryIdx < state.cmdHistory.length - 1) {
          state.cmdHistoryIdx++;
          input.value = state.cmdHistory[state.cmdHistoryIdx];
        } else {
          state.cmdHistoryIdx = state.cmdHistory.length;
          input.value = "";
        }
      }
    });

    $$(".cmd-chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        const cmd = chip.getAttribute("data-cmd");
        if (cmd) {
          runCommand(cmd);
          input.focus();
        }
      });
    });
  }

  /* --------------------------------------------------------------------------
     7. INTERACTIVE NETWORK CANVAS BACKGROUND
  -------------------------------------------------------------------------- */
  function initNetworkCanvas() {
    const canvas = $("#bg-network");
    if (!canvas || prefersReducedMotion) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let nodes = [];
    const mouse = { x: -9999, y: -9999 };

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = width < 768 ? 28 : 54;
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.42,
        vy: (Math.random() - 0.5) * 0.42,
        r: Math.random() * 1.6 + 1.1
      }));
    }

    window.addEventListener("resize", resize);
    if (!isTouchDevice) {
      window.addEventListener("mousemove", (e) => {
        mouse.x = e.clientX;
        mouse.y = e.clientY;
      });
    }

    function animate() {
      ctx.clearRect(0, 0, width, height);
      const isLight = state.theme === "light";
      const nodeColor = isLight ? "rgba(98, 68, 232, 0.35)" : "rgba(124, 92, 255, 0.48)";
      const lineRGB = isLight ? "98, 68, 232" : "56, 189, 248";

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        n.x += n.vx;
        n.y += n.vy;

        if (n.x < 0 || n.x > width) n.vx *= -1;
        if (n.y < 0 || n.y > height) n.vy *= -1;

        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fillStyle = nodeColor;
        ctx.fill();

        for (let j = i + 1; j < nodes.length; j++) {
          const m = nodes[j];
          const dx = n.x - m.x;
          const dy = n.y - m.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 145) {
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(m.x, m.y);
            ctx.strokeStyle = `rgba(${lineRGB}, ${(1 - dist / 145) * 0.16})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }

        const md = Math.hypot(n.x - mouse.x, n.y - mouse.y);
        if (md < 160) {
          ctx.beginPath();
          ctx.moveTo(n.x, n.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.strokeStyle = `rgba(255, 90, 60, ${(1 - md / 160) * 0.28})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }

      requestAnimationFrame(animate);
    }

    resize();
    animate();
  }

  /* --------------------------------------------------------------------------
     8. MICRO-INTERACTIONS: CURSOR GLOW, MAGNETIC BUTTONS, 3D TILT, PARALLAX
  -------------------------------------------------------------------------- */
  function initCursorGlow() {
    const glow = $("#cursor-glow");
    if (!glow || isTouchDevice || prefersReducedMotion) return;

    window.addEventListener("mousemove", (e) => {
      glow.style.opacity = "1";
      glow.style.left = `${e.clientX}px`;
      glow.style.top = `${e.clientY}px`;
    });

    document.addEventListener("mouseleave", () => {
      glow.style.opacity = "0";
    });
  }

  function initMagneticButtons() {
    if (isTouchDevice || prefersReducedMotion) return;
    $$("[data-magnetic]").forEach((btn) => {
      btn.addEventListener("mousemove", (e) => {
        const rect = btn.getBoundingClientRect();
        const x = (e.clientX - rect.left - rect.width / 2) * 0.22;
        const y = (e.clientY - rect.top - rect.height / 2) * 0.22;
        btn.style.transform = `translate(${x}px, ${y}px)`;
      });
      btn.addEventListener("mouseleave", () => {
        btn.style.transform = "";
      });
    });
  }

  function bindTiltCards(root = document) {
    if (isTouchDevice || prefersReducedMotion) return;
    $$("[data-tilt]", root).forEach((card) => {
      if (card.dataset.tiltBound) return;
      card.dataset.tiltBound = "1";
      card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width - 0.5;
        const py = (e.clientY - rect.top) / rect.height - 0.5;
        card.style.transform = `perspective(900px) rotateX(${(-py * 6).toFixed(2)}deg) rotateY(${(px * 6).toFixed(2)}deg) translateY(-3px)`;
      });
      card.addEventListener("mouseleave", () => {
        card.style.transform = "";
      });
    });
  }

  /* --------------------------------------------------------------------------
     9. NAVIGATION, SCROLL PROGRESS, ACTIVE SPY & REVEAL ANIMATIONS
  -------------------------------------------------------------------------- */
  function initScrollAndNav() {
    const header = $("#header");
    const progressBar = $("#scroll-progress-bar");
    const mobileBtn = $("#mobile-menu-btn");
    const mobileNav = $("#mobile-nav");
    const navLinks = $$(".nav-link");
    const sections = $$("main section[id]");

    function onScroll() {
      const scrollTop = window.scrollY;
      const docH = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docH > 0 ? Math.min((scrollTop / docH) * 100, 100) : 0;

      if (progressBar) progressBar.style.width = `${pct}%`;
      if (header) header.classList.toggle("scrolled", scrollTop > 20);

      // Active section spy
      let currentId = "";
      sections.forEach((sec) => {
        if (scrollTop >= sec.offsetTop - 160) {
          currentId = sec.id;
        }
      });
      navLinks.forEach((link) => {
        link.classList.toggle("active", link.getAttribute("href") === `#${currentId}`);
      });
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    // Mobile drawer
    if (mobileBtn && mobileNav) {
      mobileBtn.addEventListener("click", () => {
        const open = !mobileNav.classList.contains("open");
        mobileNav.classList.toggle("open", open);
        mobileBtn.classList.toggle("open", open);
        mobileBtn.setAttribute("aria-expanded", String(open));
        mobileNav.setAttribute("aria-hidden", String(!open));
      });

      $$("a", mobileNav).forEach((link) => {
        link.addEventListener("click", () => {
          mobileNav.classList.remove("open");
          mobileBtn.classList.remove("open");
          mobileBtn.setAttribute("aria-expanded", "false");
          mobileNav.setAttribute("aria-hidden", "true");
        });
      });
    }

    // Back to top
    const btt = $("#back-to-top");
    if (btt) {
      btt.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
      });
    }
  }

  function initScrollReveals() {
    const revealEls = $$(".reveal-up");
    if (prefersReducedMotion) {
      revealEls.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    if (window.gsap && window.ScrollTrigger) {
      window.gsap.registerPlugin(window.ScrollTrigger);

      // Hero entrance stagger
      window.gsap.from(".reveal-hero", {
        y: 26,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: "power3.out",
        delay: 0.55
      });

      revealEls.forEach((el) => {
        window.gsap.to(el, {
          opacity: 1,
          y: 0,
          duration: 0.7,
          ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start: "top 86%",
            once: true
          }
        });
      });
    } else {
      // Zero-dependency fallback if CDN is unavailable offline
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              io.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12 }
      );
      revealEls.forEach((el) => io.observe(el));
    }
  }

  /* --------------------------------------------------------------------------
     10. FILTERS, TABS & COPY BUTTONS
  -------------------------------------------------------------------------- */
  function initControls() {
    $("#theme-toggle")?.addEventListener("click", toggleTheme);
    $("#lang-toggle")?.addEventListener("click", toggleLanguage);

    // Vulnerability matrix filter pills
    $$("#vuln-filters .filter-pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        $$("#vuln-filters .filter-pill").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        state.vulnFilter = btn.getAttribute("data-filter") || "all";
        renderVulnerabilities();
      });
    });

    // Skills category tabs
    $$("#skill-tabs .skill-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        $$("#skill-tabs .skill-tab").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        state.skillFilter = btn.getAttribute("data-cat") || "all";
        renderSkills();
      });
    });

    // Copy to clipboard buttons
    $$(".copy-btn").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const text = btn.getAttribute("data-copy");
        if (!text) return;
        try {
          await navigator.clipboard.writeText(text);
          showToast(TRANSLATIONS[state.lang].contact.copiedToast);
        } catch {
          showToast(text);
        }
      });
    });

    // Footer year
    const yearEl = $("#footer-year");
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());
  }

  /* --------------------------------------------------------------------------
     BOOTSTRAP
  -------------------------------------------------------------------------- */
  document.addEventListener("DOMContentLoaded", () => {
    applyTheme(state.theme);
    applyLanguage(state.lang);
    initPreloader();
    initControls();
    initHttpInspector();
    initTerminal();
    initNetworkCanvas();
    initCursorGlow();
    initMagneticButtons();
    bindTiltCards();
    initScrollAndNav();
    initScrollReveals();
  });
})();
