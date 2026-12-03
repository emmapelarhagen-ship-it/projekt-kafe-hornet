// Bildväxlaren: tre knappar som byter den stora bilden
const photo = document.querySelector(".big-photo");
const harborButton = document.querySelector(".harbor-button");
const marketButton = document.querySelector(".market-button");
const forestButton = document.querySelector(".forest-button");

harborButton.addEventListener("click", function () {
  photo.setAttribute("src", "images/harbor.svg");
  photo.setAttribute("alt", "Hamnen i skymningen med tända lyktor");
});

marketButton.addEventListener("click", function () {
  photo.setAttribute("src", "images/market.svg");
  photo.setAttribute("alt", "Julmarknadens stånd i mörkret, med ljusslingor");
});

forestButton.addEventListener("click", function () {
  photo.setAttribute("src", "images/forest.svg");
  photo.setAttribute("alt", "Granar i dimma på en höstmorgon");
});
