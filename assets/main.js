const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.main-nav');
if (menuButton && navigation) {
  menuButton.addEventListener('click', () => {
    const isOpen = navigation.classList.toggle('is-open');
    menuButton.setAttribute('aria-expanded', String(isOpen));
  });
}
document.querySelectorAll('.year').forEach(el => el.textContent = new Date().getFullYear());
const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();
