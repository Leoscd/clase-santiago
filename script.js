// Manejo de secciones expandibles de servicios
document.addEventListener('DOMContentLoaded', function() {
    const servicioCards = document.querySelectorAll('.servicio-card');
    const servicioDetalle = document.getElementById('servicio-detalle');
    const detalleContents = document.querySelectorAll('.detalle-content');
    const closeBtns = document.querySelectorAll('.close-btn');

    // Función para cerrar todos los detalles
    function closeAllDetails() {
        servicioDetalle.classList.remove('active');
        detalleContents.forEach(content => {
            content.classList.remove('active');
        });
        servicioCards.forEach(card => {
            card.style.border = 'none';
        });
    }

    // Click en las tarjetas de servicio
    servicioCards.forEach(card => {
        card.addEventListener('click', function() {
            const servicio = this.getAttribute('data-servicio');
            const detalleActivo = document.getElementById(`detalle-${servicio}`);
            
            // Si el detalle ya está activo, cerrarlo
            if (detalleActivo.classList.contains('active')) {
                closeAllDetails();
            } else {
                // Cerrar cualquier otro detalle y abrir el seleccionado
                closeAllDetails();
                servicioDetalle.classList.add('active');
                detalleActivo.classList.add('active');
                
                // Resaltar la tarjeta seleccionada
                this.style.border = '3px solid #3498db';
                
                // Scroll suave hacia el detalle
                setTimeout(() => {
                    detalleActivo.scrollIntoView({ 
                        behavior: 'smooth', 
                        block: 'nearest' 
                    });
                }, 100);
            }
        });
    });

    // Botones de cerrar
    closeBtns.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.stopPropagation();
            closeAllDetails();
        });
    });

    // Smooth scroll para navegación
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                const offsetTop = targetElement.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Manejo del formulario de contacto
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Obtener datos del formulario
            const formData = new FormData(this);
            const data = {};
            formData.forEach((value, key) => {
                data[key] = value;
            });
            
            // Simulación de envío (aquí deberías integrar tu backend o servicio de email)
            alert('¡Gracias por tu consulta! Te contactaremos pronto.\n\nDatos recibidos:\nNombre: ' + data.nombre + '\nEmail: ' + data.email);
            
            // Limpiar formulario
            this.reset();
        });
    }

    // Efecto parallax suave en el hero
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const hero = document.querySelector('.hero');
        if (hero && scrolled < hero.offsetHeight) {
            hero.style.transform = `translateY(${scrolled * 0.5}px)`;
        }
    });

    // Animación de aparición para elementos al hacer scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observar elementos de la galería y tarjetas
    document.querySelectorAll('.proyecto-item, .servicio-card').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});