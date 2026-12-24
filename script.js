const cadeau = document.getElementById('cadeau');
const text = document.getElementById('text');
const consigne = document.getElementById('consigne');
const message = document.getElementById('message');

message.hidden = true;

cadeau.addEventListener("animationend", function() {
    text.classList.add("spawn");
    text.innerHTML = "Joyeux Noël Clara !";
    cadeau.hidden = true;
    consigne.hidden = true;
    message.hidden = false;
});

cadeau.addEventListener("click", function () {
    cadeau.classList.add("ouvert");
    consigne.classList.add("dispawn");
});