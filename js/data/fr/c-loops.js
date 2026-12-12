/* French text for section C3 — Boucles en C. */
window.FR_EXERCISES = window.FR_EXERCISES || {};
Object.assign(window.FR_EXERCISES, {
  "cl-01": {
    prompt: "Quand le nombre d'itérations est connu avant le début de la boucle, quelle boucle C choisir naturellement ?",
    options: ["<code>for</code>", "<code>while</code>", "<code>do … while</code>", "<code>if</code>"],
    why: ["Correct : l'en-tête du <code>for</code> contient le compteur, la borne et le pas sur une seule ligne.", "<code>while</code> sert quand le nombre est inconnu.", "<code>do … while</code> sert quand le corps doit s'exécuter au moins une fois.", "<code>if</code> n'est pas une boucle."],
    hints: ["La boucle dont l'en-tête a trois parties.", "Initialise, teste, mets à jour."],
    solution: ["Utilise <code>for</code> quand le nombre est connu.", "L'en-tête garde la logique du compteur ensemble : <code>for (i = 1; i &lt;= n; i++)</code>."],
    explanation: "Nombre connu → <code>for</code>."
  },
  "cl-02": {
    prompt: "Quelle boucle C exécute toujours son corps au moins une fois ?",
    options: ["<code>for</code>", "<code>while</code>", "<code>do … while</code>", "<code>switch</code>"],
    why: ["Un <code>for</code> peut s'exécuter zéro fois si le test échoue tout de suite.", "Un <code>while</code> teste avant le corps et peut s'exécuter zéro fois.", "Correct : <code>do … while</code> teste après le corps.", "<code>switch</code> est une structure de sélection, pas une boucle."],
    hints: ["Le test est en bas.", "Lire puis valider est l'usage classique."],
    solution: ["<code>do { … } while (condition);</code> exécute le corps d'abord.", "Il teste la condition ensuite, donc le corps s'exécute au moins une fois."],
    explanation: "<code>do … while</code> teste après le corps."
  },
  "cl-03": {
    prompt: "Combien de fois la boucle <code>for (i = 1; i &lt;= 5; i++)</code> exécute-t-elle son corps ?",
    accept: ["5", "cinq"],
    hints: ["Liste les valeurs de i : 1, 2, 3, 4, 5.", "Le test est inclusif."],
    solution: ["i prend les valeurs 1, 2, 3, 4, 5.", "Cela fait 5 itérations."],
    explanation: "De 1 à 5 inclus = 5 itérations."
  },
  "cl-04": {
    prompt: "Après <code>for (i = 0; i &lt; 4; i++) { … }</code>, quelle est la valeur finale de <code>i</code> ?",
    accept: ["4"],
    hints: ["Le corps s'exécute pour i = 0, 1, 2, 3.", "La mise à jour s'exécute une fois de plus avant le test final."],
    solution: ["La dernière exécution du corps utilise i = 3.", "Puis i++ met i à 4, et le test 4 &lt; 4 échoue.", "La valeur finale est 4."],
    explanation: "Le compteur finit un cran après la dernière valeur du corps."
  },
  "cl-05": {
    prompt: "Écris un programme qui lit <code>n</code> et calcule <code>1 + 2 + … + n</code> avec une boucle <code>for</code>.",
    hints: ["Initialise l'accumulateur à 0.", "Ajoute <code>i</code> à chaque itération."],
    solution: [
      "Lis <code>n</code>.",
      "Mets <code>sum = 0</code> et fais varier <code>i</code> de 1 à <code>n</code>.",
      "Affiche l'accumulateur après la boucle."
    ],
    modelAnswer: "#include <stdio.h>\n\nint main(void) {\n    int n, i, sum = 0;\n\n    printf(\"n: \");\n    scanf(\"%d\", &n);\n\n    for (i = 1; i <= n; i++) {\n        sum += i;\n    }\n\n    printf(\"sum = %d\\n\", sum);\n    return 0;\n}",
    rubric: [
      "Lit n.",
      "Initialise sum à 0.",
      "Fait varier i de 1 à n inclus.",
      "Affiche la somme finale."
    ]
  },
  "cl-06": {
    prompt: "Écris un programme qui lit d'abord combien de nombres seront saisis, puis lit ces nombres et affiche leur somme.",
    hints: ["La première lecture est le compte, pas une valeur à additionner.", "Lis une valeur dans la boucle et ajoute-la à l'accumulateur."],
    solution: [
      "Lis le compte <code>n</code>.",
      "Répète <code>n</code> fois : lis une valeur et ajoute-la à <code>sum</code>.",
      "Affiche <code>sum</code>."
    ],
    modelAnswer: "#include <stdio.h>\n\nint main(void) {\n    int n, i, value, sum = 0;\n\n    printf(\"How many numbers? \");\n    scanf(\"%d\", &n);\n\n    for (i = 1; i <= n; i++) {\n        printf(\"Number %d: \", i);\n        scanf(\"%d\", &value);\n        sum += value;\n    }\n\n    printf(\"sum = %d\\n\", sum);\n    return 0;\n}",
    rubric: [
      "Lit le compte d'abord.",
      "Boucle exactement n fois.",
      "Lit une nouvelle valeur dans la boucle.",
      "L'ajoute à l'accumulateur et affiche le total."
    ]
  },
  "cl-07": {
    prompt: "Écris un programme qui affiche la table de multiplication 10 × 10 avec deux boucles <code>for</code> imbriquées.",
    hints: ["La boucle externe contrôle la ligne.", "La boucle interne affiche une ligne, puis la boucle externe passe à la ligne."],
    solution: [
      "Fais varier <code>i</code> de 1 à 10 (lignes).",
      "À l'intérieur, fais varier <code>j</code> de 1 à 10 et affiche <code>i * j</code>.",
      "Affiche un retour à la ligne après chaque ligne."
    ],
    modelAnswer: "#include <stdio.h>\n\nint main(void) {\n    int i, j;\n\n    for (i = 1; i <= 10; i++) {\n        for (j = 1; j <= 10; j++) {\n            printf(\"%4d\", i * j);\n        }\n        printf(\"\\n\");\n    }\n\n    return 0;\n}",
    rubric: [
      "Utilise deux boucles imbriquées.",
      "La boucle externe tourne 10 fois.",
      "La boucle interne tourne 10 fois par ligne.",
      "Affiche un retour à la ligne après chaque ligne."
    ]
  },
  "cl-08": {
    prompt: "Écris un programme qui lit un entier <code>n ≥ 0</code> et affiche <code>n!</code> avec une boucle.",
    hints: ["Un accumulateur de produit part de 1, pas de 0.", "Multiplie par <code>i</code> pour <code>i = 2 … n</code>."],
    solution: [
      "Lis <code>n</code>.",
      "Mets <code>fact = 1</code>.",
      "Pour <code>i = 2</code> à <code>n</code>, multiplie <code>fact</code> par <code>i</code>.",
      "Affiche le résultat ; 0! vaut 1 car la boucle ne s'exécute pas."
    ],
    modelAnswer: "#include <stdio.h>\n\nint main(void) {\n    int n, i;\n    int fact = 1;\n\n    printf(\"n: \");\n    scanf(\"%d\", &n);\n\n    for (i = 2; i <= n; i++) {\n        fact *= i;\n    }\n\n    printf(\"%d! = %d\\n\", n, fact);\n    return 0;\n}",
    rubric: [
      "Initialise le produit à 1.",
      "Commence la boucle à 2.",
      "Multiplie à chaque itération.",
      "0! reste correctement égal à 1."
    ]
  },
  "cl-09": {
    prompt: "Écris un programme qui lit un entier de départ et affiche les dix entiers suivants.",
    hints: ["Pour un départ <code>n</code>, les dix valeurs vont de <code>n + 1</code> à <code>n + 10</code>.", "Une boucle avec <code>i = 1 … 10</code> suffit."],
    solution: [
      "Lis <code>n</code>.",
      "Fais varier <code>i</code> de 1 à 10 et affiche <code>n + i</code>.",
      "Sépare les valeurs par des espaces et termine par un retour à la ligne."
    ],
    modelAnswer: "#include <stdio.h>\n\nint main(void) {\n    int n, i;\n\n    printf(\"Start: \");\n    scanf(\"%d\", &n);\n\n    for (i = 1; i <= 10; i++) {\n        printf(\"%d \", n + i);\n    }\n    printf(\"\\n\");\n\n    return 0;\n}",
    rubric: [
      "Lit la valeur de départ.",
      "Boucle exactement dix fois.",
      "Affiche n + i, pas i.",
      "Termine proprement la ligne."
    ]
  },
  "cl-10": {
    prompt: "Écris un programme qui lit le nombre de notes, puis lit chaque note et redemande tant qu'elle n'est pas entre 0 et 20. Affiche la moyenne.",
    hints: ["Utilise un <code>do … while</code> pour chaque note.", "La condition de répétition est <code>grade &lt; 0 || grade &gt; 20</code>."],
    solution: [
      "Lis le nombre de notes et rejette un compte non positif.",
      "Pour chaque note, utilise <code>do { lire } while (grade &lt; 0 || grade &gt; 20);</code>.",
      "Ajoute la note valide à la somme.",
      "Divise la somme par le compte et affiche la moyenne."
    ],
    modelAnswer: "#include <stdio.h>\n\nint main(void) {\n    int n, i;\n    float grade, sum = 0.0f, average;\n\n    printf(\"Number of grades: \");\n    scanf(\"%d\", &n);\n\n    if (n <= 0) {\n        printf(\"invalid count\\n\");\n        return 0;\n    }\n\n    for (i = 1; i <= n; i++) {\n        do {\n            printf(\"Grade %d (0-20): \", i);\n            scanf(\"%f\", &grade);\n        } while (grade < 0 || grade > 20);\n\n        sum += grade;\n    }\n\n    average = sum / n;\n    printf(\"average = %.2f\\n\", average);\n    return 0;\n}",
    rubric: [
      "Utilise do … while pour relire une note invalide.",
      "La condition de répétition couvre les deux bornes.",
      "N'ajoute que les notes valides à la somme.",
      "Divise par le compte et affiche la moyenne."
    ]
  },
  "cl-11": {
    prompt: "Écris un programme qui lit un entier non négatif et affiche ses chiffres dans l'ordre inverse.",
    hints: ["<code>n % 10</code> est le dernier chiffre.", "Construis le résultat avec <code>reversed = reversed * 10 + digit</code>, puis retire le chiffre avec <code>n / 10</code>."],
    solution: [
      "Lis <code>n</code>.",
      "Tant que <code>n &gt; 0</code>, prends <code>n % 10</code>, ajoute-le à <code>reversed</code>, et divise <code>n</code> par 10.",
      "Affiche <code>reversed</code>."
    ],
    modelAnswer: "#include <stdio.h>\n\nint main(void) {\n    int n, reversed = 0;\n\n    printf(\"Non-negative integer: \");\n    scanf(\"%d\", &n);\n\n    while (n > 0) {\n        reversed = reversed * 10 + n % 10;\n        n /= 10;\n    }\n\n    printf(\"reversed = %d\\n\", reversed);\n    return 0;\n}",
    rubric: [
      "Extrait le dernier chiffre avec % 10.",
      "L'ajoute au nombre inversé.",
      "Retire le chiffre avec / 10.",
      "Boucle jusqu'à ce que n vaille 0."
    ]
  },
  "cl-12": {
    prompt: "Écris un programme qui lit un entier et affiche combien de chiffres il contient. Traite 0 comme un seul chiffre et ignore le signe.",
    hints: ["Travaille avec la valeur absolue.", "Retire un chiffre par itération et compte."],
    solution: [
      "Si <code>n</code> est négatif, nie-le.",
      "Si <code>n == 0</code>, la réponse est 1.",
      "Sinon compte les itérations de <code>n /= 10</code> jusqu'à ce que <code>n</code> devienne 0."
    ],
    modelAnswer: "#include <stdio.h>\n\nint main(void) {\n    int n, count = 0;\n\n    printf(\"Integer: \");\n    scanf(\"%d\", &n);\n\n    if (n < 0) {\n        n = -n;\n    }\n\n    if (n == 0) {\n        count = 1;\n    }\n\n    while (n > 0) {\n        count++;\n        n /= 10;\n    }\n\n    printf(\"digits = %d\\n\", count);\n    return 0;\n}",
    rubric: [
      "Gère le signe.",
      "Traite zéro comme un chiffre.",
      "Compte un chiffre par division par 10.",
      "Affiche le compte."
    ]
  },
  "cl-13": {
    prompt: "Écris un programme qui lit un entier et affiche s'il est premier.",
    hints: ["Un nombre premier n'a aucun diviseur de 2 à sa racine carrée.", "Arrête dès qu'un diviseur est trouvé."],
    solution: [
      "Lis <code>n</code> ; les valeurs inférieures à 2 ne sont pas premières.",
      "Boucle <code>i = 2</code> tant que <code>i * i &lt;= n</code>.",
      "Si <code>n % i == 0</code>, mets un drapeau à faux et sors.",
      "Affiche le verdict."
    ],
    modelAnswer: "#include <stdio.h>\n\nint main(void) {\n    int n, i, is_prime = 1;\n\n    printf(\"Integer: \");\n    scanf(\"%d\", &n);\n\n    if (n < 2) {\n        is_prime = 0;\n    }\n\n    for (i = 2; i * i <= n; i++) {\n        if (n % i == 0) {\n            is_prime = 0;\n            break;\n        }\n    }\n\n    if (is_prime) {\n        printf(\"%d is prime\\n\", n);\n    } else {\n        printf(\"%d is not prime\\n\", n);\n    }\n\n    return 0;\n}",
    rubric: [
      "Rejette n < 2.",
      "Teste les diviseurs de 2 jusqu'à la racine carrée.",
      "Sort au premier diviseur trouvé.",
      "Affiche le bon verdict."
    ]
  },
  "cl-14": {
    prompt: "Écris un programme qui lit <code>n</code> et affiche un triangle d'étoiles aligné à gauche : une étoile sur la première ligne, deux sur la deuxième, jusqu'à <code>n</code>.",
    hints: ["La boucle externe contrôle le numéro de ligne.", "Sur la ligne <code>i</code>, affiche exactement <code>i</code> étoiles."],
    solution: [
      "Lis <code>n</code>.",
      "Pour chaque ligne <code>i = 1 … n</code>, affiche <code>i</code> étoiles.",
      "Affiche un retour à la ligne après chaque ligne."
    ],
    modelAnswer: "#include <stdio.h>\n\nint main(void) {\n    int n, i, j;\n\n    printf(\"Lines: \");\n    scanf(\"%d\", &n);\n\n    for (i = 1; i <= n; i++) {\n        for (j = 1; j <= i; j++) {\n            printf(\"*\");\n        }\n        printf(\"\\n\");\n    }\n\n    return 0;\n}",
    rubric: [
      "La boucle externe tourne n fois.",
      "La boucle interne tourne i fois sur la ligne i.",
      "Retour à la ligne après chaque ligne.",
      "Produit la forme du triangle."
    ]
  },
  "cl-15": {
    prompt: "Quel en-tête de boucle n'atteint jamais sa borne, donc ne se termine pas ?",
    options: ["<code>for (i = 1; i &lt;= n; i--)</code>", "<code>for (i = 1; i &lt;= n; i++)</code>", "<code>for (i = n; i &gt;= 1; i--)</code>", "<code>for (i = 0; i &lt; n; i++)</code>"],
    why: ["Correct : i s'éloigne de la borne, donc i &lt;= n reste vrai.", "C'est la boucle croissante normale.", "Celle-ci descend jusqu'à 1 et se termine.", "Celle-ci va de 0 à n − 1 et se termine."],
    hints: ["Vérifie le sens de la mise à jour.", "Le compteur doit avancer vers la condition d'arrêt."],
    solution: ["Le test est <code>i &lt;= n</code>, qui attend que i grandisse.", "<code>i--</code> rend i plus petit, donc la condition ne devient jamais fausse."],
    explanation: "Mauvais sens de mise à jour = boucle infinie."
  },
  "cl-16": {
    prompt: "Explique quand utiliser <code>while</code> et quand utiliser <code>do … while</code>. Donne un exemple où la différence compte.",
    hints: ["Où se place le test dans chaque boucle ?", "Pense à la lecture d'une valeur à valider."],
    solution: [
      "<code>while</code> teste avant le corps, donc le corps peut s'exécuter zéro fois.",
      "<code>do … while</code> teste après le corps, donc il s'exécute au moins une fois.",
      "Lire et valider une entrée est le cas classique : la première lecture doit avoir lieu avant que la condition puisse être testée."
    ],
    modelAnswer: "Utilise while quand la boucle peut légitimement s'exécuter zéro fois et que la condition peut être testée avant tout travail. Utilise do … while quand le corps doit s'exécuter au moins une fois, typiquement parce que la condition dépend d'une valeur produite dans le corps. Lire une note et redemander tant qu'elle est hors de 0–20 est l'exemple classique : la première lecture doit avoir lieu avant le test de validation, donc do … while convient naturellement.",
    rubric: [
      "Indique que while teste avant le corps.",
      "Indique que do … while teste après le corps.",
      "Explique la conséquence du « au moins une fois ».",
      "Donne un exemple de lecture/validation."
    ]
  }
});
