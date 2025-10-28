document.addEventListener('DOMContentLoaded', () => {
    // Scroll suave al hacer clic en "Agenda una Llamada"
    const botones = document.querySelectorAll('.btn-agendar');

    botones.forEach(boton => {
        boton.addEventListener('click', (e) => {
            e.preventDefault();
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    });

    // Inicializar intl-tel-input
    const phoneInput = document.querySelector("#mobile_code");
    if (phoneInput) {
        window.intlTelInput(phoneInput, {
            initialCountry: "pe",
            separateDialCode: true,
            preferredCountries: ["pe", "us", "mx"],
            utilsScript: "https://cdnjs.cloudflare.com/ajax/libs/intl-tel-input/17.0.8/js/utils.js"
        });
    }

    // Animación suave para FAQ
    document.querySelectorAll('.faq-item').forEach(item => {
        item.addEventListener('toggle', () => {
            const content = item.querySelector('.faq-content');
            if (item.open) {
                content.style.maxHeight = content.scrollHeight + 'px';
            } else {
                content.style.maxHeight = '0';
            }
        });
    });
});