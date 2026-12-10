/* ==========================================================================
   Personal Developer Portfolio - Week 2 Enhancement Script
   1. Mobile Navigation Menu
   2. Project Data Array
   3. Project Rendering Function
   4. Project Category Filtering
   5. Initial Page Setup
   ========================================================================== */

// --------------------------------------------------------------------------
// 1. Project Data Array
// --------------------------------------------------------------------------
const projects = [
  {
    title: "Umiya Sales & Service",
    description: "A web project developed for Umiya Sales & Service Kukshi to establish an online presence and present its business information.",
    tags: ["HTML/CSS", "JavaScript"],
    link: "https://umiya-sales-and-service-kukshi.vercel.app/",
    githubLink: "https://github.com/heetpatidar09/Umiya-Sales-And-Service-Kukshi"
  },
  {
    title: "Employee Leave & HR Management System",
    description: "A student project concept focused on simplifying employee leave applications, approval workflows, and HR management.",
    tags: ["HTML/CSS", "JavaScript", "Java", "Spring Boot", "MySQL"],
    status: "In Development"
  },
  {
    title: "Flatmate Finder",
    description: "A platform concept designed to help students and working professionals discover suitable flatmates and shared accommodation.",
    tags: ["HTML/CSS", "JavaScript", "Java", "Spring Boot", "MySQL"],
    status: "In Development"
  }
];

// DOM Elements
const hamburgerBtn = document.getElementById('hamburger-btn');
const navLinks = document.getElementById('nav-links');
const projectsGrid = document.getElementById('projects-grid');
const filterBtns = document.querySelectorAll('.filter-btn');

// --------------------------------------------------------------------------
// 2. Mobile Navigation Menu
// --------------------------------------------------------------------------
function initMobileNav() {
  if (!hamburgerBtn || !navLinks) return;

  hamburgerBtn.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    hamburgerBtn.classList.toggle('open', isOpen);
    hamburgerBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  });

  // Close mobile navigation menu when clicking on a link
  const links = navLinks.querySelectorAll('.nav-link');
  links.forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      hamburgerBtn.classList.remove('open');
      hamburgerBtn.setAttribute('aria-expanded', 'false');
    });
  });
}

// --------------------------------------------------------------------------
// 3. Render Projects Function
// --------------------------------------------------------------------------
function renderProjects(filteredProjects) {
  if (!projectsGrid) return;

  projectsGrid.innerHTML = '';

  if (!filteredProjects || filteredProjects.length === 0) {
    projectsGrid.innerHTML = `
      <div class="no-projects">
        <p>No projects found matching the selected filter.</p>
      </div>`;
    return;
  }

  filteredProjects.forEach(project => {
    const card = document.createElement('article');
    card.className = 'project-card';

    // Render technology tags
    const tagsHTML = project.tags
      .map(tag => `<span class="tech-tag">${tag}</span>`)
      .join('');

    // Render links or status badge
    let actionHTML = '';
    if (project.link || project.githubLink) {
      actionHTML += `<div class="project-links">`;
      if (project.link && project.link.startsWith('http')) {
        actionHTML += `
          <a href="${project.link}" target="_blank" rel="noopener noreferrer" class="project-link">
            Live Demo
            <svg class="external-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
              <polyline points="15 3 21 3 21 9"></polyline>
              <line x1="10" y1="14" x2="21" y2="3"></line>
            </svg>
          </a>`;
      }
      if (project.githubLink && project.githubLink !== project.link) {
        actionHTML += `
          <a href="${project.githubLink}" target="_blank" rel="noopener noreferrer" class="project-link">
            GitHub
            <svg class="external-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
              <polyline points="15 3 21 3 21 9"></polyline>
              <line x1="10" y1="14" x2="21" y2="3"></line>
            </svg>
          </a>`;
      }
      actionHTML += `</div>`;
    }

    if (project.status) {
      actionHTML += `
        <div class="project-status">
          <span class="status-badge status-in-dev">${project.status}</span>
        </div>`;
    }

    card.innerHTML = `
      <div class="project-content">
        <h3 class="project-title">${project.title}</h3>
        <p class="project-description">${project.description}</p>
        <div class="project-tech">
          ${tagsHTML}
        </div>
        ${actionHTML}
      </div>
    `;

    projectsGrid.appendChild(card);
  });
}

// --------------------------------------------------------------------------
// 4. Project Category Filtering
// --------------------------------------------------------------------------
function initProjectFilters() {
  if (!filterBtns.length) return;

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Update active state styling
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const category = btn.getAttribute('data-filter');

      if (category === 'All') {
        renderProjects(projects);
      } else {
        const filtered = projects.filter(project =>
          project.tags && project.tags.includes(category)
        );
        renderProjects(filtered);
      }
    });
  });
}

// --------------------------------------------------------------------------
// 5. Initial Page Setup
// --------------------------------------------------------------------------
document.addEventListener('DOMContentLoaded', () => {
  initMobileNav();
  renderProjects(projects);
  initProjectFilters();
});
