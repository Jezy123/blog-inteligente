document.addEventListener('DOMContentLoaded', () => {
    // Manejo de navegación activa
    const currentPath = window.location.pathname;
    document.querySelectorAll('nav a').forEach(link => {
        if (link.getAttribute('href') === currentPath) {
            link.classList.add('active');
        }
    });

    // Carga diferida de recursos
    if ('IntersectionObserver' in window) {
        const lazyLoader = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const element = entry.target;
                    element.src = element.dataset.src;
                    lazyLoader.unobserve(element);
                }
            });
        });

        document.querySelectorAll('[data-src]').forEach(el => {
            lazyLoader.observe(el);
        });
    }
});