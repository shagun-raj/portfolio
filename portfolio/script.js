// Navbar scroll
const navbar = document.getElementById('navbar');
const backTop = document.getElementById('backToTop');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 40);
  backTop.classList.toggle('show', window.scrollY > 400);
});

// Mobile menu
const toggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');
toggle.addEventListener('click', () => navLinks.classList.toggle('open'));
navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => navLinks.classList.remove('open')));

// Active link on scroll
const sections = document.querySelectorAll('section[id]');
const links = navLinks.querySelectorAll('a');
window.addEventListener('scroll', () => {
  const y = window.scrollY + 120;
  sections.forEach(s => {
    if (y >= s.offsetTop && y < s.offsetTop + s.offsetHeight) {
      links.forEach(l => l.classList.toggle('active', l.getAttribute('href') === '#' + s.id));
    }
  });
});

// Reveal on scroll
const io = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('in');
      if (e.target.id === 'skills' || e.target.querySelector?.('.bar')) {
        e.target.querySelectorAll?.('.bar').forEach(b => b.classList.add('animate'));
      }
      io.unobserve(e.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// Animate skill bars when skills section enters
const skillsSection = document.getElementById('skills');
if (skillsSection) {
  const sIo = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.querySelectorAll('.bar').forEach(b => b.classList.add('animate'));
        sIo.unobserve(e.target);
      }
    });
  }, { threshold: 0.2 });
  sIo.observe(skillsSection);
}

// Back to top
backTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

// Contact form
const form = document.getElementById('contactForm');
form?.addEventListener('submit', (e) => {
  e.preventDefault();
  const btn = form.querySelector('button');
  const original = btn.innerHTML;
  btn.innerHTML = '<i class="fa-solid fa-check"></i> Message Sent!';
  form.reset();
  setTimeout(() => { btn.innerHTML = original; }, 2500);
});
