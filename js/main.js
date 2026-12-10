/**
 * Main Application Logic — Avinash Savana Portfolio
 * Renders editorial hero, stack strip, showcase gallery, real NTPC Chart.js explorer,
 * filterable case studies, skill matrix, modal deep-dives, and contact actions.
 */

document.addEventListener("DOMContentLoaded", () => {
  let currentMetricKey = "revenue";
  let sandboxChart = null;

  renderProfile();
  renderHeroPillars();
  renderStackStrip();
  renderEditorialAbout();
  renderShowcaseGallery();
  renderMetrics();
  renderProjects("all");
  renderSkills();
  renderOptionalCredentials();
  renderContactSocials();

  initSandboxChart();

  setupNavbarScroll();
  setupFilterButtons();
  setupSandboxTabs();
  setupModalHandlers();
  setupEmailCopy();
  setupContactForm();
  setupMobileNav();

  if (window.lucide) {
    lucide.createIcons();
  }
});

/**
 * Sticky navbar scroll elevation
 */
function setupNavbarScroll() {
  const navbar = document.getElementById("navbar");
  if (!navbar) return;

  const onScroll = () => {
    if (window.scrollY > 30) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
  };

  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
}

/**
 * Populate Hero & Profile Fields
 */
function renderProfile() {
  const profile = portfolioData.profile;
  if (!profile) return;

  const setText = (id, val) => {
    const el = document.getElementById(id);
    if (el && val) el.textContent = val;
  };

  setText("brand-name", profile.brandMark);
  setText("hero-eyebrow", profile.eyebrow);
  setText("hero-tagline", profile.tagline);
  setText("hero-tagline-sub", profile.taglineSub);
  setText("contact-email-text", profile.email);

  const heroTitle = document.getElementById("hero-title");
  if (heroTitle && profile.headlineLine1 && profile.headlineLine2) {
    heroTitle.innerHTML = `${escapeHtml(profile.headlineLine1)}<br>${escapeHtml(profile.headlineLine2)}`;
  }

  const statusBadge = document.getElementById("hero-status-badge");
  if (statusBadge && profile.statusBadge) {
    statusBadge.innerHTML = `<span class="status-dot"></span> ${escapeHtml(profile.statusBadge)}`;
  }

  const heroImg = document.getElementById("hero-visual-img");
  if (heroImg && profile.heroImage) {
    heroImg.src = profile.heroImage;
  }

  const quickLinks = document.getElementById("hero-quick-links");
  if (quickLinks && profile.socials) {
    const links = [];
    if (profile.socials.streamlitApp) {
      links.push(`
        <a href="${profile.socials.streamlitApp}" target="_blank" rel="noopener" class="hero-chip-link">
          <i data-lucide="activity"></i> Live Streamlit App
        </a>
      `);
    }
    if (profile.socials.ntpcRepo) {
      links.push(`
        <a href="${profile.socials.ntpcRepo}" target="_blank" rel="noopener" class="hero-chip-link">
          <i data-lucide="github"></i> NTPC Capstone
        </a>
      `);
    }
    if (profile.socials.linkedin) {
      links.push(`
        <a href="${profile.socials.linkedin}" target="_blank" rel="noopener" class="hero-chip-link">
          <i data-lucide="linkedin"></i> LinkedIn
        </a>
      `);
    }
    if (profile.resumeUrl && profile.resumeUrl !== "#contact") {
      links.push(`
        <a href="${profile.resumeUrl}" target="_blank" rel="noopener" class="hero-chip-link">
          <i data-lucide="file-text"></i> Resume PDF
        </a>
      `);
    }
    quickLinks.innerHTML = links.join("");
  }

  if (profile.name && profile.role) {
    document.title = `${profile.name} | ${profile.role}`;
  }
}

/**
 * Render Hero Bottom 4-Column Numbered Index
 */
function renderHeroPillars() {
  const container = document.getElementById("hero-pillars");
  if (!container || !portfolioData.heroPillars) return;

  container.innerHTML = portfolioData.heroPillars.map(item => `
    <div class="hero-pillar">
      <div class="hero-pillar-num">${escapeHtml(item.num)}</div>
      <div class="hero-pillar-title">${escapeHtml(item.title)}</div>
      <div class="hero-pillar-detail">${escapeHtml(item.detail)}</div>
    </div>
  `).join("");
}

/**
 * Render Curved Dark Stack Strip Underneath Hero
 */
function renderStackStrip() {
  const labelEl = document.getElementById("stack-shelf-label");
  if (labelEl && portfolioData.stackStripLabel) {
    labelEl.innerHTML = escapeHtml(portfolioData.stackStripLabel).replace(/\n/g, "<br>");
  }

  const container = document.getElementById("stack-logos");
  if (!container || !portfolioData.stackTools) return;

  container.innerHTML = portfolioData.stackTools.map(tool => `
    <div class="stack-logo-item">
      <i data-lucide="${escapeHtml(tool.icon)}"></i>
      <span>${escapeHtml(tool.name)}</span>
    </div>
  `).join("");
}

/**
 * Render Editorial About Intro
 */
function renderEditorialAbout() {
  const about = portfolioData.editorialAbout;
  if (!about) return;

  const setText = (id, val) => {
    const el = document.getElementById(id);
    if (el && val) el.textContent = val;
  };

  setText("about-eyebrow", about.eyebrow);
  setText("about-title", about.title);
  setText("about-desc", about.description);
  setText("about-cta-caption", about.ctaCaption);
  setText("about-cta-label", about.ctaLabel);
}

/**
 * Render 3-Card Studio Showcase Gallery
 */
function renderShowcaseGallery() {
  const container = document.getElementById("showcase-gallery");
  if (!container || !portfolioData.showcaseCards) return;

  container.innerHTML = portfolioData.showcaseCards.map(card => `
    <article class="showcase-card" data-project-id="${escapeHtml(card.projectId)}" tabindex="0" role="button" aria-label="Inspect ${escapeHtml(card.title)}">
      <div class="showcase-thumb-wrap">
        <img src="${escapeHtml(card.image)}" alt="${escapeHtml(card.title)}" class="showcase-thumb-img" loading="lazy">
      </div>
      <div class="showcase-meta">
        <div>
          <div class="showcase-tag">${escapeHtml(card.tag)}</div>
          <h3 class="showcase-title">${escapeHtml(card.title)}</h3>
          <p class="showcase-caption">${escapeHtml(card.caption)}</p>
        </div>
        <span class="showcase-arrow" aria-hidden="true">
          <i data-lucide="arrow-up-right"></i>
        </span>
      </div>
    </article>
  `).join("");

  container.querySelectorAll(".showcase-card").forEach(card => {
    const open = () => {
      const pid = card.getAttribute("data-project-id");
      if (pid) openCaseStudyModal(pid);
    };
    card.addEventListener("click", open);
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        open();
      }
    });
  });
}

/**
 * Render Key Metrics Row
 */
function renderMetrics() {
  const container = document.getElementById("metrics-grid");
  if (!container || !portfolioData.metrics) return;

  container.innerHTML = portfolioData.metrics.map(m => `
    <div class="metric-card">
      <div class="metric-value">${escapeHtml(m.value)}</div>
      <div class="metric-label">${escapeHtml(m.label)}</div>
    </div>
  `).join("");
}

/**
 * Render Filterable Projects & Analytical Modules
 */
function renderProjects(filter = "all") {
  const container = document.getElementById("projects-grid");
  if (!container || !portfolioData.projects) return;

  const filtered = filter === "all"
    ? portfolioData.projects
    : portfolioData.projects.filter(p => (p.categories || [p.category]).includes(filter));

  if (filtered.length === 0) {
    container.innerHTML = `<div style="grid-column: 1 / -1; text-align: center; color: var(--text-muted); padding: 3rem;">No case studies match this filter yet.</div>`;
    return;
  }

  container.innerHTML = filtered.map(project => {
    const isFeatured = Boolean(project.featured && filter === "all");
    return `
      <article class="project-card ${isFeatured ? "featured" : ""}" data-id="${escapeHtml(project.id)}">
        <div>
          <span class="project-category-tag">${escapeHtml(project.badge || project.category)}</span>
          <h3 class="project-title">${escapeHtml(project.title)}</h3>
          <p class="project-summary">${escapeHtml(project.summary)}</p>

          <div class="project-impact-box">
            <strong>Key Impact:</strong> ${escapeHtml(project.impact)}
          </div>

          <div class="project-tools">
            ${project.tools.map(tool => `<span class="badge-tag">${escapeHtml(tool)}</span>`).join("")}
          </div>

          <div class="project-card-footer">
            <button type="button" class="btn btn-accent-outline view-case-study-btn" data-id="${escapeHtml(project.id)}">
              <i data-lucide="file-code-2"></i> View Case Study
            </button>

            <div class="project-links">
              ${project.links.github ? `
                <a href="${project.links.github}" target="_blank" rel="noopener" class="icon-btn" title="GitHub Repository">
                  <i data-lucide="github"></i>
                </a>` : ""}
              ${project.links.demo && project.links.demo !== "#" ? `
                <a href="${project.links.demo}" target="_blank" rel="noopener" class="icon-btn" title="Live Streamlit Dashboard">
                  <i data-lucide="external-link"></i>
                </a>` : ""}
            </div>
          </div>
        </div>

        ${isFeatured && project.image ? `
          <div class="project-featured-visual">
            <img src="${escapeHtml(project.image)}" alt="${escapeHtml(project.title)}" loading="lazy">
          </div>
        ` : ""}
      </article>
    `;
  }).join("");

  if (window.lucide) lucide.createIcons();

  container.querySelectorAll(".view-case-study-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      openCaseStudyModal(btn.getAttribute("data-id"));
    });
  });
}

/**
 * Render Skills Matrix
 */
function renderSkills() {
  const container = document.getElementById("skills-grid");
  if (!container || !portfolioData.skills) return;

  const categories = [
    { key: "languages", title: "Languages & Querying", icon: "code-2" },
    { key: "biTools", title: "BI & Visualization", icon: "bar-chart-3" },
    { key: "methodologies", title: "Analytics & Statistics", icon: "brain-circuit" },
    { key: "engineering", title: "Warehousing & ETL", icon: "database" }
  ];

  container.innerHTML = categories.map(cat => {
    const list = portfolioData.skills[cat.key] || [];
    return `
      <div class="skill-category-card">
        <div class="skill-cat-title">
          <span class="skill-cat-icon"><i data-lucide="${cat.icon}"></i></span>
          <span>${escapeHtml(cat.title)}</span>
        </div>
        <ul class="skill-list">
          ${list.map(item => `
            <li>
              <div class="skill-item-name">${escapeHtml(item.name)}</div>
              <div class="skill-item-detail">${escapeHtml(item.level)}</div>
            </li>
          `).join("")}
        </ul>
      </div>
    `;
  }).join("");
}

/**
 * Render Experience, Education & Certifications (when populated)
 */
function renderOptionalCredentials() {
  const exp = portfolioData.experience || [];
  const edu = portfolioData.education || [];
  const certs = portfolioData.certifications || [];

  const section = document.getElementById("credentials");
  if (!section || (exp.length === 0 && edu.length === 0 && certs.length === 0)) return;
  section.hidden = false;

  const expBlock = document.getElementById("experience-block");
  const expList = document.getElementById("experience-list");
  if (expBlock && expList && exp.length > 0) {
    expBlock.hidden = false;
    expList.innerHTML = exp.map(item => `
      <div class="timeline-item">
        <h4 class="timeline-role">${escapeHtml(item.role)}</h4>
        <div class="timeline-company">${escapeHtml(item.company)} • ${escapeHtml(item.location)}</div>
        <div class="timeline-meta">${escapeHtml(item.period)}</div>
        <ul class="timeline-bullets">${(item.bullets || []).map(b => `<li>${escapeHtml(b)}</li>`).join("")}</ul>
      </div>
    `).join("");
  }

  const eduBlock = document.getElementById("education-block");
  const eduList = document.getElementById("education-list");
  if (eduBlock && eduList && edu.length > 0) {
    eduBlock.hidden = false;
    eduList.innerHTML = edu.map(item => `
      <div class="education-feature-card">
        <div>
          <div class="edu-degree-badge"><i data-lucide="graduation-cap"></i> Education • ${escapeHtml(item.period)}</div>
          <h3 class="edu-title">${escapeHtml(item.degree)}</h3>
          <p class="edu-meta">${escapeHtml(item.institution)}${item.location ? ` · ${escapeHtml(item.location)}` : ""}</p>
        </div>
        <div class="edu-right">
          ${(item.academics && item.academics.length) ? `
            <div class="edu-scores">
              ${item.academics.map(score => `<span class="edu-score-pill">${escapeHtml(score)}</span>`).join("")}
            </div>
          ` : ""}
          ${(item.focus && item.focus.length) ? `
            <div class="edu-focus-chips">
              ${item.focus.map(tag => `<span class="badge-tag">${escapeHtml(tag)}</span>`).join("")}
            </div>
          ` : ""}
        </div>
      </div>
    `).join("");
  }

  const certBlock = document.getElementById("certifications-block");
  const certGrid = document.getElementById("cert-grid");
  if (certBlock && certGrid && certs.length > 0) {
    certBlock.hidden = false;
    certGrid.innerHTML = certs.map(c => `
      <article class="cert-card">
        <div class="cert-top">
          <span class="cert-track">${escapeHtml(c.track || c.issuer)}</span>
          <span class="cert-date">${escapeHtml(c.date)}</span>
        </div>
        <h4 class="cert-name">${escapeHtml(c.name)}</h4>
        <p class="skill-item-detail">${escapeHtml(c.skills)}</p>
      </article>
    `).join("");
  }
}

/**
 * Populate Contact Social Links
 */
function renderContactSocials() {
  const container = document.getElementById("contact-socials");
  const socials = portfolioData.profile?.socials;
  if (!container || !socials) return;

  const items = [];
  if (socials.github) {
    items.push(`<a href="${socials.github}" target="_blank" rel="noopener" class="social-link"><i data-lucide="github"></i> GitHub Profile</a>`);
  }
  if (socials.ntpcRepo) {
    items.push(`<a href="${socials.ntpcRepo}" target="_blank" rel="noopener" class="social-link"><i data-lucide="folder-git-2"></i> NTPC Repo</a>`);
  }
  if (socials.streamlitApp) {
    items.push(`<a href="${socials.streamlitApp}" target="_blank" rel="noopener" class="social-link"><i data-lucide="activity"></i> Live Streamlit App</a>`);
  }
  if (socials.linkedin) {
    items.push(`<a href="${socials.linkedin}" target="_blank" rel="noopener" class="social-link"><i data-lucide="linkedin"></i> LinkedIn</a>`);
  }
  if (socials.kaggle) {
    items.push(`<a href="${socials.kaggle}" target="_blank" rel="noopener" class="social-link"><i data-lucide="database"></i> Kaggle</a>`);
  }

  container.innerHTML = items.join("");
}

/**
 * Initialize Dual-Series Chart.js Explorer with Real NTPC Datasets
 */
function initSandboxChart() {
  const canvas = document.getElementById("sandboxChart");
  if (!canvas || typeof Chart === "undefined") return;

  const ctx = canvas.getContext("2d");
  const metric = portfolioData.interactiveSandbox.datasets[currentMetricKey];
  const descEl = document.getElementById("sandbox-description");
  if (descEl && portfolioData.interactiveSandbox.description) {
    descEl.textContent = portfolioData.interactiveSandbox.description;
  }

  sandboxChart = new Chart(ctx, {
    type: "line",
    data: {
      labels: metric.labels,
      datasets: buildDatasets(ctx, metric)
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      interaction: {
        mode: "index",
        intersect: false
      },
      plugins: {
        legend: {
          display: true,
          position: "top",
          align: "end",
          labels: {
            color: "#a1a1aa",
            boxWidth: 10,
            usePointStyle: true,
            font: { family: "JetBrains Mono", size: 11 }
          }
        },
        tooltip: {
          backgroundColor: "#141416",
          titleColor: "#ffffff",
          bodyColor: "#d4d4d8",
          borderColor: "rgba(255, 90, 20, 0.45)",
          borderWidth: 1,
          padding: 12,
          callbacks: {
            label: (context) => {
              const prefix = metric.unitPrefix || "";
              const suffix = metric.unitSuffix || "";
              return ` ${context.dataset.label}: ${prefix}${context.parsed.y}${suffix}`;
            }
          }
        }
      },
      scales: {
        x: {
          grid: { color: "rgba(255, 255, 255, 0.05)" },
          ticks: { color: "#8e8e98", font: { family: "JetBrains Mono", size: 11 } }
        },
        y: {
          grid: { color: "rgba(255, 255, 255, 0.05)" },
          ticks: { color: "#8e8e98", font: { family: "JetBrains Mono", size: 11 } }
        }
      }
    }
  });

  updateSandboxKPI(metric);
}

function buildDatasets(ctx, metric) {
  const datasets = [
    {
      label: metric.title,
      data: metric.values,
      borderColor: metric.accentColor,
      backgroundColor: createGradient(ctx, metric.accentColor),
      fill: true,
      tension: 0.35,
      borderWidth: 2.75,
      pointBackgroundColor: metric.accentColor,
      pointBorderColor: "#0a0a0a",
      pointBorderWidth: 2,
      pointRadius: 4,
      pointHoverRadius: 6
    }
  ];

  if (metric.secondaryValues && metric.secondaryLabel) {
    datasets.push({
      label: metric.secondaryLabel,
      data: metric.secondaryValues,
      borderColor: metric.secondaryColor || "#94a3b8",
      backgroundColor: "transparent",
      borderDash: [5, 5],
      fill: false,
      tension: 0.35,
      borderWidth: 2,
      pointBackgroundColor: metric.secondaryColor || "#94a3b8",
      pointBorderColor: "#0a0a0a",
      pointBorderWidth: 2,
      pointRadius: 3.5,
      pointHoverRadius: 5.5
    });
  }

  return datasets;
}

function createGradient(ctx, hexColor) {
  const gradient = ctx.createLinearGradient(0, 0, 0, 290);
  gradient.addColorStop(0, hexColor + "44");
  gradient.addColorStop(1, hexColor + "00");
  return gradient;
}

function updateSandboxKPI(metric) {
  const kpiVal = document.getElementById("sandbox-kpi-value");
  const kpiName = document.getElementById("sandbox-kpi-name");
  const kpiNote = document.getElementById("sandbox-kpi-note");

  if (kpiVal) {
    kpiVal.textContent = metric.kpiValue;
    kpiVal.style.color = metric.accentColor;
  }
  if (kpiName) kpiName.textContent = metric.kpiName;
  if (kpiNote) kpiNote.textContent = metric.kpiNote;
}

function setupSandboxTabs() {
  const tabs = document.querySelectorAll(".sandbox-tab");
  tabs.forEach(tab => {
    tab.addEventListener("click", () => {
      tabs.forEach(t => {
        t.classList.remove("active");
        t.setAttribute("aria-selected", "false");
      });
      tab.classList.add("active");
      tab.setAttribute("aria-selected", "true");

      currentMetricKey = tab.getAttribute("data-metric");
      const metric = portfolioData.interactiveSandbox.datasets[currentMetricKey];
      if (sandboxChart && metric) {
        sandboxChart.data.labels = metric.labels;
        sandboxChart.data.datasets = buildDatasets(sandboxChart.ctx, metric);
        sandboxChart.update();
        updateSandboxKPI(metric);
      }
    });
  });
}

function setupFilterButtons() {
  const buttons = document.querySelectorAll(".filter-btn");
  buttons.forEach(btn => {
    btn.addEventListener("click", () => {
      buttons.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      renderProjects(btn.getAttribute("data-filter"));
    });
  });
}

/**
 * Open Detailed Case Study Modal
 */
function openCaseStudyModal(projectId) {
  const project = portfolioData.projects.find(p => p.id === projectId);
  if (!project) return;

  const modal = document.getElementById("case-study-modal");
  const badge = document.getElementById("modal-badge");
  const title = document.getElementById("modal-title");
  const body = document.getElementById("modal-body");

  badge.textContent = project.badge || "Case Study";
  title.textContent = project.title;

  const cs = project.caseStudy || {};

  body.innerHTML = `
    ${project.image ? `
      <div class="modal-preview-banner">
        <img src="${escapeHtml(project.image)}" alt="${escapeHtml(project.title)}">
      </div>
    ` : ""}

    <div>
      <div class="modal-section-title">// 01. Business Problem &amp; Objective</div>
      <p style="color: var(--text-secondary); line-height: 1.65;">${escapeHtml(cs.problem || project.summary)}</p>
    </div>

    <div>
      <div class="modal-section-title">// 02. Dataset &amp; Provenance</div>
      <p style="color: var(--text-secondary); line-height: 1.65;">${escapeHtml(cs.dataset || "")}</p>
    </div>

    ${cs.methodology ? `
      <div>
        <div class="modal-section-title">// 03. Analytical Methodology</div>
        <ul class="modal-list">
          ${cs.methodology.map(item => `<li>${escapeHtml(item)}</li>`).join("")}
        </ul>
      </div>
    ` : ""}

    ${cs.sqlSnippet ? `
      <div>
        <div class="modal-section-title">${escapeHtml(cs.codeTitle || "// 04. Code & Query Logic")}</div>
        <pre class="code-block"><code>${escapeHtml(cs.sqlSnippet)}</code></pre>
      </div>
    ` : ""}

    ${cs.keyFindings ? `
      <div>
        <div class="modal-section-title">// 05. Key Business Findings</div>
        <ul class="modal-list">
          ${cs.keyFindings.map(item => `<li>${escapeHtml(item)}</li>`).join("")}
        </ul>
      </div>
    ` : ""}

    <div style="display: flex; flex-wrap: wrap; gap: 0.85rem; padding-top: 1.15rem; border-top: 1px solid var(--border-subtle);">
      ${project.links.github ? `
        <a href="${project.links.github}" target="_blank" rel="noopener" class="btn btn-accent-outline">
          <i data-lucide="github"></i> View Repository
        </a>` : ""}
      ${project.links.demo && project.links.demo !== "#" ? `
        <a href="${project.links.demo}" target="_blank" rel="noopener" class="pill-cta pill-cta-accent">
          <span class="pill-cta-label">Open Live App</span>
          <span class="pill-cta-circle" aria-hidden="true"><i data-lucide="arrow-right"></i></span>
        </a>` : ""}
    </div>
  `;

  modal.classList.add("active");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";

  if (window.lucide) lucide.createIcons();
}

function closeCaseStudyModal() {
  const modal = document.getElementById("case-study-modal");
  if (!modal) return;
  modal.classList.remove("active");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

function setupModalHandlers() {
  const closeBtn = document.getElementById("modal-close-btn");
  const modal = document.getElementById("case-study-modal");

  if (closeBtn) closeBtn.addEventListener("click", closeCaseStudyModal);
  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeCaseStudyModal();
    });
  }
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeCaseStudyModal();
  });
}

function setupEmailCopy() {
  const copyBox = document.getElementById("email-copy-box");
  const emailEl = document.getElementById("contact-email-text");
  if (!copyBox || !emailEl) return;

  copyBox.addEventListener("click", () => {
    const email = emailEl.textContent.trim();
    if (navigator.clipboard) {
      navigator.clipboard.writeText(email).then(() => {
        showToast("Email copied to clipboard!");
      }).catch(() => showToast("Email: " + email));
    } else {
      showToast("Email: " + email);
    }
  });
}

function setupContactForm() {
  const form = document.getElementById("contact-form");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("contact-name").value.trim();
    const senderEmail = document.getElementById("contact-email").value.trim();
    const msg = document.getElementById("contact-message").value.trim();
    const targetEmail = portfolioData.profile?.email || "avinashsavana@gmail.com";

    const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
    const body = encodeURIComponent(`From: ${name} (${senderEmail})\n\n${msg}`);
    window.location.href = `mailto:${targetEmail}?subject=${subject}&body=${body}`;

    showToast(`Opening email draft for ${name}...`);
    form.reset();
  });
}

function showToast(message) {
  const toast = document.getElementById("toast");
  const msgEl = document.getElementById("toast-message");
  if (!toast || !msgEl) return;

  msgEl.textContent = message;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 3200);
}

function setupMobileNav() {
  const menuBtn = document.getElementById("mobile-menu-btn");
  const navLinks = document.getElementById("nav-links");
  if (!menuBtn || !navLinks) return;

  menuBtn.addEventListener("click", () => {
    const active = navLinks.classList.toggle("active");
    menuBtn.setAttribute("aria-expanded", String(active));
  });

  navLinks.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("active");
      menuBtn.setAttribute("aria-expanded", "false");
    });
  });
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}
