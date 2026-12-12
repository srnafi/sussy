/* French text for section V — Organigrammes. */
window.FR_EXERCISES = window.FR_EXERCISES || {};
Object.assign(window.FR_EXERCISES, {
  "fl-01": {
    prompt: "Quel symbole d'organigramme marque le début et la fin ?",
    options: ["Rectangle", "Ovale", "Losange", "Parallélogramme"],
    why: ["Un rectangle est un traitement.", "Correct : l'ovale (terminateur) marque Début/Fin.", "Un losange est une décision.", "Un parallélogramme est une entrée/sortie."],
    hints: ["Il est arrondi aux deux extrémités.", "Il porte les mots Début et Fin."],
    solution: ["L'ovale est le terminateur : il marque le début et la fin du schéma.", "Tout organigramme a exactement un début et au moins une fin."],
    explanation: "Ovale = début/fin."
  },
  "fl-02": {
    prompt: "Quel symbole représente une entrée ou une sortie ?",
    options: ["Rectangle", "Ovale", "Losange", "Parallélogramme"],
    why: ["Un rectangle est un traitement.", "Un ovale est début/fin.", "Un losange est une décision.", "Correct : le parallélogramme est une entrée/sortie."],
    hints: ["Il est incliné des deux côtés.", "Les instructions Lire/Écrire vont dedans."],
    solution: ["Le parallélogramme contient les instructions Lire et Écrire.", "Par exemple : Lire brut, Écrire remise."],
    explanation: "Parallélogramme = entrée/sortie."
  },
  "fl-03": {
    prompt: "Quel symbole d'organigramme représente une décision ?",
    accept: ["losange", "diamant", "rhombe"],
    hints: ["Il a quatre côtés inclinés.", "Il contient une question oui/non."],
    solution: ["Le losange contient une condition.", "Il a deux flèches sortantes, généralement étiquetées oui et non."]
  },
  "fl-04": {
    prompt: "Quel symbole représente un traitement ou une affectation ?",
    options: ["Rectangle", "Ovale", "Losange", "Parallélogramme"],
    why: ["Correct : le rectangle contient une affectation ou un calcul.", "Un ovale est début/fin.", "Un losange est une décision.", "Un parallélogramme est une entrée/sortie."],
    hints: ["Il a quatre angles droits.", "Il contient des instructions comme <code>remise ← brut × 0,05</code>."],
    solution: ["Le rectangle contient un traitement : une affectation, un calcul ou un groupe d'instructions.", "Le calcul de la remise va dans un rectangle."],
    explanation: "Rectangle = traitement."
  },
  "fl-05": {
    prompt: "Combien de flèches sortantes a un symbole de décision ?",
    accept: ["2", "deux"],
    hints: ["Les deux issues sont oui et non.", "Un chemin vrai, un chemin faux."],
    solution: ["Une décision a deux flèches sortantes : une pour vrai/oui, une pour faux/non.", "Les deux chemins finissent par se rejoindre ou se terminer."]
  },
  "fl-06": {
    prompt: "Dans l'organigramme de la remise, quelle condition sélectionne la remise de 5 % ?",
    options: ["brut &lt; 1000", "brut &gt; 1000", "brut = 0", "remise &gt; 1000"],
    why: ["En dessous de 1000, il n'y a pas de remise.", "Correct : au-dessus de 1000 DH, 5 %.", "Un brut nul n'obtient pas de remise.", "La condition teste le montant brut, pas la remise."],
    hints: ["Le diaporama dit « dépasse 1000 DH ».", "Dépasser signifie strictement supérieur."],
    solution: ["La condition est <code>brut &gt; 1000</code>.", "Si elle est vraie, remise = brut × 0,05 ; sinon remise = 0."],
    explanation: "brut > 1000 → 5 %."
  },
  "fl-07": {
    prompt: "Brut = 1200 DH. Quelle remise calcule l'organigramme ?",
    accept: ["60"],
    hints: ["1200 dépasse 1000, donc la branche 5 % s'exécute.", "1200 × 0,05."],
    solution: ["1200 &gt; 1000, donc remise = 1200 × 0,05 = 60 DH.", "La branche fausse mettrait la remise à 0."]
  },
  "fl-08": {
    prompt: "Brut = 800 DH. Quelle remise calcule l'organigramme ?",
    accept: ["0"],
    hints: ["800 ne dépasse pas 1000.", "La branche fausse met la remise à 0."],
    solution: ["800 &gt; 1000 est faux, donc remise = 0.", "La condition est strictement supérieure à 1000."]
  },
  "fl-09": {
    prompt: "Un organigramme est construit à partir…",
    options: ["du binaire du programme", "de l'algorithme", "des réglages du compilateur", "des seules données d'entrée"],
    why: ["Le binaire est la sortie compilée.", "Correct : le schéma représente l'algorithme.", "Les réglages du compilateur n'ont aucun rapport.", "Les données d'entrée pilotent une exécution, pas le schéma."],
    hints: ["Le schéma est une représentation graphique du flux de contrôle.", "Il est dessiné à partir de l'algorithme, avant le codage."],
    solution: ["Un organigramme est une représentation graphique d'un programme de contrôle, construite à partir de son algorithme.", "Il est dessiné avant la traduction en C."],
    explanation: "Organigramme = algorithme dessiné."
  },
  "fl-10": {
    prompt: "Décris l'organigramme qui lit un entier strictement positif et décide s'il est pair. Nomme chaque symbole dans l'ordre.",
    hints: ["Ovale → parallélogramme → losange → deux parallélogrammes → ovale.", "Le losange teste <code>n mod 2 = 0</code>."],
    solution: ["Ovale : Début.", "Parallélogramme : Lire n.", "Losange : n mod 2 = 0 ?", "Oui → parallélogramme : Écrire « pair » ; Non → parallélogramme : Écrire « impair ».", "Les deux flèches se rejoignent à l'ovale final : Fin."],
    modelAnswer: "Début (ovale) → Lire n (parallélogramme) → n mod 2 = 0 ? (losange) → oui : Écrire \"pair\" (parallélogramme) ; non : Écrire \"impair\" (parallélogramme) → Fin (ovale). Les deux branches de sortie se rejoignent avant l'ovale final.",
    rubric: ["Utilise un ovale pour Début et Fin.", "Utilise un parallélogramme pour Lire et Écrire.", "Utilise un losange pour le test de parité.", "Étiquette les deux flèches de décision oui/non.", "Les deux branches atteignent Fin."]
  },
  "fl-11": {
    prompt: "Quelle condition va dans le losange de décision pair/impair ?",
    options: ["n &gt; 0", "n mod 2 = 0", "n = 2 × n", "n + 2 = 0"],
    why: ["La positivité est un autre test.", "Correct : reste 0 après division par 2.", "Vrai seulement pour n = 0.", "Vrai seulement pour n = −2."],
    hints: ["Pair signifie divisible par 2.", "Utilise le reste."],
    solution: ["Le losange contient <code>n mod 2 = 0</code>.", "Vrai → pair ; faux → impair."],
    explanation: "Test de parité : n mod 2 = 0."
  },
  "fl-12": {
    prompt: "Décris l'organigramme de la règle des projets : un point par projet, plafonné à 4. Quelle forme porte le plafond, et combien de branches le schéma a-t-il besoin ?",
    hints: ["Le plafond est une chaîne de décisions sur le nombre de projets.", "0, 1, 2, 3, 4 ou plus — cinq issues."],
    solution: ["Lis le nombre de projets dans un parallélogramme.", "Utilise une chaîne de losanges testant 0, 1, 2, 3 et 4 ou plus.", "Chaque branche oui mène à un rectangle de traitement attribuant 0–4 points.", "La branche sinon finale attribue 4 points (le plafond).", "Écris les points dans un parallélogramme, puis Fin."],
    modelAnswer: "Lire projets (parallélogramme). Puis une chaîne de décisions : projets = 0 ? → points = 0 ; sinon projets = 1 ? → points = 1 ; sinon projets = 2 ? → points = 2 ; sinon projets = 3 ? → points = 3 ; sinon points = 4 (le plafond). Chaque affectation est dans un rectangle. Les branches se rejoignent à Écrire points (parallélogramme) et Fin (ovale).",
    rubric: ["Lit d'abord le nombre de projets.", "Utilise une chaîne de décisions pour 0–3.", "Le sinon final attribue la valeur plafonnée 4.", "Écrit les points avant Fin."]
  },
  "fl-13": {
    prompt: "Un losange contient <code>brut &gt; 1000</code>. La flèche oui mène à <code>remise ← brut × 0,05</code> ; la flèche non mène à <code>remise ← 0</code>. Quel pseudo-code correspond ?",
    options: ["Si brut &gt; 1000 Alors remise ← 0 Sinon remise ← brut × 0,05", "Si brut &gt; 1000 Alors remise ← brut × 0,05 Sinon remise ← 0", "Tant Que brut &gt; 1000 Faire remise ← 0", "Cas brut vaut 1000 : remise ← 0"],
    why: ["Les branches sont inversées.", "Correct : oui → 5 %, non → 0.", "C'est une boucle, pas une décision.", "Cas teste l'égalité, pas un intervalle."],
    hints: ["Suis d'abord la flèche oui.", "Oui signifie que la condition est vraie."],
    solution: ["Branche oui : <code>remise ← brut × 0,05</code>.", "Branche non : <code>remise ← 0</code>.", "Pseudo-code : <code>Si brut &gt; 1000 Alors remise ← brut × 0,05 Sinon remise ← 0 Fin Si</code>."],
    explanation: "Oui = branche vraie."
  },
  "fl-14": {
    prompt: "Que représente une flèche dans un organigramme ?",
    accept: ["le flux de contrôle", "flux de controle", "l'étape suivante", "la direction"],
    hints: ["Elle relie les symboles.", "Elle montre ce qui s'exécute ensuite."],
    solution: ["La flèche montre le flux de contrôle — quel symbole s'exécute ensuite.", "Les décisions étiquettent leurs flèches oui/non."]
  }
});
