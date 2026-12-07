import Swiper from "swiper/bundle";

let swiper = null;

function toggleSwiper() {
  if (window.innerWidth < 768) {
    if (swiper) return;

    swiper = new Swiper(".prices__swiper", {
      slidesPerView: 1.2,
      loop: true,
      spaceBetween: 20,

      breakpoints: {
        425: {
          slidesPerView: 1.5,
          spaceBetween: 30,
        },

        535: {
          slidesPerView: 1.8,
          spaceBetween: 15,
        },

        650: {
          slidesPerView: 2.5,
          spaceBetween: 15,
        },
      },

      pagination: {
        el: ".prices__pagination",
        clickable: true,
      },
    });

    return;
  }

  if (swiper) {
    swiper.destroy(true, true);
    swiper = null;
  }
}

toggleSwiper();
window.addEventListener("resize", toggleSwiper);
