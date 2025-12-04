// Aplikasi JavaScript utama
$(function() {
    var testimonials = [
        { name: 'Shanice Moore', title: 'Head of Growth' },
        { name: 'Jonathan Blake', title: 'CEO of Nextflow' },
        { name: 'Ricky Aprilia', title: 'Founder of Varibo' },
        { name: 'Andrea Martin', title: 'Founder of Bright Labs' },
        { name: 'Emily Carter', title: 'Chief Product Officer' },
    ];

    function setTestimonialActive(index) {
        var data = testimonials[index] || testimonials[0];
        $('.author-name').text(data.name);
        $('.author-title').text(data.title);
    }

    // Toggle menu mobile
    $('#mobileMenu').on('click', function() {
        $('#navMenu').toggleClass('active');
    });

    // Scroll halus ke anchor
    $('a[href^="#"]').on('click', function(e) {
        e.preventDefault();
        var target = $(this.getAttribute('href'));
        if (target.length) {
            $('html, body').animate(
                { scrollTop: target.offset().top - 80 },
                800
            );
        }
    });

    // Animasi klik kartu portfolio
    $('.portfolio-item').on('click', function() {
        var $card = $(this);
        $card.css('transform', 'scale(0.95)');
        setTimeout(function() {
            $card.css('transform', '');
        }, 200);
    });

    // Animasi muncul saat scroll
    var $window = $(window);
    function revealOnScroll() {
        $('.portfolio-item').each(function() {
            var elementTop = $(this).offset().top;
            var viewportBottom = $window.scrollTop() + $window.height();
            if (elementTop < viewportBottom - 100) {
                $(this).addClass('is-visible');
            }
        });
    }

    $window.on('scroll', revealOnScroll);

    // Status awal untuk animasi scroll
    $('.portfolio-item').addClass('scroll-reveal');
    $('.service-card').addClass('is-visible'); // selalu terlihat agar hover langsung aktif
    revealOnScroll();

    // Submit form newsletter
    $('.newsletter-form').on('submit', function(e) {
        e.preventDefault();
        alert('Thank you for subscribing!');
        $(this).find('input').val('');
    });

    // Klik avatar testimonial
    $('.avatar').on('click', function() {
        $('.avatar').removeClass('active');
        $(this).addClass('active');
        setTestimonialActive($(this).index());
    });

    // Set data awal testimonial sesuai avatar aktif
    var initialIndex = $('.avatar.active').index();
    setTestimonialActive(initialIndex >= 0 ? initialIndex : 0);
});
