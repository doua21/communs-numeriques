---
layout: base.njk
title: Contribuer
description: Corriger une page, ajouter une source ou une ressource libre.
permalink: /contribuer/
---


test


# Contribuer

<p class="chapeau">Une erreur, une source manquante, un cas qui contredit l'analyse : vous pouvez modifier ce site. Voici comment, et ce que cela demande vraiment.</p>

## Modifier une page depuis le navigateur

1. Cliquez sur « Modifier cette page », dans la nomenclature de la page concernée.
2. Connectez-vous à {{ site.nomForge }}, ou créez un compte (c'est gratuit).
3. {{ site.nomForge }} vous propose de copier le dépôt dans votre compte (un « fork ») : acceptez. Vos modifications ne touchent pas directement le site.
4. Modifiez le texte. Il est écrit en Markdown : un dièse `#` marque un titre, des astérisques `**comme ceci**` mettent en gras.
5. Décrivez votre modification en une phrase, puis proposez-la (une « merge request »). Le groupe la relit avant de l'intégrer.

## Ce que cela coûte, honnêtement

Même par le navigateur, contribuer suppose un compte sur une forge, un peu de Markdown et le vocabulaire de Git (copie du dépôt, proposition de modification). Pour un designer qui n'a jamais utilisé ces outils, la marche est réelle.

C'est exactement le « mur de la technique » décrit dans [la partie 2](/analyse/faux-design-libre/). Nous ne l'avons pas fait disparaître : nous l'avons rendu visible.

## Contribuer sans compte

Si modifier le texte vous rebute, ouvrez plutôt un ticket (une « issue ») sur {{ site.nomForge }} : il suffit d'un compte et de quelques lignes pour décrire votre remarque. Le groupe se charge de l'intégrer, en vous citant si vous le souhaitez.

<div class="chantier">
<p>À ajouter : une adresse de contact du groupe, pour les personnes qui ne veulent pas créer de compte.</p>
</div>

## Ajouter une ressource au site

Toute police, illustration ou icône ajoutée au site doit être libre, et déclarée dans le fichier `REUSE.toml` à la racine du dépôt : son chemin, son auteur et sa licence. Sinon, la nomenclature des pages la signale comme non déclarée. Le [colophon](/colophon/) se met à jour tout seul à partir de ce fichier.

Pour vérifier que tout est déclaré : `npm run licences`.
