/* French text for section II — Algorithmes séquentiels. */
window.FR_EXERCISES = window.FR_EXERCISES || {};
Object.assign(window.FR_EXERCISES, {
  "s-01": {
    prompt: "Quelle est la forme de tout algorithme séquentiel ?",
    options: ["Tester → répéter → écrire", "Lire → calculer → écrire", "Écrire → lire → tester", "Calculer → brancher → lire"],
    why: ["La répétition appartient aux boucles.", "Correct : entrée, calcul en ligne droite, sortie.", "Le programme lit avant de pouvoir calculer.", "Le branchement appartient aux structures sélectives."],
    hints: ["Il n'y a ni branchement ni boucle.", "L'ordre est entrée, traitement, sortie."],
    solution: ["Un algorithme séquentiel lit ses données, calcule une fois dans l'ordre, puis écrit le résultat.", "Aucune instruction ne se répète et aucune condition ne choisit de chemin."],
    explanation: "Lire → calculer → écrire, une fois, dans l'ordre."
  },
  "s-02": {
    prompt: "A = 7, B = 5. Que stocke <code>S ← A + B</code> dans S ?",
    accept: ["12"],
    hints: ["Additionne les deux valeurs.", "7 + 5."],
    solution: ["S = 7 + 5 = 12.", "L'algorithme écrirait ensuite S."]
  },
  "s-03": {
    prompt: "Écris l'algorithme en pseudo-code qui lit deux entiers et affiche leur somme.",
    hints: ["Utilise le squelette en trois parties : en-tête, déclarations, corps.", "Lis les deux valeurs avant de calculer."],
    solution: ["Déclare A, B et S comme entiers.", "Lis A et B.", "Calcule S ← A + B.", "Écris S."],
    modelAnswer: "Algorithme Somme\nVariables A, B, S : entiers\nDébut\n    Écrire(\"Entrez deux entiers\")\n    Lire(A, B)\n    S ← A + B\n    Écrire(\"Somme = \", S)\nFin",
    rubric: ["Déclare A, B et S avec un type.", "Lit les deux entrées avant de calculer.", "Calcule A + B une seule fois.", "Écrit le résultat."]
  },
  "s-04": {
    prompt: "Quelle instruction calcule le produit de A et B ?",
    options: ["P ← A + B", "P ← A × B", "P ← A DIV B", "P ← A mod B"],
    why: ["C'est la somme.", "Correct : la multiplication.", "C'est la division entière.", "C'est le reste."],
    hints: ["Produit signifie multiplication.", "L'opérateur est × (ou *)."],
    solution: ["Produit : <code>P ← A × B</code>.", "Les autres options calculent la somme, le quotient et le reste."],
    explanation: "Le produit utilise la multiplication."
  },
  "s-05": {
    prompt: "A = 6, B = 7. Que vaut <code>P ← A × B</code> ?",
    accept: ["42"],
    hints: ["Multiplie les deux valeurs.", "6 × 7."],
    solution: ["P = 6 × 7 = 42.", "L'algorithme écrirait ensuite P."]
  },
  "s-06": {
    prompt: "Écris une fonction Python <code>product(a, b)</code> qui renvoie le produit de deux nombres, et affiche <code>product(6, 7)</code>.",
    hints: ["La fonction a besoin de deux paramètres.", "Renvoie la multiplication ; n'affiche rien dans la fonction."],
    solution: ["Définis <code>def product(a, b):</code>.", "Renvoie <code>a * b</code>.", "Appelle-la avec 6 et 7 ; la sortie est 42."],
    modelAnswer: "def product(a, b):\n    return a * b\n\nprint(product(6, 7))  # 42",
    rubric: ["La fonction prend deux paramètres.", "Renvoie a * b.", "Affiche l'appel avec 6 et 7.", "La sortie attendue est 42."]
  },
  "s-07": {
    prompt: "Quel est le carré de 9 ?",
    accept: ["81"],
    hints: ["Carré signifie multiplier par soi-même.", "9 × 9."],
    solution: ["9² = 9 × 9 = 81.", "Un carré est toujours positif ou nul."]
  },
  "s-08": {
    prompt: "Quelle expression calcule le carré de A ?",
    options: ["A × 2", "A × A", "A + A", "2 DIV A"],
    why: ["Cela double A, cela ne le met pas au carré.", "Correct : A multiplié par lui-même.", "Cela double A.", "C'est la division entière."],
    hints: ["Carré signifie A à la puissance 2.", "Multiplie A par A."],
    solution: ["<code>A × A</code> (ou <code>Pow(A, 2)</code>) calcule le carré.", "<code>A × 2</code> ne fait que le doubler."],
    explanation: "Carré = A × A."
  },
  "s-09": {
    prompt: "Écris une fonction Python <code>square(n)</code> qui renvoie n². Affiche <code>square(9)</code>.",
    hints: ["Renvoie n * n ou n ** 2.", "La sortie attendue est 81."],
    solution: ["Définis <code>def square(n):</code>.", "Renvoie <code>n * n</code>.", "Affiche <code>square(9)</code> ; la sortie est 81."],
    modelAnswer: "def square(n):\n    return n * n\n\nprint(square(9))  # 81",
    rubric: ["La fonction prend un paramètre.", "Renvoie n au carré.", "Affiche square(9).", "La sortie attendue est 81."]
  },
  "s-10": {
    prompt: "Masse = 10 kg, <code>g = 9,81</code>. Quel est le poids <code>P = m × g</code> ?",
    accept: ["98.1", "98,1"],
    hints: ["Multiplie la masse par g.", "10 × 9,81."],
    solution: ["P = 10 × 9,81 = 98,1.", "L'unité est le newton en physique ; l'algorithme ne transporte que le nombre."]
  },
  "s-11": {
    prompt: "Pourquoi <code>g</code> est-il déclaré comme constante plutôt que comme variable ?",
    options: ["Parce que c'est un entier", "Parce qu'il appartient au lieu et ne doit pas changer pendant l'exécution", "Parce que les constantes sont plus rapides", "Parce que les variables ne peuvent pas contenir de décimales"],
    why: ["g est un réel, pas un entier.", "Correct : la constante documente que la gravité est fixe pour cette exécution.", "La performance n'est pas le sujet.", "Les variables peuvent contenir des décimales."],
    hints: ["Pense à ce qui arriverait si une instruction ultérieure écrasait g.", "La valeur décrit l'environnement, pas une mesure."],
    solution: ["Une constante protège une valeur qui doit rester fixe : <code>g = 9,81</code> pour la Terre.", "Une variable permettrait une réaffectation accidentelle et changerait silencieusement tous les poids suivants."],
    explanation: "Les constantes encodent des invariants."
  },
  "s-12": {
    prompt: "Explique pourquoi cette séquence affiche 40 et non 39,24 :<br><code>G ← 10 ; m ← 4 ; p ← m × G ; G ← 9,81 ; Écrire(p)</code>",
    hints: ["Quand p est-il calculé ?", "Changer G ensuite ne recalcule pas p."],
    solution: ["p est calculé quand G vaut 10, donc p = 4 × 10 = 40.", "L'affectation ultérieure change seulement G ; p garde déjà sa valeur.", "Pour obtenir 39,24, il faut recalculer p après avoir changé G."],
    modelAnswer: "p est calculé à la troisième ligne, quand G vaut encore 10 : p = 4 × 10 = 40. La quatrième ligne change G, mais elle ne recalcule pas p rétroactivement. L'affectation stocke une valeur au moment où elle s'exécute ; ce n'est pas une formule vivante.",
    rubric: ["Identifie que p est calculé avant que G change.", "Indique p = 40.", "Explique que l'affectation est une photo, pas une formule vivante."]
  },
  "s-13": {
    prompt: "Trois résistances sont en parallèle. Quelle formule donne la résistance équivalente ?",
    options: ["R1 + R2 + R3", "(R1 + R2 + R3) / 3", "1 / (1/R1 + 1/R2 + 1/R3)", "R1 × R2 × R3"],
    why: ["C'est la formule en série.", "C'est la moyenne, pas l'équivalent en parallèle.", "Correct : l'inverse de la somme des inverses.", "C'est un produit, pas une formule de résistance."],
    hints: ["En parallèle, les résistances s'additionnent par leurs inverses.", "Calcule 1/R pour chacune, additionne, puis inverse."],
    solution: ["En parallèle : <code>1/Req = 1/R1 + 1/R2 + 1/R3</code>.", "Donc <code>Req = 1 / (1/R1 + 1/R2 + 1/R3)</code>."],
    explanation: "Les inverses s'additionnent en parallèle."
  },
  "s-14": {
    prompt: "R1 = 2 Ω, R2 = 3 Ω, R3 = 6 Ω en parallèle. Quelle est la résistance équivalente ?",
    accept: ["1"],
    hints: ["Calcule 1/2 + 1/3 + 1/6.", "La somme des inverses vaut 1 ; inverse-la."],
    solution: ["1/2 + 1/3 + 1/6 = 3/6 + 2/6 + 1/6 = 6/6 = 1.", "Req = 1 / 1 = 1 Ω."]
  },
  "s-15": {
    prompt: "Écris l'algorithme en pseudo-code pour la résistance équivalente de trois résistances en parallèle. Explique aussi le cas de la résistance nulle.",
    hints: ["Lis d'abord les trois résistances.", "Si une R vaut 0, l'inverse n'est pas défini — c'est un court-circuit."],
    solution: ["Lis R1, R2, R3.", "Si l'une vaut 0, signale un court-circuit (division par zéro) et arrête.", "Sinon calcule <code>Req ← 1 / (1/R1 + 1/R2 + 1/R3)</code> et écris-le."],
    modelAnswer: "Algorithme ResistanceEquivalente\nVariables R1, R2, R3, Req : réels\nDébut\n    Écrire(\"Entrez R1, R2, R3\")\n    Lire(R1, R2, R3)\n    Si R1 = 0 OU R2 = 0 OU R3 = 0 Alors\n        Écrire(\"Court-circuit : division par zéro\")\n    Sinon\n        Req ← 1 / (1/R1 + 1/R2 + 1/R3)\n        Écrire(\"Req = \", Req)\n    Fin Si\nFin",
    rubric: ["Lit les trois résistances.", "Utilise la formule des inverses.", "Traite explicitement R = 0.", "Écrit le résultat."]
  },
  "s-16": {
    prompt: "HT = 200, taux de TVA = 20 %. Quel est le montant de la taxe <code>TVA = HT × 0,20</code> ?",
    accept: ["40"],
    hints: ["20 % de 200.", "200 × 0,20."],
    solution: ["TVA = 200 × 0,20 = 40.", "TTC = HT + TVA = 240."]
  },
  "s-17": {
    prompt: "HT = 200, TVA = 40. Quel est le total TTC ?",
    accept: ["240"],
    hints: ["TTC = HT + TVA.", "200 + 40."],
    solution: ["TTC = 200 + 40 = 240.", "Le TTC est le montant hors taxe plus la taxe."]
  },
  "s-18": {
    prompt: "Qu'affiche cette séquence ?<br><code>HT ← 0 ; TVA ← HT × 0,2 ; HT ← 500 ; Écrire(HT, TVA, HT + TVA)</code>",
    options: ["500, 100, 600", "500, 0, 500", "0, 0, 0", "500, 100, 500"],
    why: ["Cela suppose que TVA est recalculée après le changement de HT — ce n'est pas le cas.", "Correct : TVA a été calculée quand HT valait 0, elle reste donc 0.", "HT est réaffecté à 500 avant l'écriture.", "HT + TVA vaut 500 + 0 = 500, pas 500 + 100."],
    hints: ["Suis le moment où TVA est calculée.", "TVA est une valeur stockée, pas une formule qui se met à jour."],
    solution: ["HT = 0.", "TVA = 0 × 0,2 = 0.", "HT devient 500, mais TVA vaut toujours 0.", "Écrire affiche 500, 0, 500."],
    explanation: "L'ordre compte : TVA a été calculée à partir de l'ancien HT."
  },
  "s-19": {
    prompt: "Convertis 90 061 secondes en jours, heures, minutes et secondes. Donne les quatre valeurs dans l'ordre.",
    accept: ["1 jour, 1 heure, 1 minute, 1 seconde", "1 jour 1 heure 1 minute 1 seconde", "1,1,1,1", "1 1 1 1", "1j 1h 1min 1s"],
    hints: ["1 jour = 86 400 s ; 1 heure = 3 600 s ; 1 minute = 60 s.", "Soustrais chaque unité avant de passer à la suivante."],
    solution: ["Jours : 90 061 DIV 86 400 = 1 ; reste 3 661.", "Heures : 3 661 DIV 3 600 = 1 ; reste 61.", "Minutes : 61 DIV 60 = 1 ; reste 1.", "Secondes : 1. Résultat : 1 jour, 1 heure, 1 minute, 1 seconde."]
  },
  "s-20": {
    prompt: "Convertis 3 661 secondes en heures, minutes et secondes (ignore les jours). Donne les trois valeurs dans l'ordre.",
    accept: ["1,1,1", "1 heure 1 minute 1 seconde", "1h 1min 1s", "1h 1m 1s", "0,1,1,1"],
    hints: ["3 661 DIV 3 600 = 1 heure.", "Le reste est 61 secondes = 1 minute 1 seconde."],
    solution: ["Heures : 3 661 DIV 3 600 = 1 ; reste 61.", "Minutes : 61 DIV 60 = 1 ; reste 1.", "Secondes : 1. Résultat : 1 heure, 1 minute, 1 seconde."]
  },
  "s-21": {
    prompt: "Pour <code>tmp = 3 661</code>, pourquoi <code>m ← tmp DIV 60</code> est-il faux pour le champ des minutes ?",
    options: ["Il donne 61, ce qui inclut les heures", "Il donne 1, ce qui est correct", "Il y a débordement", "DIV arrondit au supérieur"],
    why: ["Correct : 3 661 DIV 60 = 61 minutes, heure entière comprise.", "1 serait correct, mais cette expression ne donne pas 1.", "Il n'y a pas de débordement à cette taille.", "DIV tronque ; il n'arrondit pas au supérieur."],
    hints: ["Calcule 3 661 DIV 60.", "Le résultat compte aussi les minutes contenues dans l'heure."],
    solution: ["3 661 DIV 60 = 61. C'est le nombre total de minutes entières, pas le champ des minutes.", "Retire d'abord les heures : <code>(tmp mod 3600) DIV 60 = 61 DIV 60 = 1</code>."],
    explanation: "Retire les grandes unités avant d'extraire le champ."
  },
  "s-22": {
    prompt: "Quelle est la distance entre (0, 0) et (3, 4) ?",
    accept: ["5"],
    hints: ["Utilise Pythagore : √(dx² + dy²).", "dx = 3, dy = 4."],
    solution: ["dx = 3, dy = 4.", "√(9 + 16) = √25 = 5."]
  },
  "s-23": {
    prompt: "Quelle est la distance entre (0, 0) et (6, 8) ?",
    accept: ["10"],
    hints: ["dx = 6, dy = 8.", "√(36 + 64)."],
    solution: ["√(36 + 64) = √100 = 10.", "La distance est de 10 unités."]
  },
  "s-24": {
    prompt: "Quelle formule calcule la distance entre (x1, y1) et (x2, y2) ?",
    options: ["|x2 − x1| + |y2 − y1|", "√((x2 − x1)² + (y2 − y1)²)", "(x2 − x1)² + (y2 − y1)²", "√((x2 + x1)² + (y2 + y1)²)"],
    why: ["C'est la distance de Manhattan.", "Correct : la distance euclidienne.", "C'est la distance au carré, sans la racine.", "Les différences sont additionnées, pas soustraites."],
    hints: ["Pythagore utilise les différences de coordonnées.", "Prends la racine après avoir additionné les carrés."],
    solution: ["Calcule <code>dx = x2 − x1</code> et <code>dy = y2 − y1</code>.", "Distance = <code>√(dx² + dy²)</code>."],
    explanation: "Distance euclidienne = √(dx² + dy²)."
  },
  "s-25": {
    prompt: "Quelles sont les valeurs finales de A et B ?<br><code>A ← 3 ; B ← 4 ; A ← B ; B ← A</code>",
    accept: ["A=4, B=4", "4,4", "A = 4 B = 4"],
    hints: ["Après <code>A ← B</code>, A vaut 4.", "La dernière ligne copie le nouveau A, pas l'ancien B."],
    solution: ["A = 3, B = 4.", "<code>A ← B</code> met A à 4.", "<code>B ← A</code> met B à 4. Les deux finissent à 4 ; le 3 d'origine est perdu."]
  },
  "s-26": {
    prompt: "Écris une fonction Python <code>invoice(qty, price, rate=0.20)</code> qui renvoie <code>(HT, TVA, TTC)</code>. Appelle-la avec 3 articles à 200 et le taux par défaut.",
    hints: ["HT = qty × price.", "TVA = HT × rate ; TTC = HT + TVA.", "Renvoie un tuple de trois valeurs."],
    solution: ["Calcule <code>ht = qty * price</code>.", "Calcule <code>vat = ht * rate</code>.", "Renvoie <code>(ht, vat, ht + vat)</code>.", "Pour 3 × 200 : (600.0, 120.0, 720.0)."],
    modelAnswer: "def invoice(qty, price, rate=0.20):\n    ht = qty * price\n    vat = ht * rate\n    return ht, vat, ht + vat\n\nprint(invoice(3, 200.0))  # (600.0, 120.0, 720.0)",
    rubric: ["Calcule HT avant la TVA.", "Utilise le paramètre rate.", "Renvoie HT, TVA et TTC.", "Le taux par défaut est 0,20."]
  },
  "s-27": {
    prompt: "Écris une fonction Python <code>convert(total)</code> qui renvoie (jours, heures, minutes, secondes) pour un nombre de secondes. Teste <code>convert(90061)</code>.",
    hints: ["Utilise <code>divmod(total, 86400)</code> pour les jours.", "Répète avec 3600, puis 60."],
    solution: ["<code>days, rem = divmod(total, 86400)</code>.", "<code>hours, rem = divmod(rem, 3600)</code>.", "<code>minutes, seconds = divmod(rem, 60)</code>.", "Renvoie les quatre valeurs ; pour 90 061 le résultat est (1, 1, 1, 1)."],
    modelAnswer: "def convert(total):\n    days, rem = divmod(total, 86400)\n    hours, rem = divmod(rem, 3600)\n    minutes, seconds = divmod(rem, 60)\n    return days, hours, minutes, seconds\n\nprint(convert(90061))  # (1, 1, 1, 1)",
    rubric: ["Utilise 86 400 pour les jours.", "Utilise le reste avant d'extraire les heures.", "Utilise 60 pour les minutes et les secondes.", "Renvoie quatre valeurs dans l'ordre."]
  },
  "s-28": {
    prompt: "Explique pourquoi « lire → calculer → écrire » reste une bonne liste de vérification même pour un algorithme d'une ligne.",
    hints: ["Pense à ce qui se passe si tu écris avant de calculer.", "Pense à la lecture d'une variable jamais initialisée."],
    solution: ["La liste force à vérifier trois choses distinctes : que chaque entrée est lue, que chaque résultat est calculé à partir de valeurs qui existent, et que la valeur écrite est bien celle calculée.", "La plupart des erreurs de débutant sont une lecture manquante, un calcul dans le mauvais ordre, ou l'écriture de la mauvaise variable."],
    modelAnswer: "Les trois étapes isolent les trois endroits où un algorithme séquentiel peut échouer : une entrée manquante ou invalide, un calcul fait avant que ses opérandes existent (ou dans le mauvais ordre), et l'écriture de la mauvaise variable ou d'une valeur périmée. Vérifier chaque étape séparément attrape les erreurs qu'un simple coup d'œil au code laisse passer.",
    rubric: ["Mentionne la validité de l'entrée.", "Mentionne l'ordre et la dépendance des calculs.", "Mentionne l'écriture de la valeur correcte et à jour.", "Relie la liste aux bugs courants."]
  }
});
