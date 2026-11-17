// L'accueil se monte à plusieurs mains, comme dans un outil de design collaboratif :
// chaque pièce de la planche est apportée par un curseur au nom d'un membre du groupe
// (attribut data-porte-par, dans index.njk). Le curseur entre, attrape la pièce (elle
// se soulève), la glisse jusqu'à sa place, la relâche (elle s'emboîte) et repart.
// Les arrivées se chevauchent un peu, comme plusieurs personnes qui travaillent en
// même temps.
//
// Le montage se joue à chaque affichage de l'accueil, sauf si la personne a demandé
// à réduire les animations : la page reçoit alors la classe « montage-en-cours »
// (voir index.njk). Les animations ne gardent aucun style une fois finies, pour ne
// pas gêner « Démonter ».

const racine = document.documentElement;
const planche = document.querySelector(".planche");
const modele = document.getElementById("modele-curseur");

const COURBE = "cubic-bezier(0.2, 0.7, 0.2, 1)";
const DUREE_PIECE = 2400; // trajet complet d'un curseur, en ms
const ECART_PIECES = 1300; // décalage entre deux arrivées, en ms
const DEROULE = 600; // déroulé de la feuille, en ms

// Chaque pièce : d'où elle arrive (décalage et rotation de départ) et la couleur
// de son curseur.
const PIECES = [
  { selecteur: ".chapeau", dx: 30, dy: 110, rotation: 2, couleur: "cobalt" },
  { selecteur: "h1", dx: -90, dy: -80, rotation: -4, couleur: "surligneur" },
  { selecteur: ".planche__illustration", dx: 150, dy: -60, rotation: 6, couleur: "encre" },
];

const attendre = (ms) => new Promise((r) => setTimeout(r, ms));

// Donne à chaque étape d'une animation sa propre courbe : le geste ralentit à l'arrivée
// de chaque étape (attraper, glisser, relâcher), comme une vraie main.
const etapes = (liste) => liste.map((k) => ({ easing: "ease-in-out", ...k }));

// Couleurs de la feuille de style, lues une fois : les animations reçoivent des valeurs
// résolues plutôt que des var(), mal prises en charge dans certains navigateurs.
const style = getComputedStyle(racine);
const ENCRE = style.getPropertyValue("--encre").trim();
const COBALT = style.getPropertyValue("--cobalt").trim();
const PAPIER = style.getPropertyValue("--papier").trim();

function apporter({ selecteur, dx, dy, rotation, couleur }) {
  const piece = planche.querySelector(selecteur);
  if (!piece) return null;

  // Point d'attrape, dans le repère de la planche : vers le haut à gauche de la pièce.
  const cadre = planche.getBoundingClientRect();
  const r = piece.getBoundingClientRect();
  const x = r.left - cadre.left + Math.min(48, r.width / 3);
  const y = r.top - cadre.top + Math.min(28, r.height / 3);

  const curseur = modele.content.firstElementChild.cloneNode(true);
  curseur.classList.add(`curseur--${couleur}`);
  curseur.querySelector(".curseur__nom").textContent = piece.dataset.portePar || "";
  planche.append(curseur);

  const depart = `translate(${dx}px, ${dy}px) rotate(${rotation}deg)`;
  const souleve = { backgroundColor: PAPIER, outline: `2px solid ${COBALT}` };
  const ombre = (px) => `${px}px ${px}px 0 ${ENCRE}`;
  const animPiece = piece.animate(
    etapes([
      { offset: 0, opacity: 0, transform: depart, boxShadow: ombre(8), ...souleve },
      { offset: 0.18, opacity: 1, transform: depart, boxShadow: ombre(8), ...souleve },
      // Attrapée : elle se soulève un peu plus.
      { offset: 0.32, opacity: 1, transform: `translate(${dx - 4}px, ${dy - 4}px) rotate(${rotation}deg)`, boxShadow: ombre(12), ...souleve },
      // Glissée jusqu'à sa place, encore soulevée.
      { offset: 0.78, opacity: 1, transform: "translate(-4px, -4px) rotate(0deg)", boxShadow: ombre(4), ...souleve },
      // Relâchée : elle s'emboîte.
      { offset: 1, opacity: 1, transform: "none", boxShadow: ombre(0), backgroundColor: "transparent", outline: "2px solid transparent" },
    ]),
    // La courbe s'applique à chaque étape (keyframes), pas au trajet entier : sinon
    // tout le geste serait comprimé vers le début.
    { duration: DUREE_PIECE, fill: "both" },
  );

  const a = (px, py) => `translate(${px}px, ${py}px)`;
  const animCurseur = curseur.animate(
    etapes([
      // Il entre depuis l'extérieur de la pièce.
      { offset: 0, opacity: 0, transform: `${a(x + dx + Math.sign(dx || 1) * 90, y + dy + 70)} scale(1)` },
      { offset: 0.18, opacity: 1, transform: `${a(x + dx, y + dy)} scale(1)` },
      // Il attrape (le curseur s'enfonce).
      { offset: 0.26, opacity: 1, transform: `${a(x + dx, y + dy)} scale(0.85)` },
      { offset: 0.32, opacity: 1, transform: `${a(x + dx - 4, y + dy - 4)} scale(0.85)` },
      // Il glisse la pièce.
      { offset: 0.78, opacity: 1, transform: `${a(x - 4, y - 4)} scale(0.85)` },
      // Il relâche, puis repart.
      { offset: 0.86, opacity: 1, transform: `${a(x, y)} scale(1)` },
      { offset: 1, opacity: 0, transform: `${a(x + 60, y + 50)} scale(1)` },
    ]),
    { duration: DUREE_PIECE, fill: "both" },
  );

  return { animPiece, animCurseur, curseur };
}

const montages = [];
let termine = false;

// Fin du montage : on rend la planche à ses styles ordinaires, dans la même image.
function terminer() {
  if (termine) return;
  termine = true;
  racine.classList.remove("montage-en-cours");
  for (const m of montages) {
    m.animPiece.cancel();
    m.animCurseur.cancel();
    m.curseur.remove();
  }
}

async function monter() {
  // La feuille se déroule.
  const deroule = planche.animate([{ clipPath: "inset(0 0 100% 0)" }, { clipPath: "inset(0 0 0 0)" }], {
    duration: DEROULE,
    easing: COURBE,
  });
  await attendre(DEROULE - 150);

  for (const [i, p] of PIECES.entries()) {
    if (i > 0) await attendre(ECART_PIECES);
    if (termine) return; // montage interrompu pendant l'attente
    const m = apporter(p);
    if (m) montages.push(m);
  }
  await Promise.all(montages.map((m) => m.animPiece.finished.catch(() => {})));
  await Promise.all(montages.map((m) => m.animCurseur.finished.catch(() => {})));
  terminer();
  deroule.cancel();
}

if (racine.classList.contains("montage-en-cours") && planche && modele) {
  // Le mode brouillon (assets/js/brouillon.js) interrompt le montage : la planche se
  // pose d'un coup, pour que son texte puisse être corrigé.
  document.addEventListener("brouillon:entree", terminer);
  monter();
} else {
  racine.classList.remove("montage-en-cours");
}

// Les trois murs se dressent quand leur section arrive à l'écran (classe « dresses »).
// Sans observation possible, ou si la personne a demandé à réduire les animations,
// ils sont dressés d'emblée.
const murs = document.querySelector(".murs");
if (murs) {
  const reduit = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduit || !("IntersectionObserver" in window)) {
    murs.classList.add("dresses");
  } else {
    const observateur = new IntersectionObserver(
      (entrees) => {
        if (entrees.some((e) => e.isIntersecting)) {
          murs.classList.add("dresses");
          observateur.disconnect();
        }
      },
      { threshold: 0.5 },
    );
    observateur.observe(murs);
  }
}
