(() => {
  const $ = (id) => document.getElementById(id);
  const STANDARD_PRICE = 4;
  const VIP_PRICE = 6;
  const MAX_TICKETS = 8;
  const filmRaw = sessionStorage.getItem("kinomaxFilm");
  let film = null;

  try {
    film = filmRaw ? JSON.parse(filmRaw) : null;
  } catch (error) {
    console.error("Të dhënat e filmit nuk mund të lexohen.", error);
  }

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

  const missing = $("missingMovie");
  const confirmButton = $("confirmBooking");
  if (!film || !film.title) {
    missing.hidden = false;
    confirmButton.disabled = true;
    document
      .querySelectorAll(
        ".booking-card input, .booking-card select, .quantity-control button",
      )
      .forEach((el) => (el.disabled = true));
    return;
  }

  $("bookingTitle").textContent = film.title;
  $("bookingDescription").textContent =
    film.description || "Përshkrimi nuk është i disponueshëm.";
  $("bookingRating").textContent = film.rating || "Pa vlerësim";
  $("bookingDuration").textContent =
    film.duration && /^\d+$/.test(String(film.duration))
      ? `${film.duration} min`
      : film.duration || "—";
  $("bookingGenre").textContent = film.genre || "—";
  if (film.posterClass) $("bookingPoster").classList.add(film.posterClass);
  if (film.poster)
    $("bookingPoster").style.backgroundImage = `url("${film.poster}")`;

  const dateInput = $("showDate");
  const today = new Date();
  const localISO = (date) =>
    `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
  dateInput.min = localISO(today);
  const suggested = new Date(today);
  suggested.setDate(today.getDate() + 1);
  dateInput.value = localISO(suggested);

  const timeSelect = $("showTime");
  if (
    film.time &&
    [...timeSelect.options].some((option) => option.value === film.time)
  )
    timeSelect.value = film.time;
  const roomSelect = $("showRoom");
  if (
    film.room &&
    [...roomSelect.options].some((option) => option.value === film.room)
  )
    roomSelect.value = film.room;

  let ticketCount = 1;
  const currentPrice = () =>
    roomSelect.value === "Salla VIP" ? VIP_PRICE : STANDARD_PRICE;
  const formatEuro = (amount) => `${amount.toFixed(2).replace(".", ",")} €`;
  const formatDate = (iso) => {
    if (!iso) return "—";
    const [year, month, day] = iso.split("-").map(Number);
    return new Intl.DateTimeFormat("sq-AL", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    }).format(new Date(year, month - 1, day));
  };

  function updateSummary() {
    $("ticketCount").textContent = ticketCount;
    $("summaryMovie").textContent = film.title;
    $("summaryDate").textContent = formatDate(dateInput.value);
    $("summaryTime").textContent = timeSelect.value;
    $("summaryRoom").textContent = roomSelect.value;
    $("summaryTickets").textContent = String(ticketCount);
    $("summaryUnitPrice").textContent = formatEuro(currentPrice());
    $("ticketPriceLabel").textContent =
      `${formatEuro(currentPrice())} për person`;
    $("summaryTotal").textContent = formatEuro(ticketCount * currentPrice());
    $("decreaseTickets").disabled = ticketCount <= 1;
    $("increaseTickets").disabled = ticketCount >= MAX_TICKETS;
    confirmButton.disabled =
      !dateInput.value || dateInput.value < dateInput.min;
  }

  $("decreaseTickets").addEventListener("click", () => {
    if (ticketCount > 1) ticketCount--;
    updateSummary();
  });
  $("increaseTickets").addEventListener("click", () => {
    if (ticketCount < MAX_TICKETS) ticketCount++;
    updateSummary();
  });
  [dateInput, timeSelect, roomSelect].forEach((control) =>
    control.addEventListener("change", updateSummary),
  );

  function makeReference() {
    const random =
      typeof crypto !== "undefined" && crypto.randomUUID
        ? crypto.randomUUID().replace(/-/g, "").slice(0, 8)
        : Math.random().toString(36).slice(2, 10);
    return `KM-${random.toUpperCase()}`;
  }

  let bookingSaved = false;
  confirmButton.addEventListener("click", () => {
    if (bookingSaved || !dateInput.value || dateInput.value < dateInput.min)
      return;
    const booking = {
      reference: makeReference(),
      movie: film.title,
      poster: film.poster || posterByClass[film.posterClass] || "",
      description: film.description || "",
      rating: film.rating || "",
      duration: film.duration || "",
      genre: film.genre || "",
      date: dateInput.value,
      time: timeSelect.value,
      room: roomSelect.value,
      tickets: ticketCount,
      pricePerTicket: currentPrice(),
      total: ticketCount * currentPrice(),
      createdAt: new Date().toISOString(),
      status: "Konfirmuar",
    };
    try {
      const stored = JSON.parse(
        localStorage.getItem("kinomaxBookings") || "[]",
      );
      const history = Array.isArray(stored) ? stored : [];
      history.push(booking);
      localStorage.setItem("kinomaxBookings", JSON.stringify(history));
      bookingSaved = true;
      confirmButton.disabled = true;
    } catch (error) {
      console.error("Rezervimi nuk mund të ruhet në shfletues.", error);
      alert(
        "Rezervimi nuk u ruajt. Kontrollo hapësirën e shfletuesit dhe provo përsëri.",
      );
      return;
    }

    $("bookingReference").textContent = booking.reference;
    $("confirmedDetails").innerHTML = "";
    const details = [
      ["Filmi", booking.movie],
      ["Data", formatDate(booking.date)],
      ["Orari", booking.time],
      ["Salla", booking.room],
      ["Bileta", String(booking.tickets)],
      ["Totali", formatEuro(booking.total)],
    ];
    details.forEach(([label, value]) => {
      const item = document.createElement("div");
      const dt = document.createElement("dt");
      dt.textContent = label;
      const dd = document.createElement("dd");
      dd.textContent = value;
      item.append(dt, dd);
      $("confirmedDetails").append(item);
    });
    $("confirmationModal").hidden = false;
    $("closeConfirmation").focus();
  });

  $("closeConfirmation").addEventListener("click", () => {
    $("confirmationModal").hidden = true;
  });
  $("confirmationModal").addEventListener("click", (event) => {
    if (event.target === $("confirmationModal"))
      $("confirmationModal").hidden = true;
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") $("confirmationModal").hidden = true;
  });

  updateSummary();
})();
