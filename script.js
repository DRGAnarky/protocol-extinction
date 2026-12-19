const $ = (s, root = document) => root.querySelector(s);
const $$ = (s, root = document) => [...root.querySelectorAll(s)];
$('#year').textContent = new Date().getFullYear();
const sidebar = $('#sidebar');
$('#mobileMenu').addEventListener('click', () => sidebar.classList.toggle('open'));
const navLinks = $$('.side-nav a');
function setActive(link) {
  navLinks.forEach(a => a.classList.toggle('active', a === link));
  const target = link.getAttribute('href').slice(1);
  const heading = link.textContent.trim().toUpperCase();
  $('#pageName').textContent = heading;
  sidebar.classList.remove('open');
}
navLinks.forEach(link => link.addEventListener('click', () => setActive(link)));
const sections = $$('.page-section');
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    const visible = entries.filter(e => e.isIntersecting).sort((a,b) => b.intersectionRatio-a.intersectionRatio)[0];
    if (!visible) return;
    const active = navLinks.find(a => a.getAttribute('href') === `#${visible.target.id}`);
    if (active) { navLinks.forEach(a => a.classList.toggle('active', a === active)); $('#pageName').textContent = active.textContent.trim().toUpperCase(); }
  }, {rootMargin:'-18% 0px -65% 0px',threshold:[0,.1,.3]});
  sections.forEach(section => observer.observe(section));
}
let toastTimer;
function toast(message) {
  const el = $('#toast'); el.textContent = message; el.classList.add('show');
  clearTimeout(toastTimer); toastTimer = setTimeout(() => el.classList.remove('show'), 2800);
}
$('#refreshButton').addEventListener('click', () => toast('The website layout is ready. Live IslePilot data will appear after the secure API connection is configured.'));
$$('a[href^="#"]').forEach(link => link.addEventListener('click', () => {
  const id = link.getAttribute('href').slice(1);
  const nav = navLinks.find(a => a.getAttribute('href') === `#${id}`);
  if (nav) setActive(nav);
}));
