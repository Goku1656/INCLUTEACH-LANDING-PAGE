document.getElementById('hamburger').addEventListener('click', () => {
  const menu = document.getElementById('menu');
  const hamburger = document.getElementById('hamburger');
  menu.classList.toggle('active');
  hamburger.classList.toggle('active');
  const isExpanded = hamburger.getAttribute('aria-expanded') === 'true';
  hamburger.setAttribute('aria-expanded', !isExpanded);
});

document.getElementById('contactForm').addEventListener('submit', (e) => {
  e.preventDefault();

  const nombre = document.getElementById('nombre');
  const email = document.getElementById('email');
  const mensaje = document.getElementById('mensaje');

  if (!nombre.value.trim()) {
    showModal('Por favor, ingresa tu nombre');
    nombre.focus();
    return;
  }
  if (!email.value.trim()) {
    showModal('Por favor, ingresa tu correo electrónico');
    email.focus();
    return;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
    showModal('Por favor, ingresa un correo electrónico válido');
    email.focus();
    return;
  }
  if (!mensaje.value.trim()) {
    showModal('Por favor, escribe un mensaje');
    mensaje.focus();
    return;
  }

  // Éxito
  document.getElementById('contactForm').reset();
  showModal('✅ Mensaje recibido. Nos comunicaremos contigo en breve.');
});

function showModal(message) {
  const modal = document.getElementById('modal');
  const modalMessage = document.getElementById('modalMessage');
  const closeBtn = document.getElementById('modalClose');

  modalMessage.textContent = message;
  modal.classList.add('show');

  closeBtn.onclick = () => {
    modal.classList.remove('show');
  };

  modal.addEventListener('click', (e) => {
    if (e.target === modal) modal.classList.remove('show');
  });
}

const menuLinks = document.querySelectorAll('.menu a');
menuLinks.forEach(link => {
  link.addEventListener('click', () => {
    const menu = document.getElementById('menu');
    const hamburger = document.getElementById('hamburger');
    if (menu.classList.contains('active')) {
      menu.classList.remove('active');
      hamburger.classList.remove('active');
      hamburger.setAttribute('aria-expanded', 'false');
    }
  });
});