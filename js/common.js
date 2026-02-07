// Flat options: G01-G11, 101-111, 201-211, 301-311
const FLAT_OPTIONS = (() => {
  const g = Array.from({ length: 11 }, (_, i) => `G${String(i + 1).padStart(2, '0')}`);
  const f1 = Array.from({ length: 11 }, (_, i) => String(101 + i));
  const f2 = Array.from({ length: 11 }, (_, i) => String(201 + i));
  const f3 = Array.from({ length: 11 }, (_, i) => String(301 + i));
  return ['', ...g, ...f1, ...f2, ...f3];
})();

function populateFlatSelect(selector) {
  const el = typeof selector === 'string' ? document.querySelector(selector) : selector;
  if (!el) return;
  el.innerHTML = FLAT_OPTIONS.map((flat) => {
    const label = flat || '-- Select flat --';
    return `<option value="${flat}">${label}</option>`;
  }).join('');
}

window.populateFlatSelect = populateFlatSelect;

function setActiveNav() {
  const path = window.location.pathname.replace(/\/$/, '') || '/index.html';
  const page = path.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach((a) => {
    const href = a.getAttribute('href') || '';
    const linkPage = href === '/' || href === '' ? 'index.html' : href;
    a.classList.toggle('active', linkPage === page);
  });
}

document.addEventListener('DOMContentLoaded', () => {
  setActiveNav();
  document.querySelectorAll('[data-flat-select]').forEach((el) => {
    populateFlatSelect(el.getAttribute('data-flat-select') || '#' + el.id);
  });
});
