/* French text for section VII — Tableaux à une dimension. */
window.FR_EXERCISES = window.FR_EXERCISES || {};
Object.assign(window.FR_EXERCISES, {
  "ar-01": {
    prompt: "Pour un tableau de taille N, quels indices sont valides ?",
    options: ["1 … N", "0 … N", "0 … N−1", "1 … N−1"],
    answer: 2,
    why: ["Les indices commencent à 0.", "L'indice N est un cran après la fin.", "Correct : de 0 à N−1.", "L'indice 0 est valide."],
    hints: ["La première case est l'indice 0.", "La dernière case est un cran avant la taille."],
    solution: ["Les indices valides sont <code>0 … N−1</code>.", "Pour N = 5, les indices sont 0, 1, 2, 3, 4."],
    explanation: "De 0 à N−1."
  },
  "ar-02": {
    prompt: "Combien de cases contient <code>T[4]</code> ?",
    accept: ["4"],
    hints: ["Le nombre entre crochets est la taille.", "N'ajoute pas un."],
    solution: ["<code>T[4]</code> a 4 cases, d'indices 0, 1, 2, 3.", "La taille est le nombre entre crochets, pas le dernier indice."]
  },
  "ar-03": {
    prompt: "Que valent les cases juste après la déclaration d'un tableau ?",
    options: ["Toutes zéro", "Indéfinies / non initialisées", "Toutes un", "Les valeurs des indices"],
    why: ["Certains langages remplissent de zéros, mais pas le modèle du cours.", "Correct : la déclaration n'initialise pas.", "Il n'y a pas de valeur par défaut à un.", "Les cases ne stockent pas leur indice."],
    hints: ["Le diaporama dit que les valeurs ne sont pas définies.", "En C, elles contiennent ce qui traînait en mémoire."],
    solution: ["La déclaration réserve des cases mais ne fixe pas de valeurs.", "En C, les cases contiennent des valeurs indéterminées jusqu'à ce que tu les affectes."],
    explanation: "Déclaration ≠ initialisation."
  },
  "ar-04": {
    prompt: "Quel est l'indice de la première case d'un tableau ?",
    accept: ["0", "zéro", "zero"],
    hints: ["Les tableaux sont indexés à partir de zéro dans ce cours.", "La première case n'est pas 1."],
    solution: ["La première case est l'indice 0.", "C'est la convention à base zéro utilisée dans tout le cours."]
  },
  "ar-05": {
    prompt: "Quelle case désigne <code>T[1]</code> ?",
    options: ["La première case", "La deuxième case", "La dernière case", "Tout le tableau"],
    why: ["La première case est T[0].", "Correct : l'indice 1 est la deuxième case.", "La dernière case est T[N−1].", "T[1] est une seule case."],
    hints: ["Le comptage commence à 0.", "0 est la première, 1 est la deuxième."],
    solution: ["<code>T[0]</code> est la première ; <code>T[1]</code> est la deuxième.", "Ce décalage d'un cran est le bug de tableau le plus courant."],
    explanation: "Indice 1 = deuxième case."
  },
  "ar-06": {
    prompt: "<code>T[3]</code> est-il valide pour un tableau de taille 5 ? Réponds VRAI ou FAUX.",
    accept: ["vrai", "true", "oui", "1"],
    hints: ["Les indices valides vont de 0 à 4.", "3 est dans cette plage."],
    solution: ["Taille 5 signifie les indices 0, 1, 2, 3, 4.", "3 est valide, donc VRAI."]
  },
  "ar-07": {
    prompt: "Que se passe-t-il en C quand on lit <code>T[N]</code> pour un tableau de taille N ?",
    options: ["Cela renvoie 0", "C'est hors bornes et un comportement indéfini", "Cela revient à T[0]", "Le compilateur t'arrête toujours"],
    why: ["Il n'y a pas de zéro automatique.", "Correct : cela lit la mémoire au-delà du tableau.", "C n'enroule pas les indices.", "C ne vérifie pas à l'exécution."],
    hints: ["C ne vérifie pas les bornes des tableaux.", "L'indice N est un cran après la dernière case valide."],
    solution: ["<code>T[N]</code> est hors bornes.", "C lit ou écrit la mémoire qui se trouve là : un comportement indéfini, qui peut sembler fonctionner."],
    explanation: "Hors bornes = comportement indéfini."
  },
  "ar-08": {
    prompt: "Remplis <code>T[0..4]</code> avec les valeurs 0, 2, 4, 6, 8. Que vaut <code>T[4]</code> ?",
    accept: ["8"],
    hints: ["Le motif est 2i.", "i = 4."],
    solution: ["T[i] = 2i, donc T[4] = 8.", "Le tableau complet est [0, 2, 4, 6, 8]."]
  },
  "ar-09": {
    prompt: "Écris une fonction Python <code>fill_pattern(n)</code> qui renvoie un tableau où <code>T[i] = 2*i + 3</code>. Teste n = 5.",
    hints: ["Crée une liste de n zéros.", "Boucle i de 0 à n−1."],
    solution: ["<code>T = [0] * n</code>.", "Pour i dans range(n) : T[i] = 2*i + 3.", "Renvoie T ; pour n = 5 le résultat est [3, 5, 7, 9, 11]."],
    modelAnswer: "def fill_pattern(n):\n    T = [0] * n\n    for i in range(n):\n        T[i] = 2 * i + 3\n    return T\n\nprint(fill_pattern(5))  # [3, 5, 7, 9, 11]",
    rubric: ["Alloue n cases.", "Utilise l'indice dans la formule.", "Remplit chaque case.", "Renvoie [3, 5, 7, 9, 11] pour n = 5."]
  },
  "ar-10": {
    prompt: "Remplis <code>T[0..4]</code> avec <code>T[i] = 3i + 8</code>. Que vaut <code>T[4]</code> ?",
    accept: ["20"],
    hints: ["Remplace i par 4.", "3 × 4 + 8."],
    solution: ["T[4] = 3×4 + 8 = 20.", "Le tableau est [8, 11, 14, 17, 20]."]
  },
  "ar-11": {
    prompt: "Remplis <code>T[0..4]</code> avec <code>T[i] = i² − 1</code>. Que vaut <code>T[4]</code> ?",
    accept: ["15"],
    hints: ["4² = 16.", "Soustrais 1."],
    solution: ["T[4] = 16 − 1 = 15.", "Le tableau est [−1, 0, 3, 8, 15]."]
  },
  "ar-12": {
    prompt: "Combien de parcours faut-il pour calculer une somme ?",
    options: ["Un", "Deux", "n parcours", "Un parcours par couple"],
    why: ["Correct : un seul parcours de gauche à droite accumule le total.", "Un seul accumulateur suffit.", "Cela ferait n² de travail.", "Les couples ne sont pas nécessaires."],
    hints: ["Ajoute chaque élément une fois.", "Un seul total courant."],
    solution: ["Un parcours : <code>total ← 0 ; Pour i ← 0 à N−1 : total ← total + T[i]</code>.", "Le travail est en O(n)."],
    explanation: "Un seul parcours."
  },
  "ar-13": {
    prompt: "Quelle est la somme de [4, 8, 15, 16, 23] ?",
    accept: ["66"],
    hints: ["Additionne de gauche à droite.", "4+8=12 ; +15=27 ; +16=43 ; +23."],
    solution: ["4 + 8 + 15 + 16 + 23 = 66.", "Un seul parcours de gauche à droite donne le total."]
  },
  "ar-14": {
    prompt: "Quelle est la moyenne de [4, 8, 15, 16, 23] ?",
    accept: ["13.2", "13,2", "66/5"],
    hints: ["Divise la somme par le nombre d'éléments.", "66 / 5."],
    solution: ["Somme = 66 ; nombre = 5.", "Moyenne = 66 / 5 = 13,2."]
  },
  "ar-15": {
    prompt: "Écris <code>sum_average(T)</code> qui renvoie la somme et la moyenne. Gère le tableau vide. Teste [4, 8, 15, 16, 23].",
    hints: ["Renvoie (0.0, 0.0) pour un tableau vide.", "Un seul parcours suffit."],
    solution: ["Si T est vide, renvoie (0.0, 0.0).", "total = sum(T).", "Renvoie (total, total / len(T)) ; pour l'exemple, (66, 13.2)."],
    modelAnswer: "def sum_average(T):\n    if not T:\n        return 0.0, 0.0\n    total = 0\n    for x in T:\n        total += x\n    return total, total / len(T)\n\nprint(sum_average([4, 8, 15, 16, 23]))  # (66, 13.2)",
    rubric: ["Gère le tableau vide.", "Accumule la somme en un parcours.", "Divise par len(T), pas par une taille codée en dur.", "Renvoie les deux valeurs."]
  },
  "ar-16": {
    prompt: "Où doit commencer le champion d'une recherche de maximum ?",
    options: ["À 0", "À T[0]", "À T[N−1]", "À la moyenne"],
    why: ["0 échoue pour les tableaux tout négatifs.", "Correct : le premier élément est une vraie valeur des données.", "Partir du dernier fonctionne aussi, mais la convention est T[0].", "La moyenne n'est pas une candidate."],
    hints: ["Le champion doit être une valeur qui existe réellement.", "Les tableaux tout négatifs révèlent un départ à 0."],
    solution: ["Commence avec <code>max ← T[0]</code>.", "Parcours ensuite à partir de l'indice 1 et mets à jour quand une valeur plus grande apparaît."],
    explanation: "Partir de T[0]."
  },
  "ar-17": {
    prompt: "Quel est le maximum de [7, 3, 9, 1, 5] ?",
    accept: ["9"],
    hints: ["Suis le plus grand vu jusqu'ici.", "9 est plus grand que 7."],
    solution: ["max part de 7 ; 9 le bat ; rien ensuite ne bat 9.", "Le maximum est 9."]
  },
  "ar-18": {
    prompt: "Quel est le minimum de [7, 3, 9, 1, 5] ?",
    accept: ["1"],
    hints: ["Suis le plus petit vu jusqu'ici.", "1 est plus petit que 3."],
    solution: ["min part de 7 ; 3 le bat ; 1 bat 3.", "Le minimum est 1."]
  },
  "ar-19": {
    prompt: "Écris <code>max_min(T)</code> qui renvoie le maximum et le minimum en un seul parcours. Lève une erreur pour un tableau vide. Teste [7, 3, 9, 1, 5].",
    hints: ["Commence les deux à T[0].", "Parcours à partir de l'indice 1."],
    solution: ["Si T est vide, lève ValueError.", "largest = smallest = T[0].", "Pour x dans T[1:] : mets les deux à jour.", "Renvoie (largest, smallest) ; l'exemple donne (9, 1)."],
    modelAnswer: "def max_min(T):\n    if not T:\n        raise ValueError(\"empty array\")\n    largest = smallest = T[0]\n    for x in T[1:]:\n        if x > largest:\n            largest = x\n        if x < smallest:\n            smallest = x\n    return largest, smallest\n\nprint(max_min([7, 3, 9, 1, 5]))  # (9, 1)",
    rubric: ["Rejette le tableau vide.", "Commence les deux records à T[0].", "Met max et min à jour indépendamment.", "Renvoie (9, 1) pour l'exemple."]
  },
  "ar-20": {
    prompt: "Que renvoie une recherche linéaire quand la cible est absente ?",
    options: ["0", "−1", "N", "Le dernier élément"],
    why: ["0 est un indice valide.", "Correct : −1 est la sentinelle conventionnelle de « non trouvé ».", "N est hors bornes.", "Le dernier élément n'a aucun rapport avec la cible."],
    hints: ["La sentinelle ne doit pas être un indice valide.", "Les indices valides sont ≥ 0."],
    solution: ["Renvoie −1 quand la cible n'est pas trouvée.", "C'est sûr car −1 n'est jamais un indice valide."],
    explanation: "−1 = non trouvé."
  },
  "ar-21": {
    prompt: "Recherche linéaire de 16 dans [4, 8, 15, 16, 23]. Quel indice est renvoyé ?",
    accept: ["3"],
    hints: ["Compte à partir de 0 : 4 est l'indice 0.", "16 est le quatrième élément."],
    solution: ["Indice 0 : 4 ; 1 : 8 ; 2 : 15 ; 3 : 16.", "La recherche renvoie 3."]
  },
  "ar-22": {
    prompt: "Recherche linéaire de 99 dans [4, 8, 15, 16, 23]. Que renvoie-t-elle ?",
    accept: ["-1", "−1"],
    hints: ["99 n'est pas dans le tableau.", "Utilise la sentinelle de non-trouvé."],
    solution: ["Les cinq cases sont vérifiées ; aucune ne vaut 99.", "La recherche renvoie −1."]
  },
  "ar-23": {
    prompt: "Écris <code>linear_search(T, target)</code> qui renvoie l'indice de la première occurrence, ou −1. Teste avec 16 et 99.",
    hints: ["Utilise enumerate.", "Renvoie immédiatement quand tu trouves."],
    solution: ["Pour i, x dans enumerate(T) : si x == target, renvoie i.", "Après la boucle, renvoie −1.", "16 → 3 ; 99 → −1."],
    modelAnswer: "def linear_search(T, target):\n    for i, x in enumerate(T):\n        if x == target:\n            return i\n    return -1\n\nprint(linear_search([4, 8, 15, 16, 23], 16))  # 3\nprint(linear_search([4, 8, 15, 16, 23], 99))  # -1",
    rubric: ["Parcourt de gauche à droite.", "Renvoie le premier indice correspondant.", "Renvoie −1 après la boucle.", "Gère les deux cas de test."]
  },
  "ar-24": {
    prompt: "Comment fonctionne une inversion sur place ?",
    options: ["Copier le tableau dans un nouveau", "Échanger les extrémités et avancer vers le centre", "Trier le tableau", "Additionner les éléments"],
    why: ["Cela utilise de la mémoire en plus ; sur place signifie sans copie.", "Correct : échange T[gauche] avec T[droite], puis avance les deux pointeurs.", "Trier n'inverse pas.", "Additionner n'a aucun rapport."],
    hints: ["Deux pointeurs, un à chaque extrémité.", "Arrête quand ils se rencontrent ou se croisent."],
    solution: ["gauche = 0, droite = N−1.", "Tant que gauche &lt; droite : échange T[gauche] et T[droite] ; gauche++ ; droite−−.", "L'élément du milieu (N impair) reste en place."],
    explanation: "Deux pointeurs, échange vers le centre."
  },
  "ar-25": {
    prompt: "Inverse [10, 20, 30, 40, 50]. Quel est le résultat ?",
    accept: ["[50, 40, 30, 20, 10]", "50,40,30,20,10", "50 40 30 20 10"],
    hints: ["Échange le premier et le dernier.", "Puis le deuxième et le quatrième."],
    solution: ["Échange 10↔50 : [50, 20, 30, 40, 10].", "Échange 20↔40 : [50, 40, 30, 20, 10].", "Le 30 du milieu reste."]
  },
  "ar-26": {
    prompt: "Écris <code>reverse_in_place(T)</code> avec deux pointeurs. Teste [10, 20, 30, 40, 50].",
    hints: ["gauche = 0 ; droite = len(T) − 1.", "Échange et avance vers le centre."],
    solution: ["Tant que gauche &lt; droite : échange T[gauche], T[droite] ; gauche += 1 ; droite −= 1.", "L'exemple devient [50, 40, 30, 20, 10]."],
    modelAnswer: "def reverse_in_place(T):\n    left, right = 0, len(T) - 1\n    while left < right:\n        T[left], T[right] = T[right], T[left]\n        left += 1\n        right -= 1\n\na = [10, 20, 30, 40, 50]\nreverse_in_place(a)\nprint(a)  # [50, 40, 30, 20, 10]",
    rubric: ["Utilise deux indices.", "Échange les extrémités.", "Avance vers le centre jusqu'à ce qu'ils se croisent.", "N'alloue pas un second tableau."]
  },
  "ar-27": {
    prompt: "Que représente <code>['L', 'M', 'M', 'J', 'V', 'S', 'D']</code> ?",
    options: ["Sept entiers", "Les initiales des jours en français", "Une seule chaîne", "Un tableau vide"],
    why: ["Les éléments sont des caractères.", "Correct : Lundi, Mardi, Mercredi, Jeudi, Vendredi, Samedi, Dimanche.", "C'est un tableau de sept caractères, pas une seule chaîne.", "Il a sept éléments."],
    hints: ["Lis les initiales : L, M, M, J, V, S, D.", "Le cours est en français."],
    solution: ["Le tableau stocke les premières lettres des noms de jours français.", "Chaque case est un caractère ; l'indice sélectionne le jour."],
    explanation: "Tableau de caractères des initiales des jours."
  },
  "ar-28": {
    prompt: "Écris l'algorithme qui compte combien de fois une valeur <code>x</code> apparaît dans un tableau T de 10 entiers.",
    hints: ["Un parcours avec un compteur.", "Incrémente seulement à l'égalité."],
    solution: ["Mets count ← 0.", "Pour i ← 0 à 9 : si T[i] = x alors count ← count + 1.", "Écris count."],
    modelAnswer: "Algorithme Frequence\nVariables i, x, count : entiers\n          T[10] : entiers\nDébut\n    Lire(T)\n    Écrire(\"Valeur à compter ?\")\n    Lire(x)\n    count ← 0\n    Pour i ← 0 à 9 Faire\n        Si T[i] = x Alors\n            count ← count + 1\n        Fin Si\n    Fin Pour\n    Écrire(\"Occurrences : \", count)\nFin",
    rubric: ["Initialise le compteur à 0.", "Parcourt chaque case.", "Incrémente seulement à l'égalité.", "Écrit le compte final."]
  }
});
