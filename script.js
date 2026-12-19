const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

const year = $('#year');
if (year) year.textContent = new Date().getFullYear();

const sidebar = $('#sidebar');
const mobileMenu = $('#mobileMenu');
if (mobileMenu && sidebar) {
  mobileMenu.addEventListener('click', () => sidebar.classList.toggle('open'));
}

const navLinks = $$('.side-nav a');
function setActive(link) {
  navLinks.forEach(item => item.classList.toggle('active', item === link));
  const pageName = $('#pageName');
  if (pageName) pageName.textContent = link.textContent.trim().toUpperCase();
  sidebar?.classList.remove('open');
}
navLinks.forEach(link => link.addEventListener('click', () => setActive(link)));

const sections = $$('.page-section');
if ('IntersectionObserver' in window && sections.length) {
  const observer = new IntersectionObserver(entries => {
    const visible = entries.filter(entry => entry.isIntersecting)
      .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
    if (!visible) return;
    const active = navLinks.find(link => link.getAttribute('href') === `#${visible.target.id}`);
    if (active) {
      navLinks.forEach(link => link.classList.toggle('active', link === active));
      const pageName = $('#pageName');
      if (pageName) pageName.textContent = active.textContent.trim().toUpperCase();
    }
  }, { rootMargin: '-18% 0px -65% 0px', threshold: [0, .1, .3] });
  sections.forEach(section => observer.observe(section));
}

let toastTimer;
function toast(message) {
  const element = $('#toast');
  if (!element) return;
  element.textContent = message;
  element.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => element.classList.remove('show'), 2600);
}

const refresh = $('#refreshButton');
if (refresh) refresh.addEventListener('click', () => toast('This is the visual-only preview. Live connections will be added later.'));

$$('a[href^="#"]').forEach(link => link.addEventListener('click', () => {
  const targetId = link.getAttribute('href').slice(1);
  const navLink = navLinks.find(item => item.getAttribute('href') === `#${targetId}`);
  if (navLink) setActive(navLink);
}));
