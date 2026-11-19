/**
 * Main Application Logic
 * Minimalistic Data Analyst Portfolio
 */

document.addEventListener("DOMContentLoaded", () => {
  // 1. Initialize State
  let currentTheme = localStorage.getItem("portfolio-theme") || 
    (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
  
  let currentMetricKey = "revenue";
  let sandboxChart = null;

  // Set initial theme attribute
  document.documentElement.setAttribute("data-theme", currentTheme);
  updateThemeIcon(currentTheme);

  // 2. Render Page Content from data.js
  renderProfile();
  renderMetrics();
  renderProjects("all");
  renderSkills();
  renderTimeline();
  renderCertifications();

  // 3. Initialize Interactive Sandbox Chart
  initSandboxChart();

  // 4. Setup Event Listeners
  setupThemeToggle();
  setupFilterButtons();
  setupSandboxTabs();
  setupModalHandlers();
  setupEmailCopy();
  setupContactForm();
  setupMobileNav();

  // 5. Initialize Lucide Icons
  if (window.lucide) {
    lucide.createIcons();
  }
});

/**
 * Update Profile & Hero elements from data.js
 */
function renderProfile() {
  const profile = portfolioData.profile;
  if (!profile) return;

  const heroBio = document.getElementById("hero-bio");
  if (heroBio) heroBio.textContent = profile.bio;

  const heroDegree = document.getElementById("hero-degree");
  if (heroDegree) heroDegree.textContent = profile.degree;

  const heroGpa = document.getElementById("hero-gpa");
  if (heroGpa) heroGpa.textContent = profile.gpa;

  const heroLocation = document.getElementById("hero-location");
  if (heroLocation) heroLocation.textContent = profile.location;

  const heroStatusBadge = document.getElementById("hero-status-badge");
  if (heroStatusBadge) {
    heroStatusBadge.innerHTML = `<span class="status-dot"></span> ${profile.statusBadge}`;
  }

  const emailText = document.getElementById("contact-email-text");
  if (emailText) emailText.textContent = profile.email;

  const resumeBtn = document.getElementById("resume-download-btn");
  if (resumeBtn && profile.resumeUrl) {
    resumeBtn.setAttribute("href", profile.resumeUrl);
    if (profile.resumeUrl !== "#" && profile.resumeUrl !== "#resume") {
      resumeBtn.setAttribute("target", "_blank");
      resumeBtn.setAttribute("rel", "noopener");
    }
  }

  // Update Brand and Page Title
  if (profile.name) {
    const brandName = document.querySelector(".brand-name");
    const brandIcon = document.querySelector(".brand-icon");
    if (brandName) brandName.textContent = profile.name;
    if (brandIcon) {
      const initials = profile.name.split(" ").map(w => w[0]).join("").toUpperCase();
      brandIcon.textContent = initials || "DA";
    }
    document.title = `${profile.name} | ${profile.role || "Data Analyst"} Portfolio`;
  }

  // Social Links
  const socialsContainer = document.getElementById("hero-socials");
  if (socialsContainer && profile.socials) {
    socialsContainer.innerHTML = `
      <a href="${profile.socials.github}" target="_blank" rel="noopener" class="social-link">
        <i data-lucide="github" style="width: 14px; height: 14px;"></i> GitHub
      </a>
      <a href="${profile.socials.linkedin}" target="_blank" rel="noopener" class="social-link">
        <i data-lucide="linkedin" style="width: 14px; height: 14px;"></i> LinkedIn
      </a>
      <a href="${profile.socials.tableau}" target="_blank" rel="noopener" class="social-link">
        <i data-lucide="bar-chart-2" style="width: 14px; height: 14px;"></i> Tableau Public
      </a>
      <a href="${profile.socials.kaggle}" target="_blank" rel="noopener" class="social-link">
        <i data-lucide="database" style="width: 14px; height: 14px;"></i> Kaggle
      </a>
    `;
  }
}

/**
 * Render Key Metric KPI Cards
 */
function renderMetrics() {
  const container = document.getElementById("metrics-grid");
  if (!container || !portfolioData.metrics) return;

  container.innerHTML = portfolioData.metrics.map(m => `
    <div class="metric-card">
      <div class="metric-value">${m.value}</div>
      <div class="metric-label">${m.label}</div>
    </div>
  `).join("");
}

/**
 * Render Projects with dynamic category filtering
 */
function renderProjects(category = "all") {
  const container = document.getElementById("projects-grid");
  if (!container || !portfolioData.projects) return;

  const filtered = category === "all" 
    ? portfolioData.projects 
    : portfolioData.projects.filter(p => p.category === category);

  if (filtered.length === 0) {
    container.innerHTML = `<div style="grid-column: 1/-1; text-align: center; color: var(--text-muted); padding: 3rem;">No projects found in this category.</div>`;
    return;
  }

  container.innerHTML = filtered.map(project => `
    <article class="project-card" data-id="${project.id}">
      <div>
        <div class="project-card-header">
          <span class="project-category-tag">${project.badge || project.category}</span>
          <h3 class="project-title">${project.title}</h3>
        </div>

        <p class="project-summary">${project.summary}</p>

        <div class="project-impact-box">
          <strong>Key Impact:</strong> ${project.impact}
        </div>

        <div class="project-tools">
          ${project.tools.map(tool => `<span class="badge badge-tag">${tool}</span>`).join("")}
        </div>
      </div>

      <div class="project-card-footer">
        <button class="btn btn-outline view-case-study-btn" data-id="${project.id}" style="font-size: 0.8rem; padding: 0.45rem 0.9rem;">
          <i data-lucide="file-code" style="width: 14px; height: 14px;"></i> View Case Study
        </button>

        <div class="project-links">
          ${project.links.github ? `
            <a href="${project.links.github}" target="_blank" rel="noopener" class="icon-btn" title="GitHub Repository">
              <i data-lucide="github" style="width: 15px; height: 15px;"></i>
            </a>` : ""}
          ${project.links.demo && project.links.demo !== "#" ? `
            <a href="${project.links.demo}" target="_blank" rel="noopener" class="icon-btn" title="Live Dashboard">
              <i data-lucide="external-link" style="width: 15px; height: 15px;"></i>
            </a>` : ""}
        </div>
      </div>
    </article>
  `).join("");

  if (window.lucide) lucide.createIcons();

  // Attach modal trigger listeners
  container.querySelectorAll(".view-case-study-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-id");
      openCaseStudyModal(id);
    });
  });
}

/**
 * Render Technical Skills Grid
 */
function renderSkills() {
  const container = document.getElementById("skills-grid");
  if (!container || !portfolioData.skills) return;

  const categories = [
    { key: "languages", title: "Languages & Querying", icon: "code" },
    { key: "biTools", title: "BI & Visualization", icon: "bar-chart-3" },
    { key: "methodologies", title: "Analytics & Statistics", icon: "brain-circuit" },
    { key: "engineering", title: "Data Pipelines & Tools", icon: "database" }
  ];

  container.innerHTML = categories.map(cat => {
    const list = portfolioData.skills[cat.key] || [];
    return `
      <div class="skill-category-card">
        <div class="skill-cat-title">
          <i data-lucide="${cat.icon}" style="width: 18px; height: 18px; color: var(--accent-primary);"></i>
          ${cat.title}
        </div>
        <ul class="skill-list">
          ${list.map(item => `
            <li>
              <div class="skill-item-name">${item.name}</div>
              <div class="skill-item-detail">${item.level}</div>
            </li>
          `).join("")}
        </ul>
      </div>
    `;
  }).join("");
}

/**
 * Render Experience & Education Timelines
 */
function renderTimeline() {
  const expContainer = document.getElementById("experience-list");
  const eduContainer = document.getElementById("education-list");

  if (expContainer && portfolioData.experience) {
    expContainer.innerHTML = portfolioData.experience.map(exp => `
      <div class="timeline-item">
        <div class="timeline-header">
          <h4 class="timeline-role">${exp.role}</h4>
          <div class="timeline-company">${exp.company} • ${exp.location}</div>
          <div class="timeline-meta">${exp.period}</div>
        </div>
        <ul class="timeline-bullets">
          ${exp.bullets.map(b => `<li>${b}</li>`).join("")}
        </ul>
      </div>
    `).join("");
  }

  if (eduContainer && portfolioData.education) {
    eduContainer.innerHTML = portfolioData.education.map(edu => `
      <div class="timeline-item">
        <div class="timeline-header">
          <h4 class="timeline-role">${edu.degree}</h4>
          <div class="timeline-company">${edu.institution}</div>
          <div class="timeline-meta">${edu.period} • GPA: ${edu.gpa}</div>
        </div>
        <div style="font-size: 0.8rem; font-weight: 600; color: var(--text-secondary); margin-top: 0.75rem;">
          Key Quantitative Coursework:
        </div>
        <div class="coursework-chips">
          ${edu.coursework.map(course => `<span class="badge badge-tag">${course}</span>`).join("")}
        </div>
      </div>
    `).join("");
  }
}

/**
 * Render Certifications
 */
function renderCertifications() {
  const container = document.getElementById("cert-grid");
  if (!container || !portfolioData.certifications) return;

  container.innerHTML = portfolioData.certifications.map(cert => `
    <div class="cert-card">
      <div>
        <div class="cert-issuer">${cert.issuer} • ${cert.date}</div>
        <h4 class="cert-name">${cert.name}</h4>
        <div class="cert-skills">Skills: ${cert.skills}</div>
      </div>
      <div>
        ${cert.credentialUrl && cert.credentialUrl !== "#" ? `
          <a href="${cert.credentialUrl}" target="_blank" rel="noopener" class="btn btn-outline" style="font-size: 0.75rem; padding: 0.35rem 0.75rem;">
            <i data-lucide="check-circle-2" style="width: 13px; height: 13px; color: var(--accent-emerald);"></i> Verify Credential
          </a>` : ""}
      </div>
    </div>
  `).join("");
}

/**
 * Initialize Interactive Chart.js Sandbox
 */
function initSandboxChart() {
  const canvas = document.getElementById("sandboxChart");
  if (!canvas) return;

  const ctx = canvas.getContext("2d");
  const metric = portfolioData.interactiveSandbox.datasets[currentMetricKey];
  const isDark = document.documentElement.getAttribute("data-theme") === "dark";

  const gridColor = isDark ? "rgba(255, 255, 255, 0.06)" : "rgba(0, 0, 0, 0.06)";
  const textColor = isDark ? "#94a3b8" : "#64748b";

  sandboxChart = new Chart(ctx, {
    type: "line",
    data: {
      labels: metric.labels,
      datasets: [{
        label: metric.title,
        data: metric.values,
        borderColor: metric.accentColor,
        backgroundColor: createGradient(ctx, metric.accentColor),
        fill: true,
        tension: 0.35,
        borderWidth: 2.5,
        pointBackgroundColor: metric.accentColor,
        pointBorderColor: isDark ? "#0f172a" : "#ffffff",
        pointBorderWidth: 2,
        pointRadius: 4,
        pointHoverRadius: 6
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: {
          backgroundColor: isDark ? "#1e293b" : "#ffffff",
          titleColor: isDark ? "#f8fafc" : "#0f172a",
          bodyColor: isDark ? "#94a3b8" : "#475569",
          borderColor: isDark ? "#334155" : "#e2e8f0",
          borderWidth: 1,
          padding: 10,
          displayColors: false,
          callbacks: {
            label: function(context) {
              return ` ${metric.title}: ${context.parsed.y}`;
            }
          }
        }
      },
      scales: {
        x: {
          grid: { color: gridColor },
          ticks: { color: textColor, font: { family: "JetBrains Mono", size: 11 } }
        },
        y: {
          grid: { color: gridColor },
          ticks: { color: textColor, font: { family: "JetBrains Mono", size: 11 } }
        }
      }
    }
  });

  updateSandboxKPI(metric);
}

/**
 * Creates subtle gradient under Chart.js lines
 */
function createGradient(ctx, hexColor) {
  const gradient = ctx.createLinearGradient(0, 0, 0, 260);
  gradient.addColorStop(0, hexColor + "33"); // 20% opacity
  gradient.addColorStop(1, hexColor + "00"); // 0% opacity
  return gradient;
}

/**
 * Update sandbox KPI badge display
 */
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

/**
 * Setup Sandbox Metric Tab switching
 */
function setupSandboxTabs() {
  const tabs = document.querySelectorAll(".sandbox-tab");
  tabs.forEach(tab => {
    tab.addEventListener("click", () => {
      tabs.forEach(t => t.classList.remove("active"));
      tab.classList.add("active");

      currentMetricKey = tab.getAttribute("data-metric");
      const metric = portfolioData.interactiveSandbox.datasets[currentMetricKey];

      if (sandboxChart && metric) {
        const isDark = document.documentElement.getAttribute("data-theme") === "dark";
        const ctx = sandboxChart.ctx;

        sandboxChart.data.labels = metric.labels;
        sandboxChart.data.datasets[0].label = metric.title;
        sandboxChart.data.datasets[0].data = metric.values;
        sandboxChart.data.datasets[0].borderColor = metric.accentColor;
        sandboxChart.data.datasets[0].backgroundColor = createGradient(ctx, metric.accentColor);
        sandboxChart.data.datasets[0].pointBackgroundColor = metric.accentColor;
        sandboxChart.update();

        updateSandboxKPI(metric);
      }
    });
  });
}

/**
 * Project category filter buttons
 */
function setupFilterButtons() {
  const filterBtns = document.querySelectorAll(".filter-btn");
  filterBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      filterBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      const filter = btn.getAttribute("data-filter");
      renderProjects(filter);
    });
  });
}

/**
 * Open Case Study Detailed Modal
 */
function openCaseStudyModal(projectId) {
  const project = portfolioData.projects.find(p => p.id === projectId);
  if (!project) return;

  const modal = document.getElementById("case-study-modal");
  const modalBadge = document.getElementById("modal-badge");
  const modalTitle = document.getElementById("modal-title");
  const modalBody = document.getElementById("modal-body");

  modalBadge.textContent = project.badge || project.category.toUpperCase();
  modalTitle.textContent = project.title;

  const cs = project.caseStudy || {};

  modalBody.innerHTML = `
    <div>
      <div class="modal-section-title">// 01. Business Problem & Objective</div>
      <p style="color: var(--text-secondary); line-height: 1.6;">${cs.problem || project.summary}</p>
    </div>

    <div>
      <div class="modal-section-title">// 02. Dataset & Scope</div>
      <p style="color: var(--text-secondary); line-height: 1.6;">${cs.dataset || "Multi-source tabular datasets cleaned and staged."}</p>
    </div>

    ${cs.methodology ? `
      <div>
        <div class="modal-section-title">// 03. Analytical Methodology</div>
        <ul class="modal-list">
          ${cs.methodology.map(m => `<li>${m}</li>`).join("")}
        </ul>
      </div>
    ` : ""}

    ${cs.sqlSnippet ? `
      <div>
        <div class="modal-section-title">// 04. SQL Pipeline / Transformation Logic</div>
        <pre class="code-block"><code>${escapeHtml(cs.sqlSnippet)}</code></pre>
      </div>
    ` : ""}

    ${cs.keyFindings ? `
      <div>
        <div class="modal-section-title">// 05. Key Business Findings & Recommendations</div>
        <ul class="modal-list">
          ${cs.keyFindings.map(f => `<li><strong>•</strong> ${f}</li>`).join("")}
        </ul>
      </div>
    ` : ""}

    <div style="display: flex; gap: 1rem; padding-top: 1rem; border-top: 1px solid var(--border-color);">
      ${project.links.github ? `
        <a href="${project.links.github}" target="_blank" rel="noopener" class="btn btn-primary" style="font-size: 0.85rem;">
          <i data-lucide="github" style="width: 15px; height: 15px;"></i> View Full Repository
        </a>` : ""}
      ${project.links.demo && project.links.demo !== "#" ? `
        <a href="${project.links.demo}" target="_blank" rel="noopener" class="btn btn-outline" style="font-size: 0.85rem;">
          <i data-lucide="external-link" style="width: 15px; height: 15px;"></i> Open Live Dashboard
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

  if (closeBtn) {
    closeBtn.addEventListener("click", closeCaseStudyModal);
  }

  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeCaseStudyModal();
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeCaseStudyModal();
  });
}

/**
 * Setup Theme Toggle (Light / Dark)
 */
function setupThemeToggle() {
  const toggleBtn = document.getElementById("theme-toggle");
  if (!toggleBtn) return;

  toggleBtn.addEventListener("click", () => {
    const active = document.documentElement.getAttribute("data-theme");
    const nextTheme = active === "dark" ? "light" : "dark";

    document.documentElement.setAttribute("data-theme", nextTheme);
    localStorage.setItem("portfolio-theme", nextTheme);
    updateThemeIcon(nextTheme);

    // Re-render chart colors to match new theme
    if (sandboxChart) {
      const isDark = nextTheme === "dark";
      const gridColor = isDark ? "rgba(255, 255, 255, 0.06)" : "rgba(0, 0, 0, 0.06)";
      const textColor = isDark ? "#94a3b8" : "#64748b";

      sandboxChart.options.scales.x.grid.color = gridColor;
      sandboxChart.options.scales.x.ticks.color = textColor;
      sandboxChart.options.scales.y.grid.color = gridColor;
      sandboxChart.options.scales.y.ticks.color = textColor;
      sandboxChart.data.datasets[0].pointBorderColor = isDark ? "#0f172a" : "#ffffff";
      sandboxChart.update();
    }
  });
}

function updateThemeIcon(theme) {
  const icon = document.getElementById("theme-icon");
  if (!icon) return;
  if (theme === "dark") {
    icon.setAttribute("data-lucide", "sun");
  } else {
    icon.setAttribute("data-lucide", "moon");
  }
  if (window.lucide) lucide.createIcons();
}

/**
 * 1-Click Copy Email to Clipboard
 */
function setupEmailCopy() {
  const copyBox = document.getElementById("email-copy-box");
  const emailTextEl = document.getElementById("contact-email-text");
  if (!copyBox || !emailTextEl) return;

  copyBox.addEventListener("click", () => {
    const email = emailTextEl.textContent.trim();
    navigator.clipboard.writeText(email).then(() => {
      showToast("Email copied to clipboard!");
    }).catch(() => {
      // Fallback
      showToast("Email: " + email);
    });
  });
}

/**
 * Contact Form Mock Submission
 */
function setupContactForm() {
  const form = document.getElementById("contact-form");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("contact-name").value;
    showToast(`Thank you ${name}! Message logged.`);
    form.reset();
  });
}

/**
 * Toast Notification Trigger
 */
function showToast(message) {
  const toast = document.getElementById("toast");
  const msgEl = document.getElementById("toast-message");
  if (!toast || !msgEl) return;

  msgEl.textContent = message;
  toast.classList.add("show");

  setTimeout(() => {
    toast.classList.remove("show");
  }, 3200);
}

/**
 * Mobile Navigation Toggle
 */
function setupMobileNav() {
  const menuBtn = document.getElementById("mobile-menu-btn");
  const navLinks = document.getElementById("nav-links");
  if (!menuBtn || !navLinks) return;

  menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("active");
  });

  // Close when clicking a link
  navLinks.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("active");
    });
  });
}

/**
 * Utility: HTML Escaper for SQL Code Previews
 */
function escapeHtml(string) {
  return String(string)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}
