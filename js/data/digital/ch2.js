/* Électronique numérique — Chapitre 2 : portes logiques. */
(function () {
  var D = window.DIGITAL;
  D.topics.push(
    {
      id: "p01",
      chapter: "ch2",
      num: 1,
      title: "La porte NON (inverseur)",
      difficulty: 1,
      importance: 4,
      summary: "L’inverseur complémente son entrée : 1 devient 0 et 0 devient 1. C’est la seule porte à une entrée.",
      blocks: [
        { t: "p", html: `Une <strong>porte logique</strong> est un circuit qui prend une ou plusieurs entrées binaires et produit une sortie selon une règle précise. C’est la brique de base des processeurs.` },
        { t: "p", html: `L’<strong>inverseur</strong>, ou circuit NON (NOT), réalise l’opération d’inversion ou de complémentation. Il transforme un 1 en 0 et un 0 en 1.` },
        { t: "formula", html: `X = Ā` },
        { t: "list", items: [
          `Entrée BAS (0) → sortie HAUT (1).`,
          `Entrée HAUT (1) → sortie BAS (0).`
        ]},
        { t: "fig", src: "assets/digital/ch2-not-symbols.png", alt: "Symboles de l’inverseur : forme distinctive et rectangle avec indicateur de négation", cap: "Les symboles normalisés de l’inverseur (ANSI/IEEE)." },
        { t: "fig", src: "assets/digital/ch2-not-wave.png", alt: "Chronogramme d’un inverseur : la sortie est l’inverse exact de l’entrée", cap: "La forme d’onde de sortie est en tout point l’inverse de celle de l’entrée." },
        { t: "h", html: "Application : le complément à 1" },
        { t: "p", html: `Le complément à 1 d’un nombre binaire s’obtient en inversant tous ses bits. On place un inverseur sur chacune des 8 entrées d’un octet : le complément à 1 apparaît aux sorties.` },
        { t: "example", title: "Exemple", statement: "Donner le complément à 1 de 1011 0110.", solution: "On inverse chaque bit : <strong>0100 1001</strong>." },
        { t: "warn", html: `Le petit rond sur la sortie (ou sur l’entrée) est un <strong>indicateur de négation</strong> : il fait partie du symbole, ce n’est pas un point de connexion.` }
      ],
      exam: "Reconnaître le symbole, écrire X = Ā et tracer le chronogramme. Souvent une question rapide en début de sujet."
    },
    {
      id: "p02",
      chapter: "ch2",
      num: 2,
      title: "La porte ET (AND)",
      difficulty: 1,
      importance: 5,
      summary: "La sortie ET vaut 1 seulement si toutes les entrées valent 1. Elle réalise la multiplication logique.",
      blocks: [
        { t: "p", html: `La porte <strong>ET</strong> comporte au moins deux entrées et une seule sortie. Elle réalise la <strong>multiplication logique</strong> : X = A · B = AB.` },
        { t: "p", html: `La sortie est HAUT <strong>si et seulement si</strong> toutes les entrées sont HAUT. Elle est BAS dans tous les autres cas.` },
        { t: "formula", html: `0 · 0 = 0 &nbsp;;&nbsp; 0 · 1 = 0 &nbsp;;&nbsp; 1 · 0 = 0 &nbsp;;&nbsp; 1 · 1 = 1` },
        { t: "fig", src: "assets/digital/ch2-and-symbols.png", alt: "Symboles de la porte ET", cap: "Symboles de la porte ET (forme distinctive et rectangle avec &)." },
        { t: "fig", src: "assets/digital/ch2-and-wave.png", alt: "Chronogramme de la porte ET", cap: "La sortie ne monte que lorsque A et B sont HAUT en même temps." },
        { t: "h", html: "Nombre de combinaisons" },
        { t: "p", html: `Pour n entrées, il existe <strong>N = 2ⁿ</strong> combinaisons possibles. Une porte ET à 3 entrées a 8 lignes de table de vérité, une porte à 4 entrées en a 16.` },
        { t: "example", title: "Exemple du cours (porte ET à 3 entrées)", statement: "Dresser la table de vérité d’une porte ET à 3 entrées. Combien de combinaisons pour 4 entrées ?", solution: "La sortie vaut 1 uniquement sur la dernière ligne, A = B = C = 1 ; elle vaut 0 sur les 7 autres. Pour 4 entrées : 2⁴ = <strong>16</strong> combinaisons." },
        { t: "p", html: `Avec plus d’entrées, l’expression s’écrit X = ABC ou X = ABCD. Quel que soit le nombre d’entrées, la sortie ne vaut 1 que sur la dernière ligne de la table.` },
        { t: "warn", html: `Ne pas confondre la multiplication logique (1 · 1 = 1) avec la multiplication arithmétique. En booléen, il n’y a jamais de retenue.` }
      ],
      exam: "Table de vérité, expression X = AB et chronogramme. Savoir compter 2ⁿ lignes est demandé dans les QCM."
    },
    {
      id: "p03",
      chapter: "ch2",
      num: 3,
      title: "La porte OU (OR)",
      difficulty: 1,
      importance: 5,
      summary: "La sortie OU vaut 1 dès qu’au moins une entrée vaut 1. Elle réalise l’addition logique.",
      blocks: [
        { t: "p", html: `La porte <strong>OU</strong> comporte au moins deux entrées et une sortie. Elle réalise l’<strong>addition logique</strong> : X = A + B.` },
        { t: "p", html: `La sortie est HAUT si <strong>au moins une</strong> entrée est HAUT. Elle est BAS seulement si toutes les entrées sont BAS.` },
        { t: "formula", html: `0 + 0 = 0 &nbsp;;&nbsp; 0 + 1 = 1 &nbsp;;&nbsp; 1 + 0 = 1 &nbsp;;&nbsp; 1 + 1 = 1` },
        { t: "fig", src: "assets/digital/ch2-or-symbols.png", alt: "Symboles de la porte OU", cap: "Symboles de la porte OU (forme distinctive et rectangle avec ≥ 1)." },
        { t: "fig", src: "assets/digital/ch2-or-wave.png", alt: "Chronogramme de la porte OU", cap: "La sortie reste HAUT tant qu’au moins une entrée est HAUT." },
        { t: "example", title: "Exemple du cours", statement: "Une porte OU reçoit A = 0 et B = 1. Que vaut X ? Et si les deux entrées valent 0 ?", solution: "A = 0, B = 1 → X = 0 + 1 = <strong>1</strong>. Si A = B = 0 → X = <strong>0</strong>, seule combinaison qui donne BAS." },
        { t: "h", html: "Addition booléenne et addition binaire" },
        { t: "p", html: `L’addition booléenne diffère de l’addition binaire dans un seul cas : en booléen <strong>1 + 1 = 1</strong>, alors qu’en binaire 1 + 1 = 10.` },
        { t: "warn", html: `« Au moins une entrée à 1 » n’est pas « une seule entrée à 1 » : 1 + 1 vaut aussi 1.` }
      ],
      exam: "Même schéma que la porte ET : table de vérité, expression, chronogramme. Le piège classique est 1 + 1 = 1."
    },
    {
      id: "p04",
      chapter: "ch2",
      num: 4,
      title: "Portes NON-ET et NON-OU",
      difficulty: 2,
      importance: 5,
      summary: "NAND et NOR sont les compléments de ET et OU. Toutes deux sont universelles : elles suffisent à construire n’importe quel circuit logique.",
      blocks: [
        { t: "h", html: "La porte NON-ET (NAND)" },
        { t: "p", html: `La porte <strong>NON-ET</strong> est une porte ET dont la sortie est inversée :` },
        { t: "formula", html: `X = NON (A · B) = <span style="text-decoration:overline">AB</span>` },
        { t: "p", html: `La sortie est BAS <strong>seulement</strong> si A et B sont simultanément HAUT. Elle est HAUT dans tous les autres cas.` },
        { t: "list", items: [
          `0 et 0 → 1`,
          `0 et 1 → 1`,
          `1 et 0 → 1`,
          `1 et 1 → 0`
        ]},
        { t: "fig", src: "assets/digital/ch2-nand-symbols.png", alt: "Symboles de la porte NON-ET", cap: "Le symbole est celui de la porte ET suivi d’un rond de négation." },
        { t: "fig", src: "assets/digital/ch2-nand-wave.png", alt: "Chronogramme de la porte NON-ET", cap: "La sortie NAND est BAS uniquement quand A et B sont HAUT ensemble." },
        { t: "h", html: "La porte NON-OU (NOR)" },
        { t: "p", html: `La porte <strong>NON-OU</strong> est une porte OU dont la sortie est inversée :` },
        { t: "formula", html: `X = NON (A + B) = <span style="text-decoration:overline">A + B</span>` },
        { t: "p", html: `La sortie est HAUT <strong>seulement</strong> si A et B sont tous deux BAS.` },
        { t: "fig", src: "assets/digital/ch2-nor-symbols.png", alt: "Symboles de la porte NON-OU", cap: "Le symbole est celui de la porte OU suivi d’un rond de négation." },
        { t: "fig", src: "assets/digital/ch2-nor-wave.png", alt: "Chronogramme de la porte NON-OU", cap: "La sortie NOR est HAUT uniquement quand toutes les entrées sont BAS." },
        { t: "h", html: "Pourquoi « universelles »" },
        { t: "p", html: `Avec des portes NAND (ou des portes NOR) uniquement, on reconstruit toutes les autres :` },
        { t: "list", items: [
          `<strong>NON</strong> : une NAND avec ses deux entrées reliées à la même variable donne X = <span style="text-decoration:overline">AA</span> = Ā.`,
          `<strong>ET</strong> : une NAND suivie d’un inverseur (ou d’une NAND câblée en inverseur).`,
          `<strong>OU</strong> : une NAND dont les deux entrées sont d’abord inversées, X = <span style="text-decoration:overline">Ā · B̄</span> = A + B.`
        ]},
        { t: "warn", html: `NAND et NOR ne sont pas interchangeables : <span style="text-decoration:overline">AB</span> ≠ <span style="text-decoration:overline">A + B</span>. Une erreur de barre change toute la table.` }
      ],
      exam: "Tables de vérité NAND/NOR, reconnaissance des symboles et construction de NON/ET/OU à partir d’une seule porte universelle."
    },
    {
      id: "p05",
      chapter: "ch2",
      num: 5,
      title: "OU exclusif et NON-OU exclusif",
      difficulty: 2,
      importance: 5,
      summary: "XOR vaut 1 quand les entrées diffèrent ; XNOR vaut 1 quand elles sont identiques. XOR est au cœur de l’addition binaire.",
      blocks: [
        { t: "h", html: "La porte OU exclusif (XOR)" },
        { t: "p", html: `La sortie <strong>XOR</strong> est HAUT si les niveaux de A et B sont <strong>opposés</strong>, BAS s’ils sont identiques.` },
        { t: "formula", html: `X = A ⊕ B = Ā B + A B̄` },
        { t: "list", items: [
          `0 et 0 → 0 (identiques)`,
          `0 et 1 → 1 (opposés)`,
          `1 et 0 → 1 (opposés)`,
          `1 et 1 → 0 (identiques)`
        ]},
        { t: "fig", src: "assets/digital/ch2-xor-symbols.png", alt: "Symboles de la porte OU exclusif", cap: "Symbole du OU exclusif : rectangle avec = 1." },
        { t: "fig", src: "assets/digital/ch2-xor-wave.png", alt: "Chronogramme du OU exclusif", cap: "La sortie bascule à chaque changement de l’une des entrées." },
        { t: "h", html: "La porte NON-OU exclusif (XNOR)" },
        { t: "p", html: `Le <strong>XNOR</strong> est le complément du XOR : sortie HAUT quand les entrées sont <strong>identiques</strong>.` },
        { t: "formula", html: `X = <span style="text-decoration:overline">A ⊕ B</span> = Ā B̄ + AB` },
        { t: "fig", src: "assets/digital/ch2-xnor.png", alt: "Symbole et table du NON-OU exclusif", cap: "XNOR : le rond sur la sortie inverse le OU exclusif." },
        { t: "h", html: "Application : l’addition de deux bits" },
        { t: "p", html: `La porte XOR additionne deux bits : 0 + 0 = 0, 0 + 1 = 1, 1 + 0 = 1, 1 + 1 = 0. Pour 1 + 1, la somme vaut 0 mais la <strong>retenue</strong> vaut 1. Il faut ajouter une porte ET pour la conserver : c’est le principe du demi-additionneur.` },
        { t: "fig", src: "assets/digital/ch2-half-adder.png", alt: "Demi-additionneur : XOR pour la somme, ET pour la retenue", cap: "XOR + ET = demi-additionneur." },
        { t: "warn", html: `Le XOR à deux entrées ne dit pas « un seul 1 » quand il y a plus de deux entrées : un XOR à 3 entrées vaut 1 pour un nombre impair de 1.` }
      ],
      exam: "Table du XOR/XNOR, expression ĀB + AB̄, et lien avec le demi-additionneur. Très fréquent."
    },
    {
      id: "p06",
      chapter: "ch2",
      num: 6,
      title: "Récapitulatif des sept portes",
      difficulty: 2,
      importance: 4,
      summary: "Les sept portes à deux entrées se lisent d’un coup d’œil : une table unique résume leurs sorties et leurs expressions.",
      blocks: [
        { t: "p", html: `Toutes les portes à deux entrées se comparent dans une même table. La connaître par cœur fait gagner un temps considérable en contrôle.` },
        { t: "fig", src: "assets/digital/ch2-recap.png", alt: "Table récapitulative des sept portes logiques à deux entrées", cap: "ET, OU, NON-ET, NON-OU, XOR et XNOR sur les quatre combinaisons d’entrée." },
        { t: "list", items: [
          `<strong>ET</strong> : X = AB, HAUT seulement si toutes les entrées sont HAUT.`,
          `<strong>OU</strong> : X = A + B, HAUT si au moins une entrée est HAUT.`,
          `<strong>NON-ET</strong> : X = <span style="text-decoration:overline">AB</span>, BAS seulement si toutes les entrées sont HAUT.`,
          `<strong>NON-OU</strong> : X = <span style="text-decoration:overline">A + B</span>, HAUT seulement si toutes les entrées sont BAS.`,
          `<strong>XOR</strong> : X = A ⊕ B, HAUT si les entrées sont différentes.`,
          `<strong>XNOR</strong> : X = <span style="text-decoration:overline">A ⊕ B</span>, HAUT si les entrées sont identiques.`
        ]},
        { t: "h", html: "Lire un chronogramme" },
        { t: "steps", items: [
          `Repérer les intervalles entre deux fronts d’horloge ou deux changements d’entrée.`,
          `Lire A et B sur chaque intervalle.`,
          `Appliquer la table de la porte, intervalle par intervalle.`,
          `Tracer la sortie en respectant les transitions aux mêmes instants.`
        ]},
        { t: "example", title: "Exemple", statement: "A vaut 1 de t0 à t2 puis 0 ; B vaut 0 de t0 à t1 puis 1. Que vaut A·B, A + B et A ⊕ B sur [t0, t1] puis [t1, t2] ?", solution: "Sur [t0, t1] : A = 1, B = 0 → AB = 0, A + B = 1, A ⊕ B = 1. Sur [t1, t2] : A = 1, B = 1 → AB = 1, A + B = 1, A ⊕ B = 0." },
        { t: "warn", html: `Une porte ne « retient » rien : sa sortie suit les entrées à chaque instant. Les circuits qui mémorisent sont étudiés au chapitre 6.` }
      ],
      exam: "Le tableau récapitulatif et la lecture de chronogrammes sont la base des QCM du TD 2."
    }
  );
})();
