// Menyknappen: visar och döljer menyn i mobilen

// Menyknappen: visar och döljer menyn i mobilen
const menuButton = document.querySelector(".menu-button");
const nav = document.querySelector("nav");

menuButton.addEventListener("click", function () {
  nav.classList.toggle("open");

  const isOpen = nav.classList.contains("open");
  menuButton.setAttribute("aria-expanded", isOpen);
});

const name = document.querySelector("#name");
const nameError = document.querySelector("#name-error");

//Formulär
const form = document.querySelector("#booking-form");
form.addEventListener("submit", function () {
  //Den här koden körs när fomriläret postas (submittas)

  event.preventDefault(); // Förhindrar att sidan laddas om

  if(name.value.trim() === "") {
    nameError.classList.remove("hidden");
    nameError.classList.add("hidden");
  console.log("Formuläret har skickats in!");
});
