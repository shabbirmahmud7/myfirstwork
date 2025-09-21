// Footer year
document.getElementById('year').textContent = new Date().getFullYear();

// Hero Swiper
new Swiper('.heroSwiper', {
  slidesPerView: 1,
  loop: true,
  pagination: { el: '.heroSwiper .swiper-pagination', clickable: true },
  navigation: { nextEl: '.heroSwiper .swiper-button-next', prevEl: '.heroSwiper .swiper-button-prev' },
  autoplay: { delay: 2500, disableOnInteraction: false }
});

// Testimonials Swiper
new Swiper('.testimonialsSwiper', {
  slidesPerView: 1,
  loop: true,
  spaceBetween: 20,
  pagination: { el: '.testimonialsSwiper .swiper-pagination', clickable: true },
  navigation: { nextEl: '.testimonialsSwiper .swiper-button-next', prevEl: '.testimonialsSwiper .swiper-button-prev' },
  autoplay: { delay: 4000, disableOnInteraction: false },
  breakpoints: {
    640: { slidesPerView: 1, spaceBetween: 10 },
    768: { slidesPerView: 1, spaceBetween: 20 },
    1024: { slidesPerView: 1, spaceBetween: 30 },
  },
});

