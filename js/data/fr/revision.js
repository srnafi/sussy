/* French text for section IX — Révision et examen. */
window.FR_EXERCISES = window.FR_EXERCISES || {};
Object.assign(window.FR_EXERCISES, {
  "rev-01": {
    prompt: "Qu'est-ce qu'un nombre parfait ?",
    options: ["Un nombre divisible par 2", "Un nombre égal à la somme de ses diviseurs propres", "Un nombre qui a exactement deux diviseurs", "Un nombre qui finit par 0"],
    why: ["La parité n'a aucun rapport.", "Correct : par exemple 6 = 1 + 2 + 3.", "C'est un nombre premier.", "Le dernier chiffre n'a aucun rapport."],
    hints: ["Les diviseurs propres excluent le nombre lui-même.", "6 = 1 + 2 + 3."],
    solution: ["Un nombre parfait est égal à la somme de ses diviseurs propres.", "6 et 28 sont les exemples classiques."],
    explanation: "La somme des diviseurs propres égale le nombre."
  },
  "rev-02": {
    prompt: "6 est-il un nombre parfait ? Réponds VRAI ou FAUX.",
    accept: ["vrai", "true", "oui", "1"],
    hints: ["Diviseurs propres de 6 : 1, 2, 3.", "1 + 2 + 3 = ?"],
    solution: ["1 + 2 + 3 = 6.", "6 égale la somme, donc il est parfait."]
  },
  "rev-03": {
    prompt: "Écris <code>is_perfect(n)</code> qui renvoie True si n égale la somme de ses diviseurs propres. Teste 6 et 8.",
    hints: ["Boucle i de 1 à n−1.", "Ajoute i quand n % i == 0."],
    solution: ["total = 0.", "Pour i dans range(1, n) : si n % i == 0, total += i.", "Renvoie total == n.", "6 → True ; 8 → False (1+2+4=7)."],
    modelAnswer: "def is_perfect(n):\n    total = 0\n    for i in range(1, n):\n        if n % i == 0:\n            total += i\n    return total == n\n\nprint(is_perfect(6))  # True\nprint(is_perfect(8))  # False",
    rubric: ["Boucle seulement sur les diviseurs propres.", "Ajoute les diviseurs quand le reste est 0.", "Compare la somme à n.", "Renvoie True pour 6 et False pour 8."]
  },
  "rev-04": {
    prompt: "Combien de parcours faut-il pour compter une fréquence ?",
    options: ["Un", "Deux", "n", "n²"],
    why: ["Correct : incrémente un compteur à chaque correspondance.", "Deux parcours sont inutiles.", "Un seul suffit.", "Aucune boucle imbriquée n'est nécessaire."],
    hints: ["Visite chaque élément une fois.", "Incrémente seulement quand il égale la cible."],
    solution: ["Un parcours avec un compteur.", "Pour chaque élément, s'il égale la cible, incrémente le compte."],
    explanation: "Un seul parcours."
  },
  "rev-05": {
    prompt: "Combien de fois 4 apparaît-il dans [2, 4, 6, 4] ?",
    accept: ["2", "deux"],
    hints: ["Parcours la liste.", "Il apparaît aux indices 1 et 3."],
    solution: ["La valeur 4 apparaît deux fois.", "Le compte est 2."]
  },
  "rev-06": {
    prompt: "Écris <code>frequency(T, target)</code> qui renvoie combien de fois la cible apparaît.",
    hints: ["Commence count à 0.", "Utilise une seule boucle for."],
    solution: ["count = 0.", "Pour x dans T : si x == target, count += 1.", "Renvoie count."],
    modelAnswer: "def frequency(T, target):\n    count = 0\n    for x in T:\n        if x == target:\n            count += 1\n    return count\n\nprint(frequency([2, 4, 6, 4], 4))  # 2",
    rubric: ["Initialise le compteur.", "Vérifie chaque élément.", "Incrémente seulement à l'égalité.", "Renvoie 2 pour l'exemple."]
  },
  "rev-07": {
    prompt: "Combien de diviseurs positifs distincts un nombre premier a-t-il ?",
    options: ["Un", "Deux", "Trois", "Cela dépend"],
    why: ["Tout nombre a 1 comme diviseur.", "Correct : 1 et le nombre lui-même.", "Trois diviseurs le rendraient composé (comme 9).", "La définition est fixe."],
    hints: ["Les diviseurs sont 1 et le nombre.", "Cela fait exactement deux."],
    solution: ["Un nombre premier a exactement deux diviseurs positifs distincts : 1 et lui-même.", "9 n'est pas premier car il a aussi 3."],
    explanation: "Exactement deux diviseurs."
  },
  "rev-08": {
    prompt: "7 est-il premier ? Réponds VRAI ou FAUX.",
    accept: ["vrai", "true", "oui", "1"],
    hints: ["Vérifie les diviseurs de 2 à 6.", "Aucun ne divise 7."],
    solution: ["7 n'est divisible que par 1 et 7.", "Il est premier."]
  },
  "rev-09": {
    prompt: "9 est-il premier ? Réponds VRAI ou FAUX.",
    accept: ["faux", "false", "non", "0"],
    hints: ["9 = 3 × 3.", "Il a un diviseur autre que 1 et 9."],
    solution: ["9 est divisible par 3, donc il a trois diviseurs : 1, 3, 9.", "Il n'est pas premier."]
  },
  "rev-10": {
    prompt: "Écris <code>is_prime(n)</code> qui renvoie True pour les nombres premiers. Teste 7 et 9.",
    hints: ["Les nombres inférieurs à 2 ne sont pas premiers.", "Teste les diviseurs de 2 à n−1."],
    solution: ["Si n &lt; 2, renvoie False.", "Pour i dans range(2, n) : si n % i == 0, renvoie False.", "Renvoie True.", "7 → True ; 9 → False."],
    modelAnswer: "def is_prime(n):\n    if n < 2:\n        return False\n    for i in range(2, n):\n        if n % i == 0:\n            return False\n    return True\n\nprint(is_prime(7))  # True\nprint(is_prime(9))  # False",
    rubric: ["Rejette n < 2.", "Teste les diviseurs à partir de 2.", "Renvoie False au premier diviseur trouvé.", "Renvoie True quand aucun ne divise n."]
  },
  "rev-11": {
    prompt: "Liste les nombres premiers entre 10 et 20 inclus.",
    accept: ["11, 13, 17, 19", "11,13,17,19", "11 13 17 19"],
    hints: ["Vérifie chaque nombre de 10 à 20.", "Élimine les pairs et 15."],
    solution: ["11 (premier), 12 (pair), 13 (premier), 14 (pair), 15 (3×5), 16 (pair), 17 (premier), 18 (pair), 19 (premier), 20 (pair).", "Les nombres premiers sont 11, 13, 17 et 19."]
  },
  "rev-12": {
    prompt: "Comment fonctionne le tri par sélection ?",
    options: ["Échange répétitivement les couples adjacents mal ordonnés", "Trouve le plus petit élément restant et l'échange à sa place", "Coupe le tableau en deux récursivement", "Compte les occurrences"],
    why: ["C'est le tri à bulles.", "Correct : sélectionne le minimum de la partie non triée et le place.", "C'est le domaine du tri fusion/rapide.", "Compter ne trie pas."],
    hints: ["Pour chaque position, choisis la plus petite valeur restante.", "Un échange par position."],
    solution: ["Pour i de 0 à n−2 : trouve l'indice du minimum dans i … n−1.", "Échange-le avec T[i].", "Le préfixe est trié après chaque passage."],
    explanation: "Sélectionne le minimum, l'échange à sa place."
  },
  "rev-13": {
    prompt: "Écris <code>selection_sort(T)</code> qui trie une liste par ordre croissant sur place. Teste [5, 1, 4, 2, 8].",
    hints: ["Deux boucles imbriquées.", "Trouve l'indice du minimum dans la partie non triée, puis échange."],
    solution: ["Pour i dans range(len(T)) : trouve l'indice du min dans i..fin.", "Échange T[i] avec T[min_idx].", "L'exemple devient [1, 2, 4, 5, 8]."],
    modelAnswer: "def selection_sort(T):\n    n = len(T)\n    for i in range(n):\n        min_idx = i\n        for j in range(i + 1, n):\n            if T[j] < T[min_idx]:\n                min_idx = j\n        T[i], T[min_idx] = T[min_idx], T[i]\n\narr = [5, 1, 4, 2, 8]\nselection_sort(arr)\nprint(arr)  # [1, 2, 4, 5, 8]",
    rubric: ["Trouve le minimum de la partie non triée.", "L'échange à la position i.", "Répète pour chaque position.", "Trie correctement l'exemple."]
  },
  "rev-14": {
    prompt: "La suite est <code>U₁ = 0</code>, <code>Uₙ₊₁ = 2Uₙ + 6</code>. Que vaut <code>U₄</code> ?",
    accept: ["42"],
    hints: ["Calcule U₂, puis U₃, puis U₄.", "U₂ = 2×0 + 6 = 6."],
    solution: ["U₂ = 2×0 + 6 = 6.", "U₃ = 2×6 + 6 = 18.", "U₄ = 2×18 + 6 = 42."]
  }
});
