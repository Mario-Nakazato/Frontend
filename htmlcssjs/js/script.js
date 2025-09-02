// script.js

document.addEventListener('DOMContentLoaded', () => {
  // Formulário de contato
  const form = document.getElementById('contactForm');
  const feedback = document.getElementById('formFeedback');

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    // Captura valores
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const message = form.message.value.trim();

    if (!name || !email || !message) {
      feedback.textContent = 'Por favor, preencha todos os campos.';
      feedback.style.color = 'red';
      return;
    }

    feedback.textContent = `Obrigado, ${name}! Sua mensagem foi recebida.`;
    feedback.style.color = 'green';

    form.reset();
  });

  // Ativar link ativo do menu
  const page = document.body.dataset.page;
  const navLinks = document.querySelectorAll('nav .nav-links a');
  navLinks.forEach(link => {
    if (link.textContent.toLowerCase() === page) {
      link.classList.add('active');
    }
  });
});
