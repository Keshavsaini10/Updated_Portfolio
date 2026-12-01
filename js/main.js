/**
 * Keshav Saini - Modern Premium Developer Portfolio
 * Main Interactive Logic & Features
 */

document.addEventListener("DOMContentLoaded", () => {
  // Ensure PORTFOLIO_DATA is available
  const data = window.PORTFOLIO_DATA || {};

  // Initialize all subsystems
  initCursorGlow();
  initScrollProgress();
  initNavbar();
  initHeroTilt();
  initStats();
  initSkills();
  initTimeline();
  initProjects();
  initServices();
  initCertifications();
  initResumeModal();
  initContactForm();
  initScrollAnimations();
});

/* --------------------------------------------------------------------------
   1. CURSOR SPOTLIGHT GLOW
   -------------------------------------------------------------------------- */
function initCursorGlow() {
  const glow = document.querySelector(".cursor-glow");
  if (!glow || window.innerWidth < 768) return;

  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 2;
  let currentX = mouseX;
  let currentY = mouseY;

  window.addEventListener("mousemove", (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  });

  function update() {
    currentX += (mouseX - currentX) * 0.12;
    currentY += (mouseY - currentY) * 0.12;
    glow.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) translate(-50%, -50%)`;
    requestAnimationFrame(update);
  }
  requestAnimationFrame(update);
}

/* --------------------------------------------------------------------------
   2. SCROLL PROGRESS BAR & NAVBAR ELEVATION
   -------------------------------------------------------------------------- */
function initScrollProgress() {
  const progressBar = document.querySelector(".scroll-progress");
  const navContainer = document.querySelector(".nav-container");

  window.addEventListener("scroll", () => {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const progress = (scrollTop / docHeight) * 100;
    if (progressBar) progressBar.style.width = `${progress}%`;

    if (navContainer) {
      if (scrollTop > 50) {
        navContainer.classList.add("nav-scrolled");
      } else {
        navContainer.classList.remove("nav-scrolled");
      }
    }
  }, { passive: true });
}

/* --------------------------------------------------------------------------
   3. NAVBAR & MOBILE DRAWER NAVIGATION
   -------------------------------------------------------------------------- */
function initNavbar() {
  const mobileToggle = document.querySelector(".mobile-toggle");
  const mobileDrawer = document.querySelector(".mobile-drawer");
  const drawerOverlay = document.querySelector(".drawer-overlay");
  const drawerClose = document.querySelector(".drawer-close");
  const drawerLinks = document.querySelectorAll(".drawer-link");
  const navLinks = document.querySelectorAll(".nav-link");

  function openDrawer() {
    if (mobileDrawer) mobileDrawer.classList.add("open");
    if (drawerOverlay) drawerOverlay.classList.add("active");
    document.body.style.overflow = "hidden";
  }

  function closeDrawer() {
    if (mobileDrawer) mobileDrawer.classList.remove("open");
    if (drawerOverlay) drawerOverlay.classList.remove("active");
    document.body.style.overflow = "";
  }

  if (mobileToggle) mobileToggle.addEventListener("click", openDrawer);
  if (drawerClose) drawerClose.addEventListener("click", closeDrawer);
  if (drawerOverlay) drawerOverlay.addEventListener("click", closeDrawer);

  drawerLinks.forEach(link => {
    link.addEventListener("click", () => {
      closeDrawer();
    });
  });

  // Active section indicator on scroll
  const sections = document.querySelectorAll("section[id]");
  window.addEventListener("scroll", () => {
    const scrollY = window.pageYOffset + 140;
    sections.forEach(current => {
      const sectionHeight = current.offsetHeight;
      const sectionTop = current.offsetTop;
      const sectionId = current.getAttribute("id");

      if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
        navLinks.forEach(link => {
          link.classList.remove("active");
          if (link.getAttribute("href") === `#${sectionId}`) {
            link.classList.add("active");
          }
        });
      }
    });
  }, { passive: true });
}

/* --------------------------------------------------------------------------
   4. 3D HERO AVATAR TILT EFFECT
   -------------------------------------------------------------------------- */
function initHeroTilt() {
  const showcase = document.querySelector(".avatar-showcase");
  if (!showcase || window.innerWidth < 1024) return;

  const frame = showcase.querySelector(".avatar-image-frame");

  showcase.addEventListener("mousemove", (e) => {
    const rect = showcase.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;

    const tiltX = (y / (rect.height / 2)) * -14;
    const tiltY = (x / (rect.width / 2)) * 14;

    frame.style.transform = `perspective(1000px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) scale3d(1.05, 1.05, 1.05)`;
  });

  showcase.addEventListener("mouseleave", () => {
    frame.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
  });
}

/* --------------------------------------------------------------------------
   5. STATS COUNTER HYDRATION & ANIMATION
   -------------------------------------------------------------------------- */
function initStats() {
  const statsContainer = document.getElementById("bento-stats-container");
  if (!statsContainer || !window.PORTFOLIO_DATA?.stats) return;

  statsContainer.innerHTML = window.PORTFOLIO_DATA.stats.map(item => `
    <div class="stat-card glass-panel reveal-on-scroll">
      <div class="stat-icon">
        <i class="fa-solid fa-${item.icon === 'folder-code' ? 'laptop-code' : item.icon === 'award' ? 'trophy' : item.icon === 'calendar' ? 'clock' : 'layer-group'}"></i>
      </div>
      <div class="stat-number">${item.value}</div>
      <div class="stat-label">${item.label}</div>
    </div>
  `).join("");
}

/* --------------------------------------------------------------------------
   6. SKILLS & TECH STACK INTERACTIVITY
   -------------------------------------------------------------------------- */
function initSkills() {
  const skillsGrid = document.getElementById("skills-grid");
  const filterTabs = document.querySelectorAll(".skills-controls .tab-btn");
  const searchInput = document.getElementById("skills-search-input");
  if (!skillsGrid || !window.PORTFOLIO_DATA?.skills) return;

  const skills = window.PORTFOLIO_DATA.skills;
  let activeCategory = "all";
  let searchQuery = "";

  function renderSkills() {
    const filtered = skills.filter(skill => {
      const matchesCategory = activeCategory === "all" || skill.category === activeCategory;
      const matchesSearch = skill.name.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });

    if (filtered.length === 0) {
      skillsGrid.innerHTML = `
        <div style="grid-column: 1 / -1; text-align: center; padding: 40px; color: var(--text-muted);">
          <i class="fa-solid fa-magnifying-glass" style="font-size: 2rem; margin-bottom: 12px; display: block; color: var(--accent-orange);"></i>
          <p>No skills found matching "${searchQuery}".</p>
        </div>
      `;
      return;
    }

    skillsGrid.innerHTML = filtered.map(skill => {
      return `
        <div class="skill-card glass-panel reveal-on-scroll" data-category="${skill.category}">
          <div class="skill-icon-wrap">
            ${getSkillIconSvg(skill.icon)}
          </div>
          <div class="skill-info">
            <div class="skill-top">
              <span class="skill-name">${skill.name}</span>
              <span class="skill-level-pct">${skill.level}%</span>
            </div>
            <div class="skill-progress-bar">
              <div class="skill-progress-fill" style="width: ${skill.level}%"></div>
            </div>
          </div>
        </div>
      `;
    }).join("");
  }

  // Filter Tabs Handler
  filterTabs.forEach(tab => {
    tab.addEventListener("click", () => {
      filterTabs.forEach(t => t.classList.remove("active"));
      tab.classList.add("active");
      activeCategory = tab.getAttribute("data-category");
      renderSkills();
    });
  });

  // Search Input Handler
  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      searchQuery = e.target.value.trim();
      renderSkills();
    });
  }

  renderSkills();
}

// Return SVG icons for skills
function getSkillIconSvg(iconName) {
  const iconMap = {
    html5: '<svg viewBox="0 0 24 24" fill="#E34F26"><path d="M12 2L3 5.4v13.2L12 22l9-3.4V5.4L12 2zm6.7 5.1l-.8 9.5-5.9 2.2-5.9-2.2-.8-9.5H18.7z"/></svg>',
    css3: '<svg viewBox="0 0 24 24" fill="#1572B6"><path d="M12 2L3 5.4v13.2L12 22l9-3.4V5.4L12 2zm6.7 5.1l-.8 9.5-5.9 2.2-5.9-2.2-.8-9.5H18.7z"/></svg>',
    javascript: '<svg viewBox="0 0 24 24" fill="#F7DF1E"><rect width="24" height="24" rx="4" fill="#F7DF1E"/><path d="M7 17.5v-7h2v5.3c0 .8.4 1.2 1 1.2.5 0 .9-.3 1.1-.7l1.4.9c-.6 1.1-1.5 1.6-2.6 1.6-1.8 0-2.9-1.2-2.9-3.3zm8.3.1c-.8 0-1.6-.3-2.1-.9l1.2-1.2c.3.4.6.6 1 .6.5 0 .8-.2.8-.5 0-.4-.4-.5-1.1-.8-.9-.4-1.6-.9-1.6-1.9 0-1.2.9-2 2.2-2 .8 0 1.4.3 1.9.7l-1.1 1.2c-.3-.3-.5-.4-.8-.4-.4 0-.6.2-.6.4 0 .3.3.4 1 .7 1.1.4 1.7.9 1.7 2 0 1.2-.9 2.1-2.5 2.1z" fill="#000"/></svg>',
    react: '<svg viewBox="0 0 24 24" fill="#61DAFB"><circle cx="12" cy="12" r="2.2" fill="#61DAFB"/><path d="M12 6.5C7.5 6.5 4 8.9 4 12s3.5 5.5 8 5.5 8-2.4 8-5.5-3.5-5.5-8-5.5zm0 9.8c-3.8 0-6.8-1.9-6.8-4.3s3-4.3 6.8-4.3 6.8 1.9 6.8 4.3-3 4.3-6.8 4.3z" fill="none" stroke="#61DAFB" stroke-width="1.2"/><path d="M6.5 12C6.5 7.5 8.9 4 12 4s5.5 3.5 5.5 8-2.4 8-5.5 8-5.5-3.5-5.5-8z" fill="none" stroke="#61DAFB" stroke-width="1.2" transform="rotate(60 12 12)"/><path d="M6.5 12C6.5 7.5 8.9 4 12 4s5.5 3.5 5.5 8-2.4 8-5.5 8-5.5-3.5-5.5-8z" fill="none" stroke="#61DAFB" stroke-width="1.2" transform="rotate(120 12 12)"/></svg>',
    nextjs: '<svg viewBox="0 0 24 24" fill="#ffffff"><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2zm4.8 14.5l-4.5-6.5h-.8v6.5H10V7.5h1.8l4.7 6.8v-6.8h1.5v9h-1.2z"/></svg>',
    typescript: '<svg viewBox="0 0 24 24" fill="#3178C6"><rect width="24" height="24" rx="4" fill="#3178C6"/><path d="M6.5 10.5h4v1.8h-1.5v6.2H7.5v-6.2H6.5v-1.8zm6 4.8c.4.3.9.5 1.4.5.6 0 .9-.3.9-.6 0-.4-.4-.5-1.1-.8-.9-.4-1.6-.9-1.6-1.8 0-1.2.9-2 2.3-2 .8 0 1.5.3 2 .7l-.9 1.4c-.4-.3-.7-.4-1.1-.4-.4 0-.7.2-.7.4 0 .3.3.4.9.7 1 .4 1.7.9 1.7 1.9 0 1.3-1 2-2.5 2-.8 0-1.7-.3-2.3-.8l.9-1.5z" fill="#fff"/></svg>',
    tailwind: '<svg viewBox="0 0 24 24" fill="#38BDF8"><path d="M12 6c-3 0-4.8 1.5-5.4 4.5 1.2-1.5 2.7-2.1 4.2-1.5 1 0.4 1.8 1.2 2.6 2 1.3 1.3 2.8 2.8 6.6 2.8 3 0 4.8-1.5 5.4-4.5-1.2 1.5-2.7 2.1-4.2 1.5-1-0.4-1.8-1.2-2.6-2-1.3-1.3-2.8-2.8-6.6-2.8zM6.6 13.5c-3 0-4.8 1.5-5.4 4.5 1.2-1.5 2.7-2.1 4.2-1.5 1 0.4 1.8 1.2 2.6 2 1.3 1.3 2.8 2.8 6.6 2.8 3 0 4.8-1.5 5.4-4.5-1.2 1.5-2.7 2.1-4.2 1.5-1-0.4-1.8-1.2-2.6-2-1.3-1.3-2.8-2.8-6.6-2.8z"/></svg>',
    nodejs: '<svg viewBox="0 0 24 24" fill="#68A063"><path d="M12 2l8.5 4.9v9.8L12 21.6 3.5 16.7V6.9L12 2zm0 2.3L5.5 7.9v8.2l6.5 3.7 6.5-3.7V7.9L12 4.3z"/></svg>',
    express: '<svg viewBox="0 0 24 24" fill="#ffffff"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 14h-2v-4H9V10h4v6z"/></svg>',
    api: '<svg viewBox="0 0 24 24" fill="none" stroke="#FF5E1E" stroke-width="2"><path d="M4 12h16M12 4v16M2 8l4-4 4 4M14 20l4-4 4 4"/></svg>',
    graphql: '<svg viewBox="0 0 24 24" fill="#E10098"><circle cx="12" cy="12" r="2.5"/><circle cx="12" cy="4" r="1.8"/><circle cx="12" cy="20" r="1.8"/><circle cx="5" cy="8" r="1.8"/><circle cx="19" cy="8" r="1.8"/><circle cx="5" cy="16" r="1.8"/><circle cx="19" cy="16" r="1.8"/><path d="M12 4l7 4v8l-7 4-7-4V8l7-4z" fill="none" stroke="#E10098" stroke-width="1.2"/></svg>',
    mongodb: '<svg viewBox="0 0 24 24" fill="#47A248"><path d="M12 2C11.5 4 8 8 8 13.5c0 4 2.5 7 4 8.5 1.5-1.5 4-4.5 4-8.5C16 8 12.5 4 12 2z"/></svg>',
    postgresql: '<svg viewBox="0 0 24 24" fill="#336791"><path d="M12 2C7 2 4 5 4 10c0 4 2 7 5 8.5V22l3-1.5 3 1.5v-3.5c3-1.5 5-4.5 5-8.5 0-5-3-8-8-8z"/></svg>',
    firebase: '<svg viewBox="0 0 24 24" fill="#FFA611"><path d="M4.5 17.5L8.5 3l4.5 8-4.5 7-4-0.5zm15 0l-4-15-3 5.5 3.5 6.5 3.5 3z"/></svg>',
    cloud: '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2"><path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"/></svg>',
    git: '<svg viewBox="0 0 24 24" fill="#F05032"><circle cx="12" cy="12" r="3"/><path d="M12 3v6m0 6v6M3 12h6m6 0h6" stroke="#F05032" stroke-width="2"/></svg>',
    figma: '<svg viewBox="0 0 24 24"><path d="M8 2h4a4 4 0 0 1 0 8H8V2z" fill="#F24E1E"/><path d="M4 6a4 4 0 0 1 4-4h4v8H8a4 4 0 0 1-4-4z" fill="#FF7262"/><path d="M8 10h4a4 4 0 0 1 4 4 4 4 0 0 1-4 4H8v-8z" fill="#1ABCFE"/><path d="M4 14a4 4 0 0 1 4-4h4v8H8a4 4 0 0 1-4-4z" fill="#0ACF83"/><circle cx="8" cy="18" r="4" fill="#A259FF"/></svg>',
    responsive: '<svg viewBox="0 0 24 24" fill="none" stroke="#FF5E1E" stroke-width="2"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8m-4-4v4"/></svg>',
    performance: '<svg viewBox="0 0 24 24" fill="#FF9F0A"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>'
  };

  return iconMap[iconName] || '<i class="fa-solid fa-code text-orange"></i>';
}

/* --------------------------------------------------------------------------
   7. TIMELINE (EXPERIENCE & EDUCATION TABS)
   -------------------------------------------------------------------------- */
function initTimeline() {
  const toggleBtns = document.querySelectorAll(".timeline-toggle .timeline-btn");
  const timelineContent = document.getElementById("timeline-content");
  if (!timelineContent || !window.PORTFOLIO_DATA) return;

  function renderExperience() {
    const exp = window.PORTFOLIO_DATA.experience || [];
    timelineContent.innerHTML = exp.map(item => `
      <div class="timeline-item reveal-on-scroll">
        <div class="timeline-marker"></div>
        <div class="timeline-card glass-panel">
          <div class="timeline-header">
            <div>
              <h4 class="timeline-role">${item.role}</h4>
              <div class="timeline-company">${item.company} • ${item.location}</div>
            </div>
            <div class="timeline-period">
              <i class="fa-regular fa-clock"></i> ${item.period}
            </div>
          </div>
          <p class="timeline-desc">${item.description}</p>
          <div class="timeline-bullets">
            ${item.highlights.map(h => `
              <div class="timeline-bullet">
                <i class="fa-solid fa-circle-check"></i>
                <span>${h}</span>
              </div>
            `).join("")}
          </div>
          <div class="timeline-tags">
            ${item.skills.map(s => `<span class="timeline-tag">${s}</span>`).join("")}
          </div>
        </div>
      </div>
    `).join("");
  }

  function renderEducation() {
    const edu = window.PORTFOLIO_DATA.education || [];
    timelineContent.innerHTML = edu.map(item => `
      <div class="timeline-item reveal-on-scroll">
        <div class="timeline-marker"></div>
        <div class="timeline-card glass-panel">
          <div class="timeline-header">
            <div>
              <h4 class="timeline-role">${item.degree}</h4>
              <div class="timeline-company">${item.institution}</div>
            </div>
            <div class="timeline-period">
              <i class="fa-regular fa-calendar"></i> ${item.period}
            </div>
          </div>
          <div style="margin-bottom: 12px; color: var(--accent-orange); font-weight: 600; font-size: 0.9rem;">
            <i class="fa-solid fa-award"></i> ${item.grade}
          </div>
          <p class="timeline-desc">${item.description}</p>
        </div>
      </div>
    `).join("");
  }

  toggleBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      toggleBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      const type = btn.getAttribute("data-timeline");
      if (type === "education") {
        renderEducation();
      } else {
        renderExperience();
      }
      initScrollAnimations();
    });
  });

  renderExperience();
}

/* --------------------------------------------------------------------------
   8. FEATURED PROJECTS
   -------------------------------------------------------------------------- */
function initProjects() {
  const projectsGrid = document.getElementById("projects-grid");
  const filterBtns = document.querySelectorAll(".project-filter-btn");
  if (!projectsGrid || !window.PORTFOLIO_DATA?.projects) return;

  const projects = window.PORTFOLIO_DATA.projects;
  let activeFilter = "all";

  function renderProjects() {
    const filtered = projects.filter(p => {
      if (activeFilter === "all") return true;
      return p.category === activeFilter;
    });

    projectsGrid.innerHTML = filtered.map(p => `
      <div class="project-card glass-panel reveal-on-scroll" data-project-id="${p.id}">
        <div class="project-window-top">
          <div class="window-dots">
            <span class="dot-red"></span>
            <span class="dot-yellow"></span>
            <span class="dot-green"></span>
          </div>
          <span class="window-category-badge">${p.badge}</span>
        </div>

        <div class="project-preview" style="background: ${p.imageGrad};">
          <div class="project-preview-mockup">
            <div class="mockup-header-bar">
              <span>https://${p.id}.keshav.dev</span>
              <i class="fa-solid fa-shield-halved" style="color: #10b981; font-size: 0.75rem;"></i>
            </div>
            <div class="mockup-body-lines">
              <div class="mockup-chart-placeholder">
                <div class="mockup-bar" style="height: 45%;"></div>
                <div class="mockup-bar" style="height: 75%;"></div>
                <div class="mockup-bar" style="height: 60%;"></div>
                <div class="mockup-bar" style="height: 90%;"></div>
                <div class="mockup-bar" style="height: 40%;"></div>
                <div class="mockup-bar" style="height: 85%;"></div>
              </div>
            </div>
          </div>
        </div>

        <div class="project-body">
          <div>
            <h4 class="project-title">${p.title}</h4>
            <div class="project-subtitle">${p.subtitle}</div>
            <p class="project-desc">${p.description}</p>
          </div>

          <div>
            <div class="project-tags">
              ${p.tags.map(t => `<span class="project-tag">${t}</span>`).join("")}
            </div>

            <div class="project-footer">
              <div class="project-links">
                <a href="${p.githubUrl}" target="_blank" rel="noopener noreferrer" class="project-link-btn" title="View GitHub Repository">
                  <i class="fa-brands fa-github"></i> Code
                </a>
                <a href="${p.demoUrl}" target="_blank" rel="noopener noreferrer" class="project-link-btn" title="Live Preview">
                  <i class="fa-solid fa-arrow-up-right-from-square"></i> Demo
                </a>
              </div>
              <button class="project-details-btn" onclick="openProjectModal('${p.id}')">
                Details
              </button>
            </div>
          </div>
        </div>
      </div>
    `).join("");
  }

  filterBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      filterBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      activeFilter = btn.getAttribute("data-filter");
      renderProjects();
    });
  });

  renderProjects();
}

// Project Details Modal Handler
window.openProjectModal = function(projectId) {
  const project = window.PORTFOLIO_DATA?.projects?.find(p => p.id === projectId);
  if (!project) return;

  const modalOverlay = document.getElementById("project-modal-overlay");
  const modalBody = document.getElementById("project-modal-body");
  if (!modalOverlay || !modalBody) return;

  modalBody.innerHTML = `
    <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 20px;">
      <div>
        <span class="section-badge"><span class="dot"></span> ${project.badge}</span>
        <h3 style="font-size: 2rem; color: #fff; margin-top: 6px;">${project.title}</h3>
      </div>
    </div>

    <div style="height: 240px; background: ${project.imageGrad}; border-radius: var(--radius-md); display: flex; align-items: center; justify-content: center; margin-bottom: 24px; border: 1px solid var(--border-subtle);">
      <div style="text-align: center; color: #fff;">
        <i class="fa-solid fa-laptop-code" style="font-size: 3rem; color: var(--accent-orange); margin-bottom: 12px; display: block;"></i>
        <h4 style="font-size: 1.2rem;">${project.subtitle}</h4>
      </div>
    </div>

    <div style="margin-bottom: 20px;">
      <h5 style="font-size: 1.1rem; color: #fff; margin-bottom: 8px;">Project Overview</h5>
      <p style="color: var(--text-secondary); line-height: 1.7;">${project.description}</p>
    </div>

    <div style="margin-bottom: 24px;">
      <h5 style="font-size: 1.1rem; color: #fff; margin-bottom: 12px;">Core Architecture & Tech Stack</h5>
      <div style="display: flex; flex-wrap: wrap; gap: 8px;">
        ${project.tags.map(t => `<span class="highlight-pill"><i class="fa-solid fa-code"></i> ${t}</span>`).join("")}
      </div>
    </div>

    <div style="display: flex; gap: 16px; margin-top: 24px;">
      <a href="${project.githubUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary" style="flex: 1;">
        <i class="fa-brands fa-github"></i> View Source Code
      </a>
      <a href="${project.demoUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary" style="flex: 1;">
        <i class="fa-solid fa-globe"></i> Launch Live Preview
      </a>
    </div>
  `;

  modalOverlay.classList.add("active");
  document.body.style.overflow = "hidden";
};

window.closeProjectModal = function() {
  const modalOverlay = document.getElementById("project-modal-overlay");
  if (modalOverlay) {
    modalOverlay.classList.remove("active");
    document.body.style.overflow = "";
  }
};

/* --------------------------------------------------------------------------
   9. SERVICES SECTION
   -------------------------------------------------------------------------- */
function initServices() {
  const servicesGrid = document.getElementById("services-grid");
  if (!servicesGrid || !window.PORTFOLIO_DATA?.services) return;

  servicesGrid.innerHTML = window.PORTFOLIO_DATA.services.map(s => `
    <div class="service-card glass-panel reveal-on-scroll">
      <div class="service-header">
        <div class="service-icon">
          <i class="fa-solid fa-${s.icon === 'code' ? 'code' : s.icon === 'layout' ? 'object-group' : s.icon === 'zap' ? 'bolt' : s.icon === 'shopping-bag' ? 'cart-shopping' : s.icon === 'server' ? 'server' : 'swatchbook'}"></i>
        </div>
        <h4 class="service-title">${s.title}</h4>
        <p class="service-desc">${s.description}</p>
      </div>

      <div>
        <div class="service-deliverables">
          ${s.deliverables.map(d => `
            <div class="service-deliverable-item">
              <i class="fa-solid fa-check"></i>
              <span>${d}</span>
            </div>
          `).join("")}
        </div>

        <button class="service-inquire-btn" onclick="inquireService('${s.title}')">
          Request Service <i class="fa-solid fa-arrow-right"></i>
        </button>
      </div>
    </div>
  `).join("");
}

window.inquireService = function(serviceTitle) {
  const contactSection = document.getElementById("contact");
  const projectTypeSelect = document.getElementById("form-project-type");
  if (contactSection) {
    contactSection.scrollIntoView({ behavior: "smooth" });
  }
  if (projectTypeSelect) {
    // Attempt to match or set value
    projectTypeSelect.value = "Web Development";
    showToast(`Service "${serviceTitle}" pre-selected in contact form.`);
  }
};

/* --------------------------------------------------------------------------
   10. CERTIFICATIONS & ACHIEVEMENTS
   -------------------------------------------------------------------------- */
function initCertifications() {
  const certGrid = document.getElementById("cert-grid");
  if (!certGrid || !window.PORTFOLIO_DATA?.certifications) return;

  certGrid.innerHTML = window.PORTFOLIO_DATA.certifications.map(c => `
    <div class="cert-card glass-panel reveal-on-scroll">
      <div>
        <div class="cert-top">
          <div class="cert-badge-icon">
            <i class="fa-solid fa-certificate"></i>
          </div>
          <span class="cert-year">${c.date}</span>
        </div>
        <h4 class="cert-title">${c.title}</h4>
        <div class="cert-issuer">${c.issuer}</div>
        <div class="cert-skills">
          ${c.skills.map(s => `<span class="cert-skill-tag">${s}</span>`).join("")}
        </div>
      </div>

      <div class="cert-footer">
        <span class="cert-id">${c.credentialId}</span>
        <a href="${c.verifyUrl}" target="_blank" rel="noopener noreferrer" class="cert-verify-link">
          Verify <i class="fa-solid fa-arrow-up-right-from-square"></i>
        </a>
      </div>
    </div>
  `).join("");
}

/* --------------------------------------------------------------------------
   11. RESUME MODAL & PRINT HANDLER
   -------------------------------------------------------------------------- */
function initResumeModal() {
  window.openResumeModal = function() {
    const modal = document.getElementById("resume-modal-overlay");
    if (modal) {
      modal.classList.add("active");
      document.body.style.overflow = "hidden";
    }
  };

  window.closeResumeModal = function() {
    const modal = document.getElementById("resume-modal-overlay");
    if (modal) {
      modal.classList.remove("active");
      document.body.style.overflow = "";
    }
  };

  window.printResume = function() {
    window.print();
  };
}

/* --------------------------------------------------------------------------
   12. CONTACT FORM & TOAST NOTIFICATION
   -------------------------------------------------------------------------- */
function initContactForm() {
  const form = document.getElementById("contact-form");
  const copyBtn = document.getElementById("copy-email-btn");

  if (copyBtn) {
    copyBtn.addEventListener("click", () => {
      const email = window.PORTFOLIO_DATA?.personal?.email || "keshavsaini10@gmail.com";
      navigator.clipboard.writeText(email).then(() => {
        showToast("Email copied to clipboard!");
      }).catch(() => {
        showToast(`Email: ${email}`);
      });
    });
  }

  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const submitBtn = form.querySelector("button[type='submit']");
      const originalText = submitBtn.innerHTML;

      // Simulate sending state
      submitBtn.disabled = true;
      submitBtn.innerHTML = `<i class="fa-solid fa-circle-notch fa-spin"></i> Sending Message...`;

      setTimeout(() => {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalText;
        form.reset();
        showToast("Thank you, Keshav! Your message has been sent successfully.");
      }, 1200);
    });
  }
}

// Show Toast Notification
window.showToast = function(message) {
  let toast = document.querySelector(".toast-notification");
  if (!toast) {
    toast = document.createElement("div");
    toast.className = "toast-notification";
    document.body.appendChild(toast);
  }

  toast.innerHTML = `
    <i class="fa-solid fa-circle-check toast-icon"></i>
    <span>${message}</span>
  `;

  toast.classList.add("show");
  setTimeout(() => {
    toast.classList.remove("show");
  }, 4000);
};

/* --------------------------------------------------------------------------
   13. SCROLL REVEAL OBSERVER
   -------------------------------------------------------------------------- */
function initScrollAnimations() {
  const elements = document.querySelectorAll(".reveal-on-scroll");

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("revealed");
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: "0px 0px -40px 0px"
  });

  elements.forEach(el => observer.observe(el));
}
