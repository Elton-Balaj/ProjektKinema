const butonat = document.querySelectorAll(".filter-btn");
const filmat = document.querySelectorAll("#filmgrid .film");
const kerko = document.getElementById("kerko");
const nukKa = document.getElementById("nukKa");

const filmgrid = document.getElementById("filmgrid");
const renditja = document.getElementById("renditja");
const renditjaFillestare = new Map(
  [...filmat].map((film, index) => [film, index]),
);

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
function renditFilmat() {
  const filmatRenditur = [...filmat].sort((a, b) => {
    if (renditja.value === "shortest") {
      return Number(a.dataset.duration) - Number(b.dataset.duration);
    }

    if (renditja.value === "longest") {
      return Number(b.dataset.duration) - Number(a.dataset.duration);
    }

    return renditjaFillestare.get(a) - renditjaFillestare.get(b);
  });

  filmatgrid.append(...filmatRenditur);
  filtro();
}

renditja.addEventListener("change", renditFilmat);
