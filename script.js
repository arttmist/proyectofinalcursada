document.addEventListener("DOMContentLoaded", () => {
  //Carrousel
  let scrollAmount = 0;

  function moveSlide(direction) {
    const carousel = document.getElementById("carousel");
    const btnLeft = document.querySelector(".btn.left");
    const btnRight = document.querySelector(".btn.right");

    if (!carousel || !btnLeft || !btnRight) return;

    const cardWidth = 260;
    const maxScroll = carousel.scrollWidth - carousel.offsetWidth;

    scrollAmount += direction * cardWidth;
    if (scrollAmount < 0) scrollAmount = 0;
    if (scrollAmount > maxScroll) scrollAmount = maxScroll;

    carousel.scrollTo({ left: scrollAmount, behavior: "smooth" });

    btnLeft.style.display = scrollAmount <= 0 ? "none" : "flex";
    btnRight.style.display = scrollAmount >= maxScroll ? "none" : "flex";
  }

  moveSlide(0);
  const carouselExists = document.getElementById("carousel");
  if (carouselExists) window.moveSlide = moveSlide;

//FAQ
  const faqQuestions = document.querySelectorAll(".faq-question");
  faqQuestions.forEach((question) => {
    question.addEventListener("click", () => {
      const item = question.parentElement;
      item.classList.toggle("active");
    });
  });

//Fade-in 
  const fades = document.querySelectorAll(".fade");
  fades.forEach((el, i) => {
    setTimeout(() => el.classList.add("visible"), i * 300);
  });
});