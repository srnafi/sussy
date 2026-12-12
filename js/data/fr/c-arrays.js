/* French text for section C4 — Tableaux en C. */
window.FR_EXERCISES = window.FR_EXERCISES || {};
Object.assign(window.FR_EXERCISES, {
  "ca-01": {
    prompt: "Quels indices sont valides pour <code>int T[10];</code> ?",
    options: ["0 à 9", "1 à 10", "0 à 10", "1 à 9"],
    why: ["Correct : 10 cases, indices 0 … 9.", "Les tableaux C commencent à 0, donc 1 … 10 saute T[0] et déborde d'un cran.", "T[10] est une case après la dernière.", "C'est décalé d'un cran aux deux extrémités."],
    hints: ["Le premier indice est 0.", "Le dernier indice est taille − 1."],
    solution: ["Un tableau de taille 10 a les cases 0 à 9.", "<code>T[10]</code> n'existe pas."],
    explanation: "Taille 10 → indices 0–9."
  },
  "ca-02": {
    prompt: "Que contiennent les cases d'un tableau local juste après <code>int T[10];</code> ?",
    options: ["Des valeurs indéterminées", "Que des zéros", "Que des uns", "Les données du programme précédent"],
    why: ["Correct : un tableau local n'est pas initialisé ; les valeurs sont indéterminées.", "Seuls les tableaux statiques/globaux sont initialisés à zéro.", "C ne remplit jamais un tableau de uns automatiquement.", "On ne peut compter sur aucun contenu précédent."],
    hints: ["Déclaration n'est pas initialisation.", "Le cours dit que les cases ne sont pas définies."],
    solution: ["La déclaration d'un tableau local réserve seulement de l'espace.", "Écris une valeur dans chaque case avant de la lire."],
    explanation: "Les tableaux locaux commencent avec des valeurs indéterminées."
  },
  "ca-03": {
    prompt: "Combien de cases entières contient <code>int M[3][4];</code> ?",
    accept: ["12", "douze"],
    hints: ["Multiplie le nombre de lignes par le nombre de colonnes.", "3 lignes de 4 cases."],
    solution: ["Une matrice 3 × 4 a 3 × 4 = 12 cases.", "Les indices de ligne valides sont 0–2 et ceux de colonne 0–3."],
    explanation: "3 × 4 = 12 cases."
  },
  "ca-04": {
    prompt: "Écris un programme qui remplit un tableau de 10 entiers avec <code>0, 2, 4, …</code> puis l'affiche.",
    hints: ["La case i reçoit <code>i * 2</code>.", "Utilise une boucle pour remplir et une seconde pour afficher."],
    solution: [
      "Déclare <code>int t[10];</code>.",
      "Pour <code>i = 0 … 9</code>, mets <code>t[i] = i * 2</code>.",
      "Affiche les cases avec une seconde boucle."
    ],
    modelAnswer: "#include <stdio.h>\n\nint main(void) {\n    int t[10], i;\n\n    for (i = 0; i < 10; i++) {\n        t[i] = i * 2;\n    }\n\n    for (i = 0; i < 10; i++) {\n        printf(\"%d \", t[i]);\n    }\n    printf(\"\\n\");\n\n    return 0;\n}",
    rubric: [
      "Déclare un tableau de 10 entiers.",
      "Le remplit avec i * 2.",
      "Utilise une seconde boucle pour afficher.",
      "Reste dans les indices 0–9."
    ]
  },
  "ca-05": {
    prompt: "Écris un programme qui lit 10 entiers dans un tableau, puis affiche leur somme et leur moyenne.",
    hints: ["Accumule la somme dans une boucle après la lecture.", "Transtype la somme en <code>float</code> avant de diviser par 10."],
    solution: [
      "Lis les 10 valeurs dans <code>t</code>.",
      "Ajoute chaque case à <code>sum</code>.",
      "Calcule <code>(float)sum / 10</code> et affiche les deux résultats."
    ],
    modelAnswer: "#include <stdio.h>\n\nint main(void) {\n    int t[10], i, sum = 0;\n    float average;\n\n    printf(\"Enter 10 integers: \");\n    for (i = 0; i < 10; i++) {\n        scanf(\"%d\", &t[i]);\n    }\n\n    for (i = 0; i < 10; i++) {\n        sum += t[i];\n    }\n\n    average = (float)sum / 10;\n    printf(\"sum = %d\\n\", sum);\n    printf(\"average = %.2f\\n\", average);\n\n    return 0;\n}",
    rubric: [
      "Lit exactement 10 valeurs.",
      "Accumule la somme sur le tableau.",
      "Transtype avant de diviser.",
      "Affiche la somme et la moyenne."
    ]
  },
  "ca-06": {
    prompt: "Écris un programme qui lit 10 entiers dans un tableau et affiche le maximum et le minimum.",
    hints: ["Pars de <code>t[0]</code> pour les deux, pas de 0.", "Mets les deux à jour en un seul parcours."],
    solution: [
      "Lis le tableau.",
      "Mets <code>max = min = t[0]</code>.",
      "Pour chaque case, mets max à jour si elle est plus grande et min si elle est plus petite."
    ],
    modelAnswer: "#include <stdio.h>\n\nint main(void) {\n    int t[10], i, max, min;\n\n    printf(\"Enter 10 integers: \");\n    for (i = 0; i < 10; i++) {\n        scanf(\"%d\", &t[i]);\n    }\n\n    max = t[0];\n    min = t[0];\n\n    for (i = 1; i < 10; i++) {\n        if (t[i] > max) {\n            max = t[i];\n        }\n        if (t[i] < min) {\n            min = t[i];\n        }\n    }\n\n    printf(\"max = %d\\n\", max);\n    printf(\"min = %d\\n\", min);\n\n    return 0;\n}",
    rubric: [
      "Initialise max et min à partir de la première case.",
      "Parcourt toutes les cases restantes.",
      "Met max et min à jour correctement.",
      "Affiche les deux valeurs."
    ]
  },
  "ca-07": {
    prompt: "Avec <code>int t[10] = {83, 66, 12, 34, 55, 76, 100, 7, 99, 41};</code>, lis une valeur et affiche son indice, ou <code>-1</code> quand elle est absente.",
    hints: ["Commence le résultat à -1.", "Arrête-toi à la première correspondance avec <code>break</code>."],
    solution: [
      "Initialise <code>found = -1</code>.",
      "Parcours le tableau et mets <code>found = i</code> quand <code>t[i] == value</code>.",
      "Sors à la première correspondance, puis affiche <code>found</code>."
    ],
    modelAnswer: "#include <stdio.h>\n\nint main(void) {\n    int t[10] = {83, 66, 12, 34, 55, 76, 100, 7, 99, 41};\n    int value, i, found = -1;\n\n    printf(\"Value: \");\n    scanf(\"%d\", &value);\n\n    for (i = 0; i < 10; i++) {\n        if (t[i] == value) {\n            found = i;\n            break;\n        }\n    }\n\n    printf(\"index = %d\\n\", found);\n    return 0;\n}",
    rubric: [
      "Initialise le résultat à -1.",
      "Compare chaque case avec la cible.",
      "Stocke l'indice de la première correspondance.",
      "Affiche -1 quand il n'y a aucune correspondance."
    ]
  },
  "ca-08": {
    prompt: "Avec un tableau de 10 entiers, lis une valeur et compte combien de fois elle apparaît.",
    hints: ["Utilise un compteur initialisé à 0.", "Incrémente-le chaque fois qu'une case égale la valeur."],
    solution: [
      "Lis le tableau et la valeur cible.",
      "Parcours le tableau et incrémente <code>count</code> à chaque correspondance.",
      "Affiche le compte."
    ],
    modelAnswer: "#include <stdio.h>\n\nint main(void) {\n    int t[10], i, value, count = 0;\n\n    printf(\"Enter 10 integers: \");\n    for (i = 0; i < 10; i++) {\n        scanf(\"%d\", &t[i]);\n    }\n\n    printf(\"Value: \");\n    scanf(\"%d\", &value);\n\n    for (i = 0; i < 10; i++) {\n        if (t[i] == value) {\n            count++;\n        }\n    }\n\n    printf(\"count = %d\\n\", count);\n    return 0;\n}",
    rubric: [
      "Lit le tableau et la cible.",
      "Initialise un compteur.",
      "Incrémente à chaque correspondance, sans sortir.",
      "Affiche le compte total."
    ]
  },
  "ca-09": {
    prompt: "Écris un programme qui lit 10 entiers dans un tableau et les affiche dans l'ordre inverse.",
    hints: ["Le dernier indice valide est 9.", "Parcours le tableau à l'envers avec <code>i--</code>."],
    solution: [
      "Lis les 10 valeurs.",
      "Fais varier <code>i</code> de 9 jusqu'à 0.",
      "Affiche <code>t[i]</code> à chaque fois."
    ],
    modelAnswer: "#include <stdio.h>\n\nint main(void) {\n    int t[10], i;\n\n    printf(\"Enter 10 integers: \");\n    for (i = 0; i < 10; i++) {\n        scanf(\"%d\", &t[i]);\n    }\n\n    for (i = 9; i >= 0; i--) {\n        printf(\"%d \", t[i]);\n    }\n    printf(\"\\n\");\n\n    return 0;\n}",
    rubric: [
      "Lit 10 valeurs.",
      "Commence la boucle d'affichage à l'indice 9.",
      "Décrémente jusqu'à 0 inclus.",
      "Affiche chaque case une fois."
    ]
  },
  "ca-10": {
    prompt: "Écris un programme qui initialise un tableau avec les initiales des sept jours (<code>L M M J V S D</code>) et les affiche une par ligne.",
    hints: ["Le type des éléments est <code>char</code>.", "Affiche chaque case avec <code>%c</code>."],
    solution: [
      "Déclare <code>char days[7] = {'L','M','M','J','V','S','D'};</code>.",
      "Boucle de 0 à 6.",
      "Affiche chaque case avec <code>%c</code> et un retour à la ligne."
    ],
    modelAnswer: "#include <stdio.h>\n\nint main(void) {\n    char days[7] = {'L', 'M', 'M', 'J', 'V', 'S', 'D'};\n    int i;\n\n    for (i = 0; i < 7; i++) {\n        printf(\"%c\\n\", days[i]);\n    }\n\n    return 0;\n}",
    rubric: [
      "Déclare un tableau de char de taille 7.",
      "Initialise les sept initiales.",
      "Boucle sur les indices 0–6.",
      "Affiche chacune avec %c."
    ]
  },
  "ca-11": {
    prompt: "Quelle ligne déclare une matrice entière 2 × 3 ?",
    options: ["<code>int M[2][3];</code>", "<code>int M[3][2];</code>", "<code>int M[2, 3];</code>", "<code>int M[2 * 3];</code>"],
    why: ["Correct : 2 lignes et 3 colonnes.", "C'est 3 lignes et 2 colonnes.", "C n'utilise pas de virgule entre les dimensions.", "C'est un tableau à une dimension de 6 cases."],
    hints: ["Les lignes d'abord, les colonnes ensuite.", "Chaque dimension a ses propres crochets."],
    solution: ["Une matrice 2 × 3 est <code>int M[2][3];</code>.", "Les lignes ont les indices 0–1 et les colonnes 0–2."],
    explanation: "Lignes d'abord, colonnes ensuite."
  },
  "ca-12": {
    prompt: "Écris un programme qui lit une matrice entière 3 × 3 et affiche la somme de sa diagonale principale.",
    hints: ["La diagonale principale est l'ensemble des cases où l'indice de ligne égale l'indice de colonne.", "Après la lecture, seules les <code>m[i][i]</code> sont nécessaires."],
    solution: [
      "Lis la matrice avec deux boucles imbriquées.",
      "Fais varier <code>i = 0 … 2</code> et ajoute <code>m[i][i]</code> à la somme.",
      "Affiche la somme."
    ],
    modelAnswer: "#include <stdio.h>\n\nint main(void) {\n    int m[3][3], i, j, sum = 0;\n\n    printf(\"Enter the 3x3 matrix:\\n\");\n    for (i = 0; i < 3; i++) {\n        for (j = 0; j < 3; j++) {\n            scanf(\"%d\", &m[i][j]);\n        }\n    }\n\n    for (i = 0; i < 3; i++) {\n        sum += m[i][i];\n    }\n\n    printf(\"diagonal sum = %d\\n\", sum);\n    return 0;\n}",
    rubric: [
      "Déclare une matrice 3x3.",
      "Lit les neuf cases avec des boucles imbriquées.",
      "Additionne seulement m[i][i].",
      "Affiche la somme de la diagonale."
    ]
  },
  "ca-13": {
    prompt: "Trace : <code>int T[4] = {3, 6, 9, 12}; int s = 0; for (i = 0; i &lt; 4; i++) if (T[i] % 2 == 0) s += T[i];</code>. Que vaut <code>s</code> ?",
    accept: ["18"],
    hints: ["Vérifie la parité de chaque case.", "Seuls 6 et 12 sont pairs."],
    solution: ["3 est impair, 6 est pair, 9 est impair, 12 est pair.", "Les cases paires ajoutent 6 + 12 = 18."],
    explanation: "Seules les cases paires sont ajoutées : 6 + 12 = 18."
  },
  "ca-14": {
    prompt: "Explique pourquoi <code>T[10]</code> est hors bornes pour <code>int T[10];</code> et ce qui peut arriver quand on l'utilise.",
    hints: ["Compte les cases et leurs indices.", "C ne vérifie pas les indices à l'exécution."],
    solution: [
      "Un tableau de taille 10 a les indices 0 à 9, donc T[10] est une case après la fin.",
      "C ne fait aucune vérification de bornes ; l'accès lit ou écrit de la mémoire hors du tableau.",
      "Le résultat est un comportement indéfini : valeurs fausses, corruption, ou plantage."
    ],
    modelAnswer: "int T[10] réserve dix cases, et C les numérote de 0 à 9. T[10] est la onzième case, une après la fin, donc elle n'appartient pas au tableau. C ne vérifie pas les indices à l'exécution : écrire T[10] écrase la mémoire qui suit le tableau, et le lire renvoie une valeur sans rapport. Les deux sont des comportements indéfinis et peuvent corrompre les données ou faire planter le programme.",
    rubric: [
      "Indique que les indices vont de 0 à 9.",
      "Identifie T[10] comme une case après la fin.",
      "Mentionne l'absence de vérification des bornes à l'exécution.",
      "Nomme le comportement indéfini et une conséquence."
    ]
  }
});
