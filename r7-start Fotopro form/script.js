// Anmälan: kontrollera fälten innan anmälan skickas
const form = document.querySelector("#signup-form");

form.addEventListener("submit", function (event) {
  event.preventDefault();
  console.log("Anmälan skickad");
});

if (form) {
  const nameInput = document.querySelector("#name");
  const emailInput = document.querySelector("#email");
  const countInput = document.querySelector("#count");
  const nameError = document.querySelector("#name-error");
  const emailError = document.querySelector("#email-error");
  const countError = document.querySelector("#count-error");
  const confirmation = document.querySelector("#confirmation");

  

    if (nameInput.value.trim() === "") {
      nameError.classList.remove("hidden");
      allOk = false;
    } else {
      nameError.classList.add("hidden");
    }

    if (emailInput.value.includes("@")) {
      emailError.classList.add("hidden");
    } else {
      const count = Number(countInput.value);

      if (count >= 1 && count <= 5) {
        countError.classList.add("hidden");
      } else {
        countError.classList.remove("hidden");
        allOk = false;
      }
      emailError.classList.remove("hidden");
      allOk = false;
    }
  });
}
