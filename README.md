it
# Le design en commun

Site de restitution d'une enquête de SHS sur l'open design (design libre et en commun), menée par des élèves de 4e année de CY école de design. Le site est publié comme un commun numérique : il n'utilise que des ressources libres, il déclare la licence de chacune, et chaque page peut être corrigée depuis la forge.

## Lancer le site en local

Il faut Node.js 20 ou plus récent.

```sh
npm install
npm start          # site sur http://localhost:8080, rechargé à chaque modification
npm run build      # génère le site dans _site/
npm run licences   # vérifie que chaque fichier a une licence déclarée (outil REUSE, via uv)
```

## Où modifier quoi

| Je veux… | Fichier |
|---|---|
| corriger le texte d'une partie | `src/analyse/*.md` |
| changer la page d'accueil | `src/index.njk` |
| ajouter un verbatim | `src/_data/verbatims.json` (voir la page Verbatims) |
| changer l'adresse du dépôt ou de la forge | `src/_data/site.json` (champs `forge`, `nomForge`, `depot`) |
| ajouter une police, une icône, une illustration | le fichier dans `src/assets/`, puis sa déclaration dans `REUSE.toml` |
| modifier l'apparence | `src/assets/css/style.css` |

## Licences

Le fichier `REUSE.toml` déclare la licence et l'origine de chaque fichier ; les textes des licences sont dans `LICENSES/`. La page Colophon du site est générée à partir de `REUSE.toml`.

- Textes : CC BY-SA 4.0
- Code : MIT
- Polices Lineal (Velvetyne) et Ortica (Collletttivo) : SIL Open Font License 1.1
- Icônes Lucide : ISC
- Illustrations CocoMaterial : conditions propres à CocoMaterial (voir `LICENSES/LicenseRef-CocoMaterial.txt`)

## Publication

Le site est publié par GitLab Pages : le fichier `.gitlab-ci.yml` le reconstruit et le met en ligne à chaque modification de la branche `main`.

1. Créer un projet vide `design-communs` sur gitlab.com (sans README).
2. Remplacer `COMPTE` dans `src/_data/site.json` par le nom du compte ou du groupe GitLab.
3. Pousser le dépôt :
   ```sh
   git remote add origin https://gitlab.com/COMPTE/design-communs.git
   git push -u origin main
   ```
4. Attendre la fin du pipeline (menu Build > Pipelines). L'adresse du site s'affiche dans Deploy > Pages.

Le site reste déplaçable : sur Framagit (instance GitLab de Framasoft), le même `.gitlab-ci.yml` fonctionne ; il suffit de changer `forge` dans `src/_data/site.json`.

Un miroir GitHub peut aussi publier le site : le workflow `.github/workflows/pages.yml` fait la même construction avec GitHub Actions. Dans les réglages du dépôt GitHub (Settings > Pages), choisir « GitHub Actions » comme source. Le mode « Deploy from a branch » échoue : il construit le dépôt avec Jekyll, qui ne sait pas lire les gabarits Eleventy.
