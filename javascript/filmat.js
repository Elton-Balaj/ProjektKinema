const butonat = document.querySelectorAll(".filter-btn");
const filmat = document.querySelectorAll("#filmgrid .film");
const kerko = document.getElementById("kerko");
const nukKa = document.getElementById("nukKa");

let zhanriAktual = "all";

function filtro() {
  const tekst = kerko.value.trim().toLowerCase();
  let teShfaqur = 0;

  filmat.forEach((film) => {
    const titulli = film.querySelector("h3").textContent.toLowerCase();

    const zhanret = film.dataset.genre.split(" ");

    const pershtatZhanrin =
      zhanriAktual === "all" || zhanret.includes(zhanriAktual);
    const pershtatTitullin = titulli.includes(tekst);

    if (pershtatZhanrin && pershtatTitullin) {
      film.style.display = "";
      teShfaqur++;
    } else {
      film.style.display = "none";
    }
  });

  nukKa.hidden = teShfaqur > 0;
}

butonat.forEach((buton) => {
  buton.addEventListener("click", () => {
    butonat.forEach((b) => b.classList.remove("active"));
    buton.classList.add("active");
    zhanriAktual = buton.dataset.genre;
    filtro();
  });
});

kerko.addEventListener("input", filtro);
