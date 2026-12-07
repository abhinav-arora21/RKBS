// ---------- Mobile menu ----------
const menuBtn = document.querySelector('.menu-btn');
const nav = document.getElementById('nav');
menuBtn.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuBtn.setAttribute('aria-expanded', open);
});
nav.addEventListener('click', e => {
  if (e.target.tagName === 'A') {
    nav.classList.remove('open');
    menuBtn.setAttribute('aria-expanded', false);
  }
});

// ---------- Hero slider ----------
const slides = [...document.querySelectorAll('.slide')];
const dotsBox = document.querySelector('.dots');
const slider = document.querySelector('.slider');
let current = 0;
let timer;

slides.forEach((_, i) => {
  const dot = document.createElement('button');
  dot.setAttribute('aria-label', 'Go to slide ' + (i + 1));
  dot.addEventListener('click', () => { show(i); restart(); });
  dotsBox.appendChild(dot);
});
const dots = [...dotsBox.children];

function show(i) {
  current = (i + slides.length) % slides.length;
  slides.forEach((s, n) => s.classList.toggle('active', n === current));
  dots.forEach((d, n) => d.classList.toggle('on', n === current));
}
function restart() {
  clearInterval(timer);
  // Autoplay is skipped if the visitor prefers reduced motion
  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    timer = setInterval(() => show(current + 1), 4500);
  }
}
document.querySelector('.prev').addEventListener('click', () => { show(current - 1); restart(); });
document.querySelector('.next').addEventListener('click', () => { show(current + 1); restart(); });
slider.addEventListener('mouseenter', () => clearInterval(timer));
slider.addEventListener('mouseleave', restart);
show(0);
restart();

// ---------- Enquiry form ----------
// Paste your Formspree form ID here (the part after /f/ in your form's URL).
// Create the form at formspree.io with the email rahularora12341234@gmail.com.
// While this is empty, the form opens WhatsApp with the message ready to send.
const FORMSPREE_ID = '';
const WHATSAPP = '919971644498';

const form = document.getElementById('enquiry');
const status = document.getElementById('status');

function say(text, isError) {
  status.textContent = text;
  status.classList.toggle('err', !!isError);
}

form.addEventListener('submit', async e => {
  e.preventDefault();
  const name = form.name.value.trim();
  const phone = form.phone.value.trim();
  const message = form.message.value.trim();

  if (!name || !message) return say('Please enter your name and what you are looking for.', true);
  if (!/^[0-9+\s-]{10,15}$/.test(phone)) return say('Please enter a valid phone number.', true);

  if (!FORMSPREE_ID) {
    const text = `Radhe Radhe! I am ${name} (${phone}). ${message}`;
    window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`, '_blank');
    return say('Opening WhatsApp so you can send your enquiry.');
  }

  say('Sending...');
  try {
    const res = await fetch('https://formspree.io/f/' + FORMSPREE_ID, {
      method: 'POST',
      headers: { 'Accept': 'application/json' },
      body: new FormData(form)
    });
    if (!res.ok) throw new Error('Request failed');
    form.reset();
    say('Thank you! We will call or message you soon. Radhe Radhe.');
  } catch (err) {
    say('Could not send. Please message us on WhatsApp instead.', true);
  }
});
