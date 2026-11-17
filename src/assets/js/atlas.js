// Filtre de l'atlas par mur. Sans JavaScript, le filtre reste caché et tous les cas s'affichent.
// Le filtre agit sur les fiches et sur les points de la carte. Sur la carte, les points
// retirés disparaissent, et ceux qui restent glissent jusqu'à leur nouvelle place : on voit
// où se rangent les cas qui rencontrent un même mur.

const filtre = document.querySelector("[data-atlas-filtre]");
const cas = [...document.querySelectorAll(".cas")];
const points = [...document.querySelectorAll(".carte__points li")];
const reduit = matchMedia("(prefers-reduced-motion: reduce)").matches;

const DUREE = 420; // glissement d'un point (ms)
const COURBE = "cubic-bezier(0.2, 0.7, 0.2, 1)";

const rencontre = (element, mur) => !mur || element.dataset.murs.split(" ").includes(mur);

// Déplace les points en gardant la trace de leur ancienne place, puis les fait glisser
// de l'ancienne à la nouvelle (technique dite FLIP).
function filtrerLaCarte(mur) {
  const avant = new Map(points.filter((p) => !p.hidden).map((p) => [p, p.getBoundingClientRect()]));
  for (const p of points) p.hidden = !rencontre(p, mur);
  if (reduit) return;
  for (const p of points) {
    if (p.hidden) continue;
    const apres = p.getBoundingClientRect();
    const ancienne = avant.get(p);
    if (ancienne) {
      const dx = ancienne.left - apres.left;
      const dy = ancienne.top - apres.top;
      if (dx || dy) {
        p.animate([{ transform: `translate(${dx}px, ${dy}px)` }, { transform: "none" }], {
          duration: DUREE,
          easing: COURBE,
        });
      }
    } else {
      // Un point qui revient se pose à sa place.
      p.animate(
        [
          { opacity: 0, transform: "scale(0.4)" },
          { opacity: 1, transform: "none" },
        ],
        { duration: DUREE, easing: COURBE },
      );
    }
  }
}

if (filtre && cas.length) {
  const boutons = [...filtre.querySelectorAll("[data-mur]")];
  const compte = filtre.querySelector(".atlas-filtre__compte");

  const appliquer = (mur) => {
    let visibles = 0;
    for (const c of cas) {
      const garde = rencontre(c, mur);
      c.hidden = !garde;
      if (garde) visibles += 1;
    }
    filtrerLaCarte(mur);
    for (const b of boutons) b.setAttribute("aria-pressed", String(b.dataset.mur === mur));
    compte.textContent = `${visibles} cas affiché${visibles > 1 ? "s" : ""} sur ${cas.length}.`;
  };

  for (const b of boutons) b.addEventListener("click", () => appliquer(b.dataset.mur));
  filtre.hidden = false;
  appliquer("");
}
