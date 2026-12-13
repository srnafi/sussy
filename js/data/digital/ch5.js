/* Électronique numérique — Chapitre 5 : fonctions combinatoires. */
(function () {
  var D = window.DIGITAL;
  D.topics.push(
    {
      id: "f01",
      chapter: "ch5",
      num: 1,
      title: "Le demi-additionneur",
      difficulty: 2,
      importance: 5,
      summary: "Deux bits en entrée, une somme et une retenue en sortie : Σ = A ⊕ B et Cs = AB.",
      blocks: [
        { t: "p", html: `Le <strong>demi-additionneur</strong> additionne deux bits A et B. Il produit deux sorties : la <strong>somme</strong> Σ et la <strong>retenue</strong> Cs.` },
        { t: "formula", html: `0 + 0 = 0 &nbsp;;&nbsp; 0 + 1 = 1 &nbsp;;&nbsp; 1 + 0 = 1 &nbsp;;&nbsp; 1 + 1 = 10` },
        { t: "list", items: [
          `Σ vaut 1 seulement si A ≠ B : c’est un <strong>OU exclusif</strong>.`,
          `Cs vaut 1 seulement si A = B = 1 : c’est un <strong>ET</strong>.`
        ]},
        { t: "formula", html: `Σ = A ⊕ B &nbsp;&nbsp; et &nbsp;&nbsp; Cs = AB` },
        { t: "fig", src: "assets/digital/ch5-half-adder.png", alt: "Symbole logique et table de vérité du demi-additionneur", cap: "Demi-additionneur : deux entrées A et B, une somme Σ et une retenue Cs." },
        { t: "fig", src: "assets/digital/ch5-half-adder-logic.png", alt: "Schéma logique du demi-additionneur : une porte XOR et une porte ET", cap: "Un OU exclusif pour la somme, une porte ET pour la retenue." },
        { t: "example", title: "Exemple", statement: "A = 1, B = 1. Que valent Σ et Cs ?", solution: "Σ = 1 ⊕ 1 = <strong>0</strong> et Cs = 1 · 1 = <strong>1</strong> : le résultat est 10₂, soit 2 en décimal." },
        { t: "warn", html: `Le demi-additionneur ne traite pas de retenue d’entrée. Pour additionner des nombres de plusieurs bits, il faut l’additionneur complet.` }
      ],
      exam: "Table de vérité, équations Σ = A ⊕ B et Cs = AB, schéma à deux portes. Question de cours très fréquente."
    },
    {
      id: "f02",
      chapter: "ch5",
      num: 2,
      title: "L’additionneur complet",
      difficulty: 3,
      importance: 5,
      summary: "Il ajoute deux bits et une retenue d’entrée : Σ = (A ⊕ B) ⊕ Cen et Cs = AB + (A ⊕ B)Cen.",
      blocks: [
        { t: "p", html: `L’<strong>additionneur complet</strong> traite deux bits d’entrée A et B, plus une <strong>retenue d’entrée</strong> Cen. Il produit la somme Σ et la retenue de sortie Cs. C’est le circuit qui permet de chaîner les colonnes d’une addition.` },
        { t: "formula", html: `Σ = (A ⊕ B) ⊕ Cen &nbsp;&nbsp; et &nbsp;&nbsp; Cs = AB + (A ⊕ B)Cen` },
        { t: "fig", src: "assets/digital/ch5-full-adder.png", alt: "Symbole et table de vérité de l’additionneur complet", cap: "Additionneur complet : trois entrées, deux sorties." },
        { t: "fig", src: "assets/digital/ch5-full-adder-logic.png", alt: "Schéma logique de l’additionneur complet : deux XOR et une logique ET-OU pour la retenue", cap: "La somme sort de deux OU exclusifs en cascade ; la retenue d’une logique ET-OU." },
        { t: "example", title: "Exemple", statement: "A = 1, B = 1, Cen = 1. Que valent Σ et Cs ?", solution: "A ⊕ B = 0, donc Σ = 0 ⊕ 1 = <strong>1</strong>. Cs = 1·1 + 0·1 = <strong>1</strong>. Résultat : 1 + 1 + 1 = 11₂, soit 3." },
        { t: "h", html: "Différence avec le demi-additionneur" },
        { t: "list", items: [
          `Le demi-additionneur n’a pas d’entrée de retenue : il ne sert qu’à la colonne de poids faible.`,
          `L’additionneur complet accepte la retenue de la colonne précédente : il se chaîne.`
        ]},
        { t: "warn", html: `La retenue Cs n’est pas AB tout court : il faut ajouter le terme (A ⊕ B)Cen, sinon les colonnes intermédiaires perdent des retenues.` }
      ],
      exam: "Table de vérité à 8 lignes, équations, schéma. Le TD 5 (soustracteur) réutilise exactement la même structure."
    },
    {
      id: "f03",
      chapter: "ch5",
      num: 3,
      title: "Additionneurs parallèles et cascade",
      difficulty: 3,
      importance: 4,
      summary: "En chaînant des additionneurs complets, on additionne des nombres de plusieurs bits : chaque retenue alimente la colonne suivante.",
      blocks: [
        { t: "p", html: `Un additionneur complet traite un seul rang. Pour additionner des nombres de plusieurs bits, on en branche plusieurs en <strong>parallèle</strong> : chaque colonne engendre un bit de somme et une retenue pour la colonne immédiatement à gauche.` },
        { t: "fig", src: "assets/digital/ch5-parallel2.png", alt: "Additionneur parallèle de 2 bits", cap: "Additionneur parallèle de 2 bits : la retenue de droite alimente la colonne de gauche." },
        { t: "example", title: "Exemple du cours", statement: "Un additionneur parallèle de 3 bits reçoit 101 et 011. Quelle est la somme et quelles sont les retenues ?", solution: "101 + 011 = <strong>1000</strong>. Le LSB est l’additionneur de droite, son entrée de retenue est reliée à la masse. Les retenues intermédiaires propagent 1, 1 puis 1 vers la sortie." },
        { t: "h", html: "Le montage à 4 bits" },
        { t: "p", html: `Un additionneur parallèle de 4 bits (un demi-octet) possède : C0 la retenue externe d’entrée, C1 à C3 les retenues internes, C4 la retenue de sortie du MSB, et Σ1 à Σ4 les bits de somme.` },
        { t: "fig", src: "assets/digital/ch5-parallel4.png", alt: "Symbole logique d’un additionneur parallèle de 4 bits", cap: "Additionneur 4 bits : C0 en entrée, C4 en sortie, quatre bits de somme." },
        { t: "h", html: "Circuits intégrés et cascade" },
        { t: "list", items: [
          `Le <strong>74LS83A</strong> et le <strong>74LS283</strong> sont deux additionneurs 4 bits au fonctionnement identique, mais aux brochages non compatibles : on ne peut pas remplacer l’un par l’autre sans refaire le câblage.`,
          `Deux additionneurs 4 bits en cascade additionnent deux nombres de 8 bits.`,
          `Quatre additionneurs 4 bits additionnent deux nombres de 16 bits.`,
          `La retenue de sortie de chaque étage devient la retenue d’entrée du suivant.`
        ]},
        { t: "fig", src: "assets/digital/ch5-cascade.png", alt: "Montage en cascade de deux additionneurs de 4 bits", cap: "Cascade : la retenue de sortie d’un étage entre dans l’étage suivant." },
        { t: "warn", html: `La cascade propage la retenue de proche en proche : le résultat n’est valide qu’après le délai de propagation cumulé des étages.` }
      ],
      exam: "Savoir décrire un additionneur 4 bits (C0, C4, Σ1–Σ4) et expliquer la cascade. Les exercices de TD portent surtout sur les tables et les schémas."
    },
    {
      id: "f04",
      chapter: "ch5",
      num: 4,
      title: "Les décodeurs",
      difficulty: 3,
      importance: 4,
      summary: "Un décodeur détecte une combinaison de bits et l’active sur une sortie : n entrées commandent jusqu’à 2ⁿ sorties.",
      blocks: [
        { t: "p", html: `Un <strong>décodeur</strong> détecte la présence d’une combinaison de bits, appelée code, sur ses entrées, et l’indique par un niveau spécifique sur une sortie. Un décodeur à n entrées possède au plus <strong>2ⁿ sorties</strong>, une par combinaison.` },
        { t: "p", html: `Le <strong>codeur</strong> réalise l’opération inverse : il transforme une entrée active en un code binaire.` },
        { t: "h", html: "Application : le dé électronique" },
        { t: "p", html: `On veut réaliser un dé électronique à diodes. Le circuit de commande a 7 sorties (une par diode a à g) et 3 entrées A, B, C codant le chiffre de 1 à 6. Les combinaisons 000 et 111 n’allument aucune diode.` },
        { t: "steps", items: [
          `Dresser la table de vérité : 8 combinaisons, 7 sorties.`,
          `Pour chaque sortie, écrire la SDP à partir des lignes où elle vaut 1.`,
          `Simplifier chaque sortie par Karnaugh.`,
          `Câbler les expressions simplifiées.`
        ]},
        { t: "fig", src: "assets/digital/ch5-dice.png", alt: "Dé électronique à 7 diodes et son schéma de commande", cap: "Dé électronique : 3 entrées A, B, C et 7 diodes a à g." },
        { t: "fig", src: "assets/digital/ch5-dice-kmap.png", alt: "Simplification par Karnaugh des sorties du dé électronique", cap: "Les symétries du dé se lisent dans les équations : a = g, b = f, c = e." },
        { t: "p", html: `Les symétries du dé se retrouvent dans les équations : a et g sont identiques, de même que b et f, et c et e. <strong>Quatre circuits suffisent donc pour sept diodes.</strong>` },
        { t: "warn", html: `Ne pas oublier les lignes 000 et 111 : elles font partie de la table, avec toutes les sorties à 0. Les omettre fausse les Karnaugh.` }
      ],
      exam: "Le principe du décodeur et la méthode table → SDP → Karnaugh. Le dé électronique est l’exemple type du cours."
    },
    {
      id: "f05",
      chapter: "ch5",
      num: 5,
      title: "L’afficheur à 7 segments",
      difficulty: 2,
      importance: 4,
      summary: "Sept diodes a à g partagent une électrode commune. En cathode commune, un segment s’allume avec un niveau HAUT ; en anode commune, avec un niveau BAS.",
      blocks: [
        { t: "p", html: `Un <strong>afficheur à 7 segments</strong> est composé de sept diodes nommées a à g, plus éventuellement un point décimal dp. Chaque segment est une diode ; les sept partagent une électrode commune amenée sur une broche unique.` },
        { t: "h", html: "Cathode commune (CC)" },
        { t: "p", html: `Toutes les cathodes sont reliées au potentiel bas (masse). Un segment s’allume quand son anode reçoit un niveau <strong>HAUT</strong>.` },
        { t: "h", html: "Anode commune (AC)" },
        { t: "p", html: `Toutes les anodes sont reliées au potentiel haut (VCC). Un segment s’allume quand sa cathode reçoit un niveau <strong>BAS</strong>.` },
        { t: "fig", src: "assets/digital/ch5-7seg.png", alt: "Disposition des sept segments a à g", cap: "Les sept segments a à g de l’afficheur." },
        { t: "fig", src: "assets/digital/ch5-common.png", alt: "Les deux montages : cathode commune et anode commune", cap: "CC : segment allumé par un 1. AC : segment allumé par un 0." },
        { t: "p", html: `Le circuit intégré <strong>74LS47</strong> est un décodeur-pilote DCB vers 7 segments à sorties actives au niveau bas : il attaque directement un afficheur à anode commune.` },
        { t: "fig", src: "assets/digital/ch5-74ls47.png", alt: "Brochage et exemple du 74LS47 pilotant un afficheur", cap: "74LS47 : entrée DCB 0011, affichage du chiffre 3." },
        { t: "warn", html: `Un même code ne produit pas le même affichage selon le montage : avec un afficheur à anode commune, les sorties du décodeur doivent être actives au niveau bas. Brancher un 74LS47 sur un afficheur CC donne un affichage inversé.` }
      ],
      exam: "Distinguer AC et CC, savoir quel niveau allume un segment. Question rapide mais éliminatoire."
    },
    {
      id: "f06",
      chapter: "ch5",
      num: 6,
      title: "Transcodeur DCB → 7 segments",
      difficulty: 4,
      importance: 5,
      summary: "Sept fonctions de D, C, B, A à simplifier par Karnaugh. Les codes 1010 à 1111 sont indifférents et servent à agrandir les groupes.",
      blocks: [
        { t: "p", html: `Le <strong>transcodeur</strong> DCB → 7 segments reçoit un code DCB sur quatre entrées D, C, B, A (D = MSB) et commande les sept segments. Les six codes 1010 à 1111 ne se présentent jamais : leur sortie est <strong>indifférente</strong>, notée X.` },
        { t: "p", html: `Les états indifférents peuvent être comptés comme des 1 lorsqu’ils agrandissent un groupe, comme des 0 sinon. C’est ce qui raccourcit nettement les équations.` },
        { t: "h", html: "Table de vérité (segments actifs au niveau haut)" },
        { t: "p", html: `Pour chaque chiffre de 0 à 9, on liste les segments allumés :` },
        { t: "list", items: [
          `0 : a b c d e f &nbsp;·&nbsp; 1 : b c &nbsp;·&nbsp; 2 : a b d e g &nbsp;·&nbsp; 3 : a b c d g &nbsp;·&nbsp; 4 : b c f g`,
          `5 : a c d f g &nbsp;·&nbsp; 6 : a c d e f g &nbsp;·&nbsp; 7 : a b c &nbsp;·&nbsp; 8 : a b c d e f g &nbsp;·&nbsp; 9 : a b c d f g`
        ]},
        { t: "fig", src: "assets/digital/ch5-s0-kmap.png", alt: "Karnaugh du segment S0 avec les états indifférents", cap: "Les quatre coins forment un seul groupe : les indifférents permettent de l’agrandir." },
        { t: "fig", src: "assets/digital/ch5-s123-kmap.png", alt: "Karnaugh des segments S1, S2 et S3", cap: "Karnaugh des sorties S1, S2 et S3 : les X agrandissent les groupes." },
        { t: "fig", src: "assets/digital/ch5-s456-kmap.png", alt: "Karnaugh des segments S4, S5 et S6", cap: "Karnaugh des sorties S4, S5 et S6." },
        { t: "h", html: "Expressions minimales" },
        { t: "p", html: `En groupant les 1 (X comptés au mieux), on obtient les formes minimales suivantes, vérifiées par énumération complète :` },
        { t: "formula", html: `a = D + B + C̄Ā + CA` },
        { t: "formula", html: `b = C̄ + B̄Ā + BA` },
        { t: "formula", html: `c = C + B̄ + A` },
        { t: "formula", html: `d = D + C̄B + C̄Ā + CB̄A + BA` },
        { t: "formula", html: `e = C̄Ā + BĀ` },
        { t: "formula", html: `f = C + B̄ + A` },
        { t: "formula", html: `g = D + C̄B + CB̄ + CĀ` },
        { t: "p", html: `Les segments c et f ont la même équation. Plusieurs formes équivalentes existent : l’important est que la table de vérité soit respectée pour les dix chiffres.` },
        { t: "warn", html: `Sur un afficheur à anode commune (ou avec le 74LS47), les sorties sont actives au niveau bas : il faut prendre le complément de chaque expression, ou intercaler un inverseur par segment.` }
      ],
      exam: "L’exercice de contrôle le plus lourd : table de vérité, Karnaugh avec X, équations, schéma à portes à deux entrées. C’est l’exercice 1 de la session normale."
    }
  );
})();
