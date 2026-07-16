# La réalisation du trombinoscope de LiteSoft

## Contexte et objectif de la mission

La première mission qui m'a été confiée durant mon stage a été la réalisation d'un
**trombinoscope** présentant l'ensemble des membres de LiteSoft, entreprise spécialisée
dans le développement de solutions informatiques sur mesure pour les PME.

L'objectif de ce projet était de créer une page web permettant d'identifier facilement
les membres de l'équipe ainsi que leurs rôles au sein de l'entreprise. Pour cela, j'ai
d'abord échangé avec chaque membre de l'équipe afin de recueillir les informations
nécessaires, notamment leur nom, leur poste et leurs missions principales. Ces échanges
ont par ailleurs été l'occasion de mieux connaître l'équipe et de m'intégrer dès le début
de mon stage.

## Conception et démarche

Avant de commencer le développement, j'ai réalisé une **maquette** afin de définir
l'apparence générale de la page et l'organisation des différentes informations
*(cf. annexe 1)*. Cette étape m'a permis de visualiser le résultat attendu et de préparer
la structure du projet.

J'ai ensuite développé le trombinoscope en utilisant les langages **HTML, CSS et
JavaScript**. Une attention particulière a été portée à l'aspect visuel de l'interface
afin de proposer une présentation moderne et agréable. Plusieurs versions ont été
réalisées avant d'obtenir le résultat final : le design a notamment évolué au niveau des
couleurs, de la disposition des cartes de présentation et du fond de la page
*(cf. annexes 2 et 3)*.

Afin de faciliter la maintenance du projet et d'améliorer l'organisation du code, j'ai
également utilisé **SCSS**, un préprocesseur CSS permettant de structurer plus
efficacement les feuilles de style. Cette technologie m'a permis de mieux organiser mon
code et de gagner en lisibilité lors du développement *(cf. annexe 4)*. Concrètement,
j'ai séparé les variables globales (palette de couleurs, tailles, points de rupture) des
règles de mise en forme, ce qui rend les modifications plus simples et plus sûres.

## Choix techniques et difficultés rencontrées

Au cours de ce projet, j'ai été confrontée à plusieurs possibilités, que ce soit au
niveau des couleurs, de la disposition des cartes ou encore de leur forme.

J'ai dans un premier temps décidé que les cartes pourraient prendre l'une des **quatre
couleurs** d'une palette définie à l'avance. J'ai rendu cette attribution **aléatoire**
au chargement de la page, afin de la rendre plus dynamique et interactive, tout en
m'assurant que deux cartes voisines n'aient pas la même couleur. J'ai également rendu le
**placement des cartes aléatoire** dans le même but, de sorte qu'aucun membre ne soit
systématiquement mis en avant.

Concernant la forme des cartes, celles-ci s'adaptent à la **taille de l'écran** : elles
sont plus ou moins grandes selon que la page est consultée sur un téléphone, une tablette
ou un ordinateur. Pour appliquer ces comportements (couleurs aléatoires, ordre aléatoire
et adaptation à l'écran), j'ai utilisé du **JavaScript**.

Un point que j'ai particulièrement soigné est la **génération automatique des cartes** :
plutôt que d'écrire le code de chaque membre à la main, j'ai centralisé toutes les
informations de l'équipe dans un seul fichier de données (`members.json`). Au chargement
de la page, un script JavaScript lit ce fichier et crée automatiquement une carte pour
chaque membre. Cette approche facilite grandement la **maintenance** : pour ajouter,
modifier ou retirer un collaborateur, il suffit de modifier ce fichier, sans toucher au
reste du code. J'ai par ailleurs prévu que, si la photo d'un membre est absente, son
initiale s'affiche automatiquement dans un cercle coloré.

## Résultat

Le résultat final est une page web **responsive** présentant chaque membre de l'équipe
sous forme de carte contenant une photo, un nom et une description de son rôle au sein de
l'entreprise, qui se révèle lorsqu'on survole ou clique sur la carte *(cf. annexe 5)*. La
page comprend également une présentation de l'entreprise ainsi que sa mascotte, *Alpine*.

## Bilan de la mission

Cette mission m'a permis de renforcer mes compétences en **développement web**, en
**intégration d'interfaces** et en **organisation de projet**. Elle m'a aussi appris à
concevoir une solution simple et durable, facile à faire évoluer par l'équipe. Enfin,
elle m'a permis de créer des liens avec les membres de LiteSoft et d'apprendre à les
connaître dès mes premiers jours dans l'entreprise.
