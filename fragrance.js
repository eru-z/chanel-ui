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




const mkessentialsSliderInner = document.querySelector('.mkessentials-slider-inner');
const mkessentialsItems = document.querySelector('.mkessentials-items');
const preBtn = document.querySelector('.pre-btn');
const nxtBtn = document.querySelector('.nxt-btn');

let currentItem = 0;
let itemsPerSlide = 3;
let totalItems = mkessentialsItems.children.length;

nxtBtn.addEventListener('click', () => {
  currentItem += itemsPerSlide;
  if (currentItem >= totalItems) {
    currentItem = 0;
  }
  mkessentialsItems.style.transform = `translateX(-${currentItem * 33.33}%)`;
})

preBtn.addEventListener('click', () => {
  currentItem -= itemsPerSlide;
  if (currentItem < 0) {
    currentItem = totalItems - itemsPerSlide;
  }
  mkessentialsItems.style.transform = `translateX(-${currentItem * 33.33}%)`;
})