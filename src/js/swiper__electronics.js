import Swiper from "swiper/bundle";

let swiper = null;

function toggleSwiper() {
  if (window.innerWidth < 768) {
    if (swiper) return;

    swiper = new Swiper(".electronics__swiper", {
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
        el: ".electronics__pagination",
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

const electronics = document.querySelector(".electronics");
const electronicsList = electronics.querySelector(".electronics__list");
const showMoreButton = electronics.querySelector(".show-more");
const showMoreIcon = showMoreButton.querySelector(".show-more__icon");
const showMoreText = showMoreButton.querySelector(".show-more__text");

showMoreButton.addEventListener("click", () => {
  const expanded = electronicsList.classList.toggle("electronics__list--visible");

  showMoreButton.setAttribute("aria-expanded", String(expanded));
  showMoreIcon.classList.toggle("show-more__icon--rotated", expanded);
  showMoreText.textContent = expanded ? "Скрыть" : "Показать все";
});
