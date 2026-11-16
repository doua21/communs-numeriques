---
title: Les limites de la réutilisation à l'ère de l'IA
description: Partager son travail, est-ce encore pouvoir encadrer sa réutilisation pour entraîner une IA ?
ordre: 4
permalink: /analyse/face-a-l-ia/
---

<p class="chapeau">Lorsqu'un designer partage une création dans une logique de commun, peut-il anticiper et contrôler sa réutilisation dans l'entraînement d'une intelligence artificielle&#8239;? Nous abordons la question par la faille des licences.</p>

## Les licences libres face à l'IA

Les licences libres (Creative Commons, OFL, CC0…) autorisent différentes formes de réutilisation, chacune à ses conditions. Elles ont été pensées pour le partage entre humains. Leur application à l'entraînement des IA pose des questions nouvelles.

Les illustrations, les typographies et les autres ressources partagées peuvent être intégrées à des jeux de données servant à entraîner des modèles. Se posent alors la reconnaissance des créateurs et la redistribution de la valeur produite :

- dans quelle mesure ces créations peuvent-elles servir à entraîner des modèles&#8239;?
- les conditions initiales de partage permettent-elles d'encadrer ces nouveaux usages&#8239;?
- que deviennent les ressources une fois intégrées à ces systèmes&#8239;?

### Le cas de LAION-5B

[LAION-5B](https://laion.ai/blog/laion-5b/) est un jeu de données publié en 2022 par l'association LAION pour la recherche en IA. Il réunit environ 5,85 milliards de paires image-texte collectées sur le web et filtrées à l'aide du modèle CLIP. Il a rendu l'entraînement de modèles à très grande échelle accessible à la recherche ouverte, et n'importe qui peut s'en servir pour entraîner son propre modèle.

LAION-5B n'est pas composé que de ressources libres ou issues de l'open design : il contient des images de toutes origines. Il montre pourtant comment des créations partagées sur le web changent d'usage une fois collectées en masse.

### Une piste : les CC signals

Des initiatives cherchent à faire évoluer les conditions de partage à l'ère de l'IA. C'est le cas des [CC signals](https://creativecommons.org/cc-signals/), proposés par Creative Commons en 2025. Ce ne sont pas des licences : ce sont des signaux par lesquels une personne qui publie une collection exprime ce qu'elle attend des développeurs d'IA qui l'utilisent, comme la mention de la source ou une contribution en retour. Ils cherchent un partage plus réciproque, sans renoncer à l'ouverture. Fin 2026, ils n'étaient pas encore utilisables : Creative Commons annonce une phase de test publique pour 2027.

En attendant, ce site exprime son refus avec les moyens disponibles, et en documente les limites : voir [Ce site et l'IA](/ia/).

## Le décalage entre les communautés et les usages commerciaux

Les ressources de l'open design sont publiées pour être consultées, réutilisées, modifiées et améliorées collectivement. Elles peuvent donc être reprises dans des produits ou des services commerciaux. Avec l'IA générative, cette possibilité change d'échelle : une ressource conçue pour être enrichie collectivement peut finir dans des systèmes dont le fonctionnement et les objectifs n'ont plus rien à voir avec ceux de la communauté qui l'a partagée.

L'enjeu : comment préserver la vocation de partage et de contribution collective des créations d'open design quand elles sont réutilisées dans des logiques commerciales, notamment par les systèmes d'IA&#8239;?

## Une exposition inégale selon le type de design

### Les communs esthétiques, les plus exposés

Les communs purement visuels (illustrations, textures, typographies) sont les plus faciles à imiter pour une IA générative, qui produit des résultats probables à partir de ce qu'elle a vu.

### Le design des règles, protégé par sa complexité

À l'inverse, [OpenFisca](https://openfisca.org) traduit la législation fiscale et sociale en code. Ce code est déterministe : la même situation donne toujours le même résultat. Un État ne peut pas tolérer qu'une IA « hallucine » le calcul d'un impôt ou d'une aide sociale, si bien que ce type de commun ne peut pas être remplacé directement par une IA générative.

Reste une question ouverte : des IA plus fiables, appuyées sur des règles explicites, pourraient-elles un jour aider des projets aussi exigeants qu'OpenFisca&#8239;?

<div class="chantier">
<p>À compléter : trouver des cas documentés où une IA a réutilisé des ressources d'open design, et étudier les conditions de l'OFL face aux outils de génération graphique, par exemple avec les typographies de Velvetyne.</p>
</div>
