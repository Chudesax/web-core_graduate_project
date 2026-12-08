const burgerOpen = document.querySelector(".upper-menu__burger");
console.log(burgerOpen);

const burgerClose = document.querySelector(".side-menu__close");
console.log(burgerClose);

const sideMenu = document.querySelector(".side-menu");
console.log(sideMenu);

burgerOpen.addEventListener("click", () => {
  sideMenu.classList.add("side-menu--active");
  document.body.style.overflow = "hidden";
  console.log(`click`);
});

burgerClose.addEventListener("click", () => {
  sideMenu.classList.remove("side-menu--active");
  document.body.style.overflow = "";
  console.log(`click`);
});
