import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { HtmlBasePlugin } from "@11ty/eleventy";

export default function (eleventyConfig) {
  // Sur GitLab Pages, le site peut être servi dans un sous-dossier (compte.gitlab.io/design-communs/) :
  // le plugin préfixe alors les liens absolus (/assets/…, /analyse/…) avec CHEMIN_BASE.
  eleventyConfig.addPlugin(HtmlBasePlugin);

  eleventyConfig.addPassthroughCopy({ "src/assets": "assets" });
  eleventyConfig.addPassthroughCopy({ LICENSES: "licences" });

  eleventyConfig.addCollection("parties", (api) =>
    api.getFilteredByTag("partie").sort((a, b) => a.data.ordre - b.data.ordre),
  );

  // Chemin d'un fichier source relatif à la racine du dépôt (« ./src/x.md » → « src/x.md »).
  eleventyConfig.addFilter("cheminDepot", (chemin) => chemin.replace(/^\.\//, ""));

  // Licence d'un fichier, lue dans REUSE.toml : la dernière annotation qui le couvre l'emporte.
  eleventyConfig.addFilter("annotationPour", (chemin, ressources) => {
    const propre = chemin.replace(/^\.\//, "");
    return [...ressources].reverse().find((r) => r.motifs.some((m) => m.test(propre)));
  });

  eleventyConfig.addFilter("dePartie", (verbatims, ordre) =>
    verbatims.filter((v) => v.partie === ordre),
  );

  // Pièces de la nomenclature : celles de toutes les pages, puis les illustrations de la page.
  eleventyConfig.addFilter("avecIllustrations", (pieces, illustrations = []) => [
    ...pieces,
    ...illustrations.map((i) => ({
      libelle: `Illustration : ${i.libelle}`,
      chemin: `src/assets/illustrations/${i.fichier}`,
      cibles: `img[src$="/${i.fichier}"]`,
      couche: "illustrations",
    })),
  ]);

  // Adresse publique du site, sans « / » final (vide en local : la mention de réutilisation
  // cite alors le fichier source sur la forge). Fournie par la publication via URL_SITE.
  eleventyConfig.addGlobalData("urlSite", (process.env.URL_SITE || "").replace(/\/$/, ""));

  // 1234.5 → « 1 234,50 € »
  eleventyConfig.addFilter("euros", (montant) =>
    new Intl.NumberFormat("fr-FR", { style: "currency", currency: "EUR" }).format(montant),
  );

  // Licences déclarées dans REUSE.toml mais pas encore expliquées dans licencesClaires.json.
  eleventyConfig.addFilter("licencesSansResume", (ressources, expliquees) => {
    const ids = new Set(expliquees.map((l) => l.id));
    return [...new Set(ressources.map((r) => r.licence))].filter((id) => !ids.has(id));
  });

  // Titulaires des droits, pour une mention de source :
  // ["2026 Le groupe… <https://…>"] → « Le groupe… » (sans année ni adresse).
  eleventyConfig.addFilter("titulaires", (auteurs) =>
    auteurs
      .map((a) => a.replace(/\s*<[^>]+>\s*$/, "").replace(/^\d{4}(-\d{4})?\s+/, ""))
      .join(", "),
  );

  // « Nom <https://…> » → { nom, url }
  eleventyConfig.addFilter("auteur", (texte) => {
    const m = texte.match(/^(.*?)\s*<([^>]+)>\s*$/);
    return m ? { nom: m[1], url: m[2] } : { nom: texte, url: null };
  });

  // Historique Git d'un fichier : chaque version, de la plus récente à la plus ancienne,
  // avec son auteur, sa date et le message du commit.
  // Renvoie une liste vide si le fichier n'a encore jamais été enregistré (ou si Git est absent).
  // La date affichée est le jour de l'auteur (celui de son fuseau, lu dans le commit),
  // quel que soit le fuseau de la machine qui génère le site.
  const formatDate = new Intl.DateTimeFormat("fr-FR", { dateStyle: "long", timeZone: "UTC" });
  eleventyConfig.addFilter("historique", (chemin) => {
    let sortie;
    try {
      sortie = execFileSync(
        "git",
        ["log", "--follow", "--format=%H%x09%aN%x09%aE%x09%aI%x09%s", "--", chemin.replace(/^\.\//, "")],
        { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] },
      );
    } catch {
      return [];
    }
    const versions = sortie.trim().split("\n").filter(Boolean).map((ligne) => {
      const [hash, nom, email, date, ...message] = ligne.split("\t");
      return { hash, nom, email: email.toLowerCase(), date, message: message.join(" ") };
    });
    // Une personne = une adresse e-mail, même si elle a commité sous plusieurs noms
    // (« Morgane » sur son ordinateur, « Morgane P » depuis le site de la forge) :
    // chaque version porte le nom le plus récent de la personne. L'adresse ne sort jamais de ce filtre.
    const nomRecent = new Map();
    for (const v of versions) if (!nomRecent.has(v.email)) nomRecent.set(v.email, v.nom);
    return versions.map(({ hash, email, date, message }) => ({
      hash,
      auteur: nomRecent.get(email),
      date: date.slice(0, 10),
      dateLisible: formatDate.format(new Date(`${date.slice(0, 10)}T00:00:00Z`)),
      message,
    }));
  });

  eleventyConfig.addFilter("svgEnLigne", (chemin) =>
    readFileSync(chemin, "utf8")
      .replace(/<!--[\s\S]*?-->/g, "")
      .replace("<svg", '<svg aria-hidden="true" focusable="false"'),
  );

  return {
    pathPrefix: process.env.CHEMIN_BASE || "/",
    dir: { input: "src", includes: "_includes", data: "_data", output: "_site" },
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk",
  };
}
