// Activité du dépôt, lue dans l'historique Git : nombre de versions enregistrées,
// nombre de personnes (une par adresse e-mail, jamais publiée), première et dernière date.
// Renvoie null hors d'un dépôt Git ou avant le premier commit.
import { execFileSync } from "node:child_process";

export default function () {
  let sortie;
  try {
    sortie = execFileSync("git", ["log", "--no-merges", "--format=%aE%x09%aI"], {
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"],
    });
  } catch {
    return null;
  }
  const lignes = sortie.trim().split("\n").filter(Boolean);
  if (lignes.length === 0) return null;

  const format = new Intl.DateTimeFormat("fr-FR", { dateStyle: "long", timeZone: "UTC" });
  const jour = (iso) => format.format(new Date(`${iso.slice(0, 10)}T00:00:00Z`));
  const emails = new Set(lignes.map((l) => l.split("\t")[0].toLowerCase()));
  const dates = lignes.map((l) => l.split("\t")[1]);

  return {
    versions: lignes.length,
    personnes: emails.size,
    debut: jour(dates[dates.length - 1]),
    fin: jour(dates[0]),
  };
}
