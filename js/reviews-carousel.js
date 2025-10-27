document.addEventListener('DOMContentLoaded', function() {
    var splide = new Splide('#reviews-splide', {
        type: 'loop',
        perPage: 3,
        perMove: 1,
        focus: 'center',
        autoplay: true,
        interval: 4000,
        gap: '30px',
        pagination: false,
        arrows: true,
        breakpoints: {
            1024: {
                perPage: 1,
                gap: '20px',
                focus: 0,
            }
        }
    });

    splide.mount();
});