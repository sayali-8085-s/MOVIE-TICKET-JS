var swiper1 = new Swiper(".mySwiper1", {
      spaceBetween: 30,
      centeredSlides: true,
      autoplay: {
        delay: 5000,
        disableOnInteraction: false,
      },
      pagination: {
        el: ".swiper-pagination",
        clickable: true,
      },
      navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
      },
    });


    
    // aos

    //  AOS.init();

     AOS.init({
    duration: 1000,
    once: true
  });


    //  main2

  
// var swiper = new Swiper(".movieSwiper", {
//   slidesPerView: 5,
//   spaceBetween: 20,
//   loop: false
// });

