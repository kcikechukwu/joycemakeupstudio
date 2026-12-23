const phone = '2348107165245';

// Phone menu
const menu = document.getElementById('menu');
const menuBtn = document.querySelector('.menu-btn');

function toggleMenu(open) {
  menu.classList.toggle('open', open);
  menuBtn.setAttribute('aria-expanded', open);
  menuBtn.textContent = open ? 'Close' : 'Menu';
}

menuBtn.addEventListener('click', () => {
  toggleMenu(!menu.classList.contains('open'));
});

menu.addEventListener('click', (e) => {
  if (e.target.tagName === 'A') toggleMenu(false);
});

// Booking form: puts the answers in one message and opens WhatsApp
const form = document.getElementById('book-form');
const dateInput = document.getElementById('date');

// Stop people from picking a date that has passed
dateInput.min = new Date().toLocaleDateString('en-CA');

form.addEventListener('submit', (e) => {
  e.preventDefault();

  const name = document.getElementById('name').value.trim();
  const service = document.getElementById('service').value;
  const place = document.getElementById('place').value.trim();
  const message = document.getElementById('message').value.trim();

  let text = `Hello Joyce, my name is ${name}.\nI want to book: ${service}`;
  if (dateInput.value) text += `\nDate: ${dateInput.value}`;
  if (place) text += `\nLocation: ${place}`;
  if (message) text += `\n\n${message}`;

  window.open(`https://wa.me/${phone}?text=${encodeURIComponent(text)}`, '_blank');
});
