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
  console.log(`click closeMenu`);
}

burgerClose.addEventListener("click", closeMenu);
blur.addEventListener("click", closeMenu);

/* document.addEventListener("keydown", (event) => {
  if (
    event.key === "Escape" &&
    sideMenu.classList.contains("side-menu--active")
  ) {
    closeMenu();
    burgerOpen.focus();
  }
}); */

// ordercalls

const ordercallsOpen = document.querySelector(".side-menu__msg");
console.log(ordercallsOpen);

const ordercallsClose = document.querySelector(".ordercalls__close");
console.log(ordercallsClose);

const ordercalls = document.querySelector(".ordercalls");
console.log(ordercalls);

const upperMenuMsg = document.querySelector(".upper-menu__msg");
console.log(upperMenuMsg);

// закрыть бургер
// открыть форму связи
// заблокировать скролл
// активировать закрытие

function openOrderCalls() {
  closeMenu();
  closeFeedback();
  ordercalls.classList.add("ordercalls--active");
  blur.style.display = "block";
  document.body.style.overflow = "hidden";
  console.log(`click openOrderCalls`);
}

function closeOrderCalls() {
  ordercalls.classList.remove("ordercalls--active");
  blur.style.display = "none";
  document.body.style.overflow = "";
  console.log(`click closeMenu`);
}

ordercallsOpen.addEventListener("click", openOrderCalls);
upperMenuMsg.addEventListener("click", openOrderCalls);
ordercallsClose.addEventListener("click", closeOrderCalls);

blur.addEventListener("click", closeOrderCalls);

//feedback

const feedbackOpen = document.querySelector(".side-menu__phone");
console.log(feedbackOpen);

const feedbackUpperOpen = document.querySelector(".upper-menu__phone");
console.log(feedbackUpperOpen);

const feedbackClose = document.querySelector(".feedback__close");
console.log(feedbackClose);

const feedbackWindow = document.querySelector(".feedback");
console.log(feedbackWindow);

function openFeedback() {
  closeMenu();
  closeOrderCalls();
  feedbackWindow.classList.add("feedback--active");
  blur.style.display = "block";
  document.body.style.overflow = "hidden";
  console.log(`click openFeedback`);
}

function closeFeedback() {
  feedbackWindow.classList.remove("feedback--active");
  blur.style.display = "none";
  document.body.style.overflow = "";
  console.log(`click closeFeedback`);
}

feedbackOpen.addEventListener("click", openFeedback);
feedbackUpperOpen.addEventListener("click", openFeedback);
feedbackClose.addEventListener("click", closeFeedback);

blur.addEventListener("click", closeFeedback);

document.addEventListener("keydown", (event) => {
  if (
    event.key === "Escape" &&
    (ordercalls.classList.contains("side-menu--active") ||
      ordercalls.classList.contains("ordercalls--active") ||
      feedbackWindow.classList.contains("feedback--active"))
  ) {
    closeOrderCalls();
    closeFeedback();
    closeMenu();
  }
});
