(() => {
  const movies = {
    Avengers: [
      "8.4/10",
      "tt4154796",
      "Robert Downey Jr., Chris Evans, Scarlett Johansson",
    ],
    "The Goat": [
      "6.6/10",
      "tt27613895",
      "Caleb McLaughlin, Gabrielle Union, Stephen Curry",
    ],
    "The Odyssey": [
      "8.3/10",
      "tt33764258",
      "Matt Damon, Tom Holland, Anne Hathaway",
    ],
    "Five Nights at Freddy’s": [
      "5.4/10",
      "tt4589218",
      "Josh Hutcherson, Piper Rubio, Elizabeth Lail",
    ],
    "Spider-Man": [
      "7.8/10",
      "tt22084616",
      "Tom Holland, Zendaya, Benedict Cumberbatch",
    ],
    Dune: [
      "8.0/10",
      "tt1160419",
      "Timothée Chalamet, Zendaya, Rebecca Ferguson",
    ],
    Hoppers: ["7.2/10", "tt26443616", "Piper Curda, Bobby Moynihan, Jon Hamm"],
    "The Alien": [
      "8.5/10",
      "tt0078748",
      "Sigourney Weaver, Tom Skerritt, Veronica Cartwright",
    ],
  };

  const times = {
    "The Goat": "14:00",
    Avengers: "16:00",
    "The Odyssey": "17:00",
    "Spider-Man": "18:00",
    "Five Nights at Freddy’s": "19:00",
    Hoppers: "20:00",
    Dune: "20:30",
    "The Alien": "22:00",
  };

  const dates = {
    "The Goat": "10 dhjetor 2026",
    Avengers: "11 dhjetor 2026",
    "The Odyssey": "12 dhjetor 2026",
    "Five Nights at Freddy’s": "13 dhjetor 2026",
    "Spider-Man": "14 dhjetor 2026",
    Dune: "15 dhjetor 2026",
    Hoppers: "16 dhjetor 2026",
    "The Alien": "17 dhjetor 2026",
  };

  const posterByClass = {
    p1: "Logo/avengers.jpg",
    p2: "Logo/24993.jpg",
    p3: "Logo/the-odyssey-3840x2160-25035.jpg",
    p4: "Logo/freddy.jpg",
    p5: "Logo/spiderman.jpg",
    p6: "Logo/dune.jpg",
    p7: "Logo/hoppers.jpg",
    p8: "Logo/alien.jpg",
  };

  const dialog = document.createElement("div");
  dialog.className = "movie-modal";
  dialog.hidden = true;

  dialog.innerHTML = `<section class="movie-modal__panel" role="dialog" aria-modal="true" aria-labelledby="movie-title">
    <button class="movie-modal__close" aria-label="Mbyll dritaren">&times;</button>
    <div class="movie-modal__content"><div class="movie-modal__poster"></div>
    <div class="movie-modal__details"><h2 id="movie-title"></h2><p class="movie-modal__description"></p>
    <dl class="movie-modal__facts">
      <div><dt>Data e shfaqjes</dt><dd class="movie-modal__date"></dd></div>
      <div><dt>Ora</dt><dd class="movie-modal__time"></dd></div>
      <div><dt>Vlerësimi IMDb</dt><dd class="movie-modal__rating"></dd></div>
      <div><dt>Aktorët kryesorë</dt><dd class="movie-modal__cast"></dd></div>
    </dl><a class="btn" href="rezervimi.html">Rezervo bileta</a></div></div></section>`;

  document.body.append(dialog);

  const $ = (selector) => dialog.querySelector(selector);
  const close = dialog.querySelector(".movie-modal__close");
  let returnFocus;

  function saveMovie(card) {
    const title = card.querySelector("h3").textContent.trim();
    const poster = card.querySelector(".poster");
    const [rating] = movies[title] || [];
    const posterClass = [...poster.classList].find((name) =>
      /^p\d+$/.test(name),
    );

    const film = {
      title: title,
      description: card
        .querySelector(".film-info > p:not(.meta)")
        .textContent.trim(),
      duration: card.dataset.duration,
      genre: card.dataset.genre,
      rating: rating || "",
      posterClass: posterClass || "",
      poster: posterByClass[posterClass] || "",
      time: times[title] || "",
      date: dates[title] || "",
    };

    sessionStorage.setItem("kinomaxFilm", JSON.stringify(film));
  }

  function open(card) {
    const title = card.querySelector("h3").textContent.trim();
    const poster = card.querySelector(".poster");
    const [rating, imdbId, cast] = movies[title] || [];

    saveMovie(card);

    $(".movie-modal__poster").className =
      `movie-modal__poster ${[...poster.classList].find((name) => /^p\d+$/.test(name)) || ""}`;

    $("#movie-title").textContent = title;

    $(".movie-modal__description").textContent = card
      .querySelector(".film-info > p:not(.meta)")
      .textContent.trim();

    $(".movie-modal__date").textContent =
      dates[title] || "Data nuk është caktuar";

    $(".movie-modal__time").textContent =
      times[title] || "Orari nuk është publikuar";

    $(".movie-modal__cast").textContent =
      cast || "Të dhënat nuk janë të disponueshme";

    $(".movie-modal__rating").innerHTML = rating
      ? `<a href="https://www.imdb.com/title/${imdbId}/" target="_blank" rel="noopener noreferrer">${rating} · IMDb</a>`
      : "Pa vlerësim";

    returnFocus = document.activeElement;
    dialog.hidden = false;
    document.body.classList.add("movie-modal-open");
    close.focus();
  }

  function hide() {
    dialog.hidden = true;
    document.body.classList.remove("movie-modal-open");
    returnFocus?.focus();
  }

  document.querySelectorAll(".grid .film:not(.film-soon)").forEach((card) => {
    card.tabIndex = 0;
    card.setAttribute("role", "button");
  });

  document.addEventListener("click", (event) => {
    const button = event.target.closest(".film-info .btn");

    if (button) {
      const card = button.closest(".film");
      if (card) saveMovie(card);
      return;
    }

    const card = event.target.closest(".grid .film:not(.film-soon)");

    if (card) {
      event.preventDefault();
      open(card);
    } else if (
      event.target === dialog ||
      event.target.closest(".movie-modal__close")
    ) {
      hide();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !dialog.hidden) hide();

    const card = event.target.closest(".grid .film:not(.film-soon)");

    if (event.key === "Enter" && card && dialog.hidden) {
      event.preventDefault();
      open(card);
    }
  });
})();
