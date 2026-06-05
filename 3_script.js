// ============================================
// MENÚ HAMBURGUESA
// ============================================
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');

// Toggle del menú hamburguesa
hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
    
    // Actualizar atributo aria-expanded para accesibilidad
    const isExpanded = hamburger.classList.contains('active');
    hamburger.setAttribute('aria-expanded', isExpanded);
});

// Cerrar menú al hacer clic en un enlace
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
        hamburger.setAttribute('aria-expanded', 'false');
    });
});

// Cerrar menú al hacer clic fuera del menú
document.addEventListener('click', (e) => {
    if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
        hamburger.setAttribute('aria-expanded', 'false');
    }
});

// ============================================
// BOTÓN VOLVER ARRIBA
// ============================================
const backToTopButton = document.getElementById('backToTop');

// Mostrar/ocultar botón al hacer scroll
window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
        backToTopButton.classList.add('visible');
    } else {
        backToTopButton.classList.remove('visible');
    }
});

// Scroll suave al hacer clic en el botón
backToTopButton.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// ============================================
// VALIDACIÓN DE FORMULARIO
// ============================================
const contactForm = document.getElementById('contactForm');
const nombreInput = document.getElementById('nombre');
const emailInput = document.getElementById('email');
const telefonoInput = document.getElementById('telefono');
const mensajeInput = document.getElementById('mensaje');

// Función para mostrar error
function showError(input, message) {
    const errorElement = document.getElementById(`${input.id}Error`);
    input.classList.add('error');
    errorElement.textContent = message;
    return false;
}

// Función para limpiar error
function clearError(input) {
    const errorElement = document.getElementById(`${input.id}Error`);
    input.classList.remove('error');
    errorElement.textContent = '';
    return true;
}

// Validar nombre
function validateNombre() {
    const nombre = nombreInput.value.trim();
    if (nombre === '') {
        return showError(nombreInput, 'El nombre es obligatorio');
    } else if (nombre.length < 3) {
        return showError(nombreInput, 'El nombre debe tener al menos 3 caracteres');
    } else {
        return clearError(nombreInput);
    }
}

// Validar email
function validateEmail() {
    const email = emailInput.value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    if (email === '') {
        return showError(emailInput, 'El correo electrónico es obligatorio');
    } else if (!emailRegex.test(email)) {
        return showError(emailInput, 'Ingresa un correo electrónico válido');
    } else {
        return clearError(emailInput);
    }
}

// Validar teléfono (opcional)
function validateTelefono() {
    const telefono = telefonoInput.value.trim();
    const telefonoRegex = /^[0-9]{10}$/;
    
    if (telefono !== '' && !telefonoRegex.test(telefono)) {
        return showError(telefonoInput, 'Ingresa un teléfono válido de 10 dígitos');
    } else {
        return clearError(telefonoInput);
    }
}

// Validar mensaje
function validateMensaje() {
    const mensaje = mensajeInput.value.trim();
    if (mensaje === '') {
        return showError(mensajeInput, 'El mensaje es obligatorio');
    } else if (mensaje.length < 10) {
        return showError(mensajeInput, 'El mensaje debe tener al menos 10 caracteres');
    } else {
        return clearError(mensajeInput);
    }
}

// Validar en tiempo real (blur)
nombreInput.addEventListener('blur', validateNombre);
emailInput.addEventListener('blur', validateEmail);
telefonoInput.addEventListener('blur', validateTelefono);
mensajeInput.addEventListener('blur', validateMensaje);

// Limpiar errores al escribir
nombreInput.addEventListener('input', () => clearError(nombreInput));
emailInput.addEventListener('input', () => clearError(emailInput));
telefonoInput.addEventListener('input', () => clearError(telefonoInput));
mensajeInput.addEventListener('input', () => clearError(mensajeInput));

// Validar al enviar el formulario
contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const isNombreValid = validateNombre();
    const isEmailValid = validateEmail();
    const isTelefonoValid = validateTelefono();
    const isMensajeValid = validateMensaje();
    
    if (isNombreValid && isEmailValid && isTelefonoValid && isMensajeValid) {
        // Aquí puedes agregar la lógica para enviar el formulario
        alert('¡Formulario enviado correctamente! Gracias por contactarnos.');
        contactForm.reset();
    }
});

// ============================================
// ANIMACIÓN DE SCROLL PARA SECCIONES
// ============================================
const sections = document.querySelectorAll('.section');

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

sections.forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(30px)';
    section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(section);
});

// ============================================
// NAVEGACIÓN SUAVE
// ============================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const headerOffset = 80;
            const elementPosition = target.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// ============================================
// HEADER CON SOMBRA AL HACER SCROLL
// ============================================
const header = document.querySelector('.header');

window.addEventListener('scroll', () => {
    if (window.pageYOffset > 50) {
        header.style.boxShadow = '0 4px 15px rgba(0, 0, 0, 0.2)';
    } else {
        header.style.boxShadow = '0 4px 6px rgba(0, 0, 0, 0.1)';
    }
});
