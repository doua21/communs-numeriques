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
    })),
  ]);

  // « Nom <https://…> » → { nom, url }
  eleventyConfig.addFilter("auteur", (texte) => {
    const m = texte.match(/^(.*?)\s*<([^>]+)>\s*$/);
    return m ? { nom: m[1], url: m[2] } : { nom: texte, url: null };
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
