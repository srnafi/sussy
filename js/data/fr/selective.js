/* French text for section IV — Structures sélectives. */
window.FR_EXERCISES = window.FR_EXERCISES || {};
Object.assign(window.FR_EXERCISES, {
  "sel-01": {
    prompt: "Que fait la structure sélective simple quand la condition est fausse ?",
    options: ["Elle exécute le bloc Sinon", "Elle ne fait rien", "Elle répète le test", "Elle arrête le programme"],
    why: ["La forme simple n'a pas de bloc Sinon.", "Correct : les instructions sont ignorées.", "Un si simple ne répète pas.", "Le programme continue après Fin Si."],
    hints: ["La forme simple n'a pas de branche alternative.", "Pense à « si la note est au moins 10, afficher validé »."],
    solution: ["<code>Si c Alors … Fin Si</code> exécute le bloc seulement quand c est vrai.", "Quand c est faux, le contrôle saute à l'instruction après Fin Si."],
    explanation: "Si simple : faire quelque chose ou rien."
  },
  "sel-02": {
    prompt: "Quel mot-clé introduit la branche prise quand la condition est fausse ?",
    options: ["Alors", "Sinon", "Fin Si", "Cas"],
    why: ["Alors introduit la branche vraie.", "Correct : Sinon introduit la branche fausse.", "Fin Si ferme la structure.", "Cas appartient au choix multiple."],
    hints: ["La structure alternative a deux blocs.", "L'un est sous Alors ; l'autre sous…"],
    solution: ["<code>Si c Alors … Sinon … Fin Si</code>.", "Sinon contient les instructions du cas faux."],
    explanation: "Sinon = branche fausse."
  },
  "sel-03": {
    prompt: "Que teste toujours la structure à choix multiple ?",
    options: ["Une variable différente dans chaque branche", "La même variable contre plusieurs valeurs constantes", "Seulement deux valeurs", "Un compteur de boucle"],
    answer: 1,
    why: ["Les branches peuvent tester des choses différentes avec si/sinon-si, mais pas avec Cas.", "Correct : Cas teste une variable contre des constantes.", "Elle peut avoir de nombreuses branches.", "Aucune boucle n'intervient."],
    hints: ["La syntaxe est <code>Cas &lt;variable&gt; vaut …</code>.", "Les branches sont étiquetées par les valeurs de cette variable."],
    solution: ["<code>Cas x vaut 1 : … 2 : … Sinon : … Fin Cas</code> teste x contre des constantes.", "Si chaque branche a besoin d'une variable différente ou d'un intervalle, utilise plutôt une chaîne si/sinon-si."],
    explanation: "Cas teste une variable contre des constantes."
  },
  "sel-04": {
    prompt: "En C, que se passe-t-il si un cas de <code>switch</code> n'a pas de <code>break</code> ?",
    options: ["Le programme s'arrête", "L'exécution tombe dans le cas suivant", "Le cas est ignoré", "Le compilateur le refuse"],
    why: ["Aucun arrêt n'a lieu.", "Correct : le contrôle continue dans les cas suivants.", "Le cas s'exécute, puis tombe dans la suite.", "C'est du C valide, c'est bien pour cela que c'est dangereux."],
    hints: ["break est ce qui sort du switch.", "Sans lui, les instructions du cas suivant s'exécutent aussi."],
    solution: ["Sans <code>break</code>, le contrôle tombe et exécute les instructions de chaque cas suivant jusqu'à un break ou la fin du switch.", "C'est le bug classique du switch."],
    explanation: "Pas de break = fall-through."
  },
  "sel-05": {
    prompt: "Un switch C sur 2 affiche « Tuesday » mais n'a pas de break, suivi des cas 3–7. Quels noms de jours sont affichés après « Tuesday » ?",
    accept: ["mercredi, jeudi, vendredi, samedi, dimanche", "mercredi jeudi vendredi samedi dimanche", "wednesday, thursday, friday, saturday, sunday", "wednesday thursday friday saturday sunday"],
    hints: ["Le fall-through continue dans chaque cas suivant.", "Liste les étiquettes des cas 3 à 7."],
    solution: ["L'exécution commence au cas 2 et affiche Tuesday.", "Sans break, elle continue dans le cas 3 (Wednesday), 4 (Thursday), 5 (Friday), 6 (Saturday) et 7 (Sunday).", "Elle s'arrête à la fin du switch ou à un break."]
  },
  "sel-06": {
    prompt: "Que vaut <code>VRAI ET FAUX</code> ?",
    options: ["VRAI", "FAUX", "Indéfini", "Les deux"],
    why: ["ET exige que les deux côtés soient vrais.", "Correct : un côté faux rend toute l'expression fausse.", "C'est défini.", "Une expression booléenne a une seule valeur."],
    hints: ["ET est strict : les deux doivent être vrais.", "Un côté est faux."],
    solution: ["<code>VRAI ET FAUX</code> vaut FAUX.", "ET ne renvoie vrai que si les deux opérandes sont vrais."],
    explanation: "ET exige les deux côtés."
  },
  "sel-07": {
    prompt: "Que vaut <code>NON VRAI</code> ?",
    accept: ["faux", "false", "0"],
    hints: ["NON inverse la valeur.", "VRAI devient…"],
    solution: ["<code>NON VRAI</code> vaut FAUX.", "NON inverse la valeur booléenne."]
  },
  "sel-08": {
    prompt: "Quelle expression est équivalente à <code>NON (A ET B)</code> ?",
    options: ["(NON A) ET (NON B)", "(NON A) OU (NON B)", "A OU B", "NON A ET B"],
    why: ["C'est l'autre forme de De Morgan, et elle n'est pas équivalente.", "Correct : De Morgan transforme ET en OU.", "Ce n'est pas équivalent.", "Ce n'est pas équivalent."],
    hints: ["De Morgan : nie chaque côté et inverse ET ↔ OU.", "NON (A ET B) = (NON A) ? (NON B)."],
    solution: ["De Morgan : <code>NON (A ET B) = (NON A) OU (NON B)</code>.", "La forme duale est <code>NON (A OU B) = (NON A) ET (NON B)</code>."],
    explanation: "De Morgan transforme ET en OU."
  },
  "sel-09": {
    prompt: "Évalue <code>5 &lt; 3 OU 2 &lt; 4</code>.",
    accept: ["vrai", "true", "1"],
    hints: ["Évalue chaque comparaison.", "L'une est vraie ; OU n'en demande qu'une."],
    solution: ["<code>5 &lt; 3</code> vaut FAUX.", "<code>2 &lt; 4</code> vaut VRAI.", "FAUX OU VRAI vaut VRAI."]
  },
  "sel-10": {
    prompt: "Quelle stratégie trouve correctement le maximum de trois valeurs ?",
    options: ["Comparer a et b, puis comparer le gagnant à c", "Comparer seulement a et b", "Additionner les trois et diviser par 3", "Comparer seulement a et c"],
    why: ["Correct : un champion en cours, défié par chaque valeur restante.", "c n'est jamais considéré.", "C'est une moyenne.", "b n'est jamais considéré."],
    hints: ["Garde un champion et défie-le avec chaque nouvelle valeur.", "Chaque valeur doit être comparée."],
    solution: ["Commence par <code>max ← a</code>.", "Si <code>b &gt; max</code>, mets <code>max ← b</code>.", "Si <code>c &gt; max</code>, mets <code>max ← c</code>.", "max contient maintenant la plus grande valeur."],
    explanation: "Champion en cours, deux comparaisons."
  },
  "sel-11": {
    prompt: "Quel est le maximum de 3, 7 et 5 ?",
    accept: ["7"],
    hints: ["Compare 3 et 7 d'abord.", "Compare ensuite le gagnant à 5."],
    solution: ["max part de 3 ; 7 le bat, donc max = 7.", "5 ne bat pas 7, donc la réponse est 7."]
  },
  "sel-12": {
    prompt: "Quel est le maximum de −5, −1 et −9 ?",
    accept: ["-1", "−1"],
    hints: ["Le plus grand est celui le plus proche de zéro du côté négatif.", "Ne commence pas le champion à 0."],
    solution: ["Commence avec max = −5.", "−1 &gt; −5, donc max = −1.", "−9 n'est pas plus grand, donc la réponse est −1.", "Commencer le champion à 0 renverrait faussement 0."]
  },
  "sel-13": {
    prompt: "Écris une fonction Python <code>maximum(a, b, c)</code> avec un champion en cours. Affiche <code>maximum(3, 7, 5)</code>.",
    hints: ["Commence par champ = a.", "Utilise deux if, pas elif."],
    solution: ["Mets <code>champ = a</code>.", "Si <code>b &gt; champ</code>, mets champ à jour.", "Si <code>c &gt; champ</code>, mets champ à jour.", "Renvoie champ ; pour (3, 7, 5) la sortie est 7."],
    modelAnswer: "def maximum(a, b, c):\n    champ = a\n    if b > champ:\n        champ = b\n    if c > champ:\n        champ = c\n    return champ\n\nprint(maximum(3, 7, 5))  # 7",
    rubric: ["Commence le champion à a.", "Utilise deux comparaisons indépendantes.", "Renvoie le champion.", "La sortie pour (3, 7, 5) est 7."]
  },
  "sel-14": {
    prompt: "Quelle expression teste si un entier n est pair ?",
    options: ["n / 2 == 0", "n % 2 == 0", "n * 2 == 0", "n + 2 == 0"],
    why: ["La division ne donne pas le reste.", "Correct : un nombre pair a un reste 0 quand on le divise par 2.", "Cela teste si n vaut 0.", "Cela teste si n vaut −2."],
    hints: ["Utilise l'opérateur de reste.", "Pair signifie reste 0 après division par 2."],
    solution: ["<code>n % 2 == 0</code> est vrai pour n pair.", "En C, attention aux négatifs : <code>−3 % 2</code> vaut −1, donc teste <code>n % 2 == 0</code> pour pair et <code>n % 2 != 0</code> pour impair."],
    explanation: "n % 2 == 0 signifie pair."
  },
  "sel-15": {
    prompt: "En Python, que vaut <code>−6 % 2</code> ?",
    accept: ["0"],
    hints: ["Le reste Python suit le signe du diviseur.", "−6 est divisible par 2 exactement."],
    solution: ["−6 = −3 × 2 + 0, donc <code>−6 % 2</code> vaut 0.", "Le nombre est pair."]
  },
  "sel-16": {
    prompt: "En C, que vaut <code>−3 % 2</code> ?",
    options: ["1", "−1", "0", "3"],
    why: ["Le reste C prend le signe du dividende.", "Correct : −3 % 2 vaut −1.", "−3 n'est pas divisible par 2.", "Ce n'est pas un reste."],
    hints: ["Le reste C suit le signe du dividende.", "−3 = −1 × 2 − 1."],
    solution: ["<code>−3 % 2</code> vaut −1 en C.", "C'est pourquoi tester <code>n % 2 == 1</code> échoue pour les impairs négatifs ; utilise <code>n % 2 != 0</code>."],
    explanation: "Le reste C peut être négatif."
  },
  "sel-17": {
    prompt: "Écris une fonction Python <code>parity(n)</code> qui renvoie <code>\"even\"</code> ou <code>\"odd\"</code>. Teste <code>parity(−7)</code>.",
    hints: ["Utilise n % 2.", "Renvoie une chaîne dans chaque branche."],
    solution: ["Si <code>n % 2 == 0</code>, renvoie \"even\".", "Sinon renvoie \"odd\".", "<code>parity(−7)</code> renvoie \"odd\"."],
    modelAnswer: "def parity(n):\n    if n % 2 == 0:\n        return \"even\"\n    return \"odd\"\n\nprint(parity(-7))  # odd",
    rubric: ["Utilise le reste par 2.", "Renvoie \"even\" et \"odd\".", "Gère les entrées négatives.", "La sortie pour −7 est odd."]
  },
  "sel-18": {
    prompt: "Quelle structure convient naturellement pour associer un numéro de jour 1–7 à un nom ?",
    options: ["Si simple", "Si/Sinon", "Choix multiple (Cas/switch)", "Boucle Tant Que"],
    answer: 2,
    why: ["Un si simple ne peut pas choisir parmi sept noms.", "Si/Sinon gère deux chemins, pas sept.", "Correct : une variable, plusieurs cas constants.", "Aucune répétition n'est nécessaire."],
    hints: ["Une variable, sept valeurs constantes.", "Le mot-clé du pseudo-code est Cas."],
    solution: ["<code>Cas jour vaut 1 : … 2 : … … Sinon : … Fin Cas</code>.", "Chaque constante correspond à un nom ; Sinon traite les entrées hors bornes."],
    explanation: "Cas/switch associe une variable à plusieurs étiquettes."
  },
  "sel-19": {
    prompt: "Dans la correspondance des jours du cours, quel nom correspond au jour 3 ?",
    accept: ["mercredi", "wednesday"],
    hints: ["Le jour 1 est lundi.", "Compte : 1 lundi, 2 mardi, 3…"],
    solution: ["1 = lundi, 2 = mardi, 3 = mercredi.", "Les numéros de jour de l'exercice commencent à 1."]
  },
  "sel-20": {
    prompt: "Que doit faire un algorithme de nom de jour pour l'entrée 9 ?",
    options: ["Afficher dimanche", "Afficher un message de jour invalide", "Afficher lundi", "Planter"],
    why: ["9 est hors de 1–7.", "Correct : la branche Sinon/default traite les entrées invalides.", "9 n'est pas 1.", "Un algorithme bien écrit le gère proprement."],
    hints: ["La plage valide va de 1 à 7.", "Utilise la branche par défaut."],
    solution: ["La branche Sinon/default de la structure Cas attrape les valeurs hors de 1–7.", "Pour 9, elle doit afficher un message de jour invalide."],
    explanation: "Sinon/default traite les entrées hors bornes."
  },
  "sel-21": {
    prompt: "Écris une fonction Python <code>day_name(n)</code> avec <code>match</code> qui renvoie le nom du jour pour 1–7 et <code>\"Invalid day\"</code> sinon. Teste 3 et 9.",
    hints: ["Utilise match n avec case 1 … case 7.", "Ajoute un cas joker _ pour tout le reste."],
    solution: ["<code>match n:</code> avec les cas 1–7 renvoyant les noms.", "<code>case _:</code> renvoie \"Invalid day\".", "<code>day_name(3)</code> donne Wednesday ; <code>day_name(9)</code> donne Invalid day."],
    modelAnswer: "def day_name(n):\n    match n:\n        case 1: return \"Monday\"\n        case 2: return \"Tuesday\"\n        case 3: return \"Wednesday\"\n        case 4: return \"Thursday\"\n        case 5: return \"Friday\"\n        case 6: return \"Saturday\"\n        case 7: return \"Sunday\"\n        case _: return \"Invalid day\"\n\nprint(day_name(3))  # Wednesday\nprint(day_name(9))  # Invalid day",
    rubric: ["Utilise match/case sur une variable.", "Couvre 1 à 7.", "A un cas joker/par défaut.", "Renvoie les chaînes attendues."]
  },
  "sel-22": {
    prompt: "Quelle condition teste si n appartient à [bas, haut] (bornes incluses) ?",
    options: ["n &gt; bas ET n &lt; haut", "n &gt;= bas ET n &lt;= haut", "n &gt;= bas OU n &lt;= haut", "n == bas ET n == haut"],
    why: ["Cela exclut les deux bornes.", "Correct : des bornes incluses utilisent ≥ et ≤.", "OU est vrai presque partout.", "Vrai seulement si bas == haut == n."],
    hints: ["« Appartient » inclut généralement les bornes.", "Les deux conditions doivent tenir."],
    solution: ["<code>n &gt;= bas ET n &lt;= haut</code>.", "Les deux comparaisons sont jointes par ET car les deux doivent être vraies."],
    explanation: "Intervalle inclusif : ≥ bas et ≤ haut."
  },
  "sel-23": {
    prompt: "10 appartient-il à l'intervalle [1, 10] (bornes incluses) ? Réponds VRAI ou FAUX.",
    accept: ["vrai", "true", "1", "oui"],
    hints: ["La borne supérieure est incluse.", "10 ≤ 10 est vrai."],
    solution: ["10 ≥ 1 et 10 ≤ 10, donc la condition est VRAIE.", "L'intervalle est inclusif."]
  },
  "sel-24": {
    prompt: "7 appartient-il à l'intervalle [7, 3] ? Réponds VRAI ou FAUX, et explique pourquoi.",
    accept: ["faux", "false", "0", "non"],
    hints: ["La borne inférieure est plus grande que la borne supérieure.", "Aucun nombre ne peut satisfaire les deux tests."],
    solution: ["La condition serait <code>n ≥ 7 ET n ≤ 3</code>.", "Aucun nombre ne satisfait les deux, donc l'intervalle est vide et la réponse est FAUX.", "Vérifie que bas ≤ haut avant de tester l'appartenance."]
  },
  "sel-25": {
    prompt: "En C, que renvoie <code>fabs(−3.5)</code> ?",
    accept: ["3.5", "3,5"],
    hints: ["fabs est la valeur absolue en virgule flottante.", "Retire le signe."],
    solution: ["<code>fabs(−3.5)</code> renvoie 3.5.", "Pour les entiers, C utilise <code>abs</code> ; <code>fabs</code> est pour les réels et nécessite <code>math.h</code>."]
  },
  "sel-26": {
    prompt: "Pour <code>ax² + bx + c = 0</code>, quel est le discriminant ?",
    options: ["b² − 4ac", "b² + 4ac", "2a", "−b / 2a"],
    why: ["Correct : Δ = b² − 4ac.", "Le signe du dernier terme est faux.", "2a est le dénominateur des racines.", "C'est la formule de la racine double quand Δ = 0."],
    hints: ["Δ est la quantité sous la racine carrée.", "C'est b au carré moins quatre a c."],
    solution: ["<code>Δ = b² − 4ac</code>.", "Δ &lt; 0 : pas de racine réelle ; Δ = 0 : une ; Δ &gt; 0 : deux."],
    explanation: "Δ = b² − 4ac."
  },
  "sel-27": {
    prompt: "Résous <code>x² − 5x + 6 = 0</code>. Donne les deux racines.",
    accept: ["2 et 3", "2,3", "2, 3", "3 et 2", "3,2", "x=2, x=3"],
    hints: ["Factorise : quels deux nombres se multiplient en 6 et s'additionnent en 5 ?", "2 et 3."],
    solution: ["<code>x² − 5x + 6 = (x − 2)(x − 3)</code>.", "Les racines sont x = 2 et x = 3.", "Vérification : Δ = 25 − 24 = 1, donc les racines sont (5 ± 1)/2."]
  },
  "sel-28": {
    prompt: "Dans l'algorithme du second degré, pourquoi faut-il tester <code>a = 0</code> avant de calculer Δ ?",
    options: ["Parce que Δ serait négatif", "Parce que l'équation est linéaire, pas du second degré, quand a = 0", "Parce que b devient nul", "Parce que les racines sont toujours nulles"],
    why: ["Le signe de Δ n'a rien à voir avec ce cas.", "Correct : diviser par 2a reviendrait à diviser par zéro.", "b est indépendant de a.", "Les racines ne sont pas forcément nulles."],
    hints: ["La formule du second degré divise par 2a.", "Si a est nul, il n'y a pas de terme en x²."],
    solution: ["Si a = 0, l'équation est <code>bx + c = 0</code> — linéaire.", "La formule du second degré diviserait par zéro, donc traite a = 0 d'abord (puis b = 0 séparément)."],
    explanation: "a = 0 change le degré."
  },
  "sel-29": {
    prompt: "Écris une fonction Python <code>solve_quadratic(a, b, c)</code> qui renvoie un tuple de racines réelles. Gère a = 0 et Δ négatif. Teste <code>(1, −5, 6)</code>.",
    hints: ["Gère a == 0 d'abord.", "Calcule Δ ; renvoie () quand Δ < 0.", "Utilise math.sqrt."],
    solution: ["Si a == 0, traite le cas linéaire (renvoie une racine ou un message).", "Calcule Δ = b*b − 4*a*c.", "Si Δ < 0 renvoie () ; si Δ == 0 renvoie une racine ; sinon renvoie les deux.", "Pour (1, −5, 6), les racines sont 2.0 et 3.0."],
    modelAnswer: "import math\n\ndef solve_quadratic(a, b, c):\n    if a == 0:\n        if b == 0:\n            return \"infinite solutions\" if c == 0 else \"no solution\"\n        return (-c / b,)\n    delta = b * b - 4 * a * c\n    if delta < 0:\n        return ()\n    if delta == 0:\n        return (-b / (2 * a),)\n    root = math.sqrt(delta)\n    return ((-b - root) / (2 * a), (-b + root) / (2 * a))\n\nprint(solve_quadratic(1, -5, 6))  # (2.0, 3.0)",
    rubric: ["Gère a = 0 avant la formule.", "Calcule Δ correctement.", "Renvoie aucune racine quand Δ < 0.", "Renvoie les deux racines quand Δ > 0."]
  },
  "sel-30": {
    prompt: "Un algorithme compare un nombre à 100. Quelle structure gère proprement inférieur, supérieur et égal ?",
    options: ["Un seul si simple", "Une chaîne si / sinon-si / sinon", "Une boucle Tant Que", "Une boucle Pour"],
    why: ["Un si simple ne peut pas séparer trois issues.", "Correct : trois branches mutuellement exclusives.", "Aucune répétition n'est nécessaire.", "Aucune répétition n'est nécessaire."],
    hints: ["Il y a trois issues possibles.", "Teste inférieur ; sinon teste supérieur ; sinon égal."],
    solution: ["<code>Si n &lt; 100 Alors … Sinon Si n &gt; 100 Alors … Sinon … Fin Si</code>.", "Le Sinon final est le cas d'égalité."],
    explanation: "Trois issues demandent une chaîne si/sinon-si/sinon."
  },
  "sel-31": {
    prompt: "Dans l'algorithme comparaison100, quel message est affiché pour l'entrée 100 ?",
    accept: ["égal à cent", "egal a cent", "égal", "equal to one hundred", "equal"],
    hints: ["100 n'est ni inférieur ni supérieur.", "Il tombe dans le Sinon final."],
    solution: ["100 n'est pas inférieur à 100 et n'est pas supérieur à 100.", "Le Sinon final affiche que le nombre est égal à cent."]
  },
  "sel-32": {
    prompt: "Écris l'algorithme qui lit un nombre de projets et attribue un point par projet, plafonné à 4 points. Utilise une chaîne si/sinon-si et teste les entrées 0, 2, 4 et 7.",
    hints: ["Points = min(projets, 4) pour des entrées positives ou nulles.", "Une chaîne si/sinon-si peut traiter chaque cas explicitement."],
    solution: ["Lis nbrPjt.", "Si nbrPjt ≤ 0, points = 0.", "Sinon si nbrPjt = 1, points = 1 ; si 2, points = 2 ; si 3, points = 3 ; sinon points = 4.", "Écris les points. Pour 7, le plafond donne 4."],
    modelAnswer: "Algorithme Projets\nVariables nbrPjt, points : entiers\nDébut\n    Écrire(\"Entrez le nombre de projets\")\n    Lire(nbrPjt)\n    Si nbrPjt <= 0 Alors\n        points ← 0\n    Sinon Si nbrPjt = 1 Alors\n        points ← 1\n    Sinon Si nbrPjt = 2 Alors\n        points ← 2\n    Sinon Si nbrPjt = 3 Alors\n        points ← 3\n    Sinon\n        points ← 4\n    Fin Si\n    Écrire(\"Vous avez \", points, \" points\")\nFin",
    rubric: ["Lit le nombre de projets.", "Attribue un point par projet.", "Plafonne le résultat à 4.", "Gère 0 et les valeurs supérieures à 4."]
  }
});
