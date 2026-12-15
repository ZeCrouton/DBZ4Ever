# Version Lore (test) — 2026-11-19

Version à part, jouable dans le dossier `lore/` (adresse habituelle du jeu + `lore/`). La version principale (`index.html`) n'est pas modifiée et les sauvegardes sont séparées.

- Puissances refaites d'après le manga : ATT de 1 à 22, coûts de 1 à 8 Ki.
- Camps multiples (ex. Broly Saiyan + Boss, Piccolo Namek + Démon). Nouveaux camps Boss, Univers 6, Univers 11. Tempérament : +1 par camp partagé, +2 au maximum.
- Nouvelles capacités : Hakai, Retour temporel, Bonbon, Mafuba, Senzu, Taiyoken, Kienzan (perçant), Épée de Trunks, Crachat pétrifiant, Immortel, Ultra Ego, Ultra Instinct (contre-attaque), Broly légendaire et Berserk, Jiren solitaire, Final Explosion, Absorption (Cell, Super Buu), Métamorphose (Oolong, Puar), Ozaru.
- Fusions : Gotenks (Goten + Trunks) et Kefla (Kale + Caulifla) ; Gogeta blue et Vegetto SSJ ne durent que 3 tours.
- Divin : insensible aux rayons sauf ceux d'un Dieu. Esquive plafonnée à 40 %, jamais deux fois de suite.
- Charger : toujours +2 Ki. Ki de départ 2, 4 puis 6 selon la manche. Genkidama : 6 dégâts.
- IA : prend en compte les nouveaux effets et sait patienter pour poser un grand combattant.
- Service worker de la version principale : ne met pas en cache la version de test.

# v2.22 — 2026-11-17

- Ajout de Goten et de la fusion Goten + Trunks → Gotenks.
- Correction de la carte Trunks Super Saiyan : évolution de Trunks (et non de Gohan).
- Renommage de l’ancienne capacité « Absorption » (+2 ATT quand un ennemi est mis KO) en « Assimilation », pour la distinguer de la nouvelle Absorption.
- Ajout de l’Absorption pour Cell et Super Buu : +1 Ki à chaque attaque qui leur inflige des dégâts, cumulable avec le +1 Ki de KO.
- Ajout des liens temporaires « Touche pas à ma Bulma ! » et « Père fils » : +2 ATT aux deux cartes pendant deux tours.
- En dernière manche, un joueur sans cartes peut effectuer une ultime charge si elle permet d’atteindre 12 Ki ; l’adversaire joue ensuite tous ses tours possibles, puis le Genkidama préparé se résout s’il n’a pas été annulé.

# Journal des modifications

## Version 2.23

- Explication d'une capacité : le nom de la capacité est en gras, et la valeur (« Valeur : ») se lit sur une ligne à part.
- Service worker : cache `dbz-v27`.

## Version 2.24

- Aide : listes corrigées pour Assimilation (Cell, Cell parfait, Super Buu) et Explosion (Chaozu, Gotenks, Toppo).
- Service worker : cache `dbz-v28`.

## Version 2.25

- Liens temporaires (Père fils, Touche pas à ma Bulma !) : le bonus +2 ATT apparaît maintenant dans les bonus actifs de la carte, avec une icône dédiée sur le plateau.
- Service worker : cache `dbz-v29`.

## Version 2.26

- Liens temporaires : « Touche pas à ma Bulma ! » et « Père fils » sont deux bonus distincts. Chaque carte n'affiche que les liens qui la concernent, avec leur propre libellé. Un combattant lié aux deux reçoit les deux bonus (+2 ATT chacun), chacun avec sa durée de deux tours.
- Service worker : cache `dbz-v31`.

## Version 2.70

- Une carte mise KO est éliminée pour le reste de la partie : elle va dans un cimetière et n'est plus remélangée dans la pioche (fini les combattants tués qui reviennent en boucle). Les cartes de fin de manche, les évolutions et les fusions continuent d'être recyclées. La Régénération fonctionne comme avant, et le Retour temporel restitue aussi le cimetière.
- Difficulté Facile : aucune carte n'est gagnée en tournoi (la progression dans le tournoi est conservée). Indiqué dans le choix de difficulté, l'aide et l'écran de fin.
- Service worker : cache `dbz-v75`.

## Version 2.68

- Cartes exceptionnelles : les évolutions et fusions de 18 ATT ou plus sont brillantes (bord doré, reflet qui passe) ; celles de 22 ATT ou plus sont holographiques (bord arc-en-ciel animé, reflets irisés).
- Service worker : cache `dbz-v73`.

## Version 2.67

- 3 nouvelles cartes : Gogeta, Gogeta Super Saiyan, Vegetto Blue.
- Lignée Gogeta (fusion temporaire de 3 tours, relancée à chaque évolution) : fusion Gogeta (18 ATT, 5 Ki) → Gogeta Super Saiyan (22 ATT, 7 Ki, Soul Punisher : +2 dégâts contre Janemba) → Gogeta blue (25 ATT, 8 Ki, n'est plus une fusion directe).
- Lignée Vegetto (fusion permanente) : Vegetto (19 ATT) → Vegetto Super Saiyan (22 ATT, 7 Ki, au lieu de 25 et 8) → Vegetto Blue (24 ATT, 8 Ki, rayon perçant 8, Supériorité).
- Gogeta blue et Vegetto Blue sont aussi du camp Dieu.
- Service worker : cache `dbz-v72`.

## Version 2.66

- Collection et deck rangés par famille de l'univers, dans l'ordre de l'histoire (Goku et sa famille, Vegeta et les Saiyans, amis de la Terre, Namek, armée de Freezer, cyborgs, Majin, fusions, dieux, Tournoi du Pouvoir, héros de l'au-delà) ; chaque personnage est suivi de ses évolutions. Chaque famille indique les cartes possédées et celles dans le deck.
- Service worker : cache `dbz-v71`.

## Version 2.65

- En-têtes des plateaux redessinés : nom en pastille colorée, total d'ATT (même icône rouge que sur les cartes), cartes en main et Ki en étiquettes.
- En-tête de la main redessiné : « Ta main » avec le nombre de cartes en bulle et le Ki en capsule.
- Le Ki a partout la même apparence que sur les cartes : écrit « Ki » en bleu canard (capsule de la main, plateau adverse, jauge du panneau d'infos).
- Service worker : cache `dbz-v70`.

## Version 2.64

- Bouton « Annuler la sélection » supprimé : inutile, une carte touchée se pose toute seule.
- Service worker : cache `dbz-v69`.

## Version 2.63

- Nouvelle image de fond : Shenron (remplace les 5 décors qui tournaient), voile éclairci pour mieux la voir.
- Service worker : cache `dbz-v68`.

## Version 2.62

- Bandeau de score refait : Toi et l'adversaire de chaque côté avec leur total en pastille de couleur et leurs manches gagnées en points dorés, la manche au centre.
- Panneau d'infos refait en carte : boule (collection) mise en valeur, tour en pastille de couleur, jauge de Ki, rang et mode en étiquettes. La manche n'est plus affichée deux fois.
- Service worker : cache `dbz-v67`.

## Version 2.61

- Barre du haut : bouton Nouvelle partie orange en dégradé (éclair, reflet animé), boutons ronds à icône pour les Règles et le son.
- Service worker : cache `dbz-v66`.

## Version 2.60

- Navigation simplifiée : les boutons Mode et Niveau disparaissent. Le bouton Nouvelle partie ouvre un seul écran où l'on choisit la difficulté (Facile, Normal, Difficile) puis le mode de jeu.
- Service worker : cache `dbz-v65`.

## Version 2.59

- Nouvelle carte Gohan enfant (3 ATT, 1 Ki, rayon 2, Furie 2). Gohan Super Saiyan 2 évolue désormais de Gohan enfant (et non plus de Son Gohan).
- Son Gohan adulte renforcé : 10 ATT, 4 Ki, rayon 4, Furie 2.
- Kamehameha père-fils contre Cell : si un Goku est sur son plateau, le rayon de Gohan Super Saiyan 2 contre Cell inflige 4 dégâts de plus (seule exception au plafond de +2).
- Cartes de départ : Gohan enfant remplace Son Gohan, qui se gagne en tournoi.
- Service worker : cache `dbz-v64`.

## Version 2.58

- Progression : au départ, le joueur n'a que les combattants de base faibles ou moyens (22 cartes : Goku, Gohan, Goten, Trunks enfant, Krillin, Tenshinhan, Yamcha, Chaozu, Videl, Goku enfant, Raditz et des petites cartes de soutien). Tous les autres se gagnent en tournoi.
- Une seule fois : les cartes données d'office par l'ancienne règle (coût 4 Ki ou moins) et les nouvelles cartes de la v2.57 sont retirées de la collection et du deck. Les cartes gagnées en tournoi sont gardées.
- Service worker : cache `dbz-v63`.

## Version 2.57

- 27 nouvelles cartes : Goku Super Saiyan God, Goku Super Saiyan Blue, Trunks enfant, Broly (base), Goku Super Saiyan 3, Raditz, Nappa, Bardock, Maître Kaïo, Mr Satan, Videl, Janemba, Chichi, Mr Popo, Nail, Ginyu, Butta, Vieux Kaïoshin, Roi Cold, Guldo, Zarbon, Jesse, Reacum, Dr Gero, C-19, Paikuhan, Tapion.
- Broly (légendaire) devient l'évolution de Broly (base). Goku Super Saiyan 3 évolue de Goku Super Saiyan (rayon perçant, Épuisement : −1 Ki par tour). Lignée de Goku : Son Goku → Goku Super Saiyan → Super Saiyan 3 (16 ATT, 6 Ki) → Super Saiyan God (18 ATT, 7 Ki, Ki divin : soigne tes Saiyans) → Super Saiyan Blue (21 ATT, 8 Ki, Kaio-ken Blue : rayon 8, contrecoup de 2) → Ultra Instinct (22 ATT, 8 Ki, évolue désormais de Goku Blue).
- Nouveau camp Commando Ginyu (pose de combat : +1 ATT aux autres membres quand un membre est posé).
- Nouvelles capacités : Kaio-ken, Victoire volée, Appel au peuple, Mère poule, Salle de l'Esprit et du Temps, Fusion namek, Changement de corps, Déblocage du potentiel, Empereur, Transformation, Increvable, Créateur, Flûte magique.
- Nouveaux liens : Père fils (Bardock + Goku), Père fils (Roi Cold + Freezer), Père fille (Satan + Videl), Great Saiyaman (Gohan + Videl), Révolte de Bardock, et alliés / rivaux.
- Service worker : cache `dbz-v62`.

## Version 2.56

- Contrôle mental (Babidi) et Télékinésie (Chaozu) : cinématique à la pose, et grand « M » violet sur la carte contrôlée.
- Service worker : cache `dbz-v61`.

## Version 2.55

- Une évolution paie désormais son coût en Ki complet (ex. Golden Freezer : 7 Ki), et non plus la différence. Cell parfait reste gratuit si Cell absorbe un androïde.
- Service worker : cache `dbz-v60`.

## Version 2.54

- Cinématiques pour le Mafuba (la cible est aspirée dans le pot) et le Bonbon (la cible devient rose puis bonbon).
- Service worker : cache `dbz-v59`.

## Version 2.53

- Petites cartes plus tactiques : leur effet dure tant qu'elles sont en vie.
  - Chaozu, **Télékinésie** : fige l'ennemi le plus fort d'ATT ≤ 12 (hors Dieu) : il ne compte plus, ne peut ni évoluer ni fusionner.
  - Babidi, **Contrôle mental** : marque du M l'ennemi le plus fort d'ATT ≤ 8 (hors Dieu) : son ATT compte pour toi.
  - Bulma, **Chambre de gravité** : tes Saiyans gagnent +1 ATT par tour (+3 maximum chacun).
  - Tortue Géniale, **Maître Kame** : tes autres Terriens +2 ATT.
  - Krillin, **École Kame** : tes autres Terriens +1 ATT, +1 Ki par tour.
  - Yajirobé : en plus du Senzu de pose, soigne 2 dégâts par tour.
  - Tenshinhan, **Taiyoken** : chaque rayon adverse a 25 % de chances de rater.
  - Oolong : ne prend que les rayons qui mettraient un allié KO ; survit au premier.
  - Puar : prend l'apparence du partenaire manquant pour déclencher un lien spécial.
- **Énergie de la Terre** : la Genkidama fait +1 dégât par combattant à 3 ATT ou moins sur ton plateau.
- L'IA joue ces cartes et vise en priorité Chaozu ou Babidi pour libérer ses combattants.
- Service worker : cache `dbz-v58`.

## Version 2.52

- Collection complète : indicateur 🏆 permanent en haut, avec une option pour recommencer à zéro (après confirmation).
- Service worker : cache `dbz-v57`.

## Version 2.51

- Évolution et fusion : cinématique avant → après, avec l'ATT qui grimpe.
- La carte garde une aura et une étiquette « ÉVOLUÉ » ou « FUSION » jusqu'au prochain tour de son propriétaire ; un appui montre l'ancienne forme.
- Service worker : cache `dbz-v56`.

## Version 2.50

- Vegeta Ultra Ego évolue désormais de Vegeta Super Saiyan (et non de Vegeta).
- Service worker : cache `dbz-v55`.

## Version 2.49

- En fin de partie, bouton pour modifier son deck avant la suivante ; les cartes gagnées sont affichées en premier, marquées « Nouveau ».
- Service worker : cache `dbz-v54`.

## Version 2.48

- Chaque évolution et chaque fusion apporte maintenant une capacité propre :
  - Goku Super Saiyan, **Colère de Namek** : +3 ATT s'il est posé après la mise KO d'un allié pendant la manche.
  - Vegeta Super Saiyan, **Fierté du Prince** : +2 ATT chaque fois qu'il met lui-même un ennemi KO.
  - Gohan Super Saiyan 2, **Kamehameha père-fils** : rayon +2 avec un Goku sur le plateau (au lieu de +1).
  - Cell parfait, **Régénération cellulaire** : récupère 2 dégâts au début de chacun de tes tours (le retour en main reste propre à Kid Buu).
  - Freezer forme finale, **Death Ball** : 2 dégâts à chaque ennemi à sa pose.
  - Golden Freezer, **Death Beam** : rayon perçant.
  - Trunks Super Saiyan, **Burning Attack** : rayon +2 sur un combattant déjà blessé.
  - Vegetto Super Saiyan : ne quitte plus le plateau au bout de 3 tours.
  - Gotenks, **Super Ghost Kamikaze** : à sa pose, 3 fantômes explosent sur des ennemis au hasard (2 dégâts chacun).
  - Vegetto, **Supériorité** : chaque coup reçu fait 2 dégâts de moins (au moins 1).
  - Gogeta blue, **Big Bang Kamehameha** : double rayon perçant.
  - Kefla, **Gigantic Ray** : le rayon touche aussi un voisin de la cible, pour moitié.
- Les bonus de rayon restent limités à un par tir, +2 au maximum. L'IA tient compte des nouvelles capacités.
- Service worker : cache `dbz-v53`.

## Version 2.47

- Goku Black n'appartient plus à la famille Goku : il ne compte plus comme Goku pour Amis d'enfance, Duel et Vengeance. Il perd aussi les bonus Allié (avec Vegeta ou Trunks) et Rival (face à Freezer) liés à la famille Goku.
- Service worker : cache `dbz-v51`.

## Version 2.46

- Carte zoomée : une section « Liens » décrit les liens à effet de la carte (Amour de Yamcha, Père spirituel, Duel, etc.).
- Service worker : cache `dbz-v50`.

## Version 2.45

- Duel et Vengeance : Goku Black n'est pas concerné (il n'est pas Goku pour ces liens).
- Service worker : cache `dbz-v49`.

## Version 2.44

- Nouveaux liens à effet (en plus des liens existants) : Amour de Yamcha (Yamcha protège Bulma), Serviteur (Whis protège Beerus), Père spirituel (Piccolo soigne Gohan en début de tour), Maître sorcier (Babidi gagne 1 Ki en début de tour avec Dabra), Amis d'enfance (Goku et Krillin : quand l'un est mis KO, l'autre gagne 1 Ki), Universe 6 (Kale et Caulifla : quand l'un est posé, l'autre gagne 1 Ki), Couple (Krillin et C-18 : le premier dégât reçu par chacun est réduit de 1).
- Protection : un rayon visant Bulma ou Beerus est reçu par Yamcha ou Whis, une fois par tour adverse. Le Genkidama n'est pas redirigé.
- Duel (Goku contre Vegeta) et Vengeance (Broly contre Goku) : un rayon entre ces combattants inflige 1 dégât de plus, quel que soit le plateau. Annoncé dans le journal, sans trait à l'écran.
- Service worker : cache `dbz-v48`.

## Version 2.43

- Correction : un combattant dont l'ATT tombe à 0 ou moins (par exemple quand un bonus Enragé disparaît) est désormais mis KO immédiatement, au lieu de rester en jeu avec 0 ATT.
- Service worker : cache `dbz-v47`.

## Version 2.42

- Goku enfant ne peut pas fusionner.
- Journal : noms des joueurs en gras, noms des attaques (Rayon d'énergie, Genkidama, etc.) en bleu, fusions et évolutions en violet.
- Service worker : cache `dbz-v46`.

## Version 2.41

- Noms et images : la carte à l'image de Gogeta s'appelle Gogeta blue ; celle à l'image de Vegetto Super Saiyan s'appelle Vegetto Super Saiyan ; Vegeta en combat devient Vegeta Super Saiyan.
- Fusions : Gogeta blue et Vegetto se fusionnent à partir de Goku et Vegeta, au coût de 7 Ki. Elles ne se posent jamais seules. Si les deux sont possibles, le jeu propose le choix.
- Gogeta blue et Vegetto : à leur entrée en jeu, +4 Ki et leur rayon touche deux combattants adverses différents (tu choisis les deux cibles).
- Vegetto Super Saiyan est une évolution de Vegetto. Goku Ultra Instinct évolue depuis Goku Super Saiyan.
- Gohan Super Saiyan 2 et Gotenks deviennent des cartes normales.
- Vegeta Majin ne se pose que si Babidi est sur ton plateau (indiqué dans l'aide et sur la carte).
- Les cartes de fusion portent la mention FUSION.
- Service worker : cache `dbz-v45`.

## Version 2.40

- Fusion : la carte du résultat (Gogeta ou Gotenks) doit être dans la main pour fusionner. Elle quitte la main et prend la place du premier combattant ; les deux combattants et la carte vont à la défausse. Le coût en Ki ne change pas.
- Aide « Fusion » mise à jour (les combattants n'ont pas besoin d'être liés).
- Service worker : cache `dbz-v44`.

## Version 2.39

- Score fixe : la barre du score (Toi – Ennemi, manches, manche en cours) reste affichée juste sous le bandeau pendant qu'on fait défiler le plateau. Elle remplace l'affichage du score dans le bandeau et dans le bloc d'informations.
- Service worker : cache `dbz-v43`.

## Version 2.38

- Journal : quand tu tires un rayon, « tire son rayon » s'affiche avant les dégâts, comme pour les rayons de l'adversaire.
- Service worker : cache `dbz-v42`.

## Version 2.37

- Quand une carte subit une attaque, sa valeur d'ATT clignote pendant 3 secondes, pour repérer le changement d'un coup d'œil.
- Service worker : cache `dbz-v41`.

## Version 2.36

- Adversaire : après qu'une carte a été mise KO, il ne peut pas reposer un autre exemplaire de cette carte sur la même case. Il la pose sur une autre case libre, ou charge son Ki si la seule case libre est celle de la carte KO. Cela évite de croire que la carte KO est toujours en jeu.
- Service worker : cache `dbz-v40`.

## Version 2.35

- « Nouvelle partie » ouvre d'abord un choix : Commencer la partie, Modifier mon deck, ou Annuler. Après avoir enregistré ou fermé l'éditeur de deck ouvert depuis ce choix, on revient au choix.
- Quitter une partie en cours passe aussi par ce choix avant de lancer la nouvelle partie.
- Service worker : cache `dbz-v39`.

## Version 2.34

- Éditeur de deck : pendant une partie, un rappel indique que le deck sera utilisé à la prochaine partie. Un message le confirme à l'enregistrement.
- Service worker : cache `dbz-v38`.

## Version 2.33

- Main agrandie : les illustrations s'affichent en entier, dans leur proportion réelle (elles étaient rognées à 62 px de haut). La main repliée ne change pas.
- Service worker : cache `dbz-v37`.

## Version 2.32

- Main agrandie : le défilement s'arrête sur une ligne entière, pour que les illustrations (et les visages) ne soient plus coupées.
- Service worker : cache `dbz-v36`.

## Version 2.31

- Main agrandie (▲) : les cartes passent sur plusieurs lignes, en proportions normales (3 par ligne sur téléphone), et la liste défile dans sa zone. La main repliée ne change pas.
- Service worker : cache `dbz-v35`.

## Version 2.30

- Genkidama : l'illustration s'affiche en entier (plus de recadrage sur le ventre de Goku). Le tremblement d'écran n'en déplace plus l'affichage.
- Service worker : cache `dbz-v34`.

## Version 2.29

- Le défi du jour en cours reste affiché en haut de l'écran pendant toute la partie, même si le bouton Mode a été changé.
- Le bouton Mode affiche le mode de la partie en cours ; le changement ne prend effet qu'à la partie suivante.
- Correction : un changement de mode en cours de partie ne fausse plus la progression du tournoi.
- Service worker : cache `dbz-v33`.

## Version 2.28

- Pointillés : plus aucun trait entre les combattants des deux joueurs. Seuls les liens entre combattants d'un même joueur sont tracés.
- Liens temporaires (Père fils, Touche pas à ma Bulma!) : le trait n'apparaît que pendant les deux tours du bonus.
- Couleurs des liens stables d'un tour à l'autre (elles dépendent désormais du type de lien et des cartes, et non plus de l'ordre de dessin).
- Carte agrandie : chaque bonus actif s'affiche dans une couleur différente.
- Aide « Les camps » mise à jour (liens entre combattants).
- Service worker : cache `dbz-v32`.

## Version 2.27

- Liens temporaires : le bonus dure bien deux tours après celui de la pose. Il disparaissait auparavant dès la fin du tour suivant.
- Service worker : cache `dbz-v32`.

## Version 2.21

- ATT : harmonisation du vocabulaire dans le code, les libellés et les règles.
- Fusion : suppression de la recette incorrecte Trunks + Goku pour Gotenks ; la fusion Gogeta (Goku + Vegeta) reste disponible. Gotenks demeure une carte autonome en attendant l'ajout d'une carte Goten.
- Nouvelle capacité « Maîtrise du Ki » : Bulma et Babidi rendent +1 Ki à leur entrée en jeu, sans dépasser 12.
- Service worker : cache `dbz-v25`.

## Version 2.20

- Explication d'un camp : le nom du camp et « Tempérament : » sont en gras, avec une ligne vide entre les deux définitions.
- Service worker : cache `dbz-v24`.

## Version 2.19

- Carte agrandie plus lisible : libellés en gras (camp, ATT, Ki, Capacités, noms des capacités, bonus actifs), chaque capacité sur sa ligne avec son nom, et plus d'espace entre les éléments.
- Service worker : cache `dbz-v23`.

## Version 2.18

- Carte agrandie : le camp s'affiche avec sa couleur.
- Règles mises à jour : 6 emplacements en Normal et Difficile, Genkidama (une fois par partie, lancée à la main, annulable), règle de la charge, bouton Charger grisé, liens entre combattants, « Si jouée » sur la carte agrandie, adversaires du tournoi (héros MCU).
- Service worker : cache `dbz-v22`.

## Version 2.17

- Animation de la carte jouée : seule l'illustration vole (sans le texte). Ta vue reste sur ton plateau pendant l'animation, et le tour de l'adversaire ne démarre qu'à la fin.
- Service worker : cache `dbz-v21`.

## Version 2.16

- Animation quand tu joues une carte : elle sort de ta main, s'affiche agrandie un court instant, puis se pose sur son emplacement. Désactivée si l'option « réduire les animations » est active sur l'appareil.
- Service worker : cache `dbz-v20`.

## Version 2.15

- Liens entre combattants : chaque lien a sa propre couleur (au lieu de trois couleurs par type). Une info-bulle indique le type de lien et les deux cartes.
- Service worker : cache `dbz-v19`.

## Version 2.14

- Charger : le bouton est grisé quand il n'est pas utilisable car tu as chargé au tour précédent. Un clic affiche le pourquoi.
- Service worker : cache `dbz-v18`.

## Version 2.13

- Genkidama : apparition plus lente. L'image grandit depuis le centre jusqu'à remplir l'écran, puis s'arrête ; le texte apparaît à la fin.
- Accord corrigé : « le Genkidama » (et non « la »).
- Service worker : cache `dbz-v17`.

## Version 2.12

- Genkidama une fois par partie : à 12 Ki, tu le lances à la main (plus de déclenchement automatique). Elle part au début de ton prochain tour : 3 dégâts à chaque combattant ennemi (les divins sont épargnés), puis ton Ki retombe à 0.
- Annulation par l'adversaire, de deux façons : il paie 12 Ki, ou il met KO un combattant du lanceur pendant son tour. Le Ki du lanceur est alors perdu.
- Un Genkidama encore en préparation est perdue si la manche se termine.
- Charge : +2 Ki sous 6 Ki, +1 Ki au-delà. Pas deux charges de suite, sauf si aucune carte n'est jouable.
- IA : elle lance et annule le Genkidama selon la difficulté.
- Service worker : cache `dbz-v16`.

## Version 2.11

- Le calcul de l'attaque (« ATT 6 = 5 + 1 (enragé) · 3 Ki ») n'apparaît plus sur les cartes de la main. Il s'affiche dans la carte agrandie, en appui long, sous « Si jouée ».
- Service worker : cache `dbz-v15`.

## Version 2.10

- Liens entre combattants : un trait relie les cartes liées sur le plateau (violet pour le Tempérament de camp, vert pour les alliés, rouge pour les rivaux face à face). Le contour sur les cartes est retiré, pour garder leur taille et leur lisibilité.
- Service worker : cache `dbz-v14`.

## Version 2.9

- Mises à jour : la page est maintenant cherchée d'abord sur Internet, donc une nouvelle version s'affiche dès l'ouverture suivante. La copie en cache ne sert plus qu'hors ligne.
- Service worker : cache `dbz-v13`.

## Version 2.8

- Ki plafonné à 12 (au lieu de 8).
- Genkidama : dès que le Ki atteint 12, 3 dégâts à chaque combattant ennemi (les divins sont épargnés), puis le Ki retombe à 0. Écran plein avec l'image, texte « Ki au maximum : Genkidama ! » et tremblement de 2 secondes.
- Le succès « Genkidama » (3 soutiens dans une manche) est renommé « Esprit d’équipe ».
- Service worker : cache `dbz-v12`.

## Version 2.7

- Plateaux de 6 places en niveau Normal et Difficile (3 en Facile, inchangé).
- Service worker : cache `dbz-v10`.

## Version 2.6

- L'écran de fin de manche indique la raison : « Les deux plateaux sont pleins » ou « Plus personne ne peut agir ».
- Service worker : cache `dbz-v9`.

## Version 2.5

- « Passer » est supprimé. Une manche se termine quand plus personne ne peut agir (pas de carte jouable et Ki au maximum), ou quand les deux plateaux sont pleins.
- Un joueur qui ne peut rien faire voit son tour sauté ; l'adversaire joue.
- L'IA charge son Ki à la place de passer.
- Service worker : cache `dbz-v8`.

## Version 2.4

- Passer fait piocher une carte bonus au joueur qui passe (en plus du +1 Ki pour le premier à passer).
- Service worker : cache `dbz-v7`.

## Version 2.3

- Rayons d'énergie de 2 et 3 PUI augmentés de 1 (les rayons de 4 et 5 sont inchangés).
- Service worker : cache `dbz-v6`.

## Version 2.2

- Esquive : affichage deux fois plus long, description « Chance d'esquiver l'attaque ennemie. »
- Adversaires du tournoi renommés en héros MCU : Hawkeye, Iron Man, Thor, Spider-Man, Hulk, Captain America, Doctor Strange, Wanda.
- Changement de mode ou de niveau : le message s'affiche sous le menu et ne couvre plus les boutons.
- Tremblement d'écran sur les rayons d'énergie, ondes de choc et explosions.
- Petits cœurs au-dessus du plateau quand Namek soigne un combattant.
- Cartes liées (Tempérament de camp, alliés, rivaux) entourées de violet.
- Règles Enragé et Survie reformulées : « si ton total est inférieur à celui de l'adversaire (les bonus Enragé et Survie ne comptent pas dans ce total) ».
- Service worker : cache `dbz-v5`.

## Version 2.1

- **Ki par tour** : +1 de base (au lieu de +2). Charger reste à +2 Ki.
- **Pioche** : une carte par tour, sans plafond à 5 en cours de partie (la main de départ reste à 5).
- **Personnalités d'IA** : chaque adversaire du tournoi a son comportement. Vegeta est fier et joue ses Saiyans ; Freezer frappe quand un rayon peut tuer ; Cell aime les évolutions ; Buu est imprévisible ; Jiren privilégie les ondes de choc ; Beerus attend quand il mène et charge son Ki quand aucun coup ne vaut le coup ; Goku Ultra Instinct privilégie l'esquive et la régénération.
- Service worker : cache `dbz-v4`.


## Corrections

- **Partie bloquée** : fermer la fenêtre d'agrandissement pendant le tour de l'IA relance désormais l'IA.
- **Deck de départ** : le deck n'est plus complété avec des cartes non possédées. La collection de départ passe à 23 cartes de base (puissance ≤ 6), de quoi composer un deck de 20. Les joueurs existants reçoivent les nouvelles cartes de départ.
- **Égalité** : un nul (même nombre de manches gagnées) est affiché comme « Partie nulle ». En tournoi, le même adversaire est rejoué, sans progression ni recul.
- **Sauvegardes** : les collections, decks et parties sauvegardées sont validés à la lecture ; une sauvegarde incompatible repart sur une nouvelle partie au lieu de planter.
- **Règles Saiyan enragé et Survie** : la comparaison de totaux ignore désormais les bonus Enragé et Survie (plus de récursion). Les textes d'aide ont été alignés.
- **Fusion** : Goku Black ne fusionne plus avec Vegeta en Gogeta.
- **Niveaux** : la sauvegarde sans niveau reprend le niveau courant (et non 3 emplacements) ; mise en page à 3 emplacements ajoutée.
- **Évolution** : le texte d'aide précise que l'évolution soigne le combattant remplacé.
- **Musique** : elle accompagne la partie (démarrage à la première partie, plus au premier toucher de la page).

## Performance et hors ligne

- Images sorties du HTML (de 1,2 Mo à environ 120 Ko), chargées à la demande (`loading="lazy"`).
- Icônes allégées (icon-512 : 570 Ko → 98 Ko) et musiques réencodées en 64 kbps (14,6 Mo → 5,6 Mo).
- Service worker avec cache versionné (`dbz-v3`) : le jeu fonctionne hors ligne après un premier chargement. Pour publier une mise à jour, incrémenter `VERSION` dans `sw.js`.

## Nouveautés

- **Mode nul explicite** (voir Corrections) et mention dans l'aide.
- **Statistiques par deck** : parties, victoires, nuls, défaites et taux de victoire pour chaque deck utilisé, affichées dans « Collection et succès ». Le suivi est par deck enregistré, ou « Deck aléatoire ».
- **Niveau Difficile** : l'IA évalue chaque coup selon son effet réel (ATT gagnés, dégâts infligés aux cibles, coût en Ki, mise KO). Elle charge son Ki plutôt que de jouer un coup sans intérêt quand elle n'est pas en tête.

## Notes techniques

- Les index des cartes restent liés à l'ordre de `CARDS`. Pour ajouter des cartes, les ajouter **à la fin** de la liste, sans réordonner les existantes. La migration vers des identifiants stables est prévue.
