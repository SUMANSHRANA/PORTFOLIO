// ── SKILLS DATA ──
const skills = [
  { name: "HTML5",       icon: "https://img.icons8.com/color/48/000000/html-5--v1.png" },
  { name: "CSS3",        icon: "https://img.icons8.com/color/48/000000/css3.png" },
  { name: "JavaScript",  icon: "https://img.icons8.com/color/48/000000/javascript--v1.png" },
  { name: "ReactJS",     icon: "https://img.icons8.com/external-tal-revivo-color-tal-revivo/48/000000/external-react-a-javascript-library-for-building-user-interfaces-logo-color-tal-revivo.png" },
  { name: "TailwindCSS", icon: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d5/Tailwind_CSS_Logo.svg/48px-Tailwind_CSS_Logo.png" },
  { name: "MongoDB",     icon: "https://img.icons8.com/color/48/000000/mongodb.png" },
  { name: "ExpressJS",   icon: "https://img.icons8.com/fluency/48/000000/node-js.png" },
  { name: "NodeJS",      icon: "https://img.icons8.com/color/48/000000/nodejs.png" },
  ,

  { name: "GitHub",      icon: "https://img.icons8.com/glyph-neue/48/ffffff/github.png" },
  
];

function renderSkills() {
  const container = document.getElementById('skillsContainer');
  container.innerHTML = skills.map(s => `
    <div class="bar">
      <div class="info">
        <img src="${s.icon}" alt="${s.name}" onerror="this.style.display='none'" />
        <span>${s.name}</span>
      </div>
    </div>
  `).join('');
}
renderSkills();

// ── TYPED.JS ──
new Typed('.typing-text', {
  strings: ['frontend development', 'backend development', 'web designing', 'MERN stack development', 'web development'],
  loop: true, typeSpeed: 55, backSpeed: 28, backDelay: 600
});

// ── PARTICLES ──
particlesJS('particles-js', {
  particles: {
    number: { value: 60, density: { enable: true, value_area: 800 } },
    color: { value: '#2506ad' },
    shape: { type: 'circle' },
    opacity: { value: 0.4, random: true },
    size: { value: 3, random: true },
    line_linked: { enable: true, distance: 150, color: '#7303a7', opacity: 0.3, width: 1 },
    move: { enable: true, speed: 2, direction: 'none', random: false, straight: false, out_mode: 'out' }
  },
  interactivity: {
    detect_on: 'canvas',
    events: { onhover: { enable: true, mode: 'grab' }, onclick: { enable: true, mode: 'push' } },
    modes: { grab: { distance: 140, line_linked: { opacity: 0.6 } }, push: { particles_nb: 3 } }
  },
  retina_detect: true
});

// ── NAV MENU ──
const menuBtn = document.getElementById('menu');
const navbar = document.querySelector('.navbar');
menuBtn.addEventListener('click', () => {
  menuBtn.classList.toggle('fa-times');
  navbar.classList.toggle('nav-toggle');
});

// ── SCROLL SPY + SCROLL TOP ──
const scrollTop = document.getElementById('scroll-top');
const sections = document.querySelectorAll('section[id]');
window.addEventListener('scroll', () => {
  if (window.scrollY > 60) scrollTop.classList.add('active');
  else scrollTop.classList.remove('active');

  menuBtn.classList.remove('fa-times');
  navbar.classList.remove('nav-toggle');

  let current = '';
  sections.forEach(section => {
    const sTop = section.offsetTop - 200;
    if (window.scrollY >= sTop) current = section.getAttribute('id');
  });
  document.querySelectorAll('.navbar ul li a').forEach(a => {
    a.classList.remove('active');
    if (a.getAttribute('href') === `#${current}`) a.classList.add('active');
  });
});

// ── SMOOTH SCROLL ──
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) { e.preventDefault(); target.scrollIntoView({ behavior: 'smooth' }); }
  });
});

// ── SCROLL REVEAL ──
const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); } });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal, .reveal-left').forEach(el => observer.observe(el));

// ── CONTACT FORM ──
document.getElementById('contact-form').addEventListener('submit', (e) => {
  e.preventDefault();
  alert('Thank you! Message received. (Configure EmailJS for live email sending.)');
  e.target.reset();
});
