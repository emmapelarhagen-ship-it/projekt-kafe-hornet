const knapp = document.getElementById("hej-knapp");
const falt = document.getElementById("namn");
const svar = document.getElementById("svar");

knapp.addEventListener("click", () => {
  const namn = falt.value.trim();
  svar.textContent = namn
    ? `Hej ${namn}! Välkommen till Tärningen.`
    : "Skriv ditt namn först.";
});
