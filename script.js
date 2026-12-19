const $ = (s, root=document) => root.querySelector(s);
const $$ = (s, root=document) => [...root.querySelectorAll(s)];
$('#year').textContent = new Date().getFullYear();
const sidebar = $('#sidebar');
$('#mobileMenu').addEventListener('click', () => sidebar.classList.toggle('open'));
$$('.side-nav a').forEach(link => link.addEventListener('click', () => {
  $$('.side-nav a').forEach(a => a.classList.remove('active'));
  link.classList.add('active');
  $('#pageName').textContent = link.textContent.trim().toUpperCase();
  sidebar.classList.remove('open');
}));
let toastTimer;
function toast(message) {
  const el = $('#toast');
  el.textContent = message;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 2800);
}
$$('[data-toast]').forEach(button => button.addEventListener('click', () => toast(button.dataset.toast)));
$('#refreshButton').addEventListener('click', () => toast('Preview refreshed. Live server data is not connected yet.'));
$('#notificationButton').addEventListener('click', () => toast('You have 3 setup notifications in this preview.'));
$$('.tab').forEach(tab => tab.addEventListener('click', () => {
  $$('.tab').forEach(t => t.classList.toggle('active', t === tab));
  const type = tab.dataset.filter;
  $('#playerSearch').placeholder = type === 'players' ? 'Search players...' : 'Search clans...';
  $('#searchResults').innerHTML = `<div class="empty-row">${type === 'players' ? 'Player records' : 'Clan records'} will appear when connected.</div>`;
}));
$('#playerSearch').addEventListener('input', e => {
  if (e.target.value.trim()) $('#searchResults').innerHTML = '<div class="empty-row">No records available in offline preview mode.</div>';
  else $('#searchResults').innerHTML = '<div class="empty-row">Player records will appear when connected.</div>';
});
$$('[data-section-link]').forEach(button => button.addEventListener('click', () => toast('The player directory will be enabled when player data is connected.')));
