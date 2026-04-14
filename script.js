const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');
const navItems = Array.from(document.querySelectorAll('.nav-links a'));
const revealItems = Array.from(document.querySelectorAll('.reveal'));
const yearElement = document.querySelector('#year');
const contactForm = document.querySelector('.contact-form');
const formStatus = document.querySelector('[data-form-status]');
const contactEmail = document.body.dataset.contactEmail;

yearElement.textContent = new Date().getFullYear();

if (navToggle) {
  navToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });
}

navItems.forEach((link) => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    navToggle?.setAttribute('aria-expanded', 'false');
  });
});

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.18, rootMargin: '0px 0px -10% 0px' }
);

revealItems.forEach((item) => revealObserver.observe(item));

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const id = entry.target.id;
      navItems.forEach((link) => {
        link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
      });
    });
  },
  { threshold: 0.55 }
);

document.querySelectorAll('main section[id]').forEach((section) => sectionObserver.observe(section));

contactForm?.addEventListener('submit', (event) => {
  event.preventDefault();

  const formData = new FormData(contactForm);
  const name = String(formData.get('name') || '').trim();
  const email = String(formData.get('email') || '').trim();
  const message = String(formData.get('message') || '').trim();

  if (!name || !email || !message) {
    formStatus.textContent = 'Completá nombre, email y mensaje para dejar listo el contacto.';
    return;
  }

  if (!contactEmail || contactEmail === 'EMAIL_DE_NICOLE_AQUI') {
    formStatus.textContent = 'Reemplazá el email real de Nicole en el HTML para activar el envío por mail.';
    return;
  }

  const subject = encodeURIComponent(`Portfolio Nicole Leyria - ${name}`);
  const body = encodeURIComponent(`Nombre: ${name}\nEmail: ${email}\n\n${message}`);
  window.location.href = `mailto:${contactEmail}?subject=${subject}&body=${body}`;
  formStatus.textContent = 'Abriendo el cliente de correo para enviar tu mensaje.';
  contactForm.reset();
});