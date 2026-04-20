/* GALERÍA JS */
const galFilters = document.querySelectorAll('.gal-filter');
const galItems = document.querySelectorAll('.gal-item');
const lightbox = document.getElementById('lightbox');
const lbImg = document.getElementById('lightboxImg');
const lbClose = document.getElementById('lightboxClose');
const lbPrev = document.getElementById('lightboxPrev');
const lbNext = document.getElementById('lightboxNext');
let currentIdx = 0;
let visible = [];

galFilters.forEach(btn => {
  btn.addEventListener('click', () => {
    galFilters.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const cat = btn.dataset.filter;
    galItems.forEach(item => { item.style.display = (cat === 'todos' || item.dataset.cat === cat) ? 'block' : 'none'; });
  });
});

function getVisible() { return Array.from(galItems).filter(i => i.style.display !== 'none'); }
function openLb(idx) { visible = getVisible(); currentIdx = idx; lbImg.src = visible[idx].querySelector('img').src; lightbox.classList.add('active'); document.body.style.overflow = 'hidden'; }
function closeLb() { lightbox.classList.remove('active'); document.body.style.overflow = ''; }
function updateLb() { lbImg.src = visible[currentIdx].querySelector('img').src; }

galItems.forEach((item, i) => { item.addEventListener('click', () => { visible = getVisible(); openLb(visible.indexOf(item)); }); });
lbClose?.addEventListener('click', closeLb);
lbPrev?.addEventListener('click', () => { currentIdx = (currentIdx - 1 + visible.length) % visible.length; updateLb(); });
lbNext?.addEventListener('click', () => { currentIdx = (currentIdx + 1) % visible.length; updateLb(); });
document.addEventListener('keydown', e => {
  if (!lightbox?.classList.contains('active')) return;
  if (e.key === 'Escape') closeLb();
  if (e.key === 'ArrowLeft') { currentIdx = (currentIdx - 1 + visible.length) % visible.length; updateLb(); }
  if (e.key === 'ArrowRight') { currentIdx = (currentIdx + 1) % visible.length; updateLb(); }
});
lightbox?.addEventListener('click', e => { if (e.target === lightbox) closeLb(); });
