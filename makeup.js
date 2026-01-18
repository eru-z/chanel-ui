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


const lipMainImg = document.querySelector('.lipmkimg img');
const lipPrevBtn = document.querySelector('.lipmkimg .bck-btn');
const lipNextBtn = document.querySelector('.lipmkimg .next-btn');

let lipImgIndex = 0;
const lipImgArray = [
  'https://www.chanel.com/puls-img/c_limit,w_1920/q_auto:good,dpr_auto,f_auto/1723043226663-onelandingpageeditopushdesktopmobile01974x1298px13jpg_1298x974.jpg',
  'https://www.chanel.com/puls-img/c_limit,w_1920/q_auto:good,dpr_auto,f_auto/1723043226587-onelandingpageeditopushdesktopmobile02974x1298px2jpg_1298x974.jpg',
  // Add more images to the array as needed
];

lipNextBtn.addEventListener('click', () => {
  lipImgIndex++;
  if (lipImgIndex >= lipImgArray.length) {
    lipImgIndex = 0;
  }
  lipMainImg.src = lipImgArray[lipImgIndex];
});

lipPrevBtn.addEventListener('click', () => {
  lipImgIndex--;
  if (lipImgIndex < 0) {
    lipImgIndex = lipImgArray.length - 1;
  }
  lipMainImg.src = lipImgArray[lipImgIndex];
});




const faceMainImg = document.querySelector('.facemkimg img');
const facePrevBtn = document.querySelector('.facemkimg .bck-btn');
const faceNextBtn = document.querySelector('.facemkimg .next-btn');

let faceImgIndex = 0;
const faceImgArray = [
  'https://www.chanel.com/puls-img/c_limit,w_1920/q_auto:good,dpr_auto,f_auto/1723043226639-onelandingpageeditopushdesktopmobile01974x1298px5jpg_1298x974.jpg',
  'https://www.chanel.com/puls-img/c_limit,w_1920/q_auto:good,dpr_auto,f_auto/1723043226550-onelandingpageeditopushdesktopmobile02974x1298px11jpg_1298x974.jpg',
];

faceNextBtn.addEventListener('click', () => {
  faceImgIndex++;
  if (faceImgIndex >= faceImgArray.length) {
    faceImgIndex = 0;
  }
  faceMainImg.src = faceImgArray[faceImgIndex];
});

facePrevBtn.addEventListener('click', () => {
  faceImgIndex--;
  if (faceImgIndex < 0) {
    faceImgIndex = faceImgArray.length - 1;
  }
  faceMainImg.src = faceImgArray[faceImgIndex];
});



const eyesMainImg = document.querySelector('.eyesmkimg img');
const eyesPrevBtn = document.querySelector('.eyesmkimg .bck-btn');
const eyesNextBtn = document.querySelector('.eyesmkimg .next-btn');

let eyesImgIndex = 0;
const eyesImgArray = [
  'https://www.chanel.com/puls-img/c_limit,w_1920/q_auto:good,dpr_auto,f_auto/1719481483207-onepdpeditopushdesktopmobile01974x1298pxvernisjpg_1299x974.jpg',
  'https://www.chanel.com/puls-img/c_limit,w_1920/q_auto:good,dpr_auto,f_auto/1719481483171-onepdpeditopushdesktopmobile01974x1298pxjpg_1298x974.jpg',
  // Add more images to the array as needed
];

eyesNextBtn.addEventListener('click', () => {
  eyesImgIndex++;
  if (eyesImgIndex >= eyesImgArray.length) {
    eyesImgIndex = 0;
  }
  eyesMainImg.src = eyesImgArray[eyesImgIndex];
});

eyesPrevBtn.addEventListener('click', () => {
  eyesImgIndex--;
  if (eyesImgIndex < 0) {
    eyesImgIndex = eyesImgArray.length - 1;
  }
  eyesMainImg.src = eyesImgArray[eyesImgIndex];
});
