var phrases = [
  "Fait par Alexandru pendant ses nombreuses insomnies",
  "Site créé et pensé par Alexandru DUTU, quelque part entre une tasse de café et une insomnie",
  "Si vous pensez que c'est de l'IA, c'est que j'ai le talent pour être pris en alternance chez vous",
  "Made with AI (Actual Intelligence) and a lot of caffeine"
];
var clics = 0;
var minuteur;

function afficherPied() {
  var hasard = Math.floor(Math.random() * phrases.length);
  document.getElementById("pied").textContent = phrases[hasard];
}

function afficherSalutation() {
  var zone = document.getElementById("salutation");
  if (zone === null) {
    return;
  }
  var heure = new Date().getHours();
  if (heure >= 5 && heure < 12) {
    zone.textContent = "Bonjour";
  } else if (heure >= 12 && heure < 18) {
    zone.textContent = "Bon après-midi";
  } else {
    zone.textContent = "Bonsoir";
  }

  var secret = document.getElementById("secret");
  if (heure < 5) {
    secret.textContent = "Vous non plus, vous ne dormez pas ? Bienvenue au club.";
  } else if (heure < 7) {
    secret.textContent = "Déjà debout, ou toujours pas couché ?";
  } else if (heure >= 12 && heure < 14) {
    secret.textContent = "Un recruteur pendant la pause déjeuner ? Respect.";
  }
}

function compterClics() {
  clics = clics + 1;
  if (clics === 5) {
    document.getElementById("secret").textContent = "Cinq clics sur mon nom. Un entretien serait plus efficace.";
  }
}

function appliquerTheme(theme) {
  document.body.classList.remove("clair", "cafe", "foret", "nuit");
  var bouton = document.getElementById("boutonTheme");
  bouton.textContent = "Mode clair";
  if (theme !== "sombre") {
    document.body.classList.add(theme);
  }
  if (theme === "clair") {
    bouton.textContent = "Mode sombre";
  }
  localStorage.setItem("theme", theme);
}

function changerTheme() {
  if (document.body.classList.contains("clair")) {
    appliquerTheme("sombre");
  } else {
    appliquerTheme("clair");
  }
}

function choisirCouleur(couleur) {
  if (localStorage.getItem("debloque") === "oui") {
    appliquerTheme(couleur);
    return;
  }
  var message = document.getElementById("message");
  message.textContent = "Téléchargez mon CV pour débloquer";
  clearTimeout(minuteur);
  minuteur = setTimeout(cacherMessage, 3000);
}

function cacherMessage() {
  document.getElementById("message").textContent = "";
}

function afficherDeblocage() {
  if (localStorage.getItem("debloque") !== "oui") {
    return;
  }
  var boutons = document.getElementsByClassName("couleur");
  for (var i = 0; i < boutons.length; i++) {
    boutons[i].classList.remove("verrouille");
  }
}

function debloquerCouleurs() {
  localStorage.setItem("debloque", "oui");
  cacherMessage();
  afficherDeblocage();
}

var themeRetenu = localStorage.getItem("theme");
if (themeRetenu !== null) {
  appliquerTheme(themeRetenu);
}
afficherDeblocage();
afficherSalutation();
afficherPied();
