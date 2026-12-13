/* Électronique numérique — Chapitre 6 : logique séquentielle. */
(function () {
  var D = window.DIGITAL;
  D.topics.push(
    {
      id: "s01",
      chapter: "ch6",
      num: 1,
      title: "Du combinatoire au séquentiel",
      difficulty: 2,
      importance: 5,
      summary: "Un circuit combinatoire ne dépend que des entrées ; un circuit séquentiel dépend aussi de son état antérieur. C’est la fonction mémoire.",
      blocks: [
        { t: "p", html: `Un circuit <strong>combinatoire</strong> a des sorties qui ne dépendent que de l’état présent des entrées. Un circuit <strong>séquentiel</strong> mémorise un état : ses sorties dépendent des entrées <strong>et</strong> de l’état antérieur des sorties.` },
        { t: "formula", html: `Qn+1 = F(Ei, Qn)` },
        { t: "p", html: `Qn est l’état présent, Qn+1 l’état futur, Ei les entrées.` },
        { t: "h", html: "L’exemple du moteur" },
        { t: "p", html: `Une commande marche-arrêt de moteur a deux boutons : m (marche) et a (arrêt), et une sortie CM.` },
        { t: "list", items: [
          `m = 1, a = 0 → CM = 1 : le moteur démarre.`,
          `m = 0, a = 0 → CM = 1 : il continue à tourner (mémoire).`,
          `m = 0, a = 1 → CM = 0 : il s’arrête.`,
          `m = 0, a = 0 → CM = 0 : il reste arrêté (mémoire).`
        ]},
        { t: "p", html: `Les lignes 1, 3 et 5 portent les mêmes entrées m = a = 0, mais donnent des sorties différentes. Aucune table de vérité combinatoire ne peut produire deux sorties différentes pour les mêmes entrées : ce tableau n’est pas une table de vérité, c’est une suite d’instants.` },
        { t: "h", html: "La fonction mémoire" },
        { t: "p", html: `La fonction mémoire est réalisée par un circuit appelé <strong>bascule</strong>. Elle possède deux entrées d’action : l’une impose la sortie à 1, l’autre à 0. Entre deux actions, la sortie conserve la dernière valeur imposée, même après le retour au repos de l’entrée, jusqu’à ce que l’autre entrée la modifie.` },
        { t: "fig", src: "assets/digital/ch6-bascule.png", alt: "Structure générale d’une bascule : entrées, horloge, sorties Q et Q barre", cap: "La bascule : une mémoire d’un bit, deux sorties complémentaires." },
        { t: "warn", html: `Relâcher un bouton ne supprime pas l’entrée : cela la ramène à son niveau de repos (0 sur une bascule active au niveau haut, 1 sur une bascule active au niveau bas).` }
      ],
      exam: "Distinguer combinatoire et séquentiel, justifier avec l’exemple du moteur. Base de tout le chapitre."
    },
    {
      id: "s02",
      chapter: "ch6",
      num: 2,
      title: "L’horloge et les fronts",
      difficulty: 2,
      importance: 4,
      summary: "L’horloge est un train de créneaux de période T. Une bascule synchrone n’obéit qu’à un seul front : montant ou descendant.",
      blocks: [
        { t: "p", html: `L’<strong>horloge</strong> délivre un train de créneaux de période fixe T. Sa fréquence vaut f = 1/T.` },
        { t: "list", items: [
          `Le <strong>front montant</strong> est la transition 0 → 1.`,
          `Le <strong>front descendant</strong> est la transition 1 → 0.`,
          `Les deux niveaux, haut et bas, complètent la description du signal.`
        ]},
        { t: "fig", src: "assets/digital/ch6-clock.png", alt: "Signal d’horloge : période, niveaux haut et bas", cap: "Horloge : période T, niveau haut, niveau bas." },
        { t: "fig", src: "assets/digital/ch6-fronts.png", alt: "Notation des fronts montant et descendant sur les symboles", cap: "Triangle seul : front montant. Triangle précédé d’une bulle : front descendant." },
        { t: "p", html: `Une bascule donnée est sensible à <strong>un seul</strong> front, jamais aux deux. Le symbole tranche : la bulle devant le triangle signale le front descendant, son absence le front montant.` },
        { t: "h", html: "Asynchrone ou synchrone" },
        { t: "list", items: [
          `Circuit <strong>asynchrone</strong> : la sortie change dès que les entrées changent, sans horloge.`,
          `Circuit <strong>synchrone</strong> : un signal d’horloge commande le changement d’état. Entre deux instants d’horloge, les entrées peuvent varier sans effet.`
        ]},
        { t: "example", title: "Exemple", statement: "Une horloge a une période de 10 ms. Quelle est sa fréquence ?", solution: "f = 1/T = 1/0,010 = <strong>100 Hz</strong>." },
        { t: "warn", html: `La polarité du front fait partie du fonctionnement, pas de la notation : deux bascules identiques câblées sur des fronts différents ne commutent pas au même instant.` }
      ],
      exam: "Lire une horloge, identifier le front actif sur un symbole, distinguer synchrone et asynchrone."
    },
    {
      id: "s03",
      chapter: "ch6",
      num: 3,
      title: "La bascule RS asynchrone",
      difficulty: 3,
      importance: 5,
      summary: "Deux entrées S et R : S met Q à 1, R met Q à 0, et sans action la sortie garde son état. R = S = 1 est interdit.",
      blocks: [
        { t: "p", html: `La <strong>bascule RS</strong> a deux entrées d’action : <strong>S</strong> (Set) met Q à 1, <strong>R</strong> (Reset) met Q à 0. Ses sorties Q et Q̄ sont complémentaires.` },
        { t: "list", items: [
          `R = 0, S = 0 : mémorisation, Qn+1 = Qn.`,
          `R = 0, S = 1 : mise à 1.`,
          `R = 1, S = 0 : mise à 0.`,
          `R = 1, S = 1 : ambiguïté, combinaison interdite.`
        ]},
        { t: "p", html: `Sur la version à portes NON-OU, les entrées sont actives au niveau haut et le repos vaut 0. Sur la version à portes NON-ET, les entrées sont actives au niveau bas et le repos vaut 1 : la table est la même, à cette convention près.` },
        { t: "fig", src: "assets/digital/ch6-rs-nor.png", alt: "Bascule RS réalisée avec deux portes NON-OU", cap: "Version NON-OU : entrées actives au niveau haut, R = S = 1 interdit (Q = Q̄ = 0)." },
        { t: "fig", src: "assets/digital/ch6-rs-nand.png", alt: "Bascule RS réalisée avec deux portes NON-ET", cap: "Version NON-ET : entrées actives au niveau bas, S = R = 0 interdit (Q = Q̄ = 1)." },
        { t: "h", html: "Pourquoi la boucle mémorise" },
        { t: "p", html: `Avec R = S = 0 et Q = 1 : la porte du bas reçoit S = 0 et Q = 1, elle sort 0 (Q̄ = 0) ; la porte du haut reçoit R = 0 et Q̄ = 0, elle sort 1 (Q = 1). L’hypothèse de départ est retrouvée : l’état se maintient tout seul. Le même raisonnement avec Q = 0 se referme aussi.` },
        { t: "fig", src: "assets/digital/ch6-rs-wave.png", alt: "Chronogramme de la bascule RS : la sortie conserve son état entre deux impulsions", cap: "La sortie réagit dès l’impulsion et conserve ensuite sa valeur." },
        { t: "example", title: "Exemple", statement: "Q = 0. On applique S = 1 puis S revient à 0. Que vaut Q ? Et si on applique ensuite R = 1 ?", solution: "S = 1 met Q à <strong>1</strong>. Quand S revient à 0, la bascule mémorise : Q reste à 1. R = 1 remet Q à <strong>0</strong>." },
        { t: "warn", html: `R = S = 1 est interdit : les deux sorties cessent d’être complémentaires, et l’état atteint au retour au repos dépend de la porte la plus rapide.` }
      ],
      exam: "Table RS, logigramme à deux portes, chronogramme. La ligne interdite et la mémorisation sont les deux points testés."
    },
    {
      id: "s04",
      chapter: "ch6",
      num: 4,
      title: "La bascule RSH (synchrone)",
      difficulty: 3,
      importance: 4,
      summary: "Une troisième entrée, l’horloge H, fait que S et R ne sont lus qu’au front actif. Entre deux fronts, la bascule ne fait que mémoriser.",
      blocks: [
        { t: "p", html: `La <strong>bascule RSH</strong> ajoute une entrée d’horloge H. S et R ne sont plus pris en compte à tout instant, mais seulement à l’instant d’horloge.` },
        { t: "list", items: [
          `H constant (0 ou 1) : rien ne se passe, Qn+1 = Qn.`,
          `Front actif, R = 0, S = 0 : mémorisation.`,
          `Front actif, R = 0, S = 1 : mise à 1.`,
          `Front actif, R = 1, S = 0 : mise à 0.`,
          `Front actif, R = S = 1 : ambiguïté, toujours interdite.`
        ]},
        { t: "fig", src: "assets/digital/ch6-rsh-symbol.png", alt: "Symboles de la bascule RSH active sur front montant et sur front descendant", cap: "Le triangle et la bulle indiquent le front actif." },
        { t: "p", html: `La synchronisation n’a pas supprimé l’ambiguïté : elle l’a seulement confinée aux instants d’horloge.` },
        { t: "fig", src: "assets/digital/ch6-rsh-rising.png", alt: "Chronogramme d’une bascule RSH sur front montant", cap: "Seuls les fronts montants comptent : entre deux fronts, S et R changent sans effet." },
        { t: "example", title: "Exemple du cours", statement: "Sur une RSH à front montant, S = 1 et R = 0 entre deux fronts. Que fait la sortie ?", solution: "Rien tant qu’aucun front n’arrive. Au front montant suivant, Q passe à <strong>1</strong>. Si S retombe avant ce front, la mise à 1 n’a pas lieu." },
        { t: "warn", html: `La première ligne de la table est celle qu’on oublie : entre deux fronts, la bascule ne fait que mémoriser, quoi que fassent S et R.` }
      ],
      exam: "Table RSH, rôle de l’horloge, chronogramme sur front montant ou descendant. Comparer avec la RS asynchrone est une question classique."
    },
    {
      id: "s05",
      chapter: "ch6",
      num: 5,
      title: "La bascule JK",
      difficulty: 3,
      importance: 5,
      summary: "La JK reprend la RS mais donne un sens à la combinaison interdite : J = K = 1 fait basculer la sortie à chaque front.",
      blocks: [
        { t: "p", html: `La bascule RS souffre d’un défaut : S = R = 1 est inutilisable. La <strong>bascule JK</strong> reprend les trois modes utiles et donne un sens à la quatrième combinaison : avec J = K = 1, la sortie change d’état à chaque front.` },
        { t: "list", items: [
          `J = 0, K = 0 : mémorisation, Qn+1 = Qn.`,
          `J = 0, K = 1 : mise à 0.`,
          `J = 1, K = 0 : mise à 1.`,
          `J = 1, K = 1 : changement d’état, Qn+1 = Q̄n.`
        ]},
        { t: "formula", html: `Qn+1 = J · Q̄n + K̄ · Qn` },
        { t: "fig", src: "assets/digital/ch6-jk-symbol.png", alt: "Symboles de la bascule JK sur front montant et descendant", cap: "La JK : la bascule la plus générale, dont on déduit toutes les autres." },
        { t: "fig", src: "assets/digital/ch6-jk-wave.png", alt: "Chronogramme de la bascule JK : les quatre modes sur quatre fronts", cap: "Mise à 1, mise à 0, changement d’état, mémorisation : les quatre modes en un chronogramme." },
        { t: "example", title: "Exemple du cours", statement: "Sur quatre fronts successifs, on applique (J,K) = (1,0), (0,1), (1,1), (0,0) en partant de Q = 0. Que vaut Q après chaque front ?", solution: "(1,0) → Q = 1. (0,1) → Q = 0. (1,1) → Q = 1. (0,0) → Q reste à <strong>1</strong>." },
        { t: "warn", html: `Ne pas inverser J et K : J = 1 met à 1, K = 1 met à 0. Avec J = K = 1, la sortie bascule à chaque front, elle ne reste pas à 1.` }
      ],
      exam: "Table JK, équation caractéristique, chronogramme. La JK est la base des compteurs asynchrones du TD."
    },
    {
      id: "s06",
      chapter: "ch6",
      num: 6,
      title: "Les entrées de forçage Pr et Clr",
      difficulty: 3,
      importance: 3,
      summary: "Pr force Q à 1, Clr force Q à 0, sans attendre l’horloge et avec priorité sur J, K et H.",
      blocks: [
        { t: "p", html: `Deux entrées supplémentaires imposent directement l’état de la sortie : <strong>Pr</strong> (Preset) force Q à 1, <strong>Clr</strong> (Clear) force Q à 0.` },
        { t: "p", html: `Leur particularité : elles sont <strong>asynchrones</strong> (elles agissent immédiatement, sans front d’horloge) et <strong>prioritaires</strong> sur J, K et H.` },
        { t: "fig", src: "assets/digital/ch6-forcing-symbol.png", alt: "Symboles des entrées de forçage Pr et Clr sur une bascule JK", cap: "Pr et Clr arrivent par le haut et le bas du symbole ; les entrées synchrones par la gauche." },
        { t: "fig", src: "assets/digital/ch6-forcing-wave.png", alt: "Chronogramme montrant l’action asynchrone de Clr", cap: "Clr passe à 0 : Q tombe immédiatement, même sans front d’horloge." },
        { t: "p", html: `Sur les circuits intégrés réels, Pr et Clr sont actives au niveau bas (notées Pr̄ et Clr̄, avec des bulles sur le symbole). Au repos, elles valent donc 1.` },
        { t: "example", title: "Exemple du cours", statement: "La bascule est en changement d’état permanent (J = K = 1). Clr passe à 0 entre deux fronts. Que se passe-t-il ?", solution: "Q tombe <strong>immédiatement</strong> à 0 : le forçage ne dépend pas de l’horloge. Un front qui survient pendant que Clr = 0 reste sans effet : le forçage est prioritaire. Le comptage reprend quand Clr revient à 1." },
        { t: "list", items: [
          `Forçage à 1 : Pr, PRE, SET, SD, S.`,
          `Forçage à 0 : Clr, CLR, RESET, RD, R.`,
          `L’indice D signifie « direct » : l’entrée agit sans passer par l’horloge.`
        ]},
        { t: "warn", html: `Activer Pr et Clr en même temps revient à demander 1 et 0 simultanément : c’est la combinaison à proscrire, comme S = R = 1 sur une RS.` }
      ],
      exam: "Reconnaître Pr/Clr sur un symbole, expliquer leur priorité et leur asynchronisme. Le chronogramme du cours est le modèle."
    },
    {
      id: "s07",
      chapter: "ch6",
      num: 7,
      title: "La bascule D",
      difficulty: 2,
      importance: 5,
      summary: "Une seule entrée de donnée : au front, Q recopie D. Aucun état interdit. C’est la cellule mémoire des registres.",
      blocks: [
        { t: "p", html: `La <strong>bascule D</strong> (Data) mémorise la donnée présente sur son entrée à l’instant du front :` },
        { t: "formula", html: `Qn+1 = D` },
        { t: "list", items: [
          `Hors front : mémorisation, Qn+1 = Qn.`,
          `Front avec D = 0 : Q passe à 0.`,
          `Front avec D = 1 : Q passe à 1.`
        ]},
        { t: "p", html: `Une seule entrée de donnée, donc aucun état interdit : il n’existe pas de façon de demander 1 et 0 en même temps. C’est la bascule la plus utilisée, car c’est la cellule mémoire d’un registre.` },
        { t: "fig", src: "assets/digital/ch6-d-symbol.png", alt: "Symboles de la bascule D sur front montant et descendant", cap: "Bascule D : une entrée de donnée, une horloge, deux sorties." },
        { t: "fig", src: "assets/digital/ch6-d-wave.png", alt: "Chronogramme de la bascule D sur les deux fronts", cap: "Entre deux fronts, D peut changer : seule sa valeur au front est prise en compte." },
        { t: "example", title: "Exemple", statement: "D vaut 1 avant le front montant puis retombe à 0 juste après. Que vaut Q après le front ?", solution: "La valeur lue est celle présente <strong>au moment du front</strong> : D = 1, donc Q = <strong>1</strong>. Le retour à 0 de D après le front ne change rien." },
        { t: "warn", html: `La bascule D ne suit pas D en permanence : elle l’échantillonne au front. C’est ce qui la distingue d’un simple fil.` }
      ],
      exam: "Table, équation Qn+1 = D, chronogramme avec échantillonnage au front. Très fréquent."
    },
    {
      id: "s08",
      chapter: "ch6",
      num: 8,
      title: "La bascule T et le diviseur de fréquence",
      difficulty: 3,
      importance: 5,
      summary: "Avec T = 1, la sortie bascule à chaque front : la fréquence est divisée par deux. En cascade, elle est divisée par 2ⁿ.",
      blocks: [
        { t: "h", html: "La bascule T" },
        { t: "p", html: `La bascule <strong>T</strong> (Toggle) bascule sa sortie à chaque front lorsque T = 1, et la conserve lorsque T = 0 :` },
        { t: "formula", html: `Qn+1 = T ⊕ Qn` },
        { t: "fig", src: "assets/digital/ch6-t-symbol.png", alt: "Symbole de la bascule T", cap: "Bascule T : l’entrée T commande le basculement." },
        { t: "fig", src: "assets/digital/ch6-t-wave.png", alt: "Chronogramme de la bascule T : mémorisation si T = 0, basculement si T = 1", cap: "T = 1 : la sortie bascule à chaque front. T = 0 : elle ne bouge pas." },
        { t: "p", html: `Attention : une bascule dessinée sans entrée T, avec la seule horloge, n’est pas une bascule T mais une bascule T dont l’entrée est câblée à 1 en permanence, c’est-à-dire un simple diviseur par deux.` },
        { t: "h", html: "Diviser la fréquence par deux" },
        { t: "p", html: `Une bascule en mode T change d’état à chaque front actif. Il faut donc deux fronts, soit une période d’horloge entière, pour que Q retrouve sa valeur de départ :` },
        { t: "formula", html: `TQ = 2 TH &nbsp; ⇒ &nbsp; fQ = fH / 2` },
        { t: "p", html: `Trois façons équivalentes de câbler une bascule en mode T : une JK avec J = K = 1, une D dont Q̄ est rebouclé sur D, ou une T avec T = 1.` },
        { t: "fig", src: "assets/digital/ch6-div2.png", alt: "Division de fréquence par deux avec une bascule JK en mode T", cap: "J = K = 1 : la sortie change à chaque front, la fréquence est divisée par deux." },
        { t: "fig", src: "assets/digital/ch6-div-d.png", alt: "Division par deux avec une bascule D rebouclée", cap: "D rebouclée sur Q̄ : à chaque front, Q prend la valeur de Q̄, donc s’inverse." },
        { t: "h", html: "Mise en cascade" },
        { t: "p", html: `La sortie Q0 sert d’horloge à la seconde bascule, déjà deux fois plus lente ; elle la divise encore par deux. En général, avec n bascules en cascade :` },
        { t: "formula", html: `fsor = fH / 2ⁿ` },
        { t: "fig", src: "assets/digital/ch6-div4.png", alt: "Deux bascules en cascade : division par quatre", cap: "Deux bascules en cascade divisent par 4 ; trois divisent par 8." },
        { t: "example", title: "Exemple du cours", statement: "Une onde de 8 kHz attaque trois bascules en cascade. Quelle est la fréquence de sortie ?", solution: "Trois bascules divisent par 2³ = 8 : fsor = 8 kHz / 8 = <strong>1 kHz</strong>." },
        { t: "warn", html: `La division par deux est une propriété du mode T, pas de la bascule elle-même : une bascule D non rebouclée ne divise rien.` }
      ],
      exam: "Équation Qn+1 = T ⊕ Qn, calcul de fréquence en cascade. Le diviseur est la brique de base des compteurs."
    },
    {
      id: "s09",
      chapter: "ch6",
      num: 9,
      title: "Les compteurs asynchrones",
      difficulty: 4,
      importance: 5,
      summary: "Des bascules en mode T en cascade forment un compteur binaire. Le bit k bascule quand le bit k−1 passe de 1 à 0 pour compter, de 0 à 1 pour décompter.",
      blocks: [
        { t: "p", html: `Un <strong>compteur</strong> est un circuit séquentiel constitué de n bascules interconnectées. À chaque impulsion d’horloge, le mot binaire formé par les sorties passe à l’état suivant d’une séquence déterminée.` },
        { t: "list", items: [
          `Avec n bascules, on dispose de 2ⁿ états distincts.`,
          `Le compteur n’en parcourt pas forcément la totalité.`,
          `La séquence peut être croissante, décroissante, ou suivre un autre code que le binaire naturel.`
        ]},
        { t: "h", html: "Les cinq critères de classification" },
        { t: "list", items: [
          `<strong>Sens</strong> : compteur ou décompteur.`,
          `<strong>Code</strong> : binaire naturel, Gray, DCB.`,
          `<strong>Mode</strong> : asynchrone ou synchrone.`,
          `<strong>Modulo M</strong> : nombre d’états parcourus, avec 2ⁿ⁻¹ < M ≤ 2ⁿ.`,
          `<strong>Cycle</strong> : complet si M = 2ⁿ, incomplet si M < 2ⁿ.`
        ]},
        { t: "p", html: `Le nombre de bascules nécessaires pour un modulo M est n = ⌈log₂ M⌉ : assez de bascules pour représenter M − 1, pas une de plus.` },
        { t: "fig", src: "assets/digital/ch6-counter-families.png", alt: "Compteur asynchrone et compteur synchrone", cap: "Asynchrone : chaque sortie commande la bascule suivante. Synchrone : toutes les horloges sont communes." },
        { t: "h", html: "Le principe de l’asynchrone" },
        { t: "p", html: `Les n bascules fonctionnent en mode T et sont mises en cascade : chaque bascule fournit l’horloge de la suivante. Une seule reçoit l’horloge extérieure.` },
        { t: "fig", src: "assets/digital/ch6-counter-principle.png", alt: "Principe du compteur asynchrone en cascade", cap: "Chaque bascule divise par deux : le mot formé par les sorties compte les impulsions." },
        { t: "h", html: "La règle des quatre montages" },
        { t: "list", items: [
          `Pour <strong>compter</strong>, le bit k change quand le bit k−1 passe de 1 à 0.`,
          `Pour <strong>décompter</strong>, il change quand le bit k−1 passe de 0 à 1.`
        ]},
        { t: "p", html: `Avec des bascules à front montant, on ne sait réagir qu’à une montée : pour compter, on leur présente <strong>Q̄</strong> (qui monte quand Q descend). Avec des bascules à front descendant, <strong>Q</strong> convient directement. Pour décompter, on échange les rôles.` },
        { t: "h", html: "Compteur modulo 8" },
        { t: "p", html: `Trois bascules JK en mode T (J = K = 1), horloges prises sur Q du précédent, bascules à front descendant : le mot Q2Q1Q0 compte de 0 à 7.` },
        { t: "fig", src: "assets/digital/ch6-mod8.png", alt: "Compteur asynchrone modulo 8 à bascules JK à front descendant", cap: "Trois bascules JK en mode T : compteur modulo 8." },
        { t: "fig", src: "assets/digital/ch6-mod8-wave.png", alt: "Chronogramme du compteur modulo 8", cap: "Q0 change à chaque impulsion, Q1 une fois sur deux, Q2 une fois sur quatre." },
        { t: "p", html: `Avec des bascules à front montant, un seul fil change : l’horloge de chaque étage est prise sur Q̄. La séquence comptée est identique, seuls les instants de basculement se décalent d’une demi-période.` },
        { t: "h", html: "Décompteur modulo 8" },
        { t: "p", html: `Mêmes bascules, même câblage en mode T : un seul fil change. Avec des bascules à front descendant, le compteur prend l’horloge de chaque étage sur Q et le décompteur sur Q̄ ; avec des bascules à front montant, c’est l’inverse. Le décompteur part de 0, passe à 7, puis descend : 0, 7, 6, 5, 4, 3, 2, 1, 0…` },
        { t: "fig", src: "assets/digital/ch6-down8.png", alt: "Décompteur asynchrone modulo 8", cap: "Décompteur modulo 8 : la première impulsion amène le compteur à 7." },
        { t: "fig", src: "assets/digital/ch6-down8-wave.png", alt: "Chronogramme du décompteur modulo 8", cap: "La suite est 0, 7, 6, 5, 4, 3, 2, 1, puis 0 de nouveau." },
        { t: "h", html: "Compteur modulo 16" },
        { t: "p", html: `Quatre bascules en cascade donnent un modulo 16 : le mot Q3Q2Q1Q0 compte de 0 à 15, puis revient à 0.` },
        { t: "fig", src: "assets/digital/ch6-mod16.png", alt: "Compteur asynchrone modulo 16 à quatre bascules", cap: "Quatre bascules : modulo 16, cycle complet." },
        { t: "warn", html: `Un cycle complet revient à zéro tout seul par débordement. Un cycle incomplet demande une logique de remise à zéro supplémentaire (fiche suivante).` }
      ],
      exam: "Identifier un compteur (sens, modulo, front), tracer les chronogrammes, choisir le nombre de bascules. C’est l’exercice 2 du contrôle de la session normale."
    },
    {
      id: "s10",
      chapter: "ch6",
      num: 10,
      title: "Le cycle incomplet : compteur modulo 10",
      difficulty: 4,
      importance: 5,
      summary: "Pour un modulo M < 2ⁿ, on décode l’état M et on remet les bascules à zéro par une remise à zéro asynchrone.",
      blocks: [
        { t: "p", html: `Une cascade de n bascules compte naturellement jusqu’à 2ⁿ. Pour obtenir un modulo M plus petit, il faut <strong>interrompre le cycle</strong>.` },
        { t: "h", html: "Méthode de la remise à zéro par décodage" },
        { t: "steps", items: [
          `Choisir n tel que 2ⁿ⁻¹ < M ≤ 2ⁿ.`,
          `Laisser le compteur avancer normalement de 0 à M − 1.`,
          `Décoder l’état M par une porte logique.`,
          `Utiliser la sortie de cette porte pour activer les entrées de remise à zéro asynchrone de toutes les bascules.`
        ]},
        { t: "p", html: `La remise à zéro est <strong>asynchrone</strong> : elle n’attend pas le front suivant. Dès que l’état M apparaît, le compteur est effacé.` },
        { t: "h", html: "Le compteur décimal (modulo 10)" },
        { t: "p", html: `Quatre bascules, car 2³ = 8 < 10 ≤ 16 = 2⁴. Le compteur doit s’arrêter après 9 : on décode l’état 10 = 1010₂.` },
        { t: "p", html: `On pourrait décoder les quatre bits, mais ce n’est pas nécessaire. Parmi les états 0 à 9, aucun n’a simultanément Q3 = 1 et Q1 = 1 : 8 = 1000 et 9 = 1001 ont Q3 = 1 mais Q1 = 0. La conjonction Q3 · Q1 ne devient donc vraie qu’en arrivant à 10.` },
        { t: "formula", html: `Clr̄ = <span class="ov">Q3 · Q1</span>` },
        { t: "p", html: `Une porte NON-ET à deux entrées suffit ; sa sortie, active au niveau bas, attaque directement les entrées Clr̄.` },
        { t: "fig", src: "assets/digital/ch6-mod10.png", alt: "Compteur modulo 10 à remise à zéro par décodage de 1010", cap: "Quatre bascules et une porte NON-ET : le compteur s’arrête après 9." },
        { t: "fig", src: "assets/digital/ch6-mod10-wave.png", alt: "Chronogramme du compteur modulo 10", cap: "Le compteur parcourt 0 à 9, puis repart à 0 : Q1 et Q3 montent ensemble à la dixième impulsion." },
        { t: "example", title: "Exemple", statement: "Pourquoi la porte décode-t-elle seulement Q3 et Q1 et non les quatre bits ?", solution: "Parce que Q3 · Q1 n’est vrai que pour 10 (1010) et 11 (1011). Or 11 n’est jamais atteint : dès que 10 apparaît, la remise à zéro agit. Deux entrées suffisent donc, et la porte reste simple." },
        { t: "warn", html: `Décoder l’état M, pas M − 1 : pour un modulo 10, on décode 1010 (10). Décoder 1001 donnerait un compteur modulo 9.` }
      ],
      exam: "Construire un modulo M : nombre de bascules, état à décoder, porte de remise à zéro. Le modulo 10 est l’exemple canonique du contrôle."
    }
  );
})();
