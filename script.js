const loader = document.querySelector('.page-loader');
window.addEventListener('load', () => setTimeout(() => loader?.classList.add('loaded'), 350));

const glow = document.querySelector('.cursor-glow');
if (glow && window.matchMedia('(pointer:fine)').matches) {
  window.addEventListener('mousemove', (event) => {
    glow.style.left = `${event.clientX}px`;
    glow.style.top = `${event.clientY}px`;
  }, { passive: true });
}

const menuToggle = document.querySelector('.menu-toggle');
const menu = document.querySelector('.menu');
if (menuToggle && menu) {
  menuToggle.addEventListener('click', () => {
    const opened = menu.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', opened ? 'true' : 'false');
  });
  menu.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
    menu.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
  }));
}

const revealItems = document.querySelectorAll('section, .stat-card, .feature-card, .program-card, .gallery-grid img');
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('active');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.14 });
revealItems.forEach((item) => { item.classList.add('reveal'); observer.observe(item); });

const countEl = document.querySelector('[data-count]');
let counted = false;
const countObserver = new IntersectionObserver((entries) => {
  if (!entries[0].isIntersecting || counted || !countEl) return;
  counted = true;
  const target = Number(countEl.dataset.count || 0);
  let current = 0;
  const timer = setInterval(() => {
    current += 1;
    countEl.textContent = `+${current}`;
    if (current >= target) clearInterval(timer);
  }, 35);
}, { threshold: .7 });
if (countEl) countObserver.observe(countEl);

const createParticles = () => {
  const amount = window.innerWidth < 768 ? 8 : 18;
  for (let index = 0; index < amount; index += 1) {
    const particle = document.createElement('span');
    particle.className = 'particle';
    particle.style.left = `${Math.random() * 100}vw`;
    particle.style.animationDuration = `${8 + Math.random() * 10}s`;
    particle.style.animationDelay = `${Math.random() * 6}s`;
    document.body.appendChild(particle);
  }
};
createParticles();

const heroVisual = document.querySelector('.hero-visual');
let ticking = false;
window.addEventListener('scroll', () => {
  if (!heroVisual || ticking || window.innerWidth < 981) return;
  ticking = true;
  window.requestAnimationFrame(() => {
    heroVisual.style.transform = `translateY(${window.scrollY * 0.03}px)`;
    ticking = false;
  });
}, { passive: true });

const navLinks = document.querySelectorAll('.menu a');
const sections = [...navLinks].map(a => document.querySelector(a.getAttribute('href'))).filter(Boolean);
const navObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    navLinks.forEach((link) => link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`));
  });
}, { rootMargin: '-40% 0px -55% 0px' });
sections.forEach(section => navObserver.observe(section));

const filterButtons = document.querySelectorAll('.filter-btn');
const galleryImages = document.querySelectorAll('.gallery-grid img');
filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    filterButtons.forEach(btn => btn.classList.remove('active'));
    button.classList.add('active');
    const filter = button.dataset.filter;
    galleryImages.forEach((img) => img.classList.toggle('hidden', filter !== 'all' && img.dataset.category !== filter));
  });
});

galleryImages.forEach((img) => {
  img.addEventListener('click', () => {
    const lightbox = document.createElement('div');
    lightbox.className = 'lightbox';
    lightbox.innerHTML = `<button type="button" aria-label="Fechar imagem">Fechar</button><img src="${img.src}" alt="${img.alt}">`;
    document.body.appendChild(lightbox);
    lightbox.addEventListener('click', (event) => {
      if (event.target === lightbox || event.target.tagName === 'BUTTON') lightbox.remove();
    });
  });
});

const backToTop = document.querySelector('.back-to-top');
window.addEventListener('scroll', () => backToTop?.classList.toggle('show', window.scrollY > 600), { passive: true });
backToTop?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));


const assistantMessages = [
  ['Olá, futuro atleta!', 'Queres treinar judo?'],
  ['Treinos activos', 'Manhã 06h às 08h e noite 18h às 20h.'],
  ['Inscrição aberta', 'Fala connosco pelo WhatsApp.'],
  ['Nidan do Cazenga', 'Disciplina hoje, vitória amanhã.']
];
const assistantBubbles = document.querySelectorAll('.assistant-bubble');
let assistantIndex = 0;
setInterval(() => {
  assistantIndex = (assistantIndex + 1) % assistantMessages.length;
  assistantBubbles.forEach((bubble) => {
    const strong = bubble.querySelector('strong');
    const span = bubble.querySelector('span');
    if (!strong || !span) return;
    bubble.style.opacity = '0';
    setTimeout(() => {
      strong.textContent = assistantMessages[assistantIndex][0];
      span.textContent = assistantMessages[assistantIndex][1];
      bubble.style.opacity = '1';
    }, 220);
  });
}, 4200);
