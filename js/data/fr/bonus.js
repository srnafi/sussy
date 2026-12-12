/* French text for section X — Au-delà des diaporamas. */
window.FR_EXERCISES = window.FR_EXERCISES || {};
Object.assign(window.FR_EXERCISES, {
  "bo-01": {
    prompt: "À quelle question répond le Big-O ?",
    options: ["Combien de lignes a le programme ?", "Comment le travail grandit-il quand l'entrée grandit ?", "À quelle vitesse tourne cette machine ?", "Combien de mémoire utilise le compilateur ?"],
    why: ["Le nombre de lignes n'est pas la croissance.", "Correct : le taux de croissance quand n grandit.", "La vitesse de la machine est un facteur constant.", "La mémoire du compilateur n'a aucun rapport."],
    hints: ["L'important est la forme de la croissance, pas le temps exact.", "Si n double, que se passe-t-il ?"],
    solution: ["Le Big-O décrit comment le temps d'exécution ou la mémoire supplémentaire grandit avec la taille de l'entrée.", "Les constantes et les termes inférieurs sont supprimés."],
    explanation: "La croissance, pas le nombre de lignes."
  },
  "bo-02": {
    prompt: "Simplifie <code>3n + 5</code> en notation Big-O.",
    accept: ["O(n)", "o(n)", "n"],
    hints: ["Supprime la constante 3.", "Supprime le terme inférieur 5."],
    solution: ["3n + 5 → O(n).", "Le terme linéaire domine quand n grandit."]
  },
  "bo-03": {
    prompt: "Simplifie <code>n² + 100n</code> en notation Big-O.",
    accept: ["O(n²)", "o(n²)", "n²", "n^2", "O(n^2)"],
    hints: ["Le plus grand terme domine.", "n² grandit plus vite que 100n."],
    solution: ["n² + 100n → O(n²).", "Le terme 100n est d'ordre inférieur."]
  },
  "bo-04": {
    prompt: "Quel algorithme est en O(1) ?",
    options: ["La somme d'un tableau de n éléments", "La somme de deux nombres", "Une boucle dans une boucle", "La recherche linéaire"],
    why: ["Une somme est en O(n).", "Correct : travail fixe, sans dépendance à n.", "Les boucles imbriquées sont en O(n²).", "La recherche linéaire est en O(n)."],
    hints: ["O(1) signifie que le travail ne dépend pas de la taille de l'entrée.", "Additionner deux nombres est une opération."],
    solution: ["Somme de deux nombres : une addition, O(1).", "Les autres options grandissent avec n."],
    explanation: "Travail fixe = O(1)."
  },
  "bo-05": {
    prompt: "Quel algorithme est en O(n) ?",
    options: ["Le maximum de trois nombres", "La somme d'un tableau de n éléments", "La table de multiplication de taille n × n", "La distance entre deux points"],
    why: ["Le max de trois est en O(1).", "Correct : un parcours de n éléments.", "La table est en O(n²).", "La distance est en O(1)."],
    hints: ["Un seul parcours des données.", "Le travail grandit linéairement avec la taille du tableau."],
    solution: ["Somme d'un tableau : une addition par élément, O(n).", "Le max de trois et la distance sont en O(1)."],
    explanation: "Un parcours = O(n)."
  },
  "bo-06": {
    prompt: "Quel algorithme est en O(n²) ?",
    options: ["La recherche linéaire", "Le tri par sélection", "La somme de deux nombres", "La somme d'un tableau"],
    why: ["La recherche linéaire est en O(n).", "Correct : une boucle dans une boucle sur les mêmes données.", "La somme de deux est en O(1).", "La somme d'un tableau est en O(n)."],
    hints: ["Cherche une boucle dans une boucle.", "Le tri par sélection parcourt la partie restante pour chaque position."],
    solution: ["Tri par sélection : pour chacune des n positions, parcours jusqu'à n cases restantes — O(n²).", "La recherche linéaire et la somme d'un tableau sont en O(n)."],
    explanation: "Boucles imbriquées sur les données = O(n²)."
  },
  "bo-07": {
    prompt: "En Python, que vaut <code>7 // 2</code> ?",
    accept: ["3"],
    hints: ["// est la division entière.", "Elle tronque vers moins l'infini."],
    solution: ["<code>7 // 2</code> vaut 3.", "Le reste est abandonné ; utilise <code>7 % 2</code> pour l'obtenir."]
  },
  "bo-08": {
    prompt: "En Python, que vaut <code>7 / 2</code> ?",
    accept: ["3.5", "3,5"],
    hints: ["/ est la division réelle en Python 3.", "Elle conserve la partie décimale."],
    solution: ["<code>7 / 2</code> vaut 3.5.", "Utilise <code>//</code> pour la division entière."]
  },
  "bo-09": {
    prompt: "En Python, quelle expression est équivalente à <code>not (A and B)</code> ?",
    options: ["(not A) and (not B)", "(not A) or (not B)", "A or B", "not A and B"],
    why: ["C'est la forme duale, pas équivalente.", "Correct : De Morgan transforme AND en OR.", "Ce n'est pas équivalent.", "Ce n'est pas équivalent."],
    hints: ["Nie chaque côté et inverse l'opérateur.", "AND devient OR."],
    solution: ["<code>not (A and B) = (not A) or (not B)</code>.", "La forme duale est <code>not (A or B) = (not A) and (not B)</code>."],
    explanation: "De Morgan."
  },
  "bo-10": {
    prompt: "Dans <code>if b != 0 and a / b > 2:</code>, pourquoi la garde empêche-t-elle la division par zéro ?",
    options: ["Parce que Python évalue toujours les deux côtés", "Parce que <code>and</code> court-circuite quand le côté gauche est faux", "Parce que la division est paresseuse", "Elle ne l'empêche pas"],
    why: ["Python n'évalue pas toujours les deux côtés.", "Correct : un côté gauche faux saute le côté droit.", "La division n'est pas paresseuse.", "La garde l'empêche bien."],
    hints: ["Évaluation en court-circuit.", "Si b == 0, le côté gauche est faux."],
    solution: ["<code>and</code> évalue de gauche à droite et s'arrête au premier opérande faux.", "Quand b == 0, <code>b != 0</code> est faux, donc <code>a / b</code> n'est jamais évalué."],
    explanation: "Le court-circuit protège la division."
  }
});
