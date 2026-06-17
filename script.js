document.addEventListener('DOMContentLoaded', () => {
    // Nav Menu Active State
    const navItems = document.querySelectorAll('.nav-item');
    
    navItems.forEach(item => {
        item.addEventListener('click', (e) => {
            // Prevent default link behavior if href="#"
            if(item.getAttribute('href') === '#') {
                e.preventDefault();
            }
            
            // Don't apply to logout
            if(item.classList.contains('logout')) return;

            // Remove active from all
            document.querySelectorAll('.nav-menu .nav-item').forEach(nav => {
                nav.classList.remove('active');
            });
            
            // Add active to clicked
            item.classList.add('active');
        });
    });

    // Category Filter Active State
    const filterBtns = document.querySelectorAll('.filter-btn');
    
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.filter-btn').forEach(f => f.classList.remove('active'));
            btn.classList.add('active');
        });
    });

    // Carousel Navigation
    const carouselContainer = document.getElementById('might-like');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');

    if (carouselContainer && prevBtn && nextBtn) {
        // Scroll amount is roughly one card width + gap
        const scrollAmount = 180; 

        nextBtn.addEventListener('click', () => {
            carouselContainer.scrollBy({ left: scrollAmount, behavior: 'smooth' });
        });

        prevBtn.addEventListener('click', () => {
            carouselContainer.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
        });
    }

    // Optional: Mouse drag to scroll for carousels
    const carousels = document.querySelectorAll('.carousel-container');
    
    carousels.forEach(carousel => {
        let isDown = false;
        let startX;
        let scrollLeft;

        carousel.addEventListener('mousedown', (e) => {
            isDown = true;
            carousel.style.cursor = 'grabbing';
            startX = e.pageX - carousel.offsetLeft;
            scrollLeft = carousel.scrollLeft;
        });

        carousel.addEventListener('mouseleave', () => {
            isDown = false;
            carousel.style.cursor = 'pointer';
        });

        carousel.addEventListener('mouseup', () => {
            isDown = false;
            carousel.style.cursor = 'pointer';
        });

        carousel.addEventListener('mousemove', (e) => {
            if (!isDown) return;
            e.preventDefault();
            const x = e.pageX - carousel.offsetLeft;
            const walk = (x - startX) * 2; // Scroll-fast
            carousel.scrollLeft = scrollLeft - walk;
        });
    });

    // Initialize Lucide Icons
    lucide.createIcons();
});
