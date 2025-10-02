document.getElementById('hero-btn').addEventListener('click', function() {
    document.getElementById('promo').scrollIntoView({ behavior: 'smooth' });
});

// Opcional: impedir envio real do formulário de contato
document.querySelector('.contact-content form').addEventListener('submit', function(e) {
    e.preventDefault();
    alert('Mensagem enviada! Entraremos em contato em breve.');
});