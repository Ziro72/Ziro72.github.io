const timedPopup = document.getElementById('timedPopup');
const closeTimedButton = document.getElementById('closeTimedButton');
const acceptOfferButton = document.getElementById('acceptButton');

const popupClosed = localStorage.getItem('timedPopupClosed');

if (!popupClosed) {
  setTimeout(() => {
    timedPopup.classList.add('active');
    document.body.style.overflow = 'hidden';
  }, 20000);
}

closeTimedButton.addEventListener('click', closeTimedPopup);
timedPopup.addEventListener('click', (event) => {
  if (event.target === timedPopup) {
    closeTimedPopup();
  }
});

acceptOfferButton.addEventListener('click', () => {
  alert('Thank you for your interest in our product!');
  closeTimedPopup();
});

function closeTimedPopup() {
  timedPopup.classList.remove('active');
  document.body.style.overflow = '';
  localStorage.setItem('timedPopupClosed', 'true');
}