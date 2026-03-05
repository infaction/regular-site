const dot = document.getElementById('headerDot');
const mobileMenu = document.getElementById('mobileMenu');

dot.addEventListener('click', () => {
  if (window.innerWidth <= 768) {
    dot.classList.toggle('open');
    mobileMenu.classList.toggle('open');
  }
});

mobileMenu.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    dot.classList.remove('open');
    mobileMenu.classList.remove('open');
  });
});
