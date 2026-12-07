import { projects, getProject } from "./project-data.js?v=3-shell";
import { messages } from "./i18n.js?v=3-shell";

/* ===== BASE PATH =====
   Derived from this module's own URL, so one build works at the domain root
   (http://localhost:8000/), under a GitHub Pages project subpath
   (/Sunatillo-dev_ai/) and under a custom domain — without editing a constant. */
const SITE_BASE = new URL("../", import.meta.url).pathname;
const isExternalUrl = (value) => /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i.test(String(value));
const siteUrl = (value = "") => {
  if (isExternalUrl(value)) return String(value);
  return `${SITE_BASE}${String(value).replace(/^\.?\//, "")}`;
};

const root = document.querySelector("#app");
const pad = (value) => String(value).padStart(2, "0");
const languages = ["uz", "ru", "en"];
const defaultLanguage = "en";
let language = localStorage.getItem("portfolio-language") || defaultLanguage;
if (!messages[language]) language = defaultLanguage;
const t = (key) => key.split(".").reduce((o, k) => (o && o[k] !== undefined ? o[k] : undefined), messages[language]);
const localizedProject = (project) => {
  const [category, role, summary, product, challenge, impact] = t("project")[project.slug];
  return {
    ...project,
    category,
    role,
    summary,
    product,
    challenge,
    impact,
    status: t("statuses")[project.status],
    team: project.team === "Individual project" ? t("individualProject") : t("repoUnverified")
  };
};
const languageSwitcher = () => `<div class="language-switch" aria-label="${t("language")}">${languages.map((code) => `<button type="button" data-language="${code}" aria-pressed="${language === code}" lang="${code}">${code.toUpperCase()}</button>`).join("")}</div>`;

/* ===== PERSONAL DATA (real, from the repository) ===== */
const profile = {
  name: "Sunatillo Maarabzhanov",
  firstName: "Sunatillo",
  title: "Python Backend Developer",
  location: "Uzgen, Osh Region, Kyrgyzstan",
  summary: "Python Backend Developer focused on building backend systems, REST APIs, business applications, automation solutions, and database-driven applications.",
  about: [
    "I'm a Python Backend Developer from Kyrgyzstan who enjoys solving practical problems through software development.",
    "My main focus is backend development with Python, Django, Django REST Framework, and relational databases. I have also worked with FastAPI, Telegram bot development, Redis, Celery, and Docker across personal and practice projects.",
    "I learn by building applications, exploring unfamiliar technologies, debugging issues, and improving existing implementations.",
    "My current goal is to join a development team, contribute to real products, strengthen my engineering skills, and grow through practical experience."
  ],
  skills: ["Python","SQL","JavaScript","HTML & CSS","Bash","Django","Django REST Framework","FastAPI","REST API Design","Authentication & Authorization","Aiogram 3","PostgreSQL","MySQL","SQLite","Redis","SQLAlchemy","Alembic","Git & GitHub","Docker","Linux","Nginx","Celery","AI-assisted Development"],
  experience: [
    { period: "Ongoing", role: "Independent Backend Developer", company: "Project-based", detail: "Designing and developing personal software projects to practise backend engineering and solve practical use cases." }
  ],
  education: [
    { title: "Backend Development Training", detail: "8 months · Practical backend development focused on Python and web application development." },
    { title: "Independent Technical Learning", detail: "Continuously developing skills through personal projects, documentation, debugging, and hands-on experimentation." }
  ],
  languages: [
    { name: "Uzbek", level: "Fluent" },
    { name: "German", level: "A-1" },
    { name: "English", level: "B2" },
    { name: "Russian", level: "A2–B1" },
    { name: "Kyrgyz", level: "Basic" }
  ],
  github: "https://github.com/Sunatillo2024",
  telegram: "https://t.me/Drf_2026",
  email: "sunatlohgafur1214@gmail.com",
  instagram: "https://www.instagram.com/m.tillo__",
  phone: "+996 995 22 14 21"
};
/* ===== SKILL CATEGORIES (real stack from project-data) ===== */
const skillsCategories = [
  { key: "backend", items: ["Python", "Django", "Django REST Framework", "FastAPI", "Aiogram 3"] },
  { key: "database", items: ["PostgreSQL", "SQLAlchemy", "Alembic", "Redis"] },
  { key: "infrastructure", items: ["Docker", "Linux", "Nginx", "Celery"] },
  { key: "tools", items: ["Git", "GitHub", "REST APIs"] }
];

/* ===== SERVICES (from translations, resolved at render for language support) ===== */

/* ===== VISUAL PREVIEWS (kept for project case studies) ===== */
function projectVisual(project, large = false) {
  const largeClass = large ? " project-image-large" : "";
  if (project.cover) {
    return `<div class="project-image project-image-${project.coverFit || "cover"}${largeClass}"><img src="${siteUrl(project.cover)}" alt="${project.name} ${t("productInterface")}" loading="lazy"></div>`;
  }
  if (project.visual === "social") {
    return `<div class="project-image product-preview social-preview${largeClass}"><div class="chat-bubble left">Hey 👋</div><div class="chat-bubble right">Match! 💙</div><div class="chat-orb">RY</div></div>`;
  }
  if (project.visual === "realtime") {
    return `<div class="project-image product-preview realtime-preview${largeClass}"><div class="call-ring"></div><div class="call-card"><span>● LIVE</span><strong>WebRTC Call</strong><p>Signaling · JWT · Presence</p></div></div>`;
  }
  if (project.visual === "finance") {
    return `<div class="project-image product-preview finance-preview${largeClass}"><div class="wallet-card"><span>BALANCE</span><strong>$ 4,821.50</strong><small>•••• 4821</small></div><div class="tx-row">+ $120.00</div><div class="tx-row out">− $45.90</div></div>`;
  }
  if (project.visual === "documents") {
    return `<div class="project-image product-preview docs-preview${largeClass}"><div class="doc-page"><span>{{NAME}}</span><span>{{DATE}}</span><span>{{AMOUNT}}</span></div><div class="doc-check">✓</div></div>`;
  }
  if (project.visual === "healthcare") {
    return `<div class="project-image product-preview health-preview${largeClass}"><div class="pulse-icon">＋</div><div class="health-card"><strong>Dr. Profile</strong><span>Cardiology · Verified</span></div></div>`;
  }
  if (project.visual === "fitness") {
    return `<div class="project-image product-preview fitness-preview${largeClass}"><div class="rep-count">12</div><div class="rep-label">REPS · TIMER 00:38</div><div class="rep-bar"></div></div>`;
  }
  if (project.visual === "food") {
    return `<div class="project-image product-preview food-preview${largeClass}"><div class="order-card"><strong>Order #248</strong><span>2 items · $14.50</span></div><div class="order-status">Preparing…</div></div>`;
  }
  if (project.visual === "publishing") {
    return `<div class="project-image product-preview pub-preview${largeClass}"><div class="article-line lg"></div><div class="article-line"></div><div class="article-line short"></div><div class="premium-badge">★ PREMIUM</div></div>`;
  }
  if (project.visual === "media") {
    return `<div class="project-image product-preview media-preview${largeClass}"><div class="poster"></div><div class="poster"></div><div class="poster"></div><div class="poster"></div></div>`;
  }
  if (project.visual === "retail") {
    return `<div class="project-image product-preview retail-preview${largeClass}"><div class="pos-card"><span>POS · STORE 1</span><strong>$ 86.40</strong><i>Checkout →</i></div><div class="barcode"></div></div>`;
  }
  return `<div class="project-image product-preview default-preview${largeClass}"><div class="default-orb">${project.mark}</div></div>`;
}

function detailGrid(items, numbered = false) {
  return `<div class="detail-grid ${numbered ? "detail-grid-numbered" : ""}">${items.map((item, index) => `<article>${numbered ? `<span>${pad(index + 1)}</span>` : ""}<h3>${item.title}</h3><p>${item.detail}</p></article>`).join("")}</div>`;
}

/* ===== ICONS (inline SVG, no external dependency) ===== */
const icon = (name) => {
  const icons = {
    code: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>`,
    database: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><ellipse cx="12" cy="5" rx="9" ry="3"></ellipse><path d="M21 12a9 9 0 0 1-9 9m9-9a9 9 0 0 0-9-9"></path></svg>`,
    server: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="2" width="20" height="8" rx="2" ry="2"></rect><rect x="2" y="14" width="20" height="8" rx="2" ry="2"></rect><line x1="6" x2="6.01" y1="6" y2="6"></line><line x1="6" x2="6.01" y1="18" y2="18"></line></svg>`,
    tool: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 1.4l1.6 1.6a1 1 0 0 0 1.4 1.4l1.6 1.6a1 1 0 0 0 1.4 1.4"></path></svg>`,
    send: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="22" x2="13" y1="2" y2="2"></line><polyline points="22 2 15 22 11 22"></polyline><polyline points="2 2 15 22 11 22"></polyline></svg>`,
    user: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>`,
    mail: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>`,
    location: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0"></path><circle cx="12" cy="10" r="3"></circle></svg>`,
    github: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-4.77 0 0 .84-4.31-2.11-8.39-2.83-3.96-8.31-5.62-8.31-5.62-1.73-.49-3.5-.17-3.5 1.06 0 1.06.72 2 1.48 2.47 2.24.21 4.42-.04 5.76-.72a2 2 0 0 1 1.35-.9c.74-.27 1.26.08 1.26.79 0 .91-.93 1.19-1.14 1.92-1.74 5.9 6.49 7.25 6.49 7.25 1.46 1.06 2.84 2.29 2.84 2.29a1.12 1.12 0 0 1-.66 1.55z"></path></svg>`,
  };
  return icons[name] || "";
};

const skillIcon = (skill) => {
  const s = skill.toLowerCase();
  if (s.includes("python") || s.includes("django") || s.includes("fastapi") || s.includes("rest")) return icon("code");
  if (s.includes("postgres") || s.includes("sql") || s.includes("redis") || s.includes("alembic")) return icon("database");
  if (s.includes("docker") || s.includes("linux") || s.includes("nginx") || s.includes("celery")) return icon("server");
  return icon("tool");
};

/* ===== HOME PAGE ===== */
function homePage() {
  document.title = `${profile.name} — ${profile.title}`;
  const n = t("heroNew");
  const servicesList = t("servicesNew").items;
  const localizedProjects = projects.map(localizedProject);

  const heroSocials = [
    { label: n.github, url: profile.github, icon: "github" },
    { label: n.email, url: `mailto:${profile.email}`, icon: "mail" },
    { label: n.telegram, url: profile.telegram, icon: "send" },
    { label: n.instagram, url: profile.instagram, icon: "send" }
  ].filter((item) => item.url);

  return `<main>
    <a href="#top" class="skip-link">Skip to content</a>
    <!-- NAVIGATION -->
    <nav class="nav" aria-label="${t("primaryNavigation")}">
      <div class="nav-shell">
        <a class="brand" href="#top" aria-label="${t("home")}">SUNATILLO</a>
        <button class="nav-toggle" aria-expanded="false" aria-controls="nav-menu" aria-label="${t("primaryNavigation")}">
          <span class="nav-toggle-bar"></span><span class="nav-toggle-bar"></span><span class="nav-toggle-bar"></span>
        </button>
        <div class="nav-links" id="nav-menu">
          <a href="#top">${t("navNew.home")}</a>
          <a href="#services">${t("navNew.services")}</a>
          <a href="#about">${t("navNew.about")}</a>
          <a href="#skills">${t("navNew.skills")}</a>
          <a href="#portfolio">${t("navNew.portfolio")}</a>
          <a href="#contact">${t("navNew.contact")}</a>
          ${languageSwitcher()}
          <a href="#contact" class="button button-primary nav-cta">${t("navNew.hireMe")}</a>
        </div>
      </div>
    </nav>

    <!-- HERO -->
    <section class="hero section-shell" id="top" aria-labelledby="hero-heading">
      <div class="hero-grid">
        <div class="hero-copy">
          <p class="eyebrow" id="hero-heading">${n.hello}</p>
          <h1 class="hero-name">${profile.name}</h1>
          <p class="hero-title">${profile.title}</p>
          <span class="ai-badge"><span class="text-gradient">AI-Powered</span> Backend</span>
          <p class="hero-lead">${n.description}</p>
          <div class="hero-meta">
            <span class="meta-dot"></span>
            <span>${n.based}</span>
          </div>
          <div class="hero-actions">
            <a href="#contact" class="button button-primary">${n.hireMe}</a>
            <a href="${profile.github}" target="_blank" rel="noreferrer" class="button button-quiet">${n.github}</a>
          </div>
          <div class="hero-social">
            ${heroSocials.map((item) => `<a href="${item.url}" target="_blank" rel="noreferrer" class="social-link" aria-label="${item.label}">${icon(item.icon)}<span class="visually-hidden">${item.label}</span></a>`).join("")}
          </div>
        </div>
        <div class="hero-visual" aria-label="${t("portrait")}">
          <div class="portrait-glow"></div>
          <img class="portrait" src="${siteUrl("assets/images/a_clean_cutout_portrait_style_image_on_a_transpa.png")}" alt="${profile.name}" loading="eager" width="1149" height="1368">
        </div>
      </div>
    </section>

    <!-- ABOUT -->
    <section class="about section-shell" id="about" aria-labelledby="about-heading">
      <div class="about-grid">
        <div class="about-copy">
          <p class="section-kicker">${t("aboutNew.title")}</p>
          <h2 id="about-heading">${profile.title}</h2>
          ${t("aboutNew").p1 ? `<p class="about-lead">${t("aboutNew.p1")}</p>` : ""}
          <p>${t("aboutNew.p2")}</p>
          <p>${t("aboutNew.p3")}</p>
          <div class="about-meta">
            <div><strong>Location</strong><span>${profile.location}</span></div>
            <div><strong>Available for</strong><span>${t("heroNew.hireMe")}</span></div>
          </div>
        </div>
        <div class="about-highlight">
          <p><strong>${profile.title}</strong> focused on backend architecture, API development, database design, business applications, automation, and third-party integrations.</p>
        </div>
      </div>
    </section>

    <!-- SKILLS -->
    <section class="skills section-shell" id="skills" aria-labelledby="skills-heading">
      <div class="section-heading">
        <div>
          <p class="section-kicker">${t("skillsNew.title")}</p>
          <h2 id="skills-heading">My stack</h2>
          <p>The technologies I use to build backend systems and APIs.</p>
        </div>
      </div>
      <div class="skills-grid">
        ${skillsCategories.map((cat) => `<article class="skill-category">
          <div class="skill-category-head">${skillIcon(cat.key)}<span>${t(`skillsNew.${cat.key}`)}</span></div>
          <ul class="skill-list">${cat.items.map((item) => `<li><span class="skill-chip">${item}</span></li>`).join("")}</ul>
        </article>`).join("")}
      </div>
    </section>

    <!-- SERVICES -->
    <section class="services section-shell" id="services" aria-labelledby="services-heading">
      <div class="section-heading">
        <div>
          <p class="section-kicker">${t("servicesNew.title")}</p>
          <h2 id="services-heading">${t("servicesNew.title")}</h2>
          <p>${t("servicesNew.intro")}</p>
        </div>
      </div>
      <div class="services-grid">
        ${servicesList.map((service, index) => `<article class="service-card">
          <div class="service-icon">${icon("code")}</div>
          <h3>${service.title}</h3>
          <p>${service.detail}</p>
        </article>`).join("")}
      </div>
    </section>

    <!-- PORTFOLIO -->
    <section class="portfolio section-shell" id="portfolio" aria-labelledby="portfolio-heading">
      <div class="section-heading">
        <div>
          <p class="section-kicker">${t("portfolioNew.title")}</p>
          <h2 id="portfolio-heading">Selected work</h2>
          <p>Real backend projects with documented architecture, code, and results.</p>
        </div>
      </div>
      <div class="project-grid">
        ${localizedProjects.map((project, index) => `<a class="project-card" href="${siteUrl(`projects/${project.slug}/`)}" aria-label="${t("portfolioNew.view")}: ${project.name}">
          ${projectVisual(project)}
          <div class="project-body">
            <div class="project-head">
              <span class="project-number">${pad(index + 1)}</span>
              <span class="project-status">${project.status}</span>
            </div>
            <h3>${project.name}</h3>
            <p class="project-summary">${project.summary}</p>
            <div class="project-tech">${project.tech.slice(0, 4).map((item) => `<em>${item}</em>`).join("")}</div>
            <div class="project-footer">
              <span class="project-label">${t("portfolioNew.view")}</span>
              <span>↗</span>
            </div>
          </div>
        </a>`).join("")}
      </div>
    </section>

    <!-- CONTACT -->
    <section class="contact section-shell" id="contact" aria-labelledby="contact-heading">
      <div class="contact-grid">
        <div class="contact-copy">
          <p class="section-kicker">${t("contactNew.title")}</p>
          <h2 id="contact-heading">${t("contactNew.title")}</h2>
          <p>${t("contactNew.description")}</p>
          <div class="contact-actions">
            <a href="mailto:${profile.email}" class="button button-primary">${t("contactNew.writeMe")}</a>
            <a href="${profile.github}" target="_blank" rel="noreferrer" class="button button-quiet">${t("contactNew.github")}</a>
          </div>
        </div>
        <div class="contact-info">
          <article class="contact-item">
            <div class="contact-item-icon">${icon("mail")}</div>
            <div>
              <strong>${t("contactNew.email")}</strong>
              <a href="mailto:${profile.email}">${profile.email}</a>
            </div>
          </article>
          <article class="contact-item">
            <div class="contact-item-icon">${icon("github")}</div>
            <div>
              <strong>${t("contactNew.github")}</strong>
              <a href="${profile.github}" target="_blank" rel="noreferrer">${profile.github}</a>
            </div>
          </article>
          <article class="contact-item">
            <div class="contact-item-icon">${icon("location")}</div>
            <div>
              <strong>${t("contactNew.location")}</strong>
              <span>${profile.location}</span>
            </div>
          </article>
        </div>
      </div>
    </section>

    <!-- FOOTER -->
    <footer class="section-shell" aria-label="Content info">
      <div class="footer-inner">
        <div class="footer-brand">
          <strong>${t("footerNew.title")}</strong>
          <p>${t("footerNew.role")}</p>
        </div>
        <div class="footer-meta">
          <a href="${profile.github}" target="_blank" rel="noreferrer">${icon("github")}<span class="visually-hidden">GitHub</span></a>
          ${languageSwitcher()}
        </div>
        <span class="footer-copy">© <span id="year"></span> ${profile.name}. All rights reserved.</span>
      </div>
    </footer>
  </main>`;
}

/* ===== PROJECT PAGE (case study) ===== */
function projectPage(project) {
  const index = projects.findIndex((item) => item.slug === project.slug);
  const next = projects[(index + 1) % projects.length];
  const localized = localizedProject(project);
  document.title = `${project.name} — ${profile.name}`;
  return `<main class="case-page">
    <nav class="nav case-nav" aria-label="${t("caseStudy")}">
      <div class="nav-shell">
        <a class="brand" href="${siteUrl()}">SUNATILLO</a>
        <div class="case-nav-actions"><a class="back-link" href="${siteUrl("#portfolio")}">← ${t("allProjects")}</a>${languageSwitcher()}</div>
      </div>
    </nav>
    <header class="case-hero section-shell">
      <div class="case-hero-main">
        <p class="eyebrow">${t("caseStudy")} · ${pad(index + 1)}</p>
        <h1>${project.name}</h1>
        <p>${localized.summary}</p>
        <div class="case-actions">
          ${project.live ? `<a class="button button-primary" href="${project.live}" target="_blank" rel="noreferrer">${t("visitProduct")} ↗</a>` : ""}
          ${project.repository ? `<a class="button button-quiet" href="${project.repository}" target="_blank" rel="noreferrer">${t("sourceCode")} ↗</a>` : ""}
        </div>
      </div>
      <div class="case-identity" aria-hidden="true"><span>${project.mark}</span></div>
    </header>
    <section class="case-facts"><div class="section-shell">
      <div><span>${t("domain")}</span><strong>${localized.category}</strong></div>
      <div><span>${t("myRole")}</span><strong>${localized.role}</strong></div>
      <div><span>${t("team")}</span><strong>${localized.team}</strong></div>
      <div><span>${t("status")}</span><strong>${localized.status}</strong></div>
    </div></section>
    <section class="section-shell case-overview">
      <div class="case-overview-copy"><p class="section-kicker">${t("product")}</p><h2>${localized.product}</h2><p><strong>${t("challenge")}:</strong> ${localized.challenge}</p></div>
      ${projectVisual(project, true)}
    </section>
    ${project.metrics?.length ? `<section class="case-metrics section-shell" aria-label="${t("metrics")}">${project.metrics.map((metric) => `<article><strong>${metric.value}</strong><span>${t("metricsLabels")[metric.label] || metric.label}</span></article>`).join("")}</section>` : ""}
    <section class="section-shell case-story case-story-bordered"><div class="case-label"><span>01</span><p>${t("productMap")}</p></div><div class="case-content"><p class="case-overline">${t("connectPieces")}</p><h2>${t("operatingSystem")}</h2>${detailGrid(project.ecosystem)}</div></section>
    <section class="case-dark-panel"><div class="section-shell case-story"><div class="case-label"><span>02</span><p>${t("backendArchitecture")}</p></div><div class="case-content"><p class="case-overline">${t("systemLayers")}</p><h2>${t("technicalShape")}</h2><div class="architecture-flow">${project.architecture.map((item, itemIndex) => `<article><span>${pad(itemIndex + 1)}</span><div><h3>${item.title}</h3><p>${item.detail}</p></div></article>`).join("")}</div></div></div></section>
    <section class="section-shell case-story"><div class="case-label"><span>03</span><p>${t("coreWorkflow")}</p></div><div class="case-content"><p class="case-overline">${t("inputOutcome")}</p><h2>${t("userAction")}</h2>${detailGrid(project.workflow, true)}</div></section>
    <section class="section-shell case-story case-story-bordered"><div class="case-label"><span>04</span><p>${t("contribution")}</p></div><div class="case-content"><p class="case-overline">${t("directOwnership")}</p><h2>${t("responsibleFor")}</h2><div class="contribution-list">${project.contribution.map((item, itemIndex) => `<div><span>${pad(itemIndex + 1)}</span><p>${item}</p></div>`).join("")}</div><p class="team-note"><strong>${t("teamContext")}:</strong> ${localized.team}.</p></div></section>
    <section class="section-shell case-capabilities"><div class="case-story"><div class="case-label"><span>05</span><p>${t("capabilities")}</p></div><div class="case-content"><p class="case-overline">${t("systemDoes")}</p><h2>${t("productLogic")}</h2><div class="capability-grid">${project.features.map((item) => `<article><span>✓</span><h3>${item}</h3></article>`).join("")}</div></div></div></section>
    <section class="section-shell case-story"><div class="case-label"><span>06</span><p>${t("decisions")}</p></div><div class="case-content"><p class="case-overline">${t("whyBuilt")}</p><h2>${t("tradeoffs")}</h2>${detailGrid(project.engineering)}</div></section>
    ${project.images?.length ? `<section class="case-gallery-wrap"><div class="section-shell case-gallery-section"><div class="case-label"><span>07</span><p>${t("evidence")}</p></div><div><p class="case-overline">${t("safelyPresented")}</p><h2 class="gallery-heading">${t("context")}</h2><div class="case-gallery">${project.images.map((image) => `<figure><img src="${siteUrl(image.src)}" alt="${image.alt}" loading="lazy"><figcaption>${image.caption}</figcaption></figure>`).join("")}</div></div></div></section>` : ""}
    <section class="section-shell case-outcome"><div><p class="section-kicker">${t("impact")}</p><h2>${localized.impact}</h2></div><div class="case-tech"><div class="stack-list"><span>${t("technology")}</span>${project.tech.map((item) => `<em>${item}</em>`).join("")}</div><div class="stack-list"><span>${t("integrations")}</span>${project.integrations.map((item) => `<em>${item}</em>`).join("")}</div></div></section>
    <a class="next-case" href="${siteUrl(`projects/${next.slug}/`)}"><div class="section-shell"><p>${t("nextCase")}</p><h2>${next.name}</h2><span>↗</span></div></a>
    <footer class="case-footer"><div class="footer-bottom section-shell"><span>© <span id="year"></span> ${profile.name}</span><a href="${siteUrl()}">${t("returnHome")} ↑</a></div></footer>
  </main>`;
}

/* ===== ROUTER ===== */
function stripSiteBase(path) {
  let result = String(path).split("#")[0].split("?")[0];
  if (SITE_BASE !== "/" && result.startsWith(SITE_BASE)) result = "/" + result.slice(SITE_BASE.length);
  const marker = result.indexOf("/projects/");
  if (marker > -1) result = result.slice(marker);
  return result;
}

const requestedPath = stripSiteBase(new URLSearchParams(location.search).get("path") || location.pathname);
const match = requestedPath.match(/^\/projects\/([^/]+)/);
const project = match ? getProject(decodeURIComponent(match[1])) : null;

/* ===== SCROLL REVEAL ===== */
const io = new IntersectionObserver((entries) => {
  entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("revealed"); io.unobserve(e.target); } });
}, { threshold: 0.12, rootMargin: "0px 0px -60px 0px" });

function initReveal() {
  document.querySelectorAll(".project-card, .service-card, .skill-category, .about-grid > *, .section-heading, .contact-item, .contact-actions > *, .case-hero-main, .case-identity, .case-overview > *, .case-story, .case-metrics article, .capability-grid article, .case-outcome > *, .footer-inner > *").forEach((el, i) => {
    el.classList.add("reveal");
    el.style.transitionDelay = `${Math.min(i * 40, 500)}ms`;
    io.observe(el);
  });
}

/* ===== ACTIVE NAVIGATION ===== */
const sectionIds = ["top", "about", "skills", "services", "portfolio", "contact"];
function updateActiveNav() {
  let current = sectionIds[0];
  for (const id of sectionIds) {
    const el = document.getElementById(id);
    if (el && el.getBoundingClientRect().top <= 120) current = id;
  }
  document.querySelectorAll(".nav-links a").forEach((a) => {
    const hash = a.getAttribute("href");
    const isActive = hash === `#${current}` || (current === "top" && hash === "#top");
    a.classList.toggle("active", isActive);
  });
}

/* ===== MOBILE MENU ===== */
function initMobileMenu() {
  const toggle = document.querySelector(".nav-toggle");
  const menu = document.getElementById("nav-menu");
  if (!toggle || !menu) return;
  toggle.addEventListener("click", () => {
    const expanded = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", String(!expanded));
    menu.classList.toggle("nav-open");
  });
  // Close menu on link click
  menu.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => {
      toggle.setAttribute("aria-expanded", "false");
      menu.classList.remove("nav-open");
    });
  });
}

function scrollToHash() {
  if (!location.hash || location.hash.length < 2) return;
  let id = location.hash.slice(1);
  try { id = decodeURIComponent(id); } catch (error) { /* keep the raw value */ }
  document.getElementById(id)?.scrollIntoView();
}

function render() {
  document.documentElement.lang = language;
  document.querySelector('meta[name="description"]')?.setAttribute("content", t("metaDescription"));
  root.innerHTML = project ? projectPage(project) : homePage();
  if (!project) {
    document.querySelectorAll("[data-language]").forEach((button) => {
      button.addEventListener("click", () => {
        language = button.dataset.language;
        localStorage.setItem("portfolio-language", language);
        render();
      });
    });
    initReveal();
    initMobileMenu();
    updateActiveNav();
    window.addEventListener("scroll", updateActiveNav, { passive: true });
  }
  scrollToHash();
  // Dynamic year
  document.querySelectorAll("#year").forEach((el) => { el.textContent = new Date().getFullYear(); });
}

render();
