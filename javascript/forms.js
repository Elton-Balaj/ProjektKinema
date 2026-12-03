document.querySelectorAll(".toggle-pass").forEach((buton) => {
  buton.addEventListener("click", () => {
    const fusha = document.getElementById(buton.dataset.target);
    if (!fusha) return;

    const poShfaqet = fusha.type === "password";
    fusha.type = poShfaqet ? "text" : "password";
    buton.textContent = poShfaqet ? "Fshih" : "Shfaq";
    buton.setAttribute("aria-pressed", String(poShfaqet));
    buton.setAttribute(
      "aria-label",
      poShfaqet ? "Fshih fjalëkalimin" : "Shfaq fjalëkalimin",
    );
  });
});

function validate(form) {
  const mesazhi = form.querySelector(".error");
  const fushaEmail = form.querySelector('input[type="email"]');
  // Përdor ID-në, sepse lloji ndryshon në "text" kur shtypet Shfaq.
  const fushaFjalekalimit = form.querySelector("#password");
  const eshteRegjistrim = form.id === "registerForm";

  const deshto = (tekst) => {
    if (mesazhi) {
      mesazhi.classList.remove("success");
      mesazhi.textContent = tekst;
    }
    return false;
  };

  if (!mesazhi || !fushaEmail || !fushaFjalekalimit) return false;

  if (eshteRegjistrim) {
    const emri = form.querySelector("#name");
    if (!emri || emri.value.trim().length < 3) {
      return deshto("Shkruaj emrin dhe mbiemrin (të paktën 3 karaktere).");
    }
  }

  const email = fushaEmail.value.trim().toLowerCase();
  if (!/^\S+@\S+\.\S+$/.test(email)) {
    return deshto("Shkruaj një email të vlefshëm.");
  }

  const domain = email.split("@").pop();

  if (domain !== "gmail.com") {
    return deshto("Email-i duket i gabuar. A e ke menduar gmail.com?");
  }

  if (fushaFjalekalimit.value.length < 6) {
    return deshto("Fjalëkalimi duhet të ketë të paktën 6 karaktere.");
  }

  if (eshteRegjistrim) {
    const qyteti = form.querySelector("#city");
    const kushtet = form.querySelector("#terms");
    if (!qyteti || !qyteti.value) return deshto("Zgjidh qytetin.");
    if (!kushtet || !kushtet.checked) {
      return deshto("Duhet të pranosh kushtet.");
    }
  }

  mesazhi.textContent = "";
  return true;
}

document.querySelectorAll("#login, #registerForm").forEach((form) => {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!validate(form)) return;

    const mesazhi = form.querySelector(".error");
    mesazhi.classList.add("success");
    mesazhi.textContent =
      form.id === "login"
        ? "Hyrja u krye me sukses."
        : "Llogaria u krijua me sukses.";
  });
});
