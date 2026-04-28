
const menuToggle = document.getElementById('menuToggle');
const mainNav = document.getElementById('mainNav');
const leadForm = document.getElementById('leadForm');
const formMessage = document.getElementById('formMessage');
const cpfInput = document.getElementById('cpf');
const phoneInput = document.getElementById('telefone');

menuToggle.addEventListener('click', () => {
    mainNav.classList.toggle('mobile-open');
});

document.querySelectorAll('.nav a').forEach(link => {
    link.addEventListener('click', () => {
        mainNav.classList.remove('mobile-open');
    });
});

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, { threshold: 0.15 });

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

function maskCPF(value) {
    return value
        .replace(/\D/g, '')
        .replace(/(\d{3})(\d)/, '$1.$2')
        .replace(/(\d{3})(\d)/, '$1.$2')
        .replace(/(\d{3})(\d{1,2})$/, '$1-$2')
        .slice(0, 14);
}

function maskPhone(value) {
    return value
        .replace(/\D/g, '')
        .replace(/(\d{2})(\d)/, '($1) $2')
        .replace(/(\d{5})(\d)/, '$1-$2')
        .slice(0, 15);
}

cpfInput.addEventListener('input', e => {
    e.target.value = maskCPF(e.target.value);
});

phoneInput.addEventListener('input', e => {
    e.target.value = maskPhone(e.target.value);
});

leadForm.addEventListener('submit', (e) => {
    e.preventDefault();
    formMessage.textContent = 'Solicitação enviada com sucesso. Em um projeto real, aqui você integraria com API, e-mail ou WhatsApp.';
    leadForm.reset();
});