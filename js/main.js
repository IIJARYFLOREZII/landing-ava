$(document).ready(function(){

    // Botones pequeños
    $('.btn-ava-small').click(function(){
        $(this).siblings().removeClass('active'); // quitar active de los hermanos
        $(this).addClass('active');               // agregar al clickeado
    });

    // Botones grandes
    $('.btn-ava-large').click(function(){
        $(this).siblings().removeClass('active');
        $(this).addClass('active');
    });

    // Owl Carousel
    $(".owl-carousel").owlCarousel({
        loop: true,
        margin: 0,
        nav: true,
        dots: true,
        autoplay: true,
        autoplayTimeout: 3000,
        smartSpeed: 1200,
        autoplayHoverPause: true,
        navText: [
            '<i class="bi bi-chevron-left"></i>',
            '<i class="bi bi-chevron-right"></i>'
        ],
        responsive: {
            0: { items: 1 },
            600: { items: 2 },
            1000: { items: 3 }
        }
    });

    // Navbar: cambiar color del link activo
$('.nav-link').click(function(){
    $('.nav-link').removeClass('active');  // quitar active de todos
    $(this).addClass('active');            // agregar al clickeado
});

// Cerrar menú al hacer clic en un link
$('.navbar-nav .nav-link').on('click', function () {
    $('.navbar-collapse').collapse('hide');
});

});
