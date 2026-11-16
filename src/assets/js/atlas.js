// Filtre de l'atlas par mur. Sans JavaScript, le filtre reste caché et tous les cas s'affichent.

const filtre = document.querySelector("[data-atlas-filtre]");
const cas = [...document.querySelectorAll(".cas")];

if (filtre && cas.length) {
  const boutons = [...filtre.querySelectorAll("[data-mur]")];
  const compte = filtre.querySelector(".atlas-filtre__compte");

  const appliquer = (mur) => {
    let visibles = 0;
    for (const c of cas) {
      const garde = !mur || c.dataset.murs.split(" ").includes(mur);
      c.hidden = !garde;
      if (garde) visibles += 1;
    }
    for (const b of boutons) b.setAttribute("aria-pressed", String(b.dataset.mur === mur));
    compte.textContent = `${visibles} cas affiché${visibles > 1 ? "s" : ""} sur ${cas.length}.`;
  };

  for (const b of boutons) b.addEventListener("click", () => appliquer(b.dataset.mur));
  filtre.hidden = false;
  appliquer("");
}
