/* French text for section VI — Boucles. */
window.FR_EXERCISES = window.FR_EXERCISES || {};
Object.assign(window.FR_EXERCISES, {
  "lo-01": {
    prompt: "Quand une boucle <strong>Pour</strong> est-elle le choix naturel ?",
    options: ["Quand le nombre d'itérations est connu avant la boucle", "Quand le corps doit s'exécuter au moins une fois", "Quand la boucle peut s'exécuter zéro fois", "Quand il n'y a pas de compteur"],
    why: ["Correct : une boucle Pour possède son compteur et une borne connue.", "C'est la spécialité du répéter.", "Une boucle Pour peut aussi s'exécuter zéro fois, mais ce n'est pas son usage caractéristique.", "Une boucle Pour est construite autour d'un compteur."],
    hints: ["L'en-tête de la boucle déclare le début et la fin.", "Pense à « Pour i de 1 à n »."],
    solution: ["Une boucle Pour s'utilise quand le nombre d'itérations est connu à l'avance.", "Le compteur, le début, la fin et le pas sont tous dans l'en-tête."],
    explanation: "Nombre connu → Pour."
  },
  "lo-02": {
    prompt: "Combien de fois <code>Pour i ← 1 à 5 Faire</code> exécute-t-elle son corps ?",
    accept: ["5"],
    hints: ["Liste les valeurs : 1, 2, 3, 4, 5.", "Compte-les."],
    solution: ["Les valeurs sont 1, 2, 3, 4, 5 — cinq itérations.", "Le compte vaut fin − début + 1."]
  },
  "lo-03": {
    prompt: "Combien d'itérations exécute <code>Pour i ← 1 à 10 de pas 2 Faire</code> ?",
    accept: ["5"],
    hints: ["Liste les valeurs : 1, 3, 5, 7, 9.", "La valeur suivante serait 11, au-delà de 10."],
    solution: ["Valeurs : 1, 3, 5, 7, 9 — cinq itérations.", "Compte = ⌊(10 − 1)/2⌋ + 1 = 5."]
  },
  "lo-04": {
    prompt: "Combien d'itérations exécute <code>Pour i ← 10 à 8 Faire</code> avec le pas par défaut de 1 ?",
    accept: ["0", "zéro", "zero", "aucune", "none"],
    hints: ["Le début est plus grand que la fin.", "Avec un pas positif, la condition est fausse immédiatement."],
    solution: ["10 est déjà plus grand que 8, donc le corps ne s'exécute jamais.", "Une boucle Pour peut s'exécuter zéro fois."]
  },
  "lo-05": {
    prompt: "Quelle boucle exécute toujours son corps au moins une fois ?",
    options: ["Répéter", "Tant Que", "Pour", "Aucune"],
    why: ["Correct : le corps s'exécute avant que la condition soit testée.", "Tant Que teste d'abord et peut sauter le corps.", "Une boucle Pour peut aussi sauter le corps.", "Le répéter s'exécute toujours une fois."],
    hints: ["Le test est en bas de la boucle.", "Le corps s'exécute avant le premier test."],
    solution: ["Un <code>Répéter</code> exécute le corps, puis teste la condition.", "Le corps s'exécute donc au moins une fois, même si la condition est fausse au départ."],
    explanation: "Répéter = au moins une fois."
  },
  "lo-06": {
    prompt: "Que fait une boucle <code>Tant Que</code> dont la condition est fausse avant la première itération ?",
    options: ["Elle exécute le corps une fois", "Elle saute complètement le corps", "Elle tourne indéfiniment", "Elle plante"],
    why: ["Ce serait un répéter.", "Correct : le corps est sauté.", "La condition est fausse, pas bloquée.", "Aucun plantage n'a lieu."],
    hints: ["Tant Que teste avant le corps.", "Un test faux à l'entrée signifie zéro itération."],
    solution: ["<code>Tant Que c Faire corps Fin Tant Que</code> teste c d'abord.", "Si c est faux, le corps ne s'exécute jamais et le contrôle continue après la boucle."],
    explanation: "Tant Que peut s'exécuter zéro fois."
  },
  "lo-07": {
    prompt: "Quelle forme de boucle convient naturellement à « lire une valeur, puis relire tant qu'elle est invalide » ?",
    accept: ["répéter", "repeter", "do-while", "do while", "répéter jusqu'à"],
    hints: ["La première lecture doit avoir lieu avant tout test.", "Le test appartient après le corps."],
    solution: ["Un répéter : lire une fois, tester, et répéter tant que c'est invalide.", "Une boucle Tant Que peut le faire aussi, mais seulement après une lecture initiale hors de la boucle."]
  },
  "lo-08": {
    prompt: "Où la condition est-elle testée dans une boucle <code>Tant Que</code>, comparée à un <code>Répéter</code> ?",
    options: ["Avant le corps ; le répéter teste après", "Après le corps ; le répéter teste avant", "Les deux testent après", "Aucune ne teste"],
    why: ["Correct : Tant Que teste avant, Répéter teste après.", "Les rôles sont inversés.", "Seul le répéter teste après.", "Les deux testent la condition."],
    hints: ["« Tant Que » vérifie avant d'entrer.", "« Répéter … » fait d'abord, vérifie ensuite."],
    solution: ["<code>Tant Que c Faire corps Fin Tant Que</code> teste c avant chaque itération.", "<code>Répéter corps Jusqu'à c</code> teste c après chaque itération."],
    explanation: "Tant Que = test avant ; Répéter = test après."
  },
  "lo-09": {
    prompt: "Quelle est la somme 1 + 2 + 3 + 4 + 5 ?",
    accept: ["15"],
    hints: ["Associe 1+5, 2+4, et ajoute 3.", "Ou additionne dans l'ordre."],
    solution: ["1 + 2 + 3 + 4 + 5 = 15.", "La formule donne 5 × 6 / 2 = 15."]
  },
  "lo-10": {
    prompt: "Quelle est la somme 1 + 2 + … + 10 ?",
    accept: ["55"],
    hints: ["Utilise n(n+1)/2.", "10 × 11 / 2."],
    solution: ["10 × 11 / 2 = 55.", "C'est la somme des dix premiers entiers positifs."]
  },
  "lo-11": {
    prompt: "Écris une fonction Python <code>sum_to(n)</code> qui renvoie 1 + 2 + … + n. Teste <code>sum_to(5)</code>.",
    hints: ["Commence total à 0.", "Utilise range(1, n+1)."],
    solution: ["<code>total = 0</code>.", "Pour i dans range(1, n+1) : total += i.", "Renvoie total ; sum_to(5) = 15."],
    modelAnswer: "def sum_to(n):\n    total = 0\n    for i in range(1, n + 1):\n        total += i\n    return total\n\nprint(sum_to(5))  # 15",
    rubric: ["Initialise l'accumulateur à 0.", "Itère de 1 à n inclus.", "Ajoute chaque valeur.", "Renvoie 15 pour n = 5."]
  },
  "lo-12": {
    prompt: "Pour additionner n nombres saisis par l'utilisateur, où doit se trouver l'instruction <code>Lire</code> ?",
    options: ["Une fois avant la boucle", "Dans la boucle, avant l'addition", "Après la boucle", "Elle n'est pas nécessaire"],
    why: ["Cela ne lit que le premier nombre.", "Correct : chaque itération lit une nouvelle valeur.", "Les valeurs ne seraient jamais lues.", "Sans lecture, il n'y a rien à additionner."],
    hints: ["Il y a n valeurs différentes.", "Une valeur par itération."],
    solution: ["Lis une valeur dans la boucle, additionne-la, puis répète.", "Lire une seule fois à l'extérieur réutiliserait la même valeur n fois."],
    explanation: "Lire dans la boucle, une valeur par itération."
  },
  "lo-13": {
    prompt: "Écris l'algorithme en pseudo-code qui lit n, puis lit n nombres et affiche leur somme.",
    hints: ["Lis n d'abord.", "Utilise une boucle Pour de 1 à n ; lis et additionne dedans."],
    solution: ["Lis n.", "Mets total ← 0.", "Pour i ← 1 à n : lis x ; total ← total + x.", "Écris total."],
    modelAnswer: "Algorithme SommeDeN\nVariables n, i, x, total : entiers\nDébut\n    Écrire(\"Combien de nombres ?\")\n    Lire(n)\n    total ← 0\n    Pour i ← 1 à n Faire\n        Écrire(\"Entrez un nombre\")\n        Lire(x)\n        total ← total + x\n    Fin Pour\n    Écrire(\"Somme = \", total)\nFin",
    rubric: ["Lit n d'abord.", "Initialise le total à 0.", "Lit une valeur par itération.", "L'ajoute au total.", "Écrit le total final."]
  },
  "lo-14": {
    prompt: "Combien de boucles faut-il pour une table de multiplication complète 10 × 10 ?",
    options: ["Une", "Deux boucles imbriquées", "Dix", "Aucune"],
    why: ["Une boucle donne une seule ligne ou colonne.", "Correct : boucle externe pour les lignes, interne pour les colonnes.", "Dix boucles séparées dupliqueraient le code.", "La table a besoin de répétition."],
    hints: ["Chaque ligne répète la boucle des colonnes.", "Lignes et colonnes."],
    solution: ["Boucle externe : i de 1 à 10 (lignes).", "Boucle interne : j de 1 à 10 (colonnes).", "La boucle interne termine pour chaque valeur externe."],
    explanation: "Deux boucles imbriquées."
  },
  "lo-15": {
    prompt: "Pour n = 3, liste les 7 premières lignes affichées par la table complète (i × j pour i = 1..3, j = 1..3).",
    accept: ["1x1=1,1x2=2,1x3=3,2x1=2,2x2=4,2x3=6,3x1=3", "1 x 1 = 1, 1 x 2 = 2, 1 x 3 = 3, 2 x 1 = 2, 2 x 2 = 4, 2 x 3 = 6, 3 x 1 = 3"],
    hints: ["La boucle interne parcourt j = 1, 2, 3 pour i = 1.", "Puis i = 2, j = 1, 2, 3 ; puis i = 3, j = 1."],
    solution: ["i = 1 : 1×1, 1×2, 1×3.", "i = 2 : 2×1, 2×2, 2×3.", "i = 3 : 3×1 (la septième ligne)."]
  },
  "lo-16": {
    prompt: "Combien de lignes affiche une table de multiplication complète 10 × 10 ?",
    accept: ["100"],
    hints: ["10 lignes × 10 colonnes.", "Multiplie."],
    solution: ["10 × 10 = 100 lignes.", "Chacune des dix lignes contribue pour dix lignes."]
  },
  "lo-17": {
    prompt: "Écris une fonction Python <code>table(n)</code> qui affiche la table n × n, une ligne par produit sous la forme <code>i x j = p</code>. Teste n = 3.",
    hints: ["Utilise deux boucles for.", "La boucle interne est range(1, n+1).", "Affiche dans la boucle interne."],
    solution: ["Pour i dans range(1, n+1) :", "Pour j dans range(1, n+1) : affiche f\"{i} x {j} = {i*j}\".", "Pour n = 3, cela affiche 9 lignes."],
    modelAnswer: "def table(n):\n    for i in range(1, n + 1):\n        for j in range(1, n + 1):\n            print(f\"{i} x {j} = {i * j}\")\n\ntable(3)",
    rubric: ["Utilise deux boucles imbriquées.", "Les deux boucles vont de 1 à n.", "Calcule i * j.", "Affiche une ligne par couple."]
  },
  "lo-18": {
    prompt: "Pour éviter d'afficher deux fois le même produit dans une table de multiplication, où doit commencer la boucle interne ?",
    options: ["Toujours à 1", "À i", "À n", "À 0"],
    why: ["Partir de 1 répète des couples déjà affichés.", "Correct : j part de i, donc chaque couple non ordonné apparaît une fois.", "Partir de n n'affiche qu'une colonne.", "0 n'est pas un indice de ligne valide ici."],
    hints: ["Une fois 2×3 affiché, 3×2 doit être évité.", "Commence la boucle interne là où en est la boucle externe."],
    solution: ["Utilise <code>Pour j ← i à n</code>.", "Pour i = 2, j part de 2, donc 2×1 est évité car 1×2 a déjà été affiché."],
    explanation: "La boucle interne part de i."
  },
  "lo-19": {
    prompt: "Pour n = 5, combien de lignes affiche la table des produits uniques (triangle supérieur) ?",
    accept: ["15"],
    hints: ["Compte les couples (i, j) avec j ≥ i.", "5 + 4 + 3 + 2 + 1."],
    solution: ["Les lignes contribuent 5, 4, 3, 2, 1 lignes.", "Le total est 15, ou n(n+1)/2."]
  },
  "lo-20": {
    prompt: "À quelle valeur doit partir l'accumulateur pour calculer un produit ?",
    options: ["0", "1", "n", "−1"],
    why: ["Multiplier par 0 efface tout produit.", "Correct : 1 est l'élément neutre de la multiplication.", "Partir de n saute les facteurs précédents.", "−1 inverse le signe."],
    hints: ["L'élément neutre de × est 1.", "Pour une somme, l'élément neutre est 0."],
    solution: ["Commence le produit à 1.", "Chaque itération le multiplie par le facteur suivant."],
    explanation: "L'accumulateur de produit part de 1."
  },
  "lo-21": {
    prompt: "Que vaut 5! ?",
    accept: ["120"],
    hints: ["5! = 1 × 2 × 3 × 4 × 5.", "Calcule étape par étape."],
    solution: ["1 × 2 = 2 ; × 3 = 6 ; × 4 = 24 ; × 5 = 120.", "5! est le produit des cinq premiers entiers positifs."]
  },
  "lo-22": {
    prompt: "Que vaut 0! ?",
    accept: ["1"],
    hints: ["Par convention, le produit vide vaut 1.", "L'élément neutre de la multiplication."],
    solution: ["0! = 1 par définition.", "La boucle doit gérer n = 0 sans rien multiplier."]
  },
  "lo-23": {
    prompt: "Écris une fonction Python <code>factorial_while(n)</code> avec une boucle while. Teste <code>factorial_while(6)</code>.",
    hints: ["Commence result à 1 et i à 2.", "Multiplie tant que i ≤ n."],
    solution: ["result = 1, i = 2.", "Tant que i ≤ n : result *= i ; i += 1.", "Renvoie result ; 6! = 720."],
    modelAnswer: "def factorial_while(n):\n    result = 1\n    i = 2\n    while i <= n:\n        result *= i\n        i += 1\n    return result\n\nprint(factorial_while(6))  # 720",
    rubric: ["Commence le produit à 1.", "Multiplie chaque facteur jusqu'à n.", "Incrémente le compteur.", "Renvoie 720 pour n = 6."]
  },
  "lo-24": {
    prompt: "Pourquoi la factorielle d'un <code>int</code> 32 bits échoue-t-elle à 13! ?",
    options: ["13 porte malheur", "13! dépasse le maximum d'un entier signé 32 bits", "La boucle tourne trop de fois", "13 est premier"],
    why: ["Ce n'est pas une raison informatique.", "Correct : 13! = 6 227 020 800, au-dessus de 2 147 483 647.", "Le nombre d'itérations ne pose pas de problème.", "La primalité n'a aucun rapport."],
    hints: ["13! vaut environ 6,2 milliards.", "Un int signé 32 bits plafonne près de 2,1 milliards."],
    solution: ["13! = 6 227 020 800.", "Un int signé 32 bits plafonne à 2 147 483 647, donc la valeur déborde.", "Utilise un type plus large ou une arithmétique en précision arbitraire."],
    explanation: "13! déborde d'un int 32 bits."
  },
  "lo-25": {
    prompt: "Quelle condition redemande tant qu'une note est hors de 0–20 ?",
    options: ["note &gt; 0 ET note &lt; 20", "note &lt; 0 OU note &gt; 20", "note = 0", "note &gt;= 0 ET note &lt;= 20"],
    why: ["Cela exclut les notes limites valides.", "Correct : hors bornes signifie inférieur à 0 ou supérieur à 20.", "Cela teste une seule valeur.", "C'est la plage valide, pas l'invalide."],
    hints: ["La plage valide va de 0 à 20 inclus.", "Redemande tant que la valeur est invalide."],
    solution: ["Invalide : <code>note &lt; 0 OU note &gt; 20</code>.", "Continue à lire tant que cette condition est vraie."],
    explanation: "Redemande tant que note < 0 ou note > 20."
  },
  "lo-26": {
    prompt: "La note 20 est-elle acceptée par la règle « entre 0 et 20 » ? Réponds VRAI ou FAUX.",
    accept: ["vrai", "true", "oui", "1"],
    hints: ["« Entre » dans ce cours inclut les bornes.", "20 est la borne supérieure."],
    solution: ["20 est dans 0–20 inclus, donc il est accepté.", "La condition invalide est note &lt; 0 OU note &gt; 20, qui est fausse pour 20."]
  },
  "lo-27": {
    prompt: "La note 20,1 est-elle acceptée ? Réponds VRAI ou FAUX.",
    accept: ["faux", "false", "non", "0"],
    hints: ["20,1 est plus grand que 20.", "Il viole la borne supérieure."],
    solution: ["20,1 &gt; 20, donc la condition invalide est vraie et la note est rejetée.", "L'utilisateur doit saisir à nouveau."]
  },
  "lo-28": {
    prompt: "Écris <code>average_until_zero()</code> : lis des notes jusqu'à 0, ignore les notes invalides hors de 0–20, ne compte pas le 0, et renvoie la moyenne. Teste avec 10, −5, 20, 0.",
    hints: ["Utilise une boucle while True et sors sur 0.", "Garde une somme et un compte.", "N'ajoute que les notes valides."],
    solution: ["Boucle : lis la note ; si 0, sors.", "Si 0 ≤ note ≤ 20, ajoute au total et incrémente le compte.", "Après la boucle, renvoie total / count si count > 0, sinon 0.0.", "Pour 10, −5, 20, 0, les notes valides sont 10 et 20, donc la moyenne vaut 15.0."],
    modelAnswer: "def average_until_zero():\n    total = 0\n    count = 0\n    while True:\n        score = float(input(\"Score (0 to stop): \"))\n        if score == 0:\n            break\n        if 0 <= score <= 20:\n            total += score\n            count += 1\n    return total / count if count else 0.0\n\n# inputs 10, -5, 20, 0 -> 15.0",
    rubric: ["S'arrête sur 0.", "Ignore les notes hors de 0–20.", "Ne compte pas le 0 de fin.", "Divise par le compte, avec une garde pour le compte nul."]
  },
  "lo-29": {
    prompt: "Que fait <code>Tant Que n &gt; 0 Faire</code> quand la première valeur de n est 0 ?",
    options: ["Elle exécute le corps une fois", "Elle saute le corps", "Elle boucle indéfiniment", "Elle plante"],
    why: ["Ce serait un répéter.", "Correct : 0 > 0 est faux, donc le corps est sauté.", "La condition est fausse, pas bloquée.", "Aucun plantage n'a lieu."],
    hints: ["Tant Que teste avant le corps.", "0 > 0 est faux."],
    solution: ["La condition est fausse à l'entrée, donc le corps ne s'exécute jamais.", "C'est le cas zéro itération d'une boucle Tant Que."],
    explanation: "Tant Que peut sauter le corps."
  },
  "lo-30": {
    prompt: "L'algorithme Entrée lit n, puis répète tant que n &gt; 0. Si le premier n vaut 0, combien de fois le corps s'exécute-t-il dans la version Tant Que ? Et dans la version Répéter ?",
    accept: ["0 et 1", "0,1", "tant que 0 répéter 1", "0 pour tant que, 1 pour répéter"],
    hints: ["Tant Que teste d'abord.", "Répéter exécute le corps avant de tester."],
    solution: ["Version Tant Que : 0 fois, car 0 &gt; 0 est faux.", "Version Répéter : 1 fois, car le corps s'exécute avant le test."]
  },
  "lo-31": {
    prompt: "L'exercice de classification redemande deux valeurs tant qu'elles sont égales. Quelle boucle convient ?",
    options: ["Pour", "Répéter", "Aucune boucle", "Une boucle Pour avec pas 2"],
    why: ["Une boucle Pour a besoin d'un nombre connu.", "Correct : lire, tester l'égalité, répéter si égales.", "La redemande exige une répétition.", "Le pas n'a aucun rapport."],
    hints: ["La première lecture doit avoir lieu avant le test.", "La boucle continue tant que les valeurs sont égales."],
    solution: ["Utilise un répéter : lis deux valeurs, répète tant qu'elles sont égales.", "Dès qu'elles diffèrent, classe en croissant ou décroissant."],
    explanation: "Répéter pour relire jusqu'à validation."
  },
  "lo-32": {
    prompt: "Si l'utilisateur saisit 5 et 5 dans l'exercice de classification, que se passe-t-il ?",
    accept: ["redemande", "redemander", "relit", "répète", "repete", "demande à nouveau"],
    hints: ["Des valeurs égales ne peuvent pas être classées croissantes ou décroissantes.", "La condition de boucle est n = m."],
    solution: ["Les valeurs sont égales, donc la boucle se répète et demande deux nouvelles valeurs.", "Seulement quand elles diffèrent, l'algorithme affiche croissant ou décroissant."]
  },
  "lo-33": {
    prompt: "Le programme lit 17 et affiche les dix nombres suivants. Quel est le dernier nombre affiché ?",
    accept: ["27"],
    hints: ["Les dix suivants vont de 18 à 27.", "17 + 10."],
    solution: ["18, 19, 20, 21, 22, 23, 24, 25, 26, 27.", "Le dernier est 17 + 10 = 27."]
  },
  "lo-34": {
    prompt: "Écris une fonction Python <code>next_ten(n)</code> qui renvoie la liste des dix nombres après n. Teste <code>next_ten(17)</code>.",
    hints: ["Utilise range(n+1, n+11).", "Convertis en liste."],
    solution: ["Renvoie <code>list(range(n + 1, n + 11))</code>.", "Pour 17, la liste est [18, …, 27]."],
    modelAnswer: "def next_ten(n):\n    return list(range(n + 1, n + 11))\n\nprint(next_ten(17))  # [18, 19, 20, 21, 22, 23, 24, 25, 26, 27]",
    rubric: ["Commence à n + 1.", "Produit exactement dix valeurs.", "S'arrête à n + 10 inclus.", "Renvoie une liste."]
  },
  "lo-35": {
    prompt: "Un carré plein d'étoiles utilise deux boucles imbriquées. Que contrôle la boucle externe ?",
    options: ["Le nombre d'étoiles dans une ligne", "Le nombre de lignes", "Le caractère étoile", "Rien"],
    why: ["La boucle interne contrôle les étoiles d'une ligne.", "Correct : la boucle externe parcourt les lignes.", "Le caractère est un littéral.", "Les deux boucles travaillent."],
    hints: ["Une boucle répète les lignes.", "La boucle interne affiche une ligne."],
    solution: ["Boucle externe : les lignes, de 1 à n.", "Boucle interne : les colonnes, de 1 à n, une étoile chacune.", "Après la boucle interne, affiche un retour à la ligne."],
    explanation: "Externe = lignes, interne = colonnes."
  },
  "lo-36": {
    prompt: "Décris comment afficher une pyramide centrée de n lignes avec des étoiles : la ligne i a (2i − 1) étoiles précédées de (n − i) espaces. Quelle structure de boucles faut-il ?",
    hints: ["Une boucle externe pour les lignes.", "Deux boucles internes : espaces, puis étoiles."],
    solution: ["Boucle externe i de 1 à n.", "Boucle interne 1 : affiche n − i espaces.", "Boucle interne 2 : affiche 2i − 1 étoiles.", "Affiche un retour à la ligne après chaque ligne."],
    modelAnswer: "Pour i de 1 à n :\n    afficher (n - i) espaces\n    afficher (2*i - 1) étoiles\n    afficher un retour à la ligne\n\nLa boucle externe parcourt les lignes ; deux boucles internes gèrent les espaces de tête et les étoiles.",
    rubric: ["Boucle externe sur les lignes.", "Espaces = n − i.", "Étoiles = 2i − 1.", "Retour à la ligne après chaque ligne."]
  },
  "lo-37": {
    prompt: "Le motif diagonal n'affiche des étoiles que là où les indices de ligne et de colonne sont égaux. Quelle condition affiche une étoile ?",
    options: ["i == j", "i != j", "i &lt; j", "i + j == n − 1"],
    answer: 0,
    why: ["Correct : les indices de ligne et de colonne coïncident sur la diagonale principale.", "Cela affiche toutes les cases hors diagonale.", "Cela affiche le triangle supérieur, pas la diagonale.", "C'est l'anti-diagonale."],
    hints: ["Compare l'indice de ligne à l'indice de colonne.", "La diagonale principale va du coin haut-gauche au coin bas-droit."],
    solution: ["Boucle i sur les lignes et j sur les colonnes.", "Affiche une étoile quand i == j ; sinon affiche un espace.", "Affiche un retour à la ligne après chaque ligne."],
    explanation: "La diagonale principale est l'ensemble des cases où i == j."
  },
  "lo-38": {
    prompt: "Le triangle aligné à gauche affiche i étoiles à la ligne i, pour i = 1..4. Combien d'étoiles affiche-t-il au total ?",
    accept: ["10"],
    hints: ["Additionne les étoiles ligne par ligne.", "1 + 2 + 3 + 4."],
    solution: ["La ligne 1 affiche 1 étoile, la ligne 2 en affiche 2, la ligne 3 en affiche 3, la ligne 4 en affiche 4.", "1 + 2 + 3 + 4 = 10."]
  },
  "lo-39": {
    prompt: "Écris le pseudo-code du triangle inversé : n lignes, où la ligne i affiche n − i + 1 étoiles.",
    hints: ["La première ligne est la plus longue.", "Pour i de 1 à n, affiche n − i + 1 étoiles."],
    solution: ["Lis n.", "Pour i de 1 à n, affiche n − i + 1 étoiles, puis un retour à la ligne.", "Le nombre d'étoiles diminue de un à chaque ligne."],
    modelAnswer: "Lire n\nPour i de 1 à n :\n    afficher (n - i + 1) étoiles\n    afficher un retour à la ligne",
    rubric: ["Lit n.", "Boucle externe de 1 à n.", "Le nombre d'étoiles est n − i + 1.", "Retour à la ligne après chaque ligne."]
  },
  "lo-40": {
    prompt: "Écris une fonction Python <code>inverted_pyramid(n)</code> qui affiche n lignes : la ligne i (à partir de 1) a i − 1 espaces de tête et 2(n − i) + 1 étoiles. Teste <code>inverted_pyramid(3)</code>.",
    hints: ["Deux boucles internes par ligne : espaces, puis étoiles.", "Pour la ligne i, espaces = i − 1 et étoiles = 2(n − i) + 1."],
    solution: ["Boucle i de 1 à n.", "Affiche i − 1 espaces.", "Affiche 2(n − i) + 1 étoiles.", "Affiche un retour à la ligne ; pour n = 3, les lignes ont 5, 3 et 1 étoiles."],
    modelAnswer: "def inverted_pyramid(n):\n    for i in range(1, n + 1):\n        spaces = i - 1\n        stars = 2 * (n - i) + 1\n        print(\" \" * spaces + \"*\" * stars)\n\ninverted_pyramid(3)",
    rubric: ["Boucle externe de 1 à n.", "Espaces = i − 1.", "Étoiles = 2(n − i) + 1.", "Affiche chaque ligne sur sa propre ligne."]
  }
});
