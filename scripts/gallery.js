const galleryItems = document.querySelectorAll('.images-block__item');
const galleryPopup = document.getElementById('galleryPopup');
const popupImage = document.getElementById('popupImage');
const closeGalleryButton = document.getElementById('closeGalleryButton');
const prevButton = document.getElementById('prevButton');
const nextButton = document.getElementById('nextButton');

let currentImageIndex = 0;
const totalImages = galleryItems.length;

galleryItems.forEach((item, index) => {
  item.addEventListener('click', () => {
    const imgSrc = item.querySelector('img').src;
    console.log(imgSrc);
    openGalleryPopup(imgSrc, index);
  });
});

closeGalleryButton.addEventListener('click', closeGalleryPopup);
galleryPopup.addEventListener('click', (event) => {
  if (event.target === galleryPopup) {
    closeGalleryPopup();
  }
});

prevButton.addEventListener('click', showPreviousImage);
nextButton.addEventListener('click', showNextImage);

document.addEventListener('keydown', (event) => {
  if (!galleryPopup.classList.contains('active')) return;
  
  if (event.key === 'Escape') {
    closeGalleryPopup();
  } else if (event.key === 'ArrowLeft') {
    showPreviousImage();
  } else if (event.key === 'ArrowRight') {
    showNextImage();
  }
});

function openGalleryPopup(imgSrc, index) {
  popupImage.src = imgSrc;
  currentImageIndex = index;
  galleryPopup.classList.add('active');
  updateNavigationButtons();
}

function closeGalleryPopup() {
  galleryPopup.classList.remove('active');
  document.body.style.overflow = '';
}

function showPreviousImage() {
  if (currentImageIndex > 0) {
    currentImageIndex--;
    const prevImgSrc = galleryItems[currentImageIndex].querySelector('img').src;
    popupImage.src = prevImgSrc;
    updateNavigationButtons();
  }
}

function showNextImage() {
  if (currentImageIndex < totalImages - 1) {
    currentImageIndex++;
    const nextImgSrc = galleryItems[currentImageIndex].querySelector('img').src;
    popupImage.src = nextImgSrc;
    updateNavigationButtons();
  }
}

function updateNavigationButtons() {
  if (currentImageIndex === 0) {
    prevButton.classList.add('hidden');
  } else {
    prevButton.classList.remove('hidden');
  }
  if (currentImageIndex === totalImages - 1) {
    nextButton.classList.add('hidden');
  } else {
    nextButton.classList.remove('hidden');
  }
}