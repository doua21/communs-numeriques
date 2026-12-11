---
title: Le faux design libre, et ce qui marche
description: Des plateformes se disent libres mais limitent la création ; d'autres projets fonctionnent vraiment comme des communs.
ordre: 2
permalink: /analyse/faux-design-libre/
---

<p class="chapeau">Comment distinguer les ressources réellement appropriables des outils qui en limitent la réutilisation&#8239;? Ce qui compte, c'est ce qu'on peut concrètement en faire : accéder aux fichiers sources, les modifier, créer ce que la ressource n'avait pas prévu.</p>

<p>Après avoir défini les critères d'un commun, cette partie regarde ce qui permet, en pratique, de s'approprier une ressource de design. Nous étudions d'abord des plateformes qui limitent la modification des ressources, puis des projets qui partagent leurs sources. Enfin, nous regardons ce qui freine la participation des designers aux projets libres.</p>

## Le design en kit : consommer plutôt que fabriquer

### L'assemblage de morceaux produit une uniformisation du design

<p>Des plateformes comme <a href="https://blush.design">Blush</a> proposent d'assembler des morceaux d'illustrations, un peu comme des Lego&#8239;: personnages, poses, vêtements, accessoires. L'utilisateur obtient un visuel sans savoir dessiner, mais il reste dans le cadre prévu&#8239;: s'il a besoin d'un dessin absent du kit, l'outil ne lui permet pas de le créer. Comme de nombreux sites utilisent les mêmes collections, les visuels se ressemblent d'un site à l'autre. L'utilisateur consomme le design, il ne le fabrique pas.</p>

<blockquote>
  <p>« Le style Humaaans se retrouve partout sur le web, dans les sites d'entreprises comme de santé, et reste assez générique. »</p>
  <p>rigorousthemes.com</p>
</blockquote>

### Les fichiers modifiables ne sont pas toujours accessibles

<p>Sur Blush, les images de base se téléchargent gratuitement. Les fichiers modifiables (SVG) sont payants&#8239;: la ressource est donc gratuite à utiliser telle quelle, mais pas à modifier. Elle ne remplit pas les critères du libre. À l'inverse, <a href="https://cocomaterial.com">CocoMaterial</a> propose ses illustrations en format modifiable&#8239;: chacun peut les adapter et les recomposer. C'est aussi ce que fait ce site, dont les illustrations sont des fichiers SVG que vous pouvez télécharger et retoucher.</p>

<p><strong>Question soulevée&#8239;:</strong> une ressource gratuite mais non modifiable peut-elle être considérée comme un commun&#8239;?</p>

<p><strong>Hypothèse&#8239;:</strong> ce qui distingue un commun d'un service gratuit, ce n'est pas le prix. C'est la possibilité de modifier la ressource, donc l'accès aux fichiers sources.</p>

## Ce qui marche : des fichiers sources ouverts et simples à reprendre

### Les formats simples favorisent l'appropriation

<p>La bibliothèque d'icônes <a href="https://lucide.dev">Lucide</a> et l'outil de création <a href="https://penpot.app">Penpot</a> fonctionnent comme des communs. Leurs fichiers sont des fichiers techniques simples, écrits en lignes de code (SVG, CSS, HTML). Un designer peut corriger un trait, modifier une forme ou ajouter une icône sans logiciel propriétaire ni abonnement. Arnaud Levy, développeur et designer chez Noesya, insiste sur cette cohérence d'ensemble, qui fait qu'une icône ajoutée par un tiers tient encore debout à côté des autres (voir son verbatim plus bas).</p>

### Un design libre partage les sources, pas seulement le résultat

<p>Les projets qui fonctionnent comme des communs partagent leurs fichiers de travail, leur code et leur documentation. C'est le cas de Penpot et de nombreux projets hébergés sur GitHub. Chacun peut comprendre comment la ressource a été produite, la corriger et la réutiliser dans un autre contexte. Cela rejoint la définition de l'open design&#8239;: consulter, utiliser, modifier et redistribuer.</p>

<p><strong>Question soulevée&#8239;:</strong> la simplicité technique des fichiers suffit-elle à rendre un projet accessible à tous&#8239;?</p>

<p><strong>Hypothèse&#8239;:</strong> les formats ouverts et simples sont une condition nécessaire de l'appropriation, mais pas une condition suffisante.</p>

## L'illusion de l'inclusion : le design sous tutelle de l'ingénierie

### Contribuer exige souvent des compétences techniques

<p>On dit d'un projet qu'il est « ouvert à tous », mais pour y contribuer, il faut maîtriser des outils de développement. Participer à <a href="https://www.blender.org">Blender</a> ou à <a href="https://openfisca.org">OpenFisca</a> demande de savoir programmer (Python) et d'utiliser Git, un outil de gestion de versions. Contribuer à OpenFisca exige en plus de comprendre les textes de loi que le code traduit. L'ouverture juridique existe, mais l'ouverture pratique reste limitée à certains profils.</p>

### Les profils graphiques sont peu présents, et cela se voit dans les produits

<p>Les développeurs qui font vivre ces projets sont rarement formés au design. Les profils graphiques ont peu de place dans des projets aussi techniques. Les outils sont alors conçus pour leurs fonctionnalités, avec peu de travail sur l'interface et l'expérience utilisateur. Cela pose la question de la nature du commun&#8239;: démocratique ou technocratique&#8239;?</p>

<p>Deux personnes interrogées le disent sans détour&#8239;: pour Morgane Chevalier, designer stratégique spécialisée dans le numérique d'intérêt général, les projets libres comptent souvent zéro designer&#8239;; pour Julien Taquet, les designers se sont longtemps fait écarter des logiciels. Leurs verbatims sont cités plus bas.</p>

<p><strong>Question soulevée&#8239;:</strong> un projet ouvert à tous sur le papier l'est-il vraiment si seuls les profils techniques peuvent y contribuer&#8239;?</p>

<p><strong>Hypothèse&#8239;:</strong> l'ouverture d'un design commun dépend autant de la facilité à y participer que du statut juridique de ses fichiers.</p>

## Conclusion

<p>Une ressource est libre si elle est modifiable, si ses sources sont accessibles et si des profils variés, dont les designers, peuvent s'en saisir. Sans ces conditions, l'ouverture reste affichée plus que vécue.</p>

<div class="chantier">
<p>Illustrations à ajouter, avec leurs légendes&#8239;: l'éditeur de Blush et la collection Humaaans&#8239;; les options de téléchargement de Blush, où PNG moyen, PNG grand et SVG sont réservés à l'offre payante&#8239;; la page d'une illustration CocoMaterial téléchargeable en SVG&#8239;; une icône Lucide et son code SVG&#8239;; l'onglet « Inspect » de Penpot&#8239;; le dépôt GitHub de Lucide&#8239;; le calcul des allocations familiales en Python dans OpenFisca&#8239;; le guide d'accueil des nouveaux contributeurs de Blender.</p>
</div>
