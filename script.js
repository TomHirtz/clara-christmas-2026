const cadeau = document.getElementById('cadeau');
const text = document.getElementById('text');
const consigne = document.getElementById('consigne');
const message = document.getElementById('message');
const title = document.getElementById('title');
const h1 = document.getElementById('h1');
const x = Math.random() * (window.innerWidth - cadeau.offsetWidth);

let essais = 0;

message.hidden = true;


cadeau.addEventListener("click", function () {
    if (essais < 3) {
        essais++;
        
        if (essais == 1) {
            text.innerHTML = "Loupé ;)"
        }

        else if (essais == 2) {
            text.innerHTML = "Encore loupé"
        }

        else if (essais == 3) {
            text.innerHTML = "La prochaine fois c'est la bonne !"
        }

        // sort le cadeau de la mise en page
        cadeau.style.position = "fixed";
        cadeau.style.margin = "0";

        // position au hasard, sans sortir de l'écran
        const x = Math.random() * (window.innerWidth - cadeau.offsetWidth);
        const y = Math.random() * (window.innerHeight - cadeau.offsetHeight);

        cadeau.style.left = x + "px";
        cadeau.style.top = y + "px";
        return;
    }
    cadeau.classList.add("ouvert");
    consigne.classList.add("dispawn");
});


cadeau.addEventListener("animationend", function() {
    text.classList.add("spawn");
    text.innerHTML = "Joyeux Noël Clara !";
    title.innerHTML = "Noyeux Joël !"
    h1.innerHTML = "Joyeux Noël !"
    cadeau.hidden = true;
    consigne.hidden = true;
    message.hidden = false;
});