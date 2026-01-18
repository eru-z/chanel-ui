const navbar = document.querySelector('.navbar');
const header = document.querySelector('.header');

let lastScrollTop = 0;

window.addEventListener('scroll', () => {
  const scrollTop = window.scrollY;
  const headerHeight = header.offsetHeight;

  if (scrollTop > lastScrollTop) {
    // scrolling down
    navbar.classList.remove('visible');
  } else {
    // scrolling up
    navbar.classList.add('visible');
  }

  lastScrollTop = scrollTop;
});
