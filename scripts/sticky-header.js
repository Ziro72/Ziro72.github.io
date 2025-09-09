const header = document.querySelector('.header');
const description = document.querySelector('.description');
let descriptionHeight;

function updateHeroHeight() {
  descriptionHeight = description.offsetHeight;
}

updateHeroHeight();
window.addEventListener('resize', updateHeroHeight);
window.addEventListener('scroll', () => {
  const scrollPosition = window.scrollY;
  if (scrollPosition >= descriptionHeight) {
    header.classList.add('fixed');
  } else {
    header.classList.remove('fixed');
  }
});