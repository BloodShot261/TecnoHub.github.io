document.addEventListener('DOMContentLoaded', () => {
    // 1. Lógica del Botón Desplegable
    const toggleBtn = document.getElementById('toggleServiciosBtn');
    const contenido = document.getElementById('serviciosContenido');

    if (toggleBtn && contenido) {
        toggleBtn.addEventListener('click', () => {
            // Alternar la clase 'mostrar' en el contenido
            contenido.classList.toggle('mostrar');
            
            // Cambiar el texto del botón
            if (contenido.classList.contains('mostrar')) {
                toggleBtn.textContent = 'Ocultar Servicios';
                // Desplazamiento suave al contenido después de mostrarlo
                setTimeout(() => {
                    contenido.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }, 500); // Pequeño retraso para que la animación CSS comience
            } else {
                toggleBtn.textContent = 'Mostrar Portafolio Completo';
            }
        });
    }


    // 2. Animación de aparición al hacer scroll (FADE-IN)
    const faders = document.querySelectorAll('.fade-in');

    const appearOptions = {
        threshold: 0.3,
        rootMargin: "0px 0px -50px 0px"
    };

    const appearOnScroll = new IntersectionObserver(function(entries, appearOnScroll) {
        entries.forEach(entry => {
            if (!entry.isIntersecting) {
                return;
            } else {
                entry.target.classList.add('visible');
                appearOnScroll.unobserve(entry.target);
            }
        });
    }, appearOptions);

    faders.forEach(fader => {
        appearOnScroll.observe(fader);
    });

    // 3. Desplazamiento suave para enlaces de navegación
    document.querySelectorAll('nav a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();

            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

    // 4. Pequeña animación para los cards de servicio al cargar 
    const serviceCards = document.querySelectorAll('.service-cards .card');
    serviceCards.forEach((card, index) => {
        card.style.opacity = 0;
        card.style.transform = 'translateY(20px)';
        setTimeout(() => {
            card.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
            card.style.opacity = 1;
            card.style.transform = 'translateY(0)';
        }, 100 * index + 800);
    });
});