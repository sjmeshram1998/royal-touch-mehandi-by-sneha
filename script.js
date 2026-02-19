$(document).ready(function(){

  $('.owl-carousel').owlCarousel({
    loop: true,
    margin: 10,
    nav: true,
    autoplay: true,
    autoplayTimeout: 3000,
    responsive:{
        0:{ items:1 },
        600:{ items:2 },
        1000:{ items:4 }
    }
  });

  $('.testimonial-carousel').owlCarousel({
    loop: true,
    margin: 20,
    nav: false,
    dots: true,
    autoplay: true,
    autoplayTimeout: 4000,
    items: 1
  });

});
