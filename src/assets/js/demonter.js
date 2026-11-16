// « Démonter » : vue éclatée de la page, comme sur une notice de montage.
//
// Chaque ligne de la nomenclature déclare les éléments qu'elle désigne (data-cibles)
// et la couche où ils se soulèvent (data-couche). Au démontage :
//   1. la nomenclature, légende de la vue éclatée, se déroule dans la marge de droite ;
//   2. les pièces se soulèvent, dans l'ordre inverse du montage (illustrations d'abord) ;
//   3. une fois les pièces soulevées, un trait relie chacune au numéro de sa ligne,
//      posé dans la marge gauche, comme les renvois d'un dessin technique.
// Sur un écran trop étroit pour une marge, les numéros se posent au-dessus des pièces,
// sans trait. Sans JavaScript, le bouton reste caché et la nomenclature reste affichée.

const bouton = document.querySelector("[data-demonter]");
const libelle = bouton?.querySelector("[data-demonter-libelle]");
const contenu = document.getElementById("contenu");
const nomenclature = document.getElementById("nomenclature");
const lignes = [...document.querySelectorAll(".nomenclature__liste > li[data-cibles]")];

const reduit = matchMedia("(prefers-reduced-motion: reduce)");
// Temps que mettent les pièces à se soulever (délai le plus long + durée), en ms.
const SOULEVEMENT = 700;
// Temps que mettent les pièces à se reposer, en ms.
const REMONTAGE = 650;

// Géométrie des renvois, en pixels.
const MARGE_MINIMALE = 120; // place nécessaire à gauche du texte pour y poser les numéros
const BORD_NUMEROS = -24; // bord droit des numéros, par rapport au bord gauche du texte
const DIAMETRE = 28; // diamètre d'un numéro (1,75 rem)
const ECART = 3; // écart entre deux numéros d'une même pièce
const INTERLIGNE = 6; // écart vertical minimal entre deux groupes de numéros

const svgNS = "http://www.w3.org/2000/svg";

// Élément → numéros de la nomenclature qui le désignent. Calculé au premier démontage.
let pieces = null;
function reperer() {
  const numeros = new Map();
  lignes.forEach((ligne, i) => {
    let elements;
    try {
      elements = contenu.querySelectorAll(ligne.dataset.cibles);
    } catch {
      return; // Sélecteur invalide : la pièce n'est simplement pas repérée.
    }
    for (const el of elements) {
      // Un même élément peut relever de plusieurs pièces.
      if (!numeros.has(el)) numeros.set(el, []);
      numeros.get(el).push(i + 1);
      el.dataset.couche = ligne.dataset.couche;
    }
  });
  return numeros;
}

// Dessine les renvois dans un calque superposé au texte. Les positions sont mesurées
// une fois les pièces soulevées, pour que chaque trait aboutisse sur la pièce.
let calque = null;
// Pièce → éléments de son renvoi (groupe de numéros, trait, point d'attache).
let renvois = new Map();
function tracerRenvois({ anime }) {
  calque?.remove();
  renvois = new Map();
  calque = document.createElement("div");
  calque.className = "renvois";
  calque.setAttribute("aria-hidden", "true");
  const svg = document.createElementNS(svgNS, "svg");
  calque.append(svg);
  contenu.append(calque);

  const cadre = contenu.getBoundingClientRect();
  const avecMarge = cadre.left >= MARGE_MINIMALE;
  svg.setAttribute("width", cadre.width);
  svg.setAttribute("height", contenu.scrollHeight);

  // Pièces visibles, de haut en bas.
  const liste = [...pieces]
    .map(([el, nums]) => ({ el, nums, r: el.getBoundingClientRect() }))
    .filter(({ r }) => r.width > 0 && r.height > 0)
    .sort((a, b) => a.r.top - b.r.top);

  let basPrecedent = -Infinity;
  for (const { el, nums, r } of liste) {
    const largeur = nums.length * DIAMETRE + (nums.length - 1) * ECART;
    const traces = [];
    renvois.set(el, traces);
    const cibleX = r.left - cadre.left - 4;
    const cibleY = r.top - cadre.top + Math.min(18, r.height / 2);

    const groupe = document.createElement("span");
    groupe.className = "groupe-reperes";
    for (const n of nums) {
      const rep = document.createElement("span");
      rep.className = "repere";
      rep.textContent = n;
      groupe.append(rep);
    }

    if (avecMarge) {
      // Numéros dans la marge gauche ; s'ils chevauchent le groupe précédent, on les décale.
      const haut = Math.max(cibleY - DIAMETRE / 2, basPrecedent + INTERLIGNE);
      basPrecedent = haut + DIAMETRE;
      groupe.style.left = `${BORD_NUMEROS - largeur}px`;
      groupe.style.top = `${haut}px`;

      const depart = haut + DIAMETRE / 2;
      const trait = document.createElementNS(svgNS, "path");
      const d =
        Math.abs(depart - cibleY) < 1
          ? `M ${BORD_NUMEROS + 2} ${cibleY} H ${cibleX}`
          : // Décalé : le trait fait un coude pour rejoindre la pièce.
            `M ${BORD_NUMEROS + 2} ${depart} H ${BORD_NUMEROS + 10} L ${BORD_NUMEROS + 22} ${cibleY} H ${cibleX}`;
      trait.setAttribute("d", d);
      svg.append(trait);
      trait.style.setProperty("--longueur", trait.getTotalLength());

      const point = document.createElementNS(svgNS, "circle");
      point.setAttribute("cx", cibleX);
      point.setAttribute("cy", cibleY);
      point.setAttribute("r", 3);
      svg.append(point);
      traces.push(trait, point);
    } else {
      // Pas de marge : les numéros se posent au-dessus de la pièce, sans trait.
      groupe.style.left = `${cibleX}px`;
      groupe.style.top = `${r.top - cadre.top - DIAMETRE - 2}px`;
    }
    calque.append(groupe);
    traces.push(groupe);
  }

  if (anime) {
    // Une image sans les traits, puis on les trace : le mouvement est visible.
    requestAnimationFrame(() => requestAnimationFrame(() => calque.classList.add("traces")));
  } else {
    calque.classList.add("traces");
  }
}

// La nomenclature vivante : survoler une ligne de la légende isole ses pièces sur la
// planche (le reste s'efface), avec leurs renvois. Seulement depuis la légende : le
// survol du texte, lui, ne change rien, pour ne pas gêner la lecture.
function allumer(numerosLignes) {
  if (!demontee || !pieces) return;
  contenu.classList.add("focalise");
  calque?.classList.add("focalise");
  lignes.forEach((ligne, i) => {
    const allumee = numerosLignes.has(i + 1);
    ligne.classList.toggle("allume", allumee);
    // Pièces hors du contenu (les icônes des boutons du bandeau) : allumées, sans renvoi.
    if (ligne.dataset.ailleurs) {
      for (const el of document.querySelectorAll(ligne.dataset.ailleurs)) el.classList.toggle("allume", allumee);
    }
  });
  for (const [el, nums] of pieces) {
    const allume = nums.some((n) => numerosLignes.has(n));
    el.classList.toggle("allume", allume);
    for (const t of renvois.get(el) ?? []) t.classList.toggle("allume", allume);
  }
}

function eteindre() {
  contenu.classList.remove("focalise");
  calque?.classList.remove("focalise");
  for (const e of document.querySelectorAll(".allume")) e.classList.remove("allume");
}

let demontee = false;
let minuterie;

function demonter() {
  pieces ??= reperer();
  clearTimeout(minuterie);
  demontee = true;
  libelle.textContent = "Remonter";
  bouton.setAttribute("aria-expanded", "true");
  nomenclature?.classList.add("ouverte");
  contenu.classList.add("texte--atelier");
  // Une image avec les pièces encore posées, puis on les soulève.
  requestAnimationFrame(() => requestAnimationFrame(() => contenu.classList.add("demontee")));
  minuterie = setTimeout(() => tracerRenvois({ anime: true }), reduit.matches ? 0 : SOULEVEMENT);
}

function remonter() {
  clearTimeout(minuterie);
  eteindre();
  demontee = false;
  libelle.textContent = "Démonter";
  bouton.setAttribute("aria-expanded", "false");
  nomenclature?.classList.remove("ouverte");
  calque?.classList.remove("traces");
  contenu.classList.remove("demontee");
  // Une fois les pièces reposées, on quitte l'atelier et on retire les renvois.
  minuterie = setTimeout(() => {
    contenu.classList.remove("texte--atelier");
    calque?.remove();
    calque = null;
  }, reduit.matches ? 0 : REMONTAGE);
}

if (bouton && contenu && lignes.length) {
  bouton.hidden = false;
  bouton.addEventListener("click", () => (demontee ? remonter() : demonter()));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && demontee) {
      remonter();
      bouton.focus();
    }
  });
  // Nomenclature vivante, depuis une ligne : au survol ou au focus (son lien de licence).
  lignes.forEach((ligne, i) => {
    const allumerLigne = () => allumer(new Set([i + 1]));
    ligne.addEventListener("mouseenter", allumerLigne);
    ligne.addEventListener("focusin", allumerLigne);
    ligne.addEventListener("mouseleave", eteindre);
    ligne.addEventListener("focusout", eteindre);
  });

  // La mise en page change avec la largeur de la fenêtre : on retrace les renvois.
  let attente;
  addEventListener("resize", () => {
    if (!demontee || !calque) return;
    clearTimeout(attente);
    attente = setTimeout(() => tracerRenvois({ anime: false }), 150);
  });
}
