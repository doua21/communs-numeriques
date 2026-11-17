// Le mode brouillon : « Modifier » rend le texte de la page modifiable ici même, sans
// compte et sans Git. Chaque passage changé est surligné, comme une correction sur
// une épreuve. Les changements restent dans le navigateur ; le panneau « Proposer »
// les met en forme pour les transmettre au groupe (ticket pré-rempli, ou copie).
// Ctrl+clic ou clic du milieu sur « Modifier » ouvrent toujours l'éditeur de la forge.

const barre = document.querySelector("[data-brouillon]");
const lienModifier = document.querySelector(".bandeau__outils .bouton-modifier");
const texte = document.querySelector("main.texte");
const panneau = document.getElementById("proposition");

// Les blocs de texte que l'on peut modifier, et ceux que l'on laisse de côté : les
// scènes animées, la carte, les illustrations, les tables des matières générées.
const BLOCS = "h1, h2, h3, p, li, dt, dd, td, th, figcaption";
const EXCLUS =
  ".planche__illustration, .scene-robots, .carte-atlas, .atlas-filtre, .murs, .sommaire, .renvois, nav, template";
const SEUIL_URL = 7000; // au-delà, le ticket est ouvert sans les changements (copiés à part)

const propre = (s) => s.replace(/\s+/g, " ").trim();

let actif = false;
let blocs = [];
const originaux = new Map(); // bloc → { texte d'origine, HTML d'origine }

function modifies() {
  return blocs.filter((b) => propre(b.textContent) !== originaux.get(b).texte);
}

function mettreAJour() {
  const changes = modifies();
  for (const b of blocs) b.classList.toggle("retouche", changes.includes(b));
  const n = changes.length;
  barre.querySelector(".brouillon__compte").textContent =
    n === 0 ? "Cliquez dans le texte pour le modifier." : `${n} passage${n > 1 ? "s" : ""} modifié${n > 1 ? "s" : ""}.`;
  barre.querySelector("[data-proposer]").disabled = n === 0;
}

function choisirLesBlocs() {
  return [...texte.querySelectorAll(BLOCS)].filter(
    (el) =>
      !el.closest(EXCLUS) &&
      // un bloc qui en contient d'autres (une puce avec un paragraphe) est laissé à ses enfants
      !el.querySelector(BLOCS) &&
      propre(el.textContent) !== "",
  );
}

function entrer() {
  // On ne corrige pas un texte qui bouge encore : l'accueil interrompt son montage
  // (assets/js/accueil.js), et les autres animations en cours vont à leur fin.
  document.dispatchEvent(new Event("brouillon:entree"));
  for (const a of document.getAnimations()) {
    try {
      a.finish();
    } catch {
      // une animation sans fin ne peut pas être terminée : on la laisse
    }
  }
  // Une page démontée se remonte d'abord : on corrige un texte à plat.
  const demonter = document.querySelector("[data-demonter]");
  if (demonter?.getAttribute("aria-expanded") === "true") demonter.click();
  if (demonter) demonter.disabled = true;

  blocs = choisirLesBlocs();
  blocs.forEach((b, i) => {
    if (!originaux.has(b)) originaux.set(b, { texte: propre(b.textContent), html: b.innerHTML });
    // « plaintext-only » : on corrige des mots, pas la mise en forme. Repli si non pris en charge.
    b.setAttribute("contenteditable", "plaintext-only");
    if (!b.isContentEditable) b.setAttribute("contenteditable", "true");
    b.dataset.blocBrouillon = "";
    b.style.setProperty("--rang-brouillon", Math.min(i, 24));
  });

  actif = true;
  document.documentElement.classList.add("brouillon-actif");
  barre.hidden = false;
  lienModifier.setAttribute("aria-pressed", "true");
  mettreAJour();

  // Le curseur clignote dans le premier bloc visible : on peut taper tout de suite.
  const premier = blocs.find((b) => {
    const r = b.getBoundingClientRect();
    return r.top >= 0 && r.bottom <= innerHeight;
  });
  if (premier) {
    premier.focus({ preventScroll: true });
    const plage = document.createRange();
    plage.selectNodeContents(premier);
    plage.collapse(false);
    const selection = getSelection();
    selection.removeAllRanges();
    selection.addRange(plage);
  }
}

function quitter() {
  const n = modifies().length;
  if (n && !confirm(`Quitter le brouillon efface vos changements (${n} passage${n > 1 ? "s" : ""}). Continuer ?`)) return;
  for (const b of blocs) {
    b.innerHTML = originaux.get(b).html;
    b.removeAttribute("contenteditable");
    b.classList.remove("retouche");
    delete b.dataset.blocBrouillon;
    b.style.removeProperty("--rang-brouillon");
  }
  actif = false;
  document.documentElement.classList.remove("brouillon-actif");
  barre.hidden = true;
  lienModifier.setAttribute("aria-pressed", "false");
  const demonter = document.querySelector("[data-demonter]");
  if (demonter) demonter.disabled = false;
  if (panneau.matches(":popover-open")) panneau.hidePopover();
  lienModifier.focus();
}

// Les changements, en texte : pour la copie, et pour le corps du ticket (en Markdown).
function resume(markdown) {
  const { titre, source } = barre.dataset;
  const changes = modifies();
  const lignes = [
    markdown
      ? `Proposition faite depuis le mode brouillon de la page « ${titre} » (\`${source}\`).`
      : `Page : « ${titre} » (fichier source : ${source})`,
  ];
  changes.forEach((b, i) => {
    const avant = originaux.get(b).texte;
    const apres = propre(b.textContent);
    if (markdown) {
      lignes.push("", `### Passage ${i + 1}`, "", "Avant :", "", `> ${avant}`, "", "Après :", "", `> ${apres}`);
    } else {
      lignes.push("", `Passage ${i + 1}`, `Avant : ${avant}`, `Après : ${apres}`);
    }
  });
  return lignes.join("\n");
}

function remplirLePanneau() {
  const liste = panneau.querySelector("[data-liste-changements]");
  liste.replaceChildren(
    ...modifies().map((b) => {
      const li = document.createElement("li");
      const avant = document.createElement("del");
      const apres = document.createElement("ins");
      avant.textContent = originaux.get(b).texte;
      apres.textContent = propre(b.textContent);
      li.append(avant, apres);
      return li;
    }),
  );

  const { ticket, titre } = barre.dataset;
  const parametres = (description) =>
    new URLSearchParams({ "issue[title]": `Proposition de modification : ${titre}`, "issue[description]": description });
  let url = `${ticket}?${parametres(resume(true))}`;
  const tropLong = url.length > SEUIL_URL;
  if (tropLong) url = `${ticket}?${parametres("Collez ici les changements copiés depuis le site.")}`;
  panneau.querySelector("[data-lien-ticket]").href = url;
  panneau.querySelector(".reutiliser__etat").textContent = tropLong
    ? "Vos changements sont trop longs pour être écrits d'avance dans le ticket : copiez-les, puis collez-les dans le ticket."
    : "";
}

if (barre && lienModifier && texte && panneau) {
  // Avec JavaScript, « Modifier » ouvre le brouillon au lieu de quitter la page.
  lienModifier.setAttribute("role", "button");
  lienModifier.setAttribute("aria-pressed", "false");
  lienModifier.removeAttribute("target");
  lienModifier.querySelector(".visuellement-masque")?.remove();
  lienModifier.addEventListener("click", (e) => {
    if (e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    actif ? quitter() : entrer();
  });
  lienModifier.addEventListener("keydown", (e) => {
    if (e.key === " ") {
      e.preventDefault();
      lienModifier.click();
    }
  });

  texte.addEventListener("input", () => actif && mettreAJour());
  // Entrée valide le passage au lieu de créer un nouveau bloc, que le site ne saurait pas relier à sa source.
  texte.addEventListener("keydown", (e) => {
    if (actif && e.key === "Enter" && e.target.isContentEditable) {
      e.preventDefault();
      e.target.blur();
    }
  });
  barre.querySelector("[data-quitter]").addEventListener("click", quitter);
  panneau.addEventListener("beforetoggle", (e) => e.newState === "open" && remplirLePanneau());

  const copier = panneau.querySelector("[data-copier-changements]");
  copier.addEventListener("click", async () => {
    const etat = panneau.querySelector(".reutiliser__etat");
    try {
      await navigator.clipboard.writeText(resume(false));
      etat.textContent = "Changements copiés.";
    } catch {
      etat.textContent = "La copie automatique a échoué. Sélectionnez vos changements dans la liste ci-dessus et copiez-les.";
    }
  });

  // Quitter la page avec des changements en cours : le navigateur demande confirmation.
  addEventListener("beforeunload", (e) => {
    if (actif && modifies().length) e.preventDefault();
  });
}
