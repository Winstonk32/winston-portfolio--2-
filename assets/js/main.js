/* EmailJS settings. Replace with your own values (see README.md). */
const EMAILJS = { publicKey: 'YOUR_PUBLIC_KEY', serviceId: 'YOUR_SERVICE_ID', templateId: 'YOUR_TEMPLATE_ID' };
const MAIL_TO = 'winstonkigonya4@gmail.com'; /* used when EmailJS is not set up */

const root = document.documentElement;
const $ = id => document.getElementById(id);

/* Theme (initial value is set by a small inline script in each page head) */
$('theme-toggle').addEventListener('click', () => {
  const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
  root.dataset.theme = next;
  try { localStorage.setItem('theme', next); } catch (e) {}
});

/* Mobile menu */
const navList = $('nav-list'), navToggle = $('nav-toggle');
function closeMenu(){ navList.classList.remove('open'); navToggle.setAttribute('aria-expanded', 'false'); }
navToggle.addEventListener('click', () => {
  navToggle.setAttribute('aria-expanded', navList.classList.toggle('open'));
});
navList.addEventListener('click', e => { if (e.target.closest('a')) closeMenu(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(); });

/* Header line and active section link (home page only) */
const header = $('header');
const onScroll = () => header.classList.toggle('scrolled', scrollY > 8);
addEventListener('scroll', onScroll, { passive: true }); onScroll();
if (document.body.classList.contains('is-home')) {
  const links = [...document.querySelectorAll('.nav__link')];
  const sections = [...document.querySelectorAll('main section[id]')];
  const setActive = () => {
    let cur = sections[0].id;
    sections.forEach(s => { if (scrollY >= s.offsetTop - header.offsetHeight - 120) cur = s.id; });
    links.forEach(l => l.classList.toggle('active', l.getAttribute('href') === '#' + cur));
  };
  addEventListener('scroll', setActive, { passive: true }); setActive();
}

/* Portrait fallback */
const portrait = $('portrait');
if (portrait) {
  const img = portrait.querySelector('img');
  const miss = () => portrait.classList.add('no-img');
  img.addEventListener('error', miss);
  if (img.complete && img.naturalWidth === 0) miss();
}


/* Scroll progress bar */
const progress = $('progress');
if (progress) {
  const upd = () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    progress.style.setProperty('--p', max > 0 ? Math.min(scrollY / max, 1) : 0);
  };
  addEventListener('scroll', upd, { passive: true }); upd();
}

/* Reveal elements once as they enter view; groups stagger */
document.querySelectorAll('[data-stagger]').forEach(g => {
  [...g.children].forEach((c, i) => { c.setAttribute('data-reveal', ''); c.style.setProperty('--d', i * 0.12 + 's'); });
});
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }), { threshold: 0.2, rootMargin: '0px 0px -8% 0px' });
  document.querySelectorAll('[data-reveal]').forEach(el => io.observe(el));
} else {
  document.querySelectorAll('[data-reveal]').forEach(el => el.classList.add('in'));
}

/* Year */
$('year').textContent = new Date().getFullYear();

/* Contact form */
const form = $('contact-form');
if (form) {
  const status = $('form-status'), btn = $('form-btn');
  const live = !Object.values(EMAILJS).some(v => v.startsWith('YOUR_'));
  const say = (m, t = '') => { status.textContent = m; status.className = 'form__status ' + t; };
  const rules = {
    'f-name': v => v.trim() ? '' : 'Enter your name.',
    'f-email': v => /^\S+@\S+\.\S+$/.test(v.trim()) ? '' : 'Enter a valid email address.',
    'f-msg': v => v.trim().length >= 10 ? '' : 'Write a message of at least 10 characters.'
  };
  const check = el => {
    const msg = rules[el.id](el.value);
    el.setAttribute('aria-invalid', msg ? 'true' : 'false');
    $('err-' + el.id.slice(2)).textContent = msg;
    return !msg;
  };
  form.querySelectorAll('input,textarea').forEach(el => el.addEventListener('blur', () => check(el)));
  form.addEventListener('submit', async e => {
    e.preventDefault();
    const fields = [...form.querySelectorAll('input,textarea')];
    const results = fields.map(check);
    if (results.includes(false)) { fields[results.indexOf(false)].focus(); return say('Fix the highlighted fields and try again.', 'err'); }
    const d = Object.fromEntries(new FormData(form));
    if (!live) {
      const body = encodeURIComponent(d.message + '\n\nFrom: ' + d.from_name + ' (' + d.from_email + ')');
      location.href = 'mailto:' + MAIL_TO + '?subject=' + encodeURIComponent('Message from ' + d.from_name) + '&body=' + body;
      return say('Opening your email app. Send the message from there.', 'ok');
    }
    btn.disabled = true; say('Sending...');
    try {
      emailjs.init({ publicKey: EMAILJS.publicKey });
      await emailjs.sendForm(EMAILJS.serviceId, EMAILJS.templateId, form);
      say('Message sent. I will reply soon.', 'ok'); form.reset();
      fields.forEach(f => f.removeAttribute('aria-invalid'));
    } catch (err) {
      say('The message did not send. Check your connection or email me directly.', 'err');
    } finally { btn.disabled = false; }
  });
}
