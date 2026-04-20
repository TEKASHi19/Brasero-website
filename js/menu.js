/* MENU JS */
const menuFilters = document.querySelectorAll('.menu-filter');
const menuItems = document.querySelectorAll('.menu-item');
menuFilters.forEach(btn => {
  btn.addEventListener('click', () => {
    menuFilters.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const cat = btn.dataset.cat;
    menuItems.forEach(item => {
      item.style.display = (cat === 'todos' || item.dataset.cat === cat) ? 'flex' : 'none';
    });
  });
});
