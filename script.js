// Мобильное бургер-меню
const burger = document.querySelector('.burger');
const navMenu = document.querySelector('.nav-menu');

if (burger && navMenu) {
    burger.addEventListener('click', () => {
        const isOpen = navMenu.classList.toggle('active');
        burger.setAttribute('aria-expanded', String(isOpen));
    });

    document.querySelectorAll('.nav-menu a').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            burger.setAttribute('aria-expanded', 'false');
        });
    });
}

// Валидация email и обработка формы обратной связи
const form = document.getElementById('contactForm');
const nameInput = document.getElementById('nameInput');
const emailInput = document.getElementById('emailInput');
const messageInput = document.getElementById('messageInput');
const emailError = document.getElementById('emailError');
const formStatus = document.getElementById('formStatus');

function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim());
}

if (emailInput && emailError) {
    emailInput.addEventListener('input', () => {
        const value = emailInput.value.trim();
        if (value.length > 0 && !isValidEmail(value)) {
            emailError.classList.add('show');
            emailInput.classList.add('invalid');
        } else {
            emailError.classList.remove('show');
            emailInput.classList.remove('invalid');
        }
    });
}

if (form) {
    form.addEventListener('submit', (event) => {
        event.preventDefault();

        const emailValue = emailInput.value.trim();
        if (!emailValue.includes('@') || !isValidEmail(emailValue)) {
            emailError.classList.add('show');
            emailInput.classList.add('invalid');
            emailInput.focus();
            if (formStatus) {
                formStatus.classList.remove('show');
            }
            return;
        }

        const senderName = nameInput.value.trim() || 'Гость';
        emailError.classList.remove('show');
        emailInput.classList.remove('invalid');

        if (formStatus) {
            formStatus.textContent = `Спасибо, ${senderName}! Сообщение успешно проверено и подготовлено к отправке.`;
            formStatus.classList.add('show');
        }

        form.reset();
    });
}
