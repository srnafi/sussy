/* Électronique numérique — Chapitre 3 : algèbre de Boole. */
(function () {
  var D = window.DIGITAL;
  D.topics.push(
    {
      id: "b01",
      chapter: "ch3",
      num: 1,
      title: "Variables, littéraux et opérations",
      difficulty: 1,
      importance: 4,
      summary: "Une variable vaut 0 ou 1. Un littéral est une variable ou son complément. L’addition est le OU, la multiplication est le ET.",
      blocks: [
        { t: "p", html: `L’algèbre booléenne, publiée par George Boole en 1854, exprime et analyse les opérations des circuits logiques. C’est la mathématique des systèmes numériques.` },
        { t: "list", items: [
          `<strong>Variable</strong> : symbole, en lettre majuscule, représentant une quantité logique valant 1 ou 0.`,
          `<strong>Littéral</strong> : une variable ou son complément.`,
          `<strong>Complément</strong> : inverse d’une variable. A = 1 ⇒ Ā = 0, et A = 0 ⇒ Ā = 1. On lit « A barre », « non A » ou « inverse de A ».`
        ]},
        { t: "h", html: "Addition booléenne (OU)" },
        { t: "formula", html: `A + B &nbsp;;&nbsp; A + B̄ &nbsp;;&nbsp; A + B + C &nbsp;;&nbsp; A + B̄ + C + D̄` },
        { t: "formula", html: `0 + 0 = 0 &nbsp;;&nbsp; 0 + 1 = 1 &nbsp;;&nbsp; 1 + 0 = 1 &nbsp;;&nbsp; 1 + 1 = 1` },
        { t: "p", html: `Un <strong>terme de somme</strong> vaut 0 seulement si <strong>chaque</strong> littéral vaut 0.` },
        { t: "example", title: "Exemple du cours", statement: "Quelles valeurs de A, B, C et D annulent le terme A + B̄ + C + D̄ ?", solution: "Il faut A = 0, B̄ = 0 donc B = 1, C = 0 et D̄ = 0 donc D = 1. Vérification : 0 + 0 + 0 + 0 = <strong>0</strong>." },
        { t: "h", html: "Multiplication booléenne (ET)" },
        { t: "formula", html: `AB &nbsp;;&nbsp; AB̄ &nbsp;;&nbsp; ABC &nbsp;;&nbsp; ABCD` },
        { t: "formula", html: `0 · 0 = 0 &nbsp;;&nbsp; 0 · 1 = 0 &nbsp;;&nbsp; 1 · 0 = 0 &nbsp;;&nbsp; 1 · 1 = 1` },
        { t: "p", html: `Un <strong>terme de produit</strong> vaut 1 seulement si <strong>chaque</strong> littéral vaut 1.` },
        { t: "example", title: "Exemple du cours", statement: "Quelles valeurs de A, B, C et D rendent AB̄CD̄ égal à 1 ?", solution: "Il faut A = 1, B = 0 (pour B̄ = 1), C = 1 et D = 0 (pour D̄ = 1). Vérification : 1 · 1 · 1 · 1 = <strong>1</strong>." },
        { t: "warn", html: `Un terme de somme est nul quand tous ses littéraux sont nuls ; un terme de produit vaut 1 quand tous ses littéraux valent 1. Les deux règles sont symétriques, ne pas les inverser.` }
      ],
      exam: "Savoir évaluer un terme de somme ou de produit pour des valeurs données. Question d’échauffement typique."
    },
    {
      id: "b02",
      chapter: "ch3",
      num: 2,
      title: "Les trois lois de l’algèbre de Boole",
      difficulty: 1,
      importance: 5,
      summary: "Commutativité, associativité et distributivité : les mêmes lois que dans l’algèbre ordinaire, avec 1 + 1 = 1.",
      blocks: [
        { t: "h", html: "Commutativité" },
        { t: "formula", html: `A + B = B + A &nbsp;&nbsp; et &nbsp;&nbsp; AB = BA` },
        { t: "p", html: `L’ordre des variables dans un OU ou dans un ET n’a aucune importance.` },
        { t: "h", html: "Associativité" },
        { t: "formula", html: `A + (B + C) = (A + B) + C &nbsp;&nbsp; et &nbsp;&nbsp; A(BC) = (AB)C` },
        { t: "p", html: `Le groupement partiel d’un OU ou d’un ET sur plus de deux variables ne change pas le résultat.` },
        { t: "h", html: "Distributivité" },
        { t: "formula", html: `A(B + C) = AB + AC` },
        { t: "p", html: `Une somme multipliée par A donne la somme des produits de A par chaque terme. C’est la loi qui fonde la <strong>mise en facteur</strong>, outil central de la simplification.` },
        { t: "p", html: `La distributivité fonctionne aussi dans l’autre sens, ce qui est moins intuitif :` },
        { t: "formula", html: `A + BC = (A + B)(A + C)` },
        { t: "example", title: "Exemple du cours", statement: "Développer A(B + C), puis factoriser AB + AC.", solution: "A(B + C) = <strong>AB + AC</strong>. Réciproquement, AB + AC = <strong>A(B + C)</strong> : la mise en facteur divise le nombre de portes." },
        { t: "fig", src: "assets/digital/ch3-rules.png", alt: "Récapitulatif des lois et règles de l’algèbre de Boole", cap: "Les trois lois et les règles utiles, réunies sur une page." },
        { t: "warn", html: `En booléen, la distributivité du OU sur le ET est valable (A + BC = (A + B)(A + C)), contrairement à l’algèbre ordinaire. C’est une spécificité à connaître.` }
      ],
      exam: "Justifier une simplification en citant la loi utilisée. La distributivité dans les deux sens est la plus sollicitée."
    },
    {
      id: "b03",
      chapter: "ch3",
      num: 3,
      title: "Les douze règles",
      difficulty: 2,
      importance: 5,
      summary: "Douze règles élémentaires permettent de manipuler et de simplifier toute expression booléenne.",
      blocks: [
        { t: "p", html: `Ces règles servent à manipuler et simplifier les expressions. A, B et C peuvent représenter une variable ou une combinaison de variables.` },
        { t: "list", items: [
          `<strong>1.</strong> A + 0 = A`,
          `<strong>2.</strong> A + 1 = 1`,
          `<strong>3.</strong> A · 0 = 0`,
          `<strong>4.</strong> A · 1 = A`,
          `<strong>5.</strong> A + A = A`,
          `<strong>6.</strong> A + Ā = 1`,
          `<strong>7.</strong> A · A = A`,
          `<strong>8.</strong> A · Ā = 0`,
          `<strong>9.</strong> <span class="ov">Ā</span> = A (double barre)`,
          `<strong>10.</strong> A + AB = A`,
          `<strong>11.</strong> A + ĀB = A + B`,
          `<strong>12.</strong> (A + B)(A + C) = A + BC`
        ]},
        { t: "h", html: "Règles 1 à 9" },
        { t: "p", html: `Elles se vérifient en essayant A = 0 puis A = 1. Par exemple, règle 6 : 0 + 1 = 1 et 1 + 0 = 1. Règle 9 : deux inverseurs en cascade restituent la variable d’origine.` },
        { t: "h", html: "Règle 10 : A + AB = A" },
        { t: "formula", html: `A + AB = A(1 + B) = A · 1 = A` },
        { t: "p", html: `La colonne A + AB est identique à la colonne A : le circuit se réduit à une connexion directe.` },
        { t: "h", html: "Règle 11 : A + ĀB = A + B" },
        { t: "formula", html: `A + ĀB = (A + ĀB) + AB = A + B(A + Ā) = A + B` },
        { t: "h", html: "Règle 12 : (A + B)(A + C) = A + BC" },
        { t: "formula", html: `(A + B)(A + C) = A + AC + AB + BC = A(1 + C) + AB + BC = A + BC` },
        { t: "example", title: "Exemple du cours", statement: "Simplifier (A + B)(A + B̄).", solution: "Développement : AA + AB̄ + BA + BB̄ = A + AB̄ + AB + 0 = A(1 + B̄ + B) = A · 1 = <strong>A</strong>." },
        { t: "warn", html: `La règle 11 est souvent écrite à tort A + AB = A + B. Contre-exemple : A = 0, B = 1 donne 0 + 0 = 0 à gauche, mais 0 + 1 = 1 à droite. C’est <strong>ĀB</strong> qui disparaît dans la règle 11, pas AB.` }
      ],
      exam: "Les règles 10, 11 et 12 sont utilisées dans presque toutes les démonstrations du TD 3."
    },
    {
      id: "b04",
      chapter: "ch3",
      num: 4,
      title: "Théorèmes de De Morgan",
      difficulty: 2,
      importance: 5,
      summary: "Casser une barre change l’opérateur : le complément d’un produit est la somme des compléments, et réciproquement.",
      blocks: [
        { t: "h", html: "Les deux théorèmes" },
        { t: "formula", html: `<span class="ov">XY</span> = X̄ + Ȳ` },
        { t: "formula", html: `<span class="ov">X + Y</span> = X̄ · Ȳ` },
        { t: "p", html: `Autrement dit : le complément d’un ET devient un OU de compléments, le complément d’un OU devient un ET de compléments. En pratique : <strong>on casse la barre et on change l’opérateur</strong>.` },
        { t: "fig", src: "assets/digital/ch3-demorgan1.png", alt: "Premier théorème de De Morgan illustré par deux montages équivalents", cap: "Premier théorème : une NAND équivaut à un OU d’entrées inversées." },
        { t: "fig", src: "assets/digital/ch3-demorgan2.png", alt: "Second théorème de De Morgan illustré par deux montages équivalents", cap: "Second théorème : une NOR équivaut à un ET d’entrées inversées." },
        { t: "example", title: "Exemple du cours (application directe)", statement: "Appliquer De Morgan à WXYZ et à W + X + Y + Z.", solution: "<span class=\"ov\">WXYZ</span> = <strong>W̄ + X̄ + Ȳ + Z̄</strong>. <span class=\"ov\">W + X + Y + Z</span> = <strong>W̄ · X̄ · Ȳ · Z̄</strong>." },
        { t: "h", html: "Application successive" },
        { t: "p", html: `Chaque variable peut elle-même être une combinaison. On casse d’abord la barre la plus extérieure, on change l’opérateur, puis on recommence sur les barres restantes.` },
        { t: "example", title: "Exemple du cours", statement: "Transformer (A + B + C)D puis ABC + DEF.", solution: "(A + B + C)D = <span class=\"ov\">A + B + C</span> + D̄ = <strong>Ā B̄ C̄ + D̄</strong>. ABC + DEF = <span class=\"ov\">ABC</span> · <span class=\"ov\">DEF</span> = <strong>(Ā + B̄ + C̄)(D̄ + Ē + F̄)</strong>." },
        { t: "h", html: "Méthode en six étapes" },
        { t: "steps", items: [
          `Identifier les termes auxquels s’appliquent les théorèmes et les traiter comme des variables.`,
          `Appliquer X + Y = X̄ · Ȳ à la barre la plus extérieure.`,
          `Utiliser la règle 9 (double barre) pour éliminer les doubles négations.`,
          `Poser une variable pour le terme restant.`,
          `Appliquer le théorème correspondant.`,
          `Répéter jusqu’à ce qu’il ne reste plus de barre au-dessus d’une expression.`
        ]},
        { t: "example", title: "Exemple du cours (XNOR)", statement: "Retrouver l’expression du NON-OU exclusif à partir de celle du XOR.", solution: "XOR = ĀB + AB̄. Son complément vaut <span class=\"ov\">ĀB + AB̄</span> = <span class=\"ov\">ĀB</span> · <span class=\"ov\">AB̄</span> = (A + B̄)(Ā + B) = AĀ + AB + B̄Ā + B̄B = <strong>AB + ĀB̄</strong> : c’est bien le XNOR." },
        { t: "warn", html: `De Morgan ne s’applique pas à une somme de produits sans parenthèses : <span class="ov">AB + CD</span> ≠ <span class="ov">AB</span> + <span class="ov">CD</span>. Il faut d’abord traiter la barre globale, puis les barres internes.` }
      ],
      exam: "De Morgan est partout : simplification, passage NAND/NOR, démonstrations du TD 3. Savoir casser une barre sans erreur d’opérateur est indispensable."
    },
    {
      id: "b05",
      chapter: "ch3",
      num: 5,
      title: "Analyser un circuit : expression et table de vérité",
      difficulty: 3,
      importance: 4,
      summary: "On écrit l’expression de gauche à droite, porte après porte, puis on en déduit la table de vérité par analyse booléenne.",
      blocks: [
        { t: "p", html: `L’algèbre booléenne permet d’exprimer avec précision l’opération d’un circuit logique, puis de déterminer sa sortie pour chaque combinaison des entrées.` },
        { t: "h", html: "Écrire l’expression" },
        { t: "steps", items: [
          `Partir des entrées à l’extrême gauche.`,
          `Écrire la sortie de chaque porte rencontrée.`,
          `Remplacer progressivement chaque sortie intermédiaire par son expression.`,
          `Continuer jusqu’à la sortie finale.`
        ]},
        { t: "p", html: `Sur le circuit du cours, C et D entrent dans une porte ET (CD), B entre dans un OU avec CD (B + CD), puis A multiplie le tout : <strong>X = A(B + CD)</strong>.` },
        { t: "fig", src: "assets/digital/ch3-circuit-expression.png", alt: "Circuit logique et expression booléenne associée", cap: "L’expression se construit de gauche à droite, porte après porte." },
        { t: "h", html: "Évaluer l’expression" },
        { t: "p", html: `Le circuit a 4 entrées, soit 2⁴ = 16 combinaisons. Cherchons celles qui donnent X = 1 :` },
        { t: "formula", html: `A(B + CD) = 1 ⇔ A = 1 et (B + CD) = 1` },
        { t: "p", html: `Or B + CD = 1 lorsque B = 1, ou CD = 1, ou les deux. Donc X = 1 si A = 1 et B = 1 (quelles que soient C et D), ou si A = 1, C = 1 et D = 1 (quel que soit B).` },
        { t: "p", html: `Toutes les autres combinaisons donnent X = 0. On transcrit directement ces résultats dans la table de vérité du circuit.` },
        { t: "example", title: "Exemple du cours", statement: "Pour A = 1, B = 0, C = 1, D = 1, que vaut A(B + CD) ?", solution: "CD = 1, donc B + CD = 0 + 1 = 1, et A · 1 = <strong>1</strong>." },
        { t: "warn", html: `Ne pas confondre « B + CD = 1 » et « B = 1 » : le OU est vrai dès qu’un seul de ses termes est vrai. C’est ce qui produit les « quelles que soient » dans la table.` }
      ],
      exam: "Passer d’un logigramme à une expression, puis à une table de vérité. Exercice classique du TD 2 (exercice 4)."
    },
    {
      id: "b06",
      chapter: "ch3",
      num: 6,
      title: "Simplifier par l’algèbre",
      difficulty: 3,
      importance: 5,
      summary: "Mise en facteur, absorption et De Morgan réduisent une expression à sa forme la plus courte, donc le circuit au minimum de portes.",
      blocks: [
        { t: "p", html: `Simplifier, c’est réduire l’expression à sa forme la plus simple en utilisant les trois lois, les douze règles et les deux théorèmes. Une expression simplifiée utilise un minimum de portes : moins de boîtiers, moins de consommation, moins de retard.` },
        { t: "h", html: "Exemple pas à pas" },
        { t: "formula", html: `AB + A(B + C) + B(B + C)` },
        { t: "formula", html: `= AB + AB + AC + BB + BC` },
        { t: "formula", html: `= AB + AB + AC + B + BC` },
        { t: "formula", html: `= AB + AC + B + BC` },
        { t: "formula", html: `= AB + AC + B` },
        { t: "formula", html: `= B + AC` },
        { t: "p", html: `La forme d’origine demande 5 portes ; la forme simplifiée n’en demande que 2, pour exactement la même table de vérité.` },
        { t: "h", html: "Avec De Morgan" },
        { t: "example", title: "Exemple avec De Morgan", statement: "Simplifier <span class=\"ov\">AB</span> + <span class=\"ov\">AC</span> + ĀBC.", solution: "= (Ā + B̄)(Ā + C̄) + ĀBC = Ā + ĀC̄ + ĀB̄ + B̄C̄ + ĀBC = Ā + B̄C̄ + ĀBC = <strong>Ā + B̄C̄</strong>." },
        { t: "h", html: "Stratégie" },
        { t: "steps", items: [
          `Développer si des parenthèses gênent.`,
          `Mettre en facteur la variable commune.`,
          `Appliquer A + AB = A et A + ĀB = A + B.`,
          `Utiliser De Morgan pour transformer les barres globales.`,
          `Vérifier le résultat sur une table de vérité ou un Karnaugh.`
        ]},
        { t: "warn", html: `Il n’existe pas d’algorithme unique : deux chemins peuvent donner deux formes équivalentes. Le Karnaugh (chapitre 4) donne la forme minimale de façon systématique.` }
      ],
      exam: "Les simplifications du TD 3 (exercice 2) et du TD complémentaire se traitent par ces réflexes. Écrire la règle utilisée à chaque ligne."
    }
  );
})();
