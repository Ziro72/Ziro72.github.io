const openFeedbackButton = document.getElementById('openContactButton');
const contactFormPopup = document.getElementById('contactFormPopup');
const closeFormButton = document.getElementById('closeFormButton');
const contactForm = document.getElementById('contactForm');
const submitButton = document.getElementById('submitButton');

const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const phoneInput = document.getElementById('phone');
const messageInput = document.getElementById('message');

const nameError = document.getElementById('nameError');
const emailError = document.getElementById('emailError');
const phoneError = document.getElementById('phoneError');
const messageError = document.getElementById('messageError');

nameInput.addEventListener('input', validateName);
emailInput.addEventListener('input', validateEmail);
phoneInput.addEventListener('input', validatePhone);
messageInput.addEventListener('input', validateMessage);

function validateName() {
  const nameRegex = /^[а-яА-ЯёЁa-zA-Z\s]+$/;
  if (!nameRegex.test(nameInput.value.trim())) {
    nameError.textContent = 'The name must contain only russian or english letters';
    return false;
  }
  nameError.textContent = '';
  return true;
}

function validateEmail() {
  const emailRegex = /^[a-zA-Z]+@[a-zA-Z]+(\.[a-zA-Z]{2,}){1,}$/;
  if (!emailRegex.test(emailInput.value.trim())) {
    emailError.textContent = 'Please enter a valid email address';
    return false;
  }
  emailError.textContent = '';
  return true;
}

function validatePhone() {
  const phoneRegex = /^\+?[0-9]{11,13}$/;
  if (!phoneRegex.test(phoneInput.value.trim())) {
    phoneError.textContent = 'Please enter a valid pjone number';
    return false;
  }
  phoneError.textContent = '';
  return true;
}

function validateMessage() {
  if (messageInput.value.trim() === '') {
    messageError.textContent = 'Write your message';
    return false;
  }
  messageError.textContent = '';
  return true;
}

contactForm.addEventListener('submit', (event) => {
  event.preventDefault();
  resetErrors();
  
  const isNameValid = validateName();
  const isEmailValid = validateEmail();
  const isPhoneValid = validatePhone();
  const isMessageValid = validateMessage();
  
  if (isNameValid && isEmailValid && isPhoneValid && isMessageValid) {
    submitForm();
  }
});

openFeedbackButton.addEventListener('click', () => {
  contactFormPopup.classList.add('active');
  document.body.style.overflow = 'hidden';
});

closeFormButton.addEventListener('click', closeFeedbackPopup);
contactFormPopup.addEventListener('click', (event) => {
  if (event.target === contactFormPopup) {
    closeFeedbackPopup();
  }
});

function resetErrors() {
  nameError.textContent = '';
  emailError.textContent = '';
  phoneError.textContent = '';
  messageError.textContent = '';
}

function closeFeedbackPopup() {
  contactFormPopup.classList.remove('active');
  document.body.style.overflow = '';
}

function submitForm() {
  submitButton.textContent = 'Отправляем...';
  submitButton.classList.add('sending');
  submitButton.disabled = true;
  const formData = {
    name: nameInput.value.trim(),
    email: emailInput.value.trim(),
    phone: phoneInput.value.trim(),
    message: messageInput.value.trim()
  };
  setTimeout(() => {
    fetch('https://jsonplaceholder.typicode.com/posts', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(formData)
    })
    .then(response => response.json())
    .then(data => {
      submitButton.textContent = 'Успешно отправлено!';
      submitButton.classList.remove('sending');
      submitButton.classList.add('success');
      contactForm.reset();
      setTimeout(closeFeedbackPopup, 2000);
    })
    .catch(error => {
      submitButton.textContent = 'Ошибка! Попробуйте снова';
      submitButton.classList.remove('sending');
      submitButton.disabled = false;
    });  
    contactForm.reset();
    setTimeout(closeFeedbackPopup, 2000);
  }, 1500);
}