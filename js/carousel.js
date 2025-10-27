document.addEventListener('DOMContentLoaded', function() {
    new Glide('.logo-carousel', {
        type: 'carousel',
        autoplay: 1000,
        hoverpause: true,
        perView: 6,
        gap: 40,
        animationDuration: 1800,
        breakpoints: {
            1024: {
                perView: 4,
                gap: 30
            },
            768: {
                perView: 3,
                gap: 20
            },
            480: {
                perView: 2,
                gap: 15
            }
        }
    }).mount();
});