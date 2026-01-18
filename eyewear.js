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



// Slider 1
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
  mkessentialsItems.style.transform = `translateX(-${currentItem * (100 / itemsPerSlide)}%)`;
});

preBtn.addEventListener('click', () => {
  currentItem -= itemsPerSlide;
  if (currentItem < 0) {
    currentItem = totalItems - itemsPerSlide;
  }
  mkessentialsItems.style.transform = `translateX(-${currentItem * (100 / itemsPerSlide)}%)`;
});

// Slider 2
const mkessentialsSliderInner2 = document.querySelector('.mkessentials-slider-inner2');
const mkessentialsItems2 = document.querySelector('.mkessentials-items2');
const preBtn2 = document.querySelector('.pre-btn2');
const nxtBtn2 = document.querySelector('.nxt-btn2');

let currentItem2 = 0;
let itemsPerSlide2 = 3;
let totalItems2 = mkessentialsItems2.children.length;

nxtBtn2.addEventListener('click', () => {
  currentItem2 += itemsPerSlide2;
  if (currentItem2 >= totalItems2) {
    currentItem2 = 0;
  }
  mkessentialsItems2.style.transform = `translateX(-${currentItem2 * (100 / itemsPerSlide2)}%)`;
});

preBtn2.addEventListener('click', () => {
  currentItem2 -= itemsPerSlide2;
  if (currentItem2 < 0) {
    currentItem2 = totalItems2 - itemsPerSlide2;
  }
  mkessentialsItems2.style.transform = `translateX(-${currentItem2 * (100 / itemsPerSlide2)}%)`;
});
