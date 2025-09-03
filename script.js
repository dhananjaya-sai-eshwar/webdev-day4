// Theme toggle with localStorage
const themeToggle = document.getElementById('themeToggle');
const body = document.body;
if (localStorage.getItem('theme') === 'dark') {
  body.classList.add('dark');
  themeToggle.textContent = '😎';
  themeToggle.title = 'Light Mode';
}
themeToggle.addEventListener('click', () => {
  body.classList.toggle('dark');
  if (body.classList.contains('dark')) {
    themeToggle.textContent = '😎';
    themeToggle.title = 'Light Mode';
    localStorage.setItem('theme', 'dark');
  } else {
    themeToggle.textContent = '🌚';
    themeToggle.title = 'Dark Mode';
    localStorage.setItem('theme', 'light');
    
  }
});

// Real-time clock
function updateClock() {
  const clock = document.getElementById('clock');
  if (clock) {
    const now = new Date();
    clock.textContent = now.toLocaleTimeString();
  }
}
setInterval(updateClock, 1000);
updateClock();

// Dynamic greeting
const greeting = document.getElementById('greeting');
if (greeting) {
  const hour = new Date().getHours();
  let greetText = "Hello";
  if (hour < 12) greetText = "Good Morning";
  else if (hour < 18) greetText = "Good Afternoon";
  else greetText = "Good Evening";
  greeting.textContent = greetText;
}

// Counter
let count = 0;
const counterValue = document.getElementById('counterValue');
const increment = document.getElementById('increment');
const decrement = document.getElementById('decrement');
if (counterValue && increment && decrement) {
  increment.addEventListener('click', () => {
    count++;
    counterValue.textContent = count;
  });
  decrement.addEventListener('click', () => {
    count--;
    counterValue.textContent = count;
  });
}

// Dropdown menu
const dropdownBtn = document.getElementById('dropdownBtn');
const dropdownMenu = document.getElementById('dropdownMenu');
if (dropdownBtn && dropdownMenu) {
  dropdownBtn.addEventListener('click', () => {
    dropdownMenu.classList.toggle('hidden');
  });
  document.addEventListener('click', (e) => {
    if (!dropdownBtn.contains(e.target) && !dropdownMenu.contains(e.target)) {
      dropdownMenu.classList.add('hidden');
    }
  });
}

// FAQ toggle
document.querySelectorAll('.faq-question').forEach(btn => {
  btn.addEventListener('click', () => {
    const answer = btn.nextElementSibling;
    const expanded = btn.getAttribute('aria-expanded') === 'true';
    btn.setAttribute('aria-expanded', !expanded);
    answer.classList.toggle('hidden');
  });
});

// Image slider
const images = ['images/img1.jpg', 'images/img2.jpg', 'images/img3.jpg'];
let imgIndex = 0;
const sliderImg = document.getElementById('sliderImg');
const prevImg = document.getElementById('prevImg');
const nextImg = document.getElementById('nextImg');
function showImg(idx) {
  if (sliderImg) {
    sliderImg.src = images[idx];
  }
}
if (sliderImg && prevImg && nextImg) {
  prevImg.addEventListener('click', () => {
    imgIndex = (imgIndex - 1 + images.length) % images.length;
    showImg(imgIndex);
  });
  nextImg.addEventListener('click', () => {
    imgIndex = (imgIndex + 1) % images.length;
    showImg(imgIndex);
  });
  showImg(imgIndex);
}

// Show/Hide password (login form)
const showPassword = document.getElementById('showPassword');
const passwordInput = document.getElementById('password');
if (showPassword && passwordInput) {
  showPassword.addEventListener('change', function() {
    passwordInput.type = showPassword.checked ? 'text' : 'password';
  });
}

// Progress bar animation (about page)
document.querySelectorAll('.progress-bar').forEach(bar => {
  const fill = bar.querySelector('.progress-fill');
  const percent = bar.getAttribute('data-progress');
  setTimeout(() => {
    fill.style.width = percent + '%';
  }, 500);
});

// Login form validation (index.html)
const loginForm = document.getElementById('loginForm');
if (loginForm) {
  loginForm.addEventListener('submit', function(e) {
    e.preventDefault();
    let valid = true;
    const email = loginForm.email;
    const password = loginForm.password;
    const emailError = document.getElementById('emailError');
    const passwordError = document.getElementById('passwordError');
    emailError.textContent = '';
    passwordError.textContent = '';
    if (!email.value.match(/[^@\s]+@[^@\s]+\.[^@\s]+/)) {
      emailError.textContent = 'Enter a valid email.';
      valid = false;
    }
    if (password.value.length < 6) {
      passwordError.textContent = 'Password must be at least 6 characters.';
      valid = false;
    }
    if (valid) {
      document.getElementById('formMessage').textContent = 'Login Successful!';
      loginForm.reset();
    }
  });
}

// Contact form validation (contact.html)
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', function(e) {
    e.preventDefault();
    let valid = true;
    function showError(id, msg) {
      document.getElementById(id).textContent = msg;
      if (msg) valid = false;
    }
    showError('nameError', contactForm.name.value.trim() ? '' : 'Name required.');
    showError('emailError', contactForm.email.value.match(/[^@\s]+@[^@\s]+\.[^@\s]+/) ? '' : 'Valid email required.');
    showError('phoneError', contactForm.phone.value.match(/^[0-9]{10,}$/) ? '' : 'Valid phone required.');
    showError('subjectError', contactForm.subject.value.trim() ? '' : 'Subject required.');
    showError('topicError', contactForm.topic.value ? '' : 'Select a topic.');
    showError('contactMethodError', contactForm.contactMethod.value ? '' : 'Choose a contact method.');
    showError('messageError', contactForm.message.value.trim() ? '' : 'Message required.');
    if (valid) {
      document.getElementById('formMessage').textContent = 'Form Submitted Successfully!';
      contactForm.reset();
    }
  });
}