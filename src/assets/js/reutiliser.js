// Bouton « Copier la mention » : copie le texte de la mention de source dans le presse-papiers.
// Sans JavaScript, ou si le navigateur refuse l'accès au presse-papiers, le bouton reste caché
// et la mention reste un texte ordinaire, que l'on peut sélectionner et copier à la main.

for (const bouton of document.querySelectorAll("[data-copier]")) {
  const cible = document.getElementById(bouton.dataset.copier);
  const etat = bouton.closest("section")?.querySelector(".reutiliser__etat");
  if (!cible || !navigator.clipboard) continue;

  bouton.hidden = false;
  bouton.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(cible.textContent.trim());
      if (etat) etat.textContent = "Mention copiée. Collez-la sous votre reprise de la page.";
    } catch {
      // Copie refusée : on sélectionne le texte pour que la personne le copie elle-même.
      const selection = window.getSelection();
      const plage = document.createRange();
      plage.selectNodeContents(cible);
      selection.removeAllRanges();
      selection.addRange(plage);
      if (etat) etat.textContent = "La copie automatique a échoué. Le texte est sélectionné : copiez-le avec Ctrl+C (ou Cmd+C).";
    }
  });
}
