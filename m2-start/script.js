// Tärningens skript
console.log("Tärningen är igång");

const clubName = "Brädspelsklubben Tärningen";
const membershipFee = 200;
let members = 12;

console.log(clubName);
console.log(membershipFee);

console.log(membershipFee * members);
console.log("Välkommen till " + clubName);
console.log("Medlemsavgiften är " + membershipFee + " kronor per år.");

function totalFee(count) {
  return count * membershipFee;
}

console.log(totalFee(members));
console.log(totalFee(3));

members = 13;
console.log("Nu är vi " + members + " medlemmar.");

// Hitta rubriken och byt dess text
const heading = document.querySelector("h1");
heading.textContent = "Välkommen till " + clubName;

// Knappen som visar och döljer nästa träff
const meetupButton = document.querySelector(".meetup-button");
const nextMeetup = document.querySelector(".next-meetup");

meetupButton.addEventListener("click", function () {
  nextMeetup.classList.toggle("hidden");
});

// Knappen som visar och döljer vad det kostar
const feeButton = document.querySelector(".fee-button");
const feeInfo = document.querySelector(".fee-info");

feeInfo.textContent =
  "Medlemskapet kostar " + membershipFee + " kronor per år.";

feeButton.addEventListener("click", function () {
  feeInfo.classList.toggle("hidden");
});
