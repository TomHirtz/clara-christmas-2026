const cadeau = document.getElementById('cadeau');
const text = document.getElementById('text');
const consigne = document.getElementById('consigne');

cadeau.addEventListener("animationend", function() {
    text.classList.add("spawn");
    text.innerHTML = "Joyeux Noël Clara !";
    cadeau.hidden = true;
    consigne.hidden = true;
});

cadeau.addEventListener("click", function () {
    cadeau.classList.add("ouvert");
    consigne.classList.add("dispawn");
});