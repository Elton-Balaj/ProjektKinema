(function () {
  const STORAGE_KEY = "kinomaxBookings";
  const list = document.getElementById("reservationsList");
  const empty = document.getElementById("emptyReservations");

  function euro(value) {
    return (
      Number(value || 0)
        .toFixed(2)
        .replace(".", ",") + " €"
    );
  }

  function formatDate(iso) {
    if (!iso) {
      return "—";
    }

    const parts = String(iso).split("-");

    const year = Number(parts[0]);
    const month = Number(parts[1]);
    const day = Number(parts[2]);

    if (!year || !month || !day) {
      return iso;
    }

    return new Intl.DateTimeFormat("sq-AL", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    }).format(new Date(year, month - 1, day));
  }

  function readBookings() {
    try {
      const value = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");

      if (Array.isArray(value)) {
        return value;
      }

      return [];
    } catch (error) {
      console.error("Rezervimet nuk mund të lexohen.", error);
      return [];
    }
  }

  function makeDetail(label, value) {
    const row = document.createElement("div");
    row.className = "reservation-detail";

    const term = document.createElement("span");
    term.textContent = label;

    const description = document.createElement("strong");

    if (value === null || value === undefined) {
      description.textContent = "—";
    } else {
      description.textContent = value;
    }

    row.appendChild(term);
    row.appendChild(description);

    return row;
  }

  function render() {
    const bookings = readBookings();

    bookings.sort(function (a, b) {
      return new Date(b.createdAt || 0) - new Date(a.createdAt || 0);
    });

    list.replaceChildren();

    empty.hidden = bookings.length !== 0;

    for (let i = 0; i < bookings.length; i++) {
      const booking = bookings[i];

      const card = document.createElement("article");
      card.className = "reservation-card";

      const posterWrap = document.createElement("div");
      posterWrap.className = "reservation-poster";

      if (booking.poster) {
        const image = document.createElement("img");

        image.src = booking.poster;
        image.alt = "Posteri i filmit " + (booking.movie || "");

        image.onerror = function () {
          image.remove();
        };

        posterWrap.appendChild(image);
      } else {
        posterWrap.textContent = "KinoMax";
      }

      const content = document.createElement("div");
      content.className = "reservation-content";

      const top = document.createElement("div");
      top.className = "reservation-top";

      const titleGroup = document.createElement("div");

      const title = document.createElement("h2");
      title.textContent = booking.movie || "Film";

      const reference = document.createElement("p");
      reference.className = "reservation-reference";
      reference.textContent = "Rezervimi: " + (booking.reference || "—");

      titleGroup.appendChild(title);
      titleGroup.appendChild(reference);

      const status = document.createElement("span");
      status.className = "reservation-status";
      status.textContent = booking.status || "Konfirmuar";

      top.appendChild(titleGroup);
      top.appendChild(status);

      const details = document.createElement("div");
      details.className = "reservation-details";

      const reservationDetails = [
        ["Data e shfaqjes", formatDate(booking.date)],
        ["Orari", booking.time || "—"],
        ["Salla", booking.room || "—"],
        ["Numri i biletave", String(booking.tickets ?? "—")],
        ["Çmimi për biletë", euro(booking.pricePerTicket)],
      ];

      if (booking.createdAt) {
        const createdDate = new Intl.DateTimeFormat("sq-AL", {
          dateStyle: "medium",
          timeStyle: "short",
        }).format(new Date(booking.createdAt));

        reservationDetails.push(["Rezervuar më", createdDate]);
      } else {
        reservationDetails.push(["Rezervuar më", "—"]);
      }

      for (let j = 0; j < reservationDetails.length; j++) {
        const detail = makeDetail(
          reservationDetails[j][0],
          reservationDetails[j][1],
        );

        details.appendChild(detail);
      }

      const bottom = document.createElement("div");
      bottom.className = "reservation-bottom";

      const notice = document.createElement("p");
      notice.className = "reservation-seat-note";

      notice.textContent =
        "Ulëset nuk përzgjidhen gjatë rezervimit online. Ulësen tuaj mund ta zgjidhni fizikisht në kinema, pas paraqitjes së biletës.";

      const total = document.createElement("div");
      total.className = "reservation-total";

      const totalLabel = document.createElement("span");
      totalLabel.textContent = "Çmimi total";

      const totalValue = document.createElement("strong");
      totalValue.textContent = euro(booking.total);

      total.appendChild(totalLabel);
      total.appendChild(totalValue);

      const actions = document.createElement("div");
      actions.className = "reservation-actions";

      const remove = document.createElement("button");
      remove.type = "button";
      remove.className = "delete-reservation";
      remove.textContent = "Fshi rezervimin";

      remove.addEventListener("click", function () {
        const answer = window.confirm(
          "A dëshiron ta fshish rezervimin " + (booking.reference || "") + "?",
        );

        if (!answer) {
          return;
        }

        const allBookings = readBookings();
        const remaining = [];

        for (let j = 0; j < allBookings.length; j++) {
          if (allBookings[j].reference !== booking.reference) {
            remaining.push(allBookings[j]);
          }
        }

        localStorage.setItem(STORAGE_KEY, JSON.stringify(remaining));

        render();
      });

      actions.appendChild(remove);

      bottom.appendChild(notice);
      bottom.appendChild(total);
      bottom.appendChild(actions);

      // Bashkimi i elementeve
      content.appendChild(top);
      content.appendChild(details);
      content.appendChild(bottom);

      card.appendChild(posterWrap);
      card.appendChild(content);

      list.appendChild(card);
    }
  }

  window.addEventListener("storage", function (event) {
    if (event.key === STORAGE_KEY) {
      render();
    }
  });

  render();
})();
