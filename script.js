// FreshGo - Lógica de interactividad básica

document.addEventListener('DOMContentLoaded', () => {
    console.log("FreshGo Cargado correctamente");

    // Efecto de scroll en Header
    window.addEventListener('scroll', () => {
        const header = document.querySelector('header');
        if (window.scrollY > 50) {
            header.style.padding = '10px 0';
            header.style.background = 'rgba(255, 255, 255, 0.95)';
            header.style.backdropFilter = 'blur(10px)';
        } else {
            header.style.padding = '15px 0';
            header.style.background = '#ffffff';
            header.style.backdropFilter = 'none';
        }
    });

    // Gestión del carrito (simulada)
    const cartCount = document.querySelector('.cart-count');
    const addButtons = document.querySelectorAll('.btn-add');

    addButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            // Si el botón es el de "Ver Detalles", no incrementamos carrito
            if (btn.tagName === 'A') return;

            let count = parseInt(cartCount.innerText);
            cartCount.innerText = count + 1;
            
            // Animación feedback
            btn.innerText = '¡Añadido!';
            btn.style.background = '#27ae60';
            
            setTimeout(() => {
                btn.innerText = 'Añadir al Carrito';
                btn.style.background = '#2ecc71';
            }, 1000);
        });
    });

    // Filtro de categorías simple (Visual)
    const categoryCards = document.querySelectorAll('.category-card');
    categoryCards.forEach(card => {
        card.addEventListener('click', () => {
            const category = card.querySelector('h3').innerText;
            alert(`Filtrando por: ${category} (Funcionalidad en desarrollo)`);
        });
    });
});
