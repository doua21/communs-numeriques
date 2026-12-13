---
title: Les conditions techniques de l’appropriation
description: Ce qui distingue les outils modifiables des plateformes fermées et ce qui freine la contribution des designers.
ordre: 2
permalink: /analyse/faux-design-libre/
---

<p>Après avoir défini les critères d'un commun, cette partie regarde ce qui permet, en pratique, de s'approprier une ressource de design. Nous étudions d'abord des plateformes qui limitent la modification des ressources, puis des projets qui partagent leurs sources. Enfin, nous regardons ce qui freine la participation des designers aux projets libres.</p>

<h2>2.1 Le design en kit : consommer plutôt que fabriquer</h2>

<p><em>Ce qui limite l'appropriation sur les plateformes d'illustrations à assembler.</em></p>

<h3>Observation 1 : L'assemblage de morceaux produit une uniformisation du design</h3>

<p>Des plateformes comme Blush proposent d'assembler des morceaux d'illustrations, un peu comme des Lego : personnages, poses, vêtements, accessoires. L'utilisateur obtient un visuel sans savoir dessiner. Mais il reste dans le cadre prévu : s'il a besoin d'un dessin absent du kit, l'outil ne lui permet pas de le créer. Comme de nombreux sites utilisent les mêmes collections, les visuels se ressemblent d'un site à l'autre. L'utilisateur consomme le design, il ne le fabrique pas.</p>

<p><strong>Bibliographie</strong> : « Le style Humaaans se retrouve partout sur le web, dans les sites d'entreprises comme de santé, et reste assez générique. » (rigorousthemes.com)</p>

<figure class="capture">
  <img src="/assets/captures/blush-editeur.png" alt="Éditeur de Blush : une illustration composée à partir d'éléments prédéfinis de la collection Humaaans" width="1837" height="950" loading="lazy">
  <figcaption>Éditeur de Blush. L'utilisateur compose une illustration à partir d'éléments prédéfinis (collection Humaaans)</figcaption>
</figure>

<h3>Observation 2 : Les fichiers modifiables ne sont pas toujours accessibles</h3>

<p>Sur Blush, les images de base se téléchargent gratuitement. Les fichiers modifiables (SVG) sont payants. La ressource est donc gratuite à utiliser telle quelle, mais pas à modifier. Elle ne remplit pas les critères du libre. À l'inverse, CocoMaterial propose ses illustrations en format modifiable. Chacun peut les adapter et les recomposer.</p>

<figure class="capture">
  <img src="/assets/captures/blush-telechargement.png" alt="Options de téléchargement de Blush : PNG moyen, PNG grand et SVG sont marqués comme payants" width="711" height="430" loading="lazy">
  <figcaption>Options de téléchargement de Blush. Moyen et Grand PNG ainsi que SVG sont réservés à l'offre payante</figcaption>
</figure>

<figure class="capture">
  <img src="/assets/captures/cocomaterial-svg.png" alt="Page d'une illustration CocoMaterial, avec le bouton de téléchargement du fichier SVG" width="1821" height="830" loading="lazy">
  <figcaption>Page d'une illustration CocoMaterial, téléchargeable en SVG modifiable</figcaption>
</figure>

<p><strong>Question soulevée</strong> : une ressource gratuite mais non modifiable peut-elle être considérée comme un commun ?</p>

<p><strong>Hypothèse</strong> : ce qui distingue un commun d'un service gratuit, ce n'est pas le prix. C'est la possibilité de modifier la ressource, donc l'accès aux fichiers sources.</p>

<h2>2.2 Ce qui marche : des fichiers sources ouverts et simples à reprendre</h2>

<p><em>Ce qui permet à un designer de modifier et de réutiliser une ressource.</em></p>

<h3>Observation 1 : Les formats simples favorisent l'appropriation</h3>

<p>La bibliothèque d'icônes Lucide et l'outil de création Penpot fonctionnent comme des communs. Leurs fichiers sont des fichiers techniques simples, écrits en lignes de code (SVG, CSS, HTML). Un designer peut corriger un trait, modifier une forme ou ajouter une icône sans logiciel propriétaire ni abonnement.</p>

<figure class="verbatim">
  <blockquote><p>« Ce qu'il faut, c'est arriver à fabriquer un système qui est intègre, un système qui est cohérent, symétrique. »</p></blockquote>
  <figcaption>Arnaud Levy, développeur et designer chez Noesya</figcaption>
</figure>

<figure class="capture">
  <img src="/assets/captures/lucide-icone-code.png" alt="Une icône Lucide affichée à côté de son code SVG" width="1329" height="473" loading="lazy">
  <figcaption>Une icône Lucide et son code SVG. Quelques lignes de texte suffisent à décrire et modifier l'icône</figcaption>
</figure>

<figure class="capture">
  <img src="/assets/captures/penpot-inspect.png" alt="Onglet Inspect de Penpot : les propriétés CSS et SVG d'un élément sélectionné" width="1534" height="741" loading="lazy">
  <figcaption>Onglet « Inspect » de Penpot. Chaque élément est décrit dans des standards du web (CSS, SVG)</figcaption>
</figure>

<h3>Observation 2 : Un design libre partage les sources, pas seulement le résultat</h3>

<p>Les projets qui fonctionnent comme des communs partagent leurs fichiers de travail, leur code et leur documentation. C'est le cas de Penpot et de nombreux projets hébergés sur GitHub. Chacun peut comprendre comment la ressource a été produite, la corriger et la réutiliser dans un autre contexte. Cela rejoint la définition de l'open design : consulter, utiliser, modifier et redistribuer.</p>

<figure class="verbatim">
  <blockquote><p>« Le logiciel libre, il est ouvert et il est pour tout le monde, sinon il est pas libre. »</p></blockquote>
  <figcaption>Julien Taquet, designer et mainteneur de Paged.js</figcaption>
</figure>

<figure class="capture">
  <img src="/assets/captures/lucide-depot.png" alt="Dépôt GitHub de Lucide : liste des fichiers sources et bouton de contribution" width="1248" height="746" loading="lazy">
  <figcaption>Dépôt GitHub de Lucide. Les sources sont publiques et chacun peut proposer une contribution</figcaption>
</figure>

<p><strong>Question soulevée</strong> : la simplicité technique des fichiers suffit-elle à rendre un projet accessible à tous ?</p>

<p><strong>Hypothèse</strong> : les formats ouverts et simples sont une condition nécessaire de l'appropriation, mais pas une condition suffisante.</p>

<h2>2.3 L'illusion de l'inclusion : le design sous tutelle de l'ingénierie</h2>

<p><em>Ce qui freine la contribution des designers aux projets libres.</em></p>

<h3>Observation 1 : Contribuer exige souvent des compétences techniques</h3>

<p>On dit d'un projet qu'il est « ouvert à tous », mais pour y contribuer, il faut maîtriser des outils de développement. Participer à Blender ou à OpenFisca demande de savoir programmer (Python) et d'utiliser Git, un outil de gestion de versions. L'ouverture juridique existe, mais l'ouverture pratique reste limitée à certains profils.</p>

<figure class="capture">
  <img src="/assets/captures/openfisca-python.png" alt="Code Python d'OpenFisca calculant les allocations familiales" width="972" height="737" loading="lazy">
  <figcaption>Calcul des allocations familiales écrit en Python dans OpenFisca. Contribuer à ce projet demande de savoir programmer</figcaption>
</figure>

<figure class="capture">
  <img src="/assets/captures/blender-guide-contributeurs.png" alt="Guide d'accueil des nouveaux contributeurs de Blender, dont la première étape est de compiler le logiciel" width="685" height="417" loading="lazy">
  <figcaption>Guide d'accueil des nouveaux contributeurs de Blender. La première étape consiste à compiler le logiciel</figcaption>
</figure>

<h3>Observation 2 : Les profils graphiques sont peu présents, et cela se voit dans les produits</h3>

<p>Les développeurs qui font vivre ces projets sont rarement formés au design. Les profils graphiques ont peu de place dans des projets aussi techniques. Les outils sont alors conçus pour leurs fonctionnalités, avec peu de travail sur l'interface et l'expérience utilisateur. Cela pose la question de la nature du commun : démocratique ou technocratique ?</p>

<figure class="verbatim">
  <blockquote><p>« Souvent dans ces projets, il y a zéro designer en fait. »</p></blockquote>
  <figcaption>Morgane Chevalier, designer stratégique, graphique et UX/UI, spécialisée dans le numérique d'intérêt général, l'open source et les communs numériques</figcaption>
</figure>

<figure class="verbatim">
  <blockquote><p>« Les designers pendant très longtemps se sont fait éjecter des logiciels. »</p></blockquote>
  <figcaption>Julien Taquet, designer et mainteneur de Paged.js</figcaption>
</figure>

<p><strong>Question soulevée</strong> : un projet ouvert à tous sur le papier l'est-il vraiment si seuls les profils techniques peuvent y contribuer ?</p>

<p><strong>Hypothèse</strong> : l'ouverture d'un design commun dépend autant de la facilité à y participer que du statut juridique de ses fichiers.</p>

<h2>Conclusion</h2>

<p>Une ressource est libre si elle est modifiable, si ses sources sont accessibles et si des profils variés, dont les designers, peuvent s'en saisir. Sans ces conditions, l'ouverture reste affichée plus que vécue.</p>
