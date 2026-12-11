---
title: Les limites de la réutilisation à l'ère de l'IA
description: Partager son travail, est-ce encore pouvoir encadrer sa réutilisation pour entraîner une IA ?
ordre: 4
permalink: /analyse/face-a-l-ia/
---

<p class="chapeau">Lorsqu'un designer partage une création dans une logique de commun, peut-il anticiper et contrôler sa réutilisation dans l'entraînement d'une intelligence artificielle&#8239;? Nous abordons la question par la faille des licences.</p>

<p>Le design libre repose sur la mise à disposition de ressources que chacun peut consulter, utiliser, modifier et redistribuer, selon les conditions de leurs licences. Cette ouverture implique aussi que les ressources circulent au-delà des communautés qui les ont produites. Avec le développement de l'intelligence artificielle générative, les possibilités de réutilisation prennent une nouvelle dimension&#8239;: les créations graphiques, typographies, illustrations ou modèles 3D peuvent être intégrés à des jeux de données utilisés pour entraîner des modèles.</p>

## Les licences libres face à l'IA

<p>Les licences libres (Creative Commons, OFL, CC0…) autorisent différentes formes de réutilisation, chacune à ses conditions. Elles ont été pensées pour encadrer le partage et la réutilisation des créations entre humains. Leur application aux usages de l'intelligence artificielle soulève des questions nouvelles.</p>

<p>Certaines licences autorisent les usages commerciaux, d'autres les limitent. Les conditions applicables à l'utilisation d'une ressource doivent donc être vérifiées dans sa licence, et ces conditions ne disent rien, à elles seules, de ce que deviennent les fichiers une fois intégrés à un système d'entraînement. Trois questions se posent&#8239;:</p>

<ul>
  <li>dans quelle mesure les créations peuvent-elles être utilisées pour entraîner des modèles&#8239;?</li>
  <li>les conditions initiales de partage permettent-elles d'encadrer ces nouveaux usages&#8239;?</li>
  <li>que deviennent les ressources une fois intégrées à ces systèmes&#8239;?</li>
</ul>

### L'exemple des polices de Velvetyne

<p><a href="https://velvetyne.fr">Velvetyne</a> est une fonderie typographique indépendante qui met à disposition des polices sous licences libres, dont certaines sous licence OFL. Cette licence autorise l'utilisation des polices dans des créations personnelles et commerciales, et prévoit des conditions particulières pour leur modification et leur redistribution.</p>

<p>Cet exemple permet d'étudier les conditions de réutilisation d'une ressource graphique. Il ne permet pas d'affirmer que ces polices ont été utilisées pour entraîner un modèle d'IA&#8239;: ce que nous observons, c'est ce que la licence autorise ou encadre, pas ce qui a eu lieu.</p>

### Les ressources intégrées aux jeux de données d'entraînement

<p>Les jeux de données d'entraînement peuvent rassembler des images provenant de différentes sources. Leur utilisation soulève des questions sur l'origine des contenus et les conditions de leur réutilisation.</p>

<p><strong>Le cas de LAION-5B.</strong> Ce jeu de données, publié en 2022 par l'association LAION pour la recherche en IA, rassemble environ 5,85 milliards de paires image-texte collectées sur le web et filtrées à l'aide du modèle CLIP. Il a rendu l'entraînement de modèles à très grande échelle accessible à la recherche ouverte. Il ne constitue pas pour autant une bibliothèque de ressources de design libre&#8239;: il rassemble des références vers des images de toutes origines, soumises à des conditions juridiques variées, et ne permet donc pas d'établir que des créations issues de communautés de design libre y figurent. Il montre en revanche le volume de contenus qui peuvent être réunis pour entraîner un modèle, et comment des créations partagées changent d'usage une fois collectées en masse.</p>

<p><strong>Une piste&#8239;: les CC Signals.</strong> Face aux limites des licences existantes, Creative Commons développe les <a href="https://creativecommons.org/cc-signals/">CC Signals</a>. Cette initiative vise à permettre aux personnes et aux organisations qui gèrent des contenus d'exprimer leurs attentes concernant leur utilisation par les systèmes d'IA, et cherche notamment à introduire une logique de réciprocité&#8239;: des pratiques qui soutiennent aussi les communs dont les ressources sont issues. Les CC Signals ne constituent toutefois pas une licence supplémentaire et ne bloquent pas automatiquement l'utilisation des créations par les IA&#8239;: il s'agit d'une initiative en développement.</p>

<p>En attendant, ce site exprime son refus avec les moyens disponibles, et en documente les limites&#8239;: voir <a href="/ia/">Ce site et l'IA</a>.</p>

## Du partage collectif à l'exploitation des créations

<p>Les ressources de l'open design sont publiées pour être consultées, réutilisées, modifiées et améliorées collectivement. Selon les licences choisies, elles peuvent donc être reprises dans des produits ou des services commerciaux. L'utilisation commerciale ne constitue pas nécessairement une contradiction avec les principes du libre&#8239;: certaines licences l'autorisent explicitement.</p>

<p>Mais une ressource initialement mise en commun pour favoriser la création et la contribution collective peut être réutilisée dans des projets dont les objectifs diffèrent de ceux du collectif qui l'a produite. Avec l'IA générative, cette possibilité change d'échelle&#8239;: les créations ne servent plus seulement de ressources intégrées à un projet, elles deviennent des données d'entraînement pour des modèles capables de produire de nouvelles images.</p>

<p><strong>Question soulevée&#8239;:</strong> comment préserver la vocation de partage et de contribution collective des ressources issues de l'open design lorsque celles-ci sont réutilisées dans des systèmes commerciaux qui poursuivent des objectifs différents&#8239;?</p>

## Une exposition inégale selon le type de design

### Les communs esthétiques, les plus exposés

<p>Les communs purement visuels (illustrations, textures, typographies) sont les plus faciles à imiter pour une IA générative, qui produit des résultats probables à partir de ce qu'elle a vu.</p>

### Le design des règles, protégé par sa complexité

<p>À l'inverse, <a href="https://openfisca.org">OpenFisca</a> traduit la législation fiscale et sociale en code. Ce code est déterministe&#8239;: la même situation donne toujours le même résultat. Un État ne peut pas tolérer qu'une IA « hallucine » le calcul d'un impôt ou d'une aide sociale, si bien que ce type de commun ne peut pas être remplacé directement par une IA générative.</p>

<p>Reste une question ouverte&#8239;: des IA plus fiables, appuyées sur des règles explicites, pourraient-elles un jour aider des projets aussi exigeants qu'OpenFisca&#8239;?</p>

## Hypothèse de la partie 4

<p>L'ouverture juridique d'une ressource ne garantit pas que ses réutilisations futures s'inscrivent dans la logique collective qui a présidé à sa mise à disposition&#8239;: les conditions de partage ne déterminent pas à elles seules les usages qui en seront faits par la suite.</p>

<div class="chantier">
<p>À compléter&#8239;: un exemple concret et documenté de ressource de design réutilisée dans un produit ou un service commercial, et une comparaison des captures (Velvetyne, LAION-5B) à joindre aux paragraphes correspondants.</p>
</div>
