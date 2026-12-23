const htmlEl = document.documentElement;
const tabButtons = document.querySelectorAll('.nav-btn[data-tab]');
const tabPanels = document.querySelectorAll('.tab-panel');
const tabLinks = document.querySelectorAll('[data-tab-link]');
const themeToggle = document.getElementById('themeToggle');

const VALID_TABS = new Set(['home', 'research', 'projects', 'notes', 'writing', 'about']);

function switchTab(tabId, updateHash = true) {
  const target = VALID_TABS.has(tabId) ? tabId : 'home';

  tabButtons.forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.tab === target);
  });

  tabPanels.forEach((panel) => {
    panel.classList.toggle('active', panel.id === `tab-${target}`);
  });

  if (updateHash && location.hash !== `#${target}`) {
    history.pushState(null, '', `#${target}`);
  }

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

tabButtons.forEach((btn) => {
  btn.addEventListener('click', () => switchTab(btn.dataset.tab));
});

tabLinks.forEach((link) => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    switchTab(link.dataset.tabLink);
  });
});

window.addEventListener('hashchange', () => {
  const hashTab = location.hash.replace('#', '');
  switchTab(hashTab, false);
});

// Restore saved theme
const savedTheme = localStorage.getItem('portfolio-theme');
if (savedTheme === 'light' || savedTheme === 'dark') {
  htmlEl.dataset.theme = savedTheme;
}

themeToggle.addEventListener('click', () => {
  const next = htmlEl.dataset.theme === 'dark' ? 'light' : 'dark';
  htmlEl.dataset.theme = next;
  localStorage.setItem('portfolio-theme', next);
});

// Initialize tab from URL hash on load
const initialTab = location.hash.replace('#', '');
if (VALID_TABS.has(initialTab)) {
  switchTab(initialTab, false);
}
