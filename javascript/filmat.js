const butonat = document.querySelectorAll(".filter-btn");
const filmat = document.querySelectorAll("#filmgrid .film");

butonat.forEach((buton) => {
  buton.addEventListener("click", () => {
    butonat.forEach((b) => b.classList.remove("active"));
    buton.classList.add("active");

    const zhanri = buton.dataset.genre;

    filmat.forEach((film) => {
      const zhanret = film.dataset.genre.split(" ");

      film.style.display =
        zhanri === "all" || zhanret.includes(zhanri) ? "" : "none";
    });
  });
});
