/* Électronique numérique — Chapitre 4 : SDP, PDS et Karnaugh. */
(function () {
  var D = window.DIGITAL;
  D.topics.push(
    {
      id: "k01",
      chapter: "ch4",
      num: 1,
      title: "Simplifier par l’algèbre",
      difficulty: 2,
      importance: 4,
      summary: "Réduire une expression au minimum de portes à l’aide des lois, des règles et de De Morgan.",
      blocks: [
        { t: "p", html: `Simplifier, c’est réduire une expression à sa forme la plus simple. Une expression simplifiée utilise un minimum de portes logiques : moins de boîtiers, moins de consommation et moins de retard de propagation.` },
        { t: "p", html: `Les outils sont ceux du chapitre 3 : les trois lois, les douze règles et les deux théorèmes de De Morgan.` },
        { t: "h", html: "Exemple pas à pas" },
        { t: "formula", html: `AB + A(B + C) + B(B + C)` },
        { t: "formula", html: `= AB + AB + AC + BB + BC` },
        { t: "formula", html: `= AB + AB + AC + B + BC` },
        { t: "formula", html: `= AB + AC + B + BC` },
        { t: "formula", html: `= AB + AC + B` },
        { t: "formula", html: `= B + AC` },
        { t: "p", html: `La forme d’origine demande 5 portes ; la forme simplifiée n’en demande que 2, avec la même table de vérité.` },
        { t: "fig", src: "assets/digital/ch4-simplify.png", alt: "Comparaison du circuit d’origine et du circuit simplifié", cap: "Même fonction, deux circuits : 5 portes avant, 2 après." },
        { t: "example", title: "Exemple avec De Morgan", statement: "Simplifier <span class=\"ov\">AB</span> + <span class=\"ov\">AC</span> + ĀBC.", solution: "= (Ā + B̄)(Ā + C̄) + ĀBC = Ā + ĀC̄ + ĀB̄ + B̄C̄ + ĀBC = Ā + B̄C̄ + ĀBC = <strong>Ā + B̄C̄</strong>." },
        { t: "warn", html: `L’algèbre ne donne pas toujours la forme minimale de façon certaine : deux chemins peuvent aboutir à deux expressions équivalentes de tailles différentes. Le Karnaugh, plus loin dans ce chapitre, systématise la recherche.` }
      ],
      exam: "Savoir réduire une expression en citant la règle utilisée. Les simplifications du TD 3 s’appuient sur ces mêmes réflexes."
    },
    {
      id: "k02",
      chapter: "ch4",
      num: 2,
      title: "SDP et PDS : les deux formes duales",
      difficulty: 2,
      importance: 5,
      summary: "Toute expression s’écrit comme une somme de produits (SDP) ou un produit de sommes (PDS). Le domaine est l’ensemble des variables utilisées.",
      blocks: [
        { t: "h", html: "Somme de produits (SDP)" },
        { t: "p", html: `Une <strong>SDP</strong> est une addition booléenne de deux termes de produits ou plus :` },
        { t: "formula", html: `AB + A B̄ C &nbsp;;&nbsp; ABC + CDE + BCD` },
        { t: "h", html: "Produit de sommes (PDS)" },
        { t: "p", html: `Un <strong>PDS</strong> est une multiplication booléenne de deux termes de sommes ou plus :` },
        { t: "formula", html: `(A + B)(Ā + B + C) &nbsp;;&nbsp; (A + B)(B + C)(A + C)` },
        { t: "h", html: "Le domaine" },
        { t: "p", html: `Le <strong>domaine</strong> d’une expression est la série des variables, complémentées ou non, qu’elle contient.` },
        { t: "list", items: [
          `AB + AB̄C → domaine A, B, C.`,
          `ABC + CDE + BCD → domaine A, B, C, D, E.`
        ]},
        { t: "h", html: "Deux montages duaux" },
        { t: "p", html: `Une SDP se câble en ET vers un OU ; un PDS se câble en OU vers un ET.` },
        { t: "formula", html: `SDP : X = AB + BC + AC &nbsp;&nbsp; PDS : X = (A + B)(B + C)(A + C)` },
        { t: "h", html: "Forme standard" },
        { t: "p", html: `Une SDP est <strong>standard</strong> quand chaque terme de produit contient <strong>toutes</strong> les variables du domaine. Un PDS est standard quand chaque terme de somme contient toutes les variables.` },
        { t: "list", items: [
          `Non standard : ABC + ABD + ABCD (il manque D au premier terme, C au deuxième).`,
          `Standard : ABCD + AB̄CD + ABCD.`,
          `PDS non standard : (A + B + C)(A + B + D)(A + B + C + D).`,
          `PDS standard : (A + B + C + D)(Ā + B + C + D).`
        ]},
        { t: "warn", html: `Un terme de produit standard vaut 1 pour une seule combinaison ; un terme de somme standard vaut 0 pour une seule combinaison. C’est ce qui rend les deux formes lisibles directement sur la table de vérité.` }
      ],
      exam: "Reconnaître une SDP/PDS standard, donner le domaine. Question de cours fréquente avant les exercices de conversion."
    },
    {
      id: "k03",
      chapter: "ch4",
      num: 3,
      title: "Mettre sous forme standard",
      difficulty: 3,
      importance: 4,
      summary: "Pour une SDP, on multiplie chaque terme par (X + X̄) ; pour un PDS, on ajoute XX̄ puis on applique la règle 12.",
      blocks: [
        { t: "h", html: "SDP : multiplier par (X + X̄)" },
        { t: "steps", items: [
          `Repérer la variable manquante dans chaque terme.`,
          `Multiplier le terme par (X + X̄), qui vaut 1.`,
          `Développer, puis répéter jusqu’à ce que tous les termes contiennent toutes les variables.`
        ]},
        { t: "example", title: "Exemple du cours", statement: "Convertir ABC + AB̄ + ABCD en SDP standard sur le domaine A, B, C, D.", solution: "ABC manque D : ABC(D + D̄) = ABCD + ABCD̄. AB̄ manque C et D : AB̄(C + C̄) = AB̄C + AB̄C̄, puis chaque terme × (D + D̄) donne AB̄CD + AB̄CD̄ + AB̄C̄D + AB̄C̄D̄. ABCD est déjà standard. La forme standard est <strong>ABCD + ABCD̄ + AB̄CD + AB̄CD̄ + AB̄C̄D + AB̄C̄D̄ + ABCD</strong>." },
        { t: "h", html: "PDS : ajouter XX̄ et appliquer la règle 12" },
        { t: "steps", items: [
          `Repérer la variable manquante dans chaque terme de somme.`,
          `Ajouter XX̄, qui vaut 0.`,
          `Appliquer (A + B)(A + C) = A + BC pour faire entrer la variable dans la parenthèse.`
        ]},
        { t: "example", title: "Exemple du cours", statement: "Convertir (A + B + C)(B + C + D)(A + B + C + D) en PDS standard.", solution: "(A + B + C) manque D : (A + B + C + D)(A + B + C + D̄). (B + C + D) manque A : (A + B + C + D)(Ā + B + C + D). Le troisième terme est déjà standard. En supprimant le doublon par la règle 7, on obtient <strong>(A + B + C + D)(A + B + C + D̄)(Ā + B + C + D)</strong>." },
        { t: "fig", src: "assets/digital/ch4-conversion.png", alt: "Procédé de conversion d’une expression en forme standard", cap: "Multiplier par 1 (SDP) ou ajouter 0 (PDS) ne change pas la valeur de l’expression." },
        { t: "warn", html: `Dans le PDS, le doublon (A + B + C + D) apparaît deux fois : la règle 7 (X · X = X) n’en garde qu’un seul. L’oublier double le nombre de termes.` }
      ],
      exam: "Conversion SDP/PDS standard : exercices 1 et 2 du TD 4. Toujours écrire l’étape (X + X̄) ou XX̄ pour justifier."
    },
    {
      id: "k04",
      chapter: "ch4",
      num: 4,
      title: "Lire une table de vérité",
      difficulty: 3,
      importance: 5,
      summary: "Une SDP se lit sur les 1, un PDS sur les 0. On choisit la forme qui donne le moins de termes.",
      blocks: [
        { t: "h", html: "Représentation binaire des termes" },
        { t: "list", items: [
          `Un terme de produit standard vaut 1 pour une seule combinaison. Dans ABCD, un 1 se lit comme la variable, un 0 comme son complément : 1010 → AB̄CD̄.`,
          `Un terme de somme standard vaut 0 pour une seule combinaison. Dans un terme de somme, c’est l’inverse : 1001 → Ā + B + C + D̄.`
        ]},
        { t: "h", html: "De la table à l’expression" },
        { t: "p", html: `Pour une SDP standard : énumérer les combinaisons où la sortie vaut 1, puis écrire le terme de produit correspondant à chacune.` },
        { t: "p", html: `Pour un PDS standard : énumérer les combinaisons où la sortie vaut 0, puis écrire le terme de somme correspondant.` },
        { t: "example", title: "Exemple du cours", statement: "La sortie vaut 1 pour 011, 100, 110 et 111. Donner la SDP et le PDS.", solution: "SDP : 011 → ĀBC, 100 → AB̄C̄, 110 → ABC̄, 111 → ABC, soit <strong>ĀBC + AB̄C̄ + ABC̄ + ABC</strong>. PDS : la sortie vaut 0 pour 000, 001, 010 et 101, soit <strong>(A + B + C)(A + B + C̄)(A + B̄ + C)(Ā + B + C̄)</strong>." },
        { t: "p", html: `Une même table se lit donc de deux façons. On choisit celle qui donne le moins de termes : les 1 si la sortie est rarement à 1, les 0 dans le cas contraire.` },
        { t: "example", title: "Conversion par la table", statement: "Convertir la SDP ĀB̄C̄ + AB̄C + ABC en PDS équivalent.", solution: "Les 1 sont en 000, 101 et 111. Les 0 sont en 001, 010, 011, 100 et 110. Le PDS est <strong>(A + B + C̄)(A + B̄ + C)(A + B̄ + C̄)(Ā + B + C)(Ā + B̄ + C)</strong>." },
        { t: "warn", html: `L’erreur classique est d’inverser la lecture : dans un terme de somme, un 1 de la combinaison devient le <strong>complément</strong> de la variable. 101 se lit Ā + B + C̄, pas A + B̄ + C.` }
      ],
      exam: "Passer table → SDP → PDS et inversement. Les exercices 3 et 4 du TD 4 sont exactement ce schéma."
    },
    {
      id: "k05",
      chapter: "ch4",
      num: 5,
      title: "Le diagramme de Karnaugh",
      difficulty: 3,
      importance: 5,
      summary: "Le Karnaugh range les combinaisons en code Gray : deux cases voisines ne diffèrent que d’une variable, ce qui rend les groupements visibles.",
      blocks: [
        { t: "p", html: `Le <strong>diagramme de Karnaugh</strong> est un outil graphique de simplification. Il produit la SDP ou le PDS la plus simple possible. Pour n variables, il compte <strong>2ⁿ cases</strong>, une par combinaison.` },
        { t: "h", html: "À 3 variables" },
        { t: "p", html: `Les colonnes portent AB dans l’ordre 00, 01, 11, 10 et les lignes C = 0 puis C = 1. La case en haut à gauche vaut 000, celle en bas à droite 101.` },
        { t: "fig", src: "assets/digital/ch4-kmap3.png", alt: "Diagramme de Karnaugh à 3 variables avec les valeurs binaires des cases", cap: "Karnaugh à 3 variables : 8 cases, colonnes en code Gray." },
        { t: "h", html: "À 4 variables" },
        { t: "p", html: `Les lignes portent AB et les colonnes CD, toutes deux dans l’ordre 00, 01, 11, 10. Le tableau compte 16 cases. La case du coin supérieur droit vaut 0010, celle du coin inférieur droit 1010.` },
        { t: "fig", src: "assets/digital/ch4-kmap4.png", alt: "Diagramme de Karnaugh à 4 variables", cap: "Karnaugh à 4 variables : 16 cases, lignes et colonnes en code Gray." },
        { t: "h", html: "Adjacence cyclique" },
        { t: "p", html: `Deux cases voisines ne diffèrent que d’une seule variable. Le diagramme se referme sur lui-même : la rangée du haut touche celle du bas, la colonne de gauche touche celle de droite.` },
        { t: "h", html: "Remplir le diagramme" },
        { t: "p", html: `Pour chaque terme de produit standard, on place un 1 dans la case qui porte la même valeur binaire. Le nombre de 1 égale le nombre de termes ; les cases vides valent 0.` },
        { t: "p", html: `Pour une expression non standard, l’<strong>extension numérique</strong> évite de passer par l’algèbre : on écrit la valeur binaire des variables présentes et on remplace chaque variable manquante par les deux valeurs possibles. AB sur 3 variables devient 10* → cases 100 et 101 ; B seul devient *1* → 010, 011, 110, 111.` },
        { t: "warn", html: `L’ordre des colonnes et des lignes n’est jamais 00, 01, 10, 11 : c’est 00, 01, 11, 10. Un ordre naturel casse l’adjacence et rend les groupements faux.` }
      ],
      exam: "Dresser un Karnaugh à partir d’une SDP ou d’une table. L’ordre de Gray et l’extension numérique sont les deux points vérifiés."
    },
    {
      id: "k06",
      chapter: "ch4",
      num: 6,
      title: "Groupements et lecture des termes",
      difficulty: 4,
      importance: 5,
      summary: "On groupe les 1 par paquets de 1, 2, 4, 8 ou 16 cases. Chaque doublement de taille élimine une variable ; la SDP minimale est la somme des termes des groupes.",
      blocks: [
        { t: "h", html: "Les cinq règles de groupement" },
        { t: "steps", items: [
          `Un groupe contient 1, 2, 4, 8 ou 16 cases, jamais un autre nombre.`,
          `Chaque case d’un groupe est adjacente à au moins une autre case du même groupe.`,
          `Former les groupes les plus grands possible.`,
          `Chaque 1 doit appartenir à au moins un groupe.`,
          `Les groupes peuvent se chevaucher.`
        ]},
        { t: "h", html: "Du groupe au terme" },
        { t: "p", html: `Dans un groupe, les variables qui apparaissent sous les deux formes (complémentée et non complémentée) s’éliminent. Seules restent celles qui gardent la même valeur.` },
        { t: "list", items: [
          `1 case → terme à 3 ou 4 variables.`,
          `2 cases (doublet) → une variable de moins.`,
          `4 cases (quartet) → deux variables de moins.`,
          `8 cases (octet) → trois variables de moins.`,
          `16 cases → l’expression vaut 1.`
        ]},
        { t: "p", html: `Chaque doublement de la taille du groupe élimine une variable. La SDP minimisée est la somme des termes de tous les groupes.` },
        { t: "example", title: "Exemple du cours (lire les trois groupes)", statement: "Un Karnaugh à 4 variables (lignes AB, colonnes CD) contient un octet sur les lignes 01 et 11, un quartet et un doublet. Donner la SDP minimisée.", solution: "L’octet élimine A, Ā, C, C̄, D et D̄ : il reste <strong>B</strong>. Le quartet donne <strong>ĀC</strong>. Le doublet donne <strong>AC̄D</strong>. La SDP minimisée est <strong>X = B + ĀC + AC̄D</strong>." },
        { t: "fig", src: "assets/digital/ch4-groups.png", alt: "Karnaugh avec un octet, un quartet et un doublet colorés", cap: "Octet (bleu) → B, quartet (rouge) → AC, doublet (jaune) → ACD." },
        { t: "fig", src: "assets/digital/ch4-four-kmaps.png", alt: "Quatre diagrammes de Karnaugh à traiter", cap: "Quatre diagrammes types du cours : isoler les groupes avant d’écrire les termes." },
        { t: "h", html: "Karnaugh et PDS : les 0" },
        { t: "p", html: `Pour obtenir un PDS, on applique la même méthode en groupant les <strong>0</strong> au lieu des 1.` },
        { t: "example", title: "Exemple du cours", statement: "Un diagramme contient cinq 0 et trois 1. Donner le PDS minimisé puis la SDP.", solution: "Le groupe de 4 zéros donne Ā, le groupe de 2 zéros donne B + C : <strong>PDS = Ā(B + C)</strong>. En groupant les 1, on trouve <strong>SDP = AB + AC = A(B + C)</strong>. Les deux formes sont équivalentes." },
        { t: "fig", src: "assets/digital/ch4-pds-kmap.png", alt: "Karnaugh lu en PDS sur les zéros et en SDP sur les 1", cap: "Bleu : groupes de 0 (PDS). Rouge et ambre : groupes de 1 (SDP)." },
        { t: "warn", html: `Un groupe qui ne contient aucun 1 inutilisé est inutile : chaque groupe doit apporter au moins un 1 qui n’est couvert par aucun autre. Sinon la SDP n’est pas minimale.` }
      ],
      exam: "Le cœur du contrôle : remplir un Karnaugh, grouper, lire la SDP minimale. Les 12 diagrammes du TD 4 (exercice 5) sont l’entraînement type."
    }
  );
})();
