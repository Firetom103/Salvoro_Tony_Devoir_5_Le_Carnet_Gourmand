// ===== Sélection des éléments =====
const inputNom = document.querySelector("#nom");
const inputAvis = document.querySelector("#avis");
const boutonPublier = document.querySelector(".publier");
const messageErreur = document.querySelector(".erreur");
const sectionDroite = document.querySelector(".droite");

// Le titre et la liste n'existent pas dans ton HTML : on les crée en JS
const titreCommentaires = document.createElement("h2");
titreCommentaires.textContent = "Commentaires";

const listeCommentaires = document.createElement("div");
listeCommentaires.classList.add("commentaires");

// ===== Erreurs =====
function afficherErreur(texte) {
  messageErreur.textContent = texte;
  messageErreur.style.display = "block";
}

function cacherErreur() {
  messageErreur.style.display = "none";
}

// ===== Créer une carte de commentaire =====
function creerCommentaire(nom, texte) {
  const carte = document.createElement("div");
  carte.classList.add("commentaire");

  const auteur = document.createElement("strong");
  auteur.textContent = nom;

  const message = document.createElement("p");
  message.textContent = texte;

  const boutonSupprimer = document.createElement("button");
  boutonSupprimer.textContent = "Supprimer";
  boutonSupprimer.classList.add("supprimer");

  boutonSupprimer.addEventListener("click", function () {
    carte.remove();

    // S'il n'y a plus de commentaires, on enlève aussi le titre
    if (listeCommentaires.querySelector(".commentaire") === null) {
      titreCommentaires.remove();
      listeCommentaires.remove();
    }
  });

  carte.appendChild(auteur);
  carte.appendChild(message);
  carte.appendChild(boutonSupprimer);

  return carte;
}

// ===== Clic sur "Publier" =====
boutonPublier.addEventListener("click", function () {
  const nom = inputNom.value.trim();
  const texte = inputAvis.value.trim();

  if (nom.length < 2) {
    afficherErreur("Le nom doit contenir au moins 2 caractères.");
    return;
  }

  if (texte.length < 10) {
    afficherErreur("Le commentaire doit contenir au moins 10 caractères.");
    return;
  }

  cacherErreur();

  // Premier commentaire : on affiche le titre et la liste
  if (!sectionDroite.contains(listeCommentaires)) {
    sectionDroite.appendChild(titreCommentaires);
    sectionDroite.appendChild(listeCommentaires);
  }

  // prepend : le commentaire le plus récent apparaît en haut
  listeCommentaires.prepend(creerCommentaire(nom, texte));

  inputNom.value = "";
  inputAvis.value = "";
});

// Au chargement l'erreur est cachée
cacherErreur();
