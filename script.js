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

const nameError = document.querySelector("#name-error");
const emailError = document.querySelector("#email-error");
const countError = document.querySelector("#count-error");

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
});
