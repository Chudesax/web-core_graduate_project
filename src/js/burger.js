const burgerOpen = document.querySelector(".upper-menu__burger");
console.log(burgerOpen);

const burgerClose = document.querySelector(".side-menu__close");
console.log(burgerClose);

const sideMenu = document.querySelector(".side-menu");
console.log(sideMenu);

const blur = document.querySelector(".blur");
console.log(blur);

burgerOpen.addEventListener("click", () => {
  sideMenu.classList.add("side-menu--active");
  blur.style.display = "block";
  document.body.style.overflow = "hidden";
  console.log(`click`);
});

function closeMenu() {
  sideMenu.classList.remove("side-menu--active");
  blur.style.display = "none";
  document.body.style.overflow = "";
<<<<<<< HEAD
  console.log(`click`);
=======
}

burgerClose.addEventListener("click", closeMenu);
blur.addEventListener("click", closeMenu);

document.addEventListener("keydown", (event) => {
  if (
    event.key === "Escape" &&
    sideMenu.classList.contains("side-menu--active")
  ) {
    closeMenu();
    burgerOpen.focus();
  }
>>>>>>> 3d8b2d2 (бургер меню 768px)
});
