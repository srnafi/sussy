/* French text for section C2 — Conditions en C. */
window.FR_EXERCISES = window.FR_EXERCISES || {};
Object.assign(window.FR_EXERCISES, {
  "cc-01": {
    prompt: "Quel mot-clé C commence une structure conditionnelle simple ?",
    options: ["<code>if</code>", "<code>for</code>", "<code>switch</code>", "<code>while</code>"],
    why: ["Correct : <code>if</code> teste une condition et exécute le bloc une fois.", "<code>for</code> est une boucle.", "<code>switch</code> choisit parmi plusieurs cas, mais ce n'est pas le test simple.", "<code>while</code> répète tant qu'une condition est vraie."],
    hints: ["C'est le mot-clé de branchement le plus court.", "La forme est <code>if (condition) { … }</code>."],
    solution: ["La structure sélective simple commence par <code>if</code>.", "Son bloc s'exécute une fois quand la condition est non nulle."],
    explanation: "<code>if</code> est le conditionnel simple."
  },
  "cc-02": {
    prompt: "En C, un <code>else</code> est rattaché à…",
    options: ["le <code>if</code> non apparié le plus proche", "le premier <code>if</code> du programme", "<code>main</code>", "le <code>switch</code> le plus proche"],
    why: ["Correct : <code>else</code> appartient au <code>if</code> le plus proche qui n'en a pas encore.", "Ce n'est pas le premier <code>if</code> du fichier ; l'imbrication décide.", "<code>main</code> est une fonction, pas une branche.", "<code>switch</code> utilise <code>default</code>, pas <code>else</code>."],
    hints: ["Regarde les accolades et l'imbrication.", "La règle s'appelle la règle du else pendant."],
    solution: ["Le compilateur rattache <code>else</code> au <code>if</code> non apparié le plus proche.", "Les accolades rendent l'appariement voulu explicite et évitent les surprises."],
    explanation: "<code>else</code> s'apparie au <code>if</code> non apparié le plus proche."
  },
  "cc-03": {
    prompt: "Que se passe-t-il dans un <code>switch</code> quand un <code>break</code> manque après un cas ?",
    options: ["L'exécution continue dans les cas suivants", "Le programme ne compile pas", "Le switch sort immédiatement", "Le cas se répète indéfiniment"],
    why: ["Correct : c'est le fall-through ; le corps du cas suivant s'exécute aussi.", "Un <code>break</code> manquant est du C valide, pas une erreur de compilation.", "Sans <code>break</code>, rien ne fait sortir du switch.", "Le cas ne se répète pas ; l'exécution tombe simplement une fois dans la suite."],
    hints: ["Pense à ce que fait réellement <code>break</code>.", "Les cas situés sous le cas correspondant s'exécutent aussi."],
    solution: ["Un <code>case</code> n'est qu'une étiquette.", "<code>break</code> saute hors du switch ; sans lui, l'exécution tombe dans le cas suivant."],
    explanation: "Un <code>break</code> manquant provoque le fall-through."
  },
  "cc-04": {
    prompt: "Quel opérateur C teste si deux valeurs sont égales ?",
    accept: ["==", "double égal", "double égale", "deux signes égaux"],
    hints: ["Un seul <code>=</code> affecte.", "L'opérateur de comparaison utilise deux caractères."],
    solution: ["L'égalité est <code>==</code>.", "Un seul <code>=</code> est l'affectation, une opération différente."],
    explanation: "<code>==</code> compare ; <code>=</code> affecte."
  },
  "cc-05": {
    prompt: "Quelle valeur produit l'expression C <code>5 &gt; 3</code> ?",
    accept: ["1", "1 (vrai)", "vrai", "true"],
    hints: ["C n'a pas de type booléen séparé dans ce cours.", "Une comparaison vraie produit l'entier 1."],
    solution: ["Les comparaisons produisent un <code>int</code>.", "Comme 5 &gt; 3 est vrai, le résultat est <code>1</code>."],
    explanation: "Une comparaison vraie donne 1."
  },
  "cc-06": {
    prompt: "Écris un programme C complet qui lit un entier et affiche <code>pair</code> quand il est pair, <code>impair</code> sinon.",
    hints: ["Un nombre est pair quand son reste par 2 vaut 0.", "Utilise <code>if (n % 2 == 0)</code> avec une branche <code>else</code>."],
    solution: [
      "Inclus <code>&lt;stdio.h&gt;</code> et déclare <code>int n;</code>.",
      "Lis la valeur avec <code>scanf(\"%d\", &amp;n);</code>.",
      "Teste <code>n % 2 == 0</code> et affiche <code>pair</code> ou <code>impair</code>.",
      "Renvoie 0."
    ],
    modelAnswer: "#include <stdio.h>\n\nint main(void) {\n    int n;\n\n    printf(\"Integer: \");\n    scanf(\"%d\", &n);\n\n    if (n % 2 == 0) {\n        printf(\"pair\\n\");\n    } else {\n        printf(\"impair\\n\");\n    }\n\n    return 0;\n}",
    rubric: [
      "Inclut stdio.h et déclare un int.",
      "Lit avec scanf et l'adresse &amp;n.",
      "Teste n % 2 == 0.",
      "Affiche pair et impair depuis les deux branches."
    ]
  },
  "cc-07": {
    prompt: "Écris un programme qui lit deux entiers <code>a</code> et <code>b</code>, affiche <code>a / b</code> avec deux décimales quand <code>b ≠ 0</code>, et affiche <code>division by zero</code> sinon.",
    hints: ["Teste <code>b != 0</code> avant de diviser.", "Transtype un opérande en <code>float</code> pour que la division soit réelle."],
    solution: [
      "Lis <code>a</code> et <code>b</code> avec <code>scanf(\"%d %d\", &amp;a, &amp;b);</code>.",
      "Si <code>b != 0</code>, calcule <code>(float)a / b</code> et affiche avec <code>%.2f</code>.",
      "Sinon affiche le message de garde."
    ],
    modelAnswer: "#include <stdio.h>\n\nint main(void) {\n    int a, b;\n    float result;\n\n    printf(\"a and b: \");\n    scanf(\"%d %d\", &a, &b);\n\n    if (b != 0) {\n        result = (float)a / b;\n        printf(\"result = %.2f\\n\", result);\n    } else {\n        printf(\"division by zero\\n\");\n    }\n\n    return 0;\n}",
    rubric: [
      "Lit deux entiers.",
      "Protège avec b != 0.",
      "Transtype en float pour une division réelle.",
      "Affiche deux décimales dans la branche valide."
    ]
  },
  "cc-08": {
    prompt: "Écris un programme qui lit trois entiers et affiche le maximum.",
    hints: ["Commence par <code>max = a;</code>.", "Compare <code>b</code> et <code>c</code> à <code>max</code> un par un."],
    solution: [
      "Lis <code>a</code>, <code>b</code> et <code>c</code>.",
      "Mets <code>max = a</code>, puis remplace-le quand <code>b</code> ou <code>c</code> est plus grand.",
      "Affiche <code>max</code>."
    ],
    modelAnswer: "#include <stdio.h>\n\nint main(void) {\n    int a, b, c, max;\n\n    printf(\"Three integers: \");\n    scanf(\"%d %d %d\", &a, &b, &c);\n\n    max = a;\n    if (b > max) {\n        max = b;\n    }\n    if (c > max) {\n        max = c;\n    }\n\n    printf(\"max = %d\\n\", max);\n    return 0;\n}",
    rubric: [
      "Lit trois entiers.",
      "Initialise max avec l'un d'eux.",
      "Met max à jour avec deux comparaisons.",
      "Affiche le maximum final."
    ]
  },
  "cc-09": {
    prompt: "Écris un programme qui lit un réel et affiche sa valeur absolue sans utiliser <code>fabs</code>.",
    hints: ["Si la valeur est déjà positive ou nulle, garde-la.", "Sinon, nie-la."],
    solution: [
      "Lis un <code>float x</code>.",
      "Si <code>x &gt;= 0</code>, la valeur absolue est <code>x</code> ; sinon c'est <code>-x</code>.",
      "Affiche le résultat avec deux décimales."
    ],
    modelAnswer: "#include <stdio.h>\n\nint main(void) {\n    float x, absolute;\n\n    printf(\"Real number: \");\n    scanf(\"%f\", &x);\n\n    if (x >= 0) {\n        absolute = x;\n    } else {\n        absolute = -x;\n    }\n\n    printf(\"|x| = %.2f\\n\", absolute);\n    return 0;\n}",
    rubric: [
      "Déclare un float et le lit avec %f.",
      "Teste le signe avec x >= 0.",
      "Ne nie que dans la branche négative.",
      "Affiche le résultat."
    ]
  },
  "cc-10": {
    prompt: "Écris un programme qui lit un numéro de jour (1–7) et affiche son nom anglais avec un <code>switch</code>. Affiche <code>invalid day</code> pour toute autre valeur.",
    hints: ["Chaque <code>case</code> est une étiquette suivie de deux-points.", "N'oublie pas <code>break</code> après chaque nom.", "Utilise <code>default</code> pour les valeurs hors de 1–7."],
    solution: [
      "Lis un entier <code>day</code>.",
      "Fais un switch sur <code>day</code> avec les cas 1 à 7, chacun affichant un nom puis un break.",
      "Le cas <code>default</code> affiche <code>invalid day</code>."
    ],
    modelAnswer: "#include <stdio.h>\n\nint main(void) {\n    int day;\n\n    printf(\"Day number: \");\n    scanf(\"%d\", &day);\n\n    switch (day) {\n    case 1: printf(\"Monday\\n\");    break;\n    case 2: printf(\"Tuesday\\n\");   break;\n    case 3: printf(\"Wednesday\\n\"); break;\n    case 4: printf(\"Thursday\\n\");  break;\n    case 5: printf(\"Friday\\n\");    break;\n    case 6: printf(\"Saturday\\n\");  break;\n    case 7: printf(\"Sunday\\n\");    break;\n    default: printf(\"invalid day\\n\"); break;\n    }\n\n    return 0;\n}",
    rubric: [
      "Lit un entier.",
      "Utilise switch sur le numéro de jour.",
      "Chaque cas affiche un nom et fait un break.",
      "default traite les valeurs hors bornes."
    ]
  },
  "cc-11": {
    prompt: "Quelle condition est vraie exactement quand <code>x</code> est entre 10 et 20 inclus ?",
    options: ["<code>x &gt;= 10 &amp;&amp; x &lt;= 20</code>", "<code>x &gt;= 10 || x &lt;= 20</code>", "<code>10 &lt;= x &lt;= 20</code>", "<code>x &gt; 10 &amp;&amp; x &lt; 20</code>"],
    why: ["Correct : les deux bornes doivent tenir, donc on les joint par ET.", "OU est vrai pour presque tout nombre, y compris 5 et 50.", "C n'enchaîne pas les comparaisons comme les mathématiques ; <code>10 &lt;= x</code> produit 0 ou 1, puis on compare ce résultat à 20.", "Cela exclut les bornes 10 et 20."],
    hints: ["Les deux inégalités doivent être vraies en même temps.", "Utilise <code>&amp;&amp;</code>, pas un enchaînement mathématique."],
    solution: ["L'intervalle est l'intersection de deux conditions.", "<code>x &gt;= 10</code> et <code>x &lt;= 20</code> jointes par <code>&amp;&amp;</code>."],
    explanation: "Utilise <code>&amp;&amp;</code> pour un intervalle."
  },
  "cc-12": {
    prompt: "Pour <code>int x = 7; if (x % 2 == 0) { … } else { … }</code>, quelle branche s'exécute ?",
    accept: ["else", "la branche else", "branche else", "sinon"],
    hints: ["Calcule <code>7 % 2</code> d'abord.", "Le reste vaut 1, pas 0."],
    solution: ["<code>7 % 2</code> vaut 1, donc la condition est fausse.", "La branche <code>else</code> s'exécute."],
    explanation: "La condition est fausse, donc else s'exécute."
  },
  "cc-13": {
    prompt: "Explique la différence entre une échelle <code>if / else if / else</code> et trois <code>if</code> séparés.",
    hints: ["Pense au nombre de branches qui peuvent s'exécuter.", "Un <code>else if</code> n'est atteint que si les tests précédents ont échoué."],
    solution: [
      "Dans une échelle, au plus une branche s'exécute : la première condition vraie gagne.",
      "Des <code>if</code> séparés sont tous testés, donc plusieurs corps peuvent s'exécuter.",
      "Utilise une échelle pour des catégories exclusives (paliers de notes) ; utilise des <code>if</code> séparés pour des règles indépendantes."
    ],
    modelAnswer: "Dans une échelle if / else if / else, les conditions sont testées dans l'ordre et au plus une branche s'exécute : dès qu'une condition est vraie, les suivantes sont ignorées. Avec trois if séparés, chaque condition est évaluée, donc plusieurs corps peuvent s'exécuter. Utilise l'échelle pour des cas mutuellement exclusifs comme les paliers de notes ; utilise des if séparés quand les règles sont indépendantes, par exemple borner une valeur puis l'afficher.",
    rubric: [
      "Indique qu'une échelle exécute au plus une branche.",
      "Indique que des if séparés s'exécutent tous.",
      "Donne un cas d'usage pour chaque forme."
    ]
  },
  "cc-14": {
    prompt: "Écris un programme qui lit une note entre 0 et 100 et affiche <code>A</code> pour ≥ 90, <code>B</code> pour ≥ 80, <code>C</code> pour ≥ 70, <code>D</code> pour ≥ 60, et <code>F</code> sinon. Affiche <code>invalid score</code> quand la valeur est hors de 0–100.",
    hints: ["Vérifie la plage valide avant l'échelle de notes.", "Ordonne les tests du palier le plus haut au plus bas."],
    solution: [
      "Lis un entier <code>score</code>.",
      "Si <code>score &lt; 0 || score &gt; 100</code>, affiche <code>invalid score</code> et arrête.",
      "Sinon utilise <code>if / else if</code> de <code>&gt;= 90</code> jusqu'à <code>&gt;= 60</code>, avec un <code>else</code> final pour F."
    ],
    modelAnswer: "#include <stdio.h>\n\nint main(void) {\n    int score;\n\n    printf(\"Score: \");\n    scanf(\"%d\", &score);\n\n    if (score < 0 || score > 100) {\n        printf(\"invalid score\\n\");\n    } else if (score >= 90) {\n        printf(\"A\\n\");\n    } else if (score >= 80) {\n        printf(\"B\\n\");\n    } else if (score >= 70) {\n        printf(\"C\\n\");\n    } else if (score >= 60) {\n        printf(\"D\\n\");\n    } else {\n        printf(\"F\\n\");\n    }\n\n    return 0;\n}",
    rubric: [
      "Rejette d'abord les notes hors de 0–100.",
      "Utilise une échelle if / else if ordonnée.",
      "Les paliers sont >= 90, >= 80, >= 70, >= 60.",
      "Le else final affiche F."
    ]
  }
});
