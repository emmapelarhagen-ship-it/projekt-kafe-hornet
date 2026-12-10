// Menyknappen: visar och döljer menyn i mobilen

const menuButton = document.querySelector(".menu-button");
const nav = document.querySelector("nav");

menuButton.addEventListener("click", function () {
  nav.classList.toggle("open");

  const isOpen = nav.classList.contains("open");
  menuButton.setAttribute("aria-expanded", isOpen);
});

// Anmälan: kontrollera fälten innan anmälan skickas
const form = document.querySelector("#signup-form");
const nameInput = document.querySelector("#name");
const emailInput = document.querySelector("#email");
const countInput = document.querySelector("#count");
const dateInput = document.querySelector("#Datum");
const timeInput = document.querySelector("#Tid");

const nameError = document.querySelector("#name-error");
const emailError = document.querySelector("#email-error");
const countError = document.querySelector("#count-error");
const dateError = document.querySelector("#date-error");
const timeError = document.querySelector("#time-error");
const confirmation = document.querySelector("#confirmation");

// Allt är rätt tills en kontroll hittar ett fel

if (form) {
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

    // Kontrollera datum
    if (dateInput.value === "") {
      dateError.classList.remove("hidden");
      allOk = false;
    } else {
      dateError.classList.add("hidden");
    }

    // Kontrollera klockslag
    if (timeInput.value === "") {
      timeError.classList.remove("hidden");
      allOk = false;
    } else {
      timeError.classList.add("hidden");
    }

    // Kontrollera antal personer
    if (countInput.value === "") {
      countError.classList.remove("hidden");
      allOk = false;
    } else {
      countError.classList.add("hidden");
    }

    // Bekräftelse när alla fält är ifyllda

    if (allOk) {
      confirmation.textContent =
        "Tack " +
        nameInput.value.trim() +
        "! Vi har tagit emot din bokning för " +
        countInput.value +
        " personer den " +
        dateInput.value +
        " kl. " +
        timeInput.value +
        ".";

      confirmation.classList.remove("hidden");
    } else {
      confirmation.classList.add("hidden");
    }
  });
}
