---
layout: base.njk
title: Contribuer
description: Corriger une page, ajouter une source ou une ressource libre.
permalink: /contribuer/
---

# Contribuer

<p class="chapeau">Une erreur, une source manquante, un cas qui contredit l'analyse : vous pouvez modifier ce site. Voici comment, et ce que cela demande vraiment.</p>

## Corriger une page sans quitter le site

1. Sur la page concernée, cliquez sur « Modifier », en haut à droite. La page passe en brouillon.
2. Cliquez dans le texte et corrigez-le. Chaque passage modifié est surligné. Rien n'est envoyé ni enregistré à ce stade : c'est un essai.
3. Cliquez sur « Proposer mes changements ». Le site prépare un ticket sur {{ site.nomForge }} où vos changements sont déjà écrits, avant et après. Il ne reste qu'à le valider.
4. Le groupe relit votre proposition, puis la reporte dans le texte source.

Pour l'étape 3, il faut un compte {{ site.nomForge }} (c'est gratuit). Sans compte, le même panneau vous permet de copier vos changements pour les transmettre autrement.

## Modifier directement le fichier source

Pour aller plus loin que des corrections de texte (ajouter un paragraphe, un lien, une section), modifiez le fichier source lui-même.

1. Sur la page concernée, ouvrez l'éditeur de {{ site.nomForge }} : faites Ctrl+clic (ou Cmd+clic) sur « Modifier », ou passez par le bouton « Modifier le fichier source » du panneau « Proposer ».
2. Connectez-vous à {{ site.nomForge }}, ou créez un compte (c'est gratuit).
3. {{ site.nomForge }} vous propose de copier le dépôt dans votre compte (un « fork ») : acceptez. Vos modifications ne touchent pas directement le site.
4. Modifiez le texte. Il est écrit en Markdown : un dièse `#` marque un titre, des astérisques `**comme ceci**` mettent en gras.
5. Décrivez votre modification en une phrase, puis proposez-la (une « merge request »). Le groupe la relit avant de l'intégrer.

## Ce que cela coûte, honnêtement

Le brouillon abaisse la marche : on corrige le texte là où on le lit, sans Markdown ni vocabulaire de Git. Mais il ne la supprime pas. Pour que la correction arrive sur le site, il faut encore un compte sur une forge, et c'est le groupe qui fait le dernier pas à votre place. Modifier le fichier source, lui, suppose un peu de Markdown et le vocabulaire de Git (copie du dépôt, proposition de modification). Pour un designer qui n'a jamais utilisé ces outils, la marche est réelle.

C'est exactement le « mur de la technique » décrit dans [la partie 2](/analyse/faux-design-libre/). Nous ne l'avons pas fait disparaître : nous l'avons abaissé, et rendu visible.

## Contribuer sans compte

Une remarque plutôt qu'une correction ? Ouvrez un ticket (une « issue ») sur {{ site.nomForge }} : quelques lignes suffisent pour la décrire. Le groupe se charge de l'intégrer, en vous citant si vous le souhaitez. Il faut toutefois un compte, comme pour proposer un brouillon.

<div class="chantier">
<p>À ajouter : une adresse de contact du groupe, pour les personnes qui ne veulent pas créer de compte.</p>
</div>

## Ajouter une ressource au site

Toute police, illustration ou icône ajoutée au site doit être libre, et déclarée dans le fichier `REUSE.toml` à la racine du dépôt : son chemin, son auteur et sa licence. Sinon, la nomenclature des pages la signale comme non déclarée. Le [colophon](/colophon/) se met à jour tout seul à partir de ce fichier.

Pour vérifier que tout est déclaré : `npm run licences`.
