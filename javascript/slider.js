(() => {
  const slider = document.querySelector(".slider");
  if (!slider) return;

  const slides = [...slider.querySelectorAll(".slide")];
  const previous = slider.querySelector("#prev");
  const next = slider.querySelector("#next");

  if (slides.length < 2) return;

  let current = Math.max(
    0,
    slides.findIndex(function (slide) {
      return slide.classList.contains("active");
    }),
  );

  let timer;
  let touchStartX = 0;

  const interval = 5000;

  function showSlide(index) {
    current = (index + slides.length) % slides.length;

    slides.forEach(function (slide, i) {
      const active = i === current;

      slide.classList.toggle("active", active);
      slide.setAttribute("aria-hidden", String(!active));
      slide.inert = !active;
    });
  }

  function stopAutoplay() {
    window.clearInterval(timer);
  }

  function startAutoplay() {
    stopAutoplay();

    if (
      document.hidden ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    timer = window.setInterval(function () {
      showSlide(current + 1);
    }, interval);
  }

  previous?.addEventListener("click", function () {
    showSlide(current - 1);
    startAutoplay();
  });

  next?.addEventListener("click", function () {
    showSlide(current + 1);
    startAutoplay();
  });

  slider.addEventListener("mouseenter", stopAutoplay);
  slider.addEventListener("mouseleave", startAutoplay);
  slider.addEventListener("focusin", stopAutoplay);

  slider.addEventListener("focusout", function (event) {
    if (!slider.contains(event.relatedTarget)) {
      startAutoplay();
    }
  });

  slider.addEventListener(
    "touchstart",
    function (event) {
      touchStartX = event.changedTouches[0].clientX;
      stopAutoplay();
    },
    { passive: true },
  );

  slider.addEventListener(
    "touchend",
    function (event) {
      const distance = event.changedTouches[0].clientX - touchStartX;

      if (Math.abs(distance) > 45) {
        showSlide(current + (distance < 0 ? 1 : -1));
      }

      startAutoplay();
    },
    { passive: true },
  );

  document.addEventListener("visibilitychange", function () {
    if (document.hidden) {
      stopAutoplay();
    } else {
      startAutoplay();
    }
  });

  showSlide(current);
  startAutoplay();
})();
