const navbar = document.querySelector('.navbar');
const header = document.querySelector('.header');

if (!navbar || !header) {
  console.error('Navbar or Header not found');
}

let lastScrollTop = 0;

window.addEventListener('scroll', () => {
  const scrollTop = window.scrollY;

  console.log('Scroll Top:', scrollTop);
  console.log('Last Scroll Top:', lastScrollTop);

  if (scrollTop > lastScrollTop) {
    // Scrolling down
    console.log('Scrolling down');
    navbar.classList.remove('visible');
  } else {
    // Scrolling up
    console.log('Scrolling up');
    navbar.classList.add('visible');
  }

  lastScrollTop = scrollTop <= 0 ? 0 : scrollTop; // For Mobile or negative scrolling
});

