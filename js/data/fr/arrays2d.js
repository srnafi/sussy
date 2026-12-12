/* French text for section VIII — Tableaux à deux dimensions. */
window.FR_EXERCISES = window.FR_EXERCISES || {};
Object.assign(window.FR_EXERCISES, {
  "tw-01": {
    prompt: "Combien de cases contient <code>T[3][4]</code> ?",
    options: ["7", "12", "34", "4"],
    answer: 1,
    why: ["Les dimensions se multiplient, elles ne s'additionnent pas.", "Correct : 3 × 4 = 12 cases.", "Cela lit les dimensions comme un nombre.", "4 est seulement le nombre de colonnes."],
    hints: ["Multiplie les deux dimensions.", "3 lignes de 4 cases chacune."],
    solution: ["<code>T[3][4]</code> a 3 × 4 = 12 cases.", "Les lignes ont les indices 0–2 ; les colonnes 0–3."],
    explanation: "lignes × colonnes."
  },
  "tw-02": {
    prompt: "Combien de cases contient <code>T[2][5]</code> ?",
    accept: ["10"],
    hints: ["2 lignes × 5 colonnes.", "Multiplie."],
    solution: ["2 × 5 = 10 cases.", "Lignes fois colonnes donne le nombre de cases."]
  },
  "tw-03": {
    prompt: "Dans <code>T[i][j]</code>, que sélectionne chaque indice ?",
    options: ["i sélectionne la colonne, j la ligne", "i sélectionne la ligne, j la colonne", "Les deux sélectionnent la ligne", "Les deux sélectionnent la colonne"],
    why: ["L'ordre est l'inverse.", "Correct : ligne d'abord, colonne ensuite.", "j est la colonne.", "i est la ligne."],
    hints: ["Pense « ligne, colonne ».", "Le premier crochet est la ligne."],
    solution: ["<code>T[i][j]</code> : i est l'indice de ligne, j l'indice de colonne.", "Les deux commencent à 0."],
    explanation: "Ligne d'abord, colonne ensuite."
  },
  "tw-04": {
    prompt: "Quelle case désigne <code>T[1][3]</code> ? Donne le numéro de ligne et de colonne.",
    accept: ["ligne 1, colonne 3", "1,3", "1 3", "ligne 1 colonne 3", "ligne 1 et colonne 3"],
    hints: ["Le premier indice est la ligne.", "Le second indice est la colonne."],
    solution: ["Ligne 1, colonne 3.", "C'est la deuxième ligne, quatrième colonne si on compte à partir de 1."]
  },
  "tw-05": {
    prompt: "Pour <code>T[3][4]</code>, quel couple d'indices est valide ?",
    options: ["[3][4]", "[2][3]", "[3][3]", "[4][2]"],
    answer: 1,
    why: ["Les deux indices sont un cran après la fin.", "Correct : lignes 0–2, colonnes 0–3.", "La ligne 3 est hors bornes.", "La ligne 4 est hors bornes."],
    hints: ["Lignes : 0 … lignes−1.", "Colonnes : 0 … colonnes−1."],
    solution: ["Lignes valides : 0, 1, 2. Colonnes valides : 0, 1, 2, 3.", "Seul [2][3] est valide parmi les options."],
    explanation: "0 … taille−1 sur les deux axes."
  },
  "tw-06": {
    prompt: "Combien de boucles faut-il pour parcourir entièrement un tableau 2D ?",
    options: ["Une", "Deux imbriquées", "Trois imbriquées", "Aucune"],
    why: ["Une boucle ne parcourt qu'une dimension.", "Correct : externe pour les lignes, interne pour les colonnes.", "Deux dimensions demandent deux boucles.", "Chaque case doit être visitée."],
    hints: ["Un indice par dimension.", "Lignes dehors, colonnes dedans."],
    solution: ["Boucle externe sur les lignes, boucle interne sur les colonnes.", "La boucle interne termine pour chaque ligne."],
    explanation: "Deux boucles imbriquées."
  },
  "tw-07": {
    prompt: "Dans un parcours imbriqué de matrice, quelle boucle doit être à l'extérieur : les lignes ou les colonnes ?",
    accept: ["lignes", "ligne", "rows", "i"],
    hints: ["La boucle externe sélectionne une ligne.", "La boucle interne parcourt cette ligne."],
    solution: ["La boucle des lignes est à l'extérieur ; celle des colonnes à l'intérieur.", "On visite ainsi entièrement la ligne 0, puis la ligne 1, et ainsi de suite."]
  },
  "tw-08": {
    prompt: "Écris du code Python qui remplit une matrice 3 × 4 depuis l'entrée et l'affiche ligne par ligne sous la forme <code>|a|b|c|d|</code>.",
    hints: ["Utilise deux boucles imbriquées pour la lecture.", "Affiche une ligne par itération externe."],
    solution: ["Crée <code>T = [[0]*4 for _ in range(3)]</code>.", "Lis chaque case avec des boucles imbriquées.", "Pour chaque ligne, affiche '|' + '|'.join(...) + '|'."],
    modelAnswer: "T = [[0] * 4 for _ in range(3)]\nfor i in range(3):\n    for j in range(4):\n        T[i][j] = int(input(f\"T[{i}][{j}] = \"))\n\nfor i in range(3):\n    print(\"|\" + \"|\".join(str(x) for x in T[i]) + \"|\")",
    rubric: ["Crée une matrice 3 × 4.", "Lit chaque case avec des boucles imbriquées.", "Affiche une ligne par itération externe.", "Utilise les séparateurs |."]
  },
  "tw-09": {
    prompt: "Quelle condition sélectionne les cases de la diagonale principale ?",
    accept: ["i = j", "i == j", "i=j", "ligne égale colonne"],
    hints: ["La diagonale principale va du coin haut-gauche au coin bas-droit.", "Les indices de ligne et de colonne sont égaux."],
    solution: ["<code>i == j</code> sélectionne la diagonale principale.", "Cases [0][0], [1][1], [2][2], …"]
  },
  "tw-10": {
    prompt: "Quelle est la somme de la diagonale principale de <code>[[1, 2], [3, 4]]</code> ?",
    accept: ["5"],
    hints: ["Prends [0][0] et [1][1].", "1 + 4."],
    solution: ["Cases de la diagonale : 1 et 4.", "Somme = 5."]
  },
  "tw-11": {
    prompt: "Écris <code>diagonal_sum(T)</code> pour une matrice carrée, en additionnant seulement la diagonale principale.",
    hints: ["Boucle i sur les lignes.", "Ajoute T[i][i]."],
    solution: ["total = 0.", "Pour i dans range(len(T)) : total += T[i][i].", "Renvoie total."],
    modelAnswer: "def diagonal_sum(T):\n    total = 0\n    for i in range(len(T)):\n        total += T[i][i]\n    return total\n\nprint(diagonal_sum([[1, 2], [3, 4]]))  # 5",
    rubric: ["Boucle sur le nombre de lignes.", "Accède à T[i][i].", "N'ajoute que les cases de la diagonale.", "Renvoie 5 pour l'exemple."]
  },
  "tw-12": {
    prompt: "Une recherche 2D renvoie vrai/faux. Quand peut-elle s'arrêter plus tôt ?",
    options: ["Après la première ligne", "Dès que la cible est trouvée", "Seulement après la dernière case", "Jamais"],
    why: ["La cible peut être dans une ligne suivante.", "Correct : renvoie vrai immédiatement à la correspondance.", "Parcourir le reste est du travail inutile.", "La sortie anticipée est valide."],
    hints: ["Une fois trouvée, la réponse ne peut plus changer.", "Renvoie depuis l'intérieur de la boucle."],
    solution: ["Renvoie vrai dès que <code>T[i][j] == cible</code>.", "Si les boucles finissent sans correspondance, renvoie faux."],
    explanation: "Arrête à la première correspondance."
  },
  "tw-13": {
    prompt: "55 est-il présent dans <code>[[83, 66, 12], [34, 55, 76], [100, 7, 99]]</code> ? Réponds VRAI ou FAUX.",
    accept: ["vrai", "true", "oui", "1"],
    hints: ["Parcours la deuxième ligne.", "55 est l'élément du milieu de la ligne 1."],
    solution: ["La ligne 1 est [34, 55, 76] ; 55 est en [1][1].", "La réponse est VRAI."]
  },
  "tw-14": {
    prompt: "Écris <code>search_2d(T, target)</code> qui renvoie True si la cible apparaît quelque part dans la matrice, False sinon.",
    hints: ["Utilise deux boucles imbriquées.", "Renvoie True immédiatement à la correspondance."],
    solution: ["Pour chaque ligne, pour chaque valeur : si valeur == cible, renvoie True.", "Après les deux boucles, renvoie False."],
    modelAnswer: "def search_2d(T, target):\n    for row in T:\n        for value in row:\n            if value == target:\n                return True\n    return False\n\nprint(search_2d([[83, 66, 12], [34, 55, 76], [100, 7, 99]], 55))  # True",
    rubric: ["Visite chaque case.", "Renvoie True à la correspondance.", "Renvoie False seulement après le parcours complet.", "Gère correctement l'exemple."]
  },
  "tw-15": {
    prompt: "Une matrice 3 × 3 est adressée par les positions 1–9 en ordre ligne par ligne. Quelle case est la position 5 ?",
    options: ["[0][4]", "[1][1]", "[1][2]", "[2][0]"],
    answer: 1,
    why: ["Il n'y a pas de colonne 4.", "Correct : 1=[0][0], 2=[0][1], 3=[0][2], 4=[1][0], 5=[1][1].", "La position 6 est [1][2].", "La position 7 est [2][0]."],
    hints: ["Chaque ligne contient trois positions.", "Les positions 4, 5, 6 sont la deuxième ligne."],
    solution: ["Ligne par ligne : 1–3 sont la ligne 0 ; 4–6 la ligne 1.", "La position 5 est le milieu de la ligne 1 : [1][1]."],
    explanation: "Position 5 → [1][1]."
  },
  "tw-16": {
    prompt: "Pour la même correspondance 3 × 3 ligne par ligne, quelle case est la position 8 ? Donne-la sous la forme [ligne][colonne].",
    accept: ["[2][1]", "2,1", "2 1", "ligne 2 colonne 1", "[2][1]"],
    hints: ["Les positions 7–9 sont la ligne 2.", "8 est le milieu de la dernière ligne."],
    solution: ["Position 7 = [2][0], 8 = [2][1], 9 = [2][2].", "La réponse est [2][1]."]
  },
  "tw-17": {
    prompt: "Additionne <code>[[1, 2], [3, 4]]</code> et <code>[[5, 6], [7, 8]]</code>. Donne la matrice résultante.",
    accept: ["[[6,8],[10,12]]", "[6,8],[10,12]", "6,8,10,12", "[[6, 8], [10, 12]]"],
    hints: ["Additionne les cases correspondantes.", "En haut à gauche : 1 + 5."],
    solution: ["[0][0] = 1 + 5 = 6 ; [0][1] = 2 + 6 = 8.", "[1][0] = 3 + 7 = 10 ; [1][1] = 4 + 8 = 12.", "Résultat : [[6, 8], [10, 12]]."]
  },
  "tw-18": {
    prompt: "Écris l'algorithme qui lit une matrice 3 × 3 et trouve le maximum avec sa position [i][j].",
    hints: ["Lis d'abord toutes les cases.", "Initialise max et sa position avec [0][0]."],
    solution: ["Lis les 9 cases avec des boucles imbriquées.", "Mets max ← T[0][0], posI ← 0, posJ ← 0.", "Parcours chaque case ; quand T[i][j] > max, mets les trois à jour.", "Écris max, posI, posJ."],
    modelAnswer: "Algorithme PositionMax\nVariables i, j, max, posI, posJ : entiers\n          T[3][3] : entiers\nDébut\n    Pour i ← 0 à 2 Faire\n        Pour j ← 0 à 2 Faire\n            Lire(T[i][j])\n        Fin Pour\n    Fin Pour\n    max ← T[0][0]\n    posI ← 0\n    posJ ← 0\n    Pour i ← 0 à 2 Faire\n        Pour j ← 0 à 2 Faire\n            Si T[i][j] > max Alors\n                max ← T[i][j]\n                posI ← i\n                posJ ← j\n            Fin Si\n        Fin Pour\n    Fin Pour\n    Écrire(\"Max = \", max, \" en [\", posI, \"][\", posJ, \"]\")\nFin",
    rubric: ["Lit chaque case avant de chercher.", "Initialise max avec T[0][0].", "Met max et les deux indices de position à jour ensemble.", "Écrit la valeur et la position."]
  }
});
