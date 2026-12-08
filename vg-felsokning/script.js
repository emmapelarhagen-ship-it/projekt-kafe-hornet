// Cykelköket Navets skript

// Menyknappen: visar och döljer menyn i mobilen
const menuButton = document.querySelector(".menu-button");
const nav = document.querySelector("nav");

menuButton.addEventListener("click", function () {
  nav.classList.("open");

  const isOpen = nav.classList.contains("open");
  menuButton.setAttribute("aria-expanded", isOpen);
});

// Knappen som visar och döljer verktygen
const toolsButton = document.querySelector(".tools-button");
const toolsList = document.querySelector(".tools-list");

toolsButton.addEventListener("click", function () {
  toolsList.classList.toggle("hidden");
});

// Bokningsformuläret: fälten, felmeddelandena och bekräftelsen
const form = document.querySelector("#booking-form");
const nameInput = document.querySelector("#name");
const emailInput = document.querySelector("#email");
const hoursInput = document.querySelector("#hours");

const nameError = document.querySelector("#name-error");
const emailError = document.querySelector("#email-error");
const hoursError = document.querySelector("#hours-error");
const confirmation = document.querySelector("#confirmation");

// Allt är rätt tills en kontroll hittar ett fel


form.addEventListener("submit", function (event) {
  event.preventDefault();

  let allOk = true;

  // Namnet får inte vara tomt
  if (nameInput.value.trim() === "") {
    nameError.classList.remove("hidden");
    allOk = false;
  } else {
    nameError.classList.add("hidden");
  }

  // E-postadressen måste innehålla ett @
  if (emailInput.value.includes("@")) {
    emailError.classList.add("hidden");
  } else {
    emailError.classList.remove("hidden");
    allOk = false;
  }

  // Antalet timmar måste vara 1, 2 eller 3
  const hours = Number(hoursInput.value);

  if (hours > 1 && hours <= 3) {
    hoursError.classList.add("hidden");
  } else {
    hoursError.classList.remove("hidden");
    allOk = false;
  }

  // Bekräftelsen visas bara när alla fält är rätt ifyllda
  if (allOk) {
    confirmation.textContent =
      "Tack " +
      nameInput.value.trim() +
      "! Du har bokat ett mekställ. Antal timmar: " +
      hours +
      ". Vi skickar en bekräftelse till " +
      emailInput.value +
      ".";
    confirmation.classList.remove("hidden");
  } else {
    confirmation.classList.add("hidden");
  }
});
