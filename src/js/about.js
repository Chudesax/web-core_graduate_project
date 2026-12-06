const about = document.querySelector(".services .about");
const aboutText = about.querySelector(".about__text");
const readMoreButton = about.querySelector(".about__read-more");

readMoreButton.addEventListener("click", () => {
  const expanded = aboutText.classList.toggle("about__text--expanded");

  readMoreButton.setAttribute("aria-expanded", String(expanded));
  readMoreButton.textContent = expanded ? "Скрыть" : "Читать далее";
});
