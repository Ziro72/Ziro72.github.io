const blockUI = document.getElementById('images-block_section_ui');
const blockExamples = document.getElementById('images-block_section_examples');
const galleryItemsUI = blockUI.querySelectorAll('.images-block__item');
const galleryItemsExamples = blockExamples.querySelectorAll('.images-block__item');
const galleryItems = document.querySelectorAll('.images-block__item');
const galleryPopup = document.getElementById('galleryPopup');
const popupImage = document.getElementById('popupImage');
const closeGalleryButton = document.getElementById('closeGalleryButton');
const prevButton = document.getElementById('prevButton');
const nextButton = document.getElementById('nextButton');

let gallerySection = 0;
let currentImageIndex = 0;

galleryItemsUI.forEach((item, index) => {
  item.addEventListener('click', () => {
    const imgSrc = item.querySelector('img').src;
    console.log(imgSrc);
    openGalleryPopup(imgSrc, galleryItemsUI, index);
  });
});

galleryItemsExamples.forEach((item, index) => {
  item.addEventListener('click', () => {
    const imgSrc = item.querySelector('img').src;
    console.log(imgSrc);
    openGalleryPopup(imgSrc, galleryItemsExamples, index);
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

function openGalleryPopup(imgSrc, gallerySec, index) {
  popupImage.src = imgSrc;
  gallerySection = gallerySec;
  currentImageIndex = index;
  galleryPopup.classList.add('active');
  updateNavigationButtons();
}

function closeGalleryPopup() {
  gallerySection = 0;
  galleryPopup.classList.remove('active');
  document.body.style.overflow = '';
}

function showPreviousImage() {
  if (currentImageIndex > 0) {
    currentImageIndex--;
    const prevImgSrc = gallerySection[currentImageIndex].querySelector('img').src;
    popupImage.src = prevImgSrc;
    updateNavigationButtons();
  }
}

function showNextImage() {
  if (currentImageIndex < gallerySection.length - 1) {
    currentImageIndex++;
    const nextImgSrc = gallerySection[currentImageIndex].querySelector('img').src;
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
  if (currentImageIndex === gallerySection.length - 1) {
    nextButton.classList.add('hidden');
  } else {
    nextButton.classList.remove('hidden');
  }
}