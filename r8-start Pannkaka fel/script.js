// Portionsräknaren: räknar om receptet efter hur många som ska äta
const adultsInput = document.querySelector("#adults");
const childrenInput = document.querySelector("#children");
const recalcButton = document.querySelector("recalc-button");
const amounts = document.querySelector("#amounts");

// Mjölk: två deciliter per person
function milkAmount(people) {
  return people * 2;
}

recalcButton.addEventListener("click", function () {
  const adults = adultsInput.value;
  const children = childInput.value;
  const people = adults + children;

  amounts.textContent =
    "Till " +
    people +
    " personer " +
    people +
    " dl vetemjöl " +
    milkAmount(people) +
    " dl mjölk och " +
    people +
    " ägg ";
});
