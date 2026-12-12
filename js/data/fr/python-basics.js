/* French text for the Python basics section. */
window.FR_EXERCISES = window.FR_EXERCISES || {};
Object.assign(window.FR_EXERCISES, {
  "pb-01": {
    prompt: "Qu'est-ce qu'un algorithme ?",
    options: [
      "Un langage de programmation",
      "Une suite ordonnée d'instructions précises qui résout un problème",
      "Le fichier exécutable produit par un compilateur",
      "Une variable stockée en mémoire"
    ],
    why: [
      "Un langage est la notation utilisée pour écrire la solution, pas la solution elle-même.",
      "Correct : un algorithme est une suite précise et ordonnée d'instructions pour accomplir une tâche.",
      "Un exécutable est le résultat de la compilation d'un programme, pas l'algorithme.",
      "Une variable est un emplacement de stockage nommé dans un programme."
    ],
    hints: [
      "Pense à une recette : des ingrédients, des étapes ordonnées, un résultat.",
      "La définition insiste sur des instructions <em>ordonnées</em> et <em>précises</em>."
    ],
    solution: [
      "Un algorithme est une suite finie et ordonnée d'instructions précises qui résout un problème ou accomplit une tâche.",
      "Un programme est cet algorithme traduit dans un langage que l'ordinateur peut exécuter."
    ],
    explanation: "Un algorithme est une suite ordonnée d'instructions précises."
  },
  "pb-02": {
    prompt: "Comment un programme Python arrive-t-il à l'exécution ?",
    options: [
      "Le code source est d'abord compilé en un <code>.exe</code> autonome",
      "Le code source est traduit en bytecode, puis exécuté par la machine virtuelle Python",
      "Le processeur exécute directement le texte source",
      "Aucune traduction n'est nécessaire"
    ],
    why: [
      "Python ne produit pas d'exécutable autonome lors de son exécution normale.",
      "Correct : code source → bytecode → machine virtuelle Python → résultat.",
      "Le processeur exécute du code machine, pas du texte Python.",
      "Tout langage évolué a besoin d'une étape de traduction."
    ],
    hints: [
      "Le diaporama montre quatre étapes : code, bytecode, machine virtuelle, affichage.",
      "Python est généralement décrit comme interprété, pas compilé en .exe."
    ],
    solution: [
      "Python compile d'abord le code source en <strong>bytecode</strong>.",
      "La machine virtuelle Python interprète ensuite ce bytecode et produit l'affichage."
    ],
    explanation: "Source → bytecode → machine virtuelle Python."
  },
  "pb-03": {
    prompt: "Un compilateur lit tout le code source avant l'exécution. Quel type de fichier produit-il ?",
    accept: ["exécutable", "executable", "un exécutable", "fichier exécutable", "code machine", "un fichier exécutable"],
    hints: [
      "Le résultat peut s'exécuter seul, sans le compilateur.",
      "Sous Windows, il se termine généralement par <code>.exe</code>."
    ],
    solution: [
      "Un compilateur produit un fichier <strong>exécutable</strong> contenant du code machine.",
      "Le source est traduit une fois, avant toute exécution."
    ]
  },
  "pb-04": {
    prompt: "Que fait un interpréteur ?",
    options: [
      "Il lit et exécute le code ligne par ligne, sans compilation préalable",
      "Il produit toujours un <code>.exe</code>",
      "Il vérifie seulement l'orthographe des commentaires",
      "Il convertit Python en C"
    ],
    why: [
      "Correct : l'interpréteur lit et exécute le programme progressivement.",
      "Produire un exécutable autonome est le rôle d'un compilateur, pas d'un interpréteur.",
      "Un interpréteur exécute les instructions ; il ne se limite pas à vérifier le texte.",
      "L'interpréteur Python ne traduit pas le programme en C."
    ],
    hints: [
      "Le mot clé est <em>ligne par ligne</em>.",
      "Aucun exécutable séparé n'est créé d'abord."
    ],
    solution: [
      "Un interpréteur lit le source et exécute les instructions une par une.",
      "Python combine les deux idées : il compile en bytecode, puis interprète le bytecode."
    ],
    explanation: "L'interprétation exécute le code sans compilation autonome préalable."
  },
  "pb-05": {
    prompt: "D'où vient le nom <em>Python</em> ?",
    options: [
      "Du serpent",
      "De Monty Python, une troupe comique britannique",
      "Du surnom du créateur",
      "D'un mythe grec"
    ],
    why: [
      "Le serpent a inspiré le logo, pas le nom.",
      "Correct : Guido van Rossum l'a nommé d'après Monty Python.",
      "Le créateur est Guido van Rossum ; Python n'était pas son surnom.",
      "Le nom n'a pas d'origine mythologique."
    ],
    hints: [
      "C'est une référence à la culture populaire, pas à la zoologie.",
      "Le diaporama le dit explicitement : pas le serpent."
    ],
    solution: [
      "Python est nommé d'après la troupe comique britannique <strong>Monty Python</strong>.",
      "L'association au serpent est venue plus tard, avec le logo."
    ],
    explanation: "Nommé d'après Monty Python, pas le serpent."
  },
  "pb-06": {
    prompt: "Qui a publié la première version publique de Python en 1991 ?",
    accept: ["Guido van Rossum", "Guido Van Rossum", "guido van rossum", "Van Rossum"],
    hints: [
      "Son prénom est Guido.",
      "La Python Software Foundation a été créée plus tard, en 2001."
    ],
    solution: [
      "Guido van Rossum a publié la première version publique de Python en 1991.",
      "La Python Software Foundation (PSF) a été créée en 2001 pour soutenir le langage."
    ]
  },
  "pb-07": {
    prompt: "Quelle affirmation sur les variables Python est vraie ?",
    options: [
      "Chaque variable doit être déclarée avec son type avant utilisation",
      "Un nom peut désigner des valeurs de types différents au cours du même programme",
      "Une variable ne peut stocker que des nombres",
      "Le type d'une variable est fixé pour tout le programme"
    ],
    why: [
      "Python n'a pas de déclaration de type séparée : l'affectation crée le nom.",
      "Correct : Python est à typage dynamique, le type suit la valeur courante.",
      "Des chaînes, listes, dictionnaires et bien d'autres valeurs peuvent être stockés.",
      "Le type peut changer lors d'une nouvelle affectation."
    ],
    hints: [
      "Le diaporama qualifie Python de langage à <em>typage dynamique</em>.",
      "Le type vient de la valeur affectée, pas d'une déclaration."
    ],
    solution: [
      "L'affectation crée la variable : <code>x = 3</code> lie le nom à un entier.",
      "Un <code>x = \"hello\"</code> ultérieur relie le même nom à une chaîne ; aucune déclaration n'est nécessaire."
    ],
    explanation: "Python est à typage dynamique."
  },
  "pb-08": {
    prompt: "Quel nom est un nom de variable Python valide ?",
    options: ["<code>2note</code>", "<code>note_2</code>", "<code>note-2</code>", "<code>for</code>"],
    why: [
      "Un nom ne peut pas commencer par un chiffre.",
      "Correct : lettres, chiffres et tirets bas sont autorisés, et il ne commence pas par un chiffre.",
      "Le tiret n'est pas autorisé dans un identifiant.",
      "<code>for</code> est un mot réservé."
    ],
    hints: [
      "Caractères autorisés : lettres, chiffres et tiret bas.",
      "Le premier caractère ne peut pas être un chiffre, et les mots réservés sont interdits."
    ],
    solution: [
      "<code>note_2</code> est valide.",
      "Les autres enfreignent une règle : chiffre initial, tiret, ou mot réservé."
    ],
    explanation: "Lettres, chiffres et tirets bas ; pas de chiffre initial ; pas de mot réservé."
  },
  "pb-09": {
    prompt: "Python est sensible à la casse. <code>X</code> et <code>x</code> sont-ils la même variable ?",
    accept: ["non", "no", "faux", "false", "différentes", "deux variables différentes"],
    hints: [
      "Sensible à la casse signifie que majuscules et minuscules sont distinctes.",
      "Le diaporama affirme que <code>X</code> et <code>x</code> sont deux variables."
    ],
    solution: [
      "Non. <code>X</code> et <code>x</code> sont deux noms différents.",
      "Affecter à l'un ne modifie pas l'autre."
    ]
  },
  "pb-10": {
    prompt: "Quel est le rôle de l'indentation en Python ?",
    options: [
      "C'est une décoration facultative",
      "Elle définit les blocs d'instructions",
      "Elle marque la fin de chaque instruction",
      "Elle déclare le type d'une variable"
    ],
    why: [
      "L'indentation fait partie de la syntaxe, ce n'est pas une décoration.",
      "Correct : les lignes indentées forment un bloc, comme les accolades en C.",
      "La fin d'une instruction est la fin de la ligne, pas l'indentation.",
      "Les types ne se déclarent pas en Python."
    ],
    hints: [
      "Python n'a pas de blocs <code>{ … }</code>.",
      "Le diaporama dit que les blocs sont délimités par l'indentation."
    ],
    solution: [
      "L'indentation regroupe les instructions en un bloc.",
      "Un niveau d'indentation cohérent est obligatoire ; il remplace les accolades."
    ],
    explanation: "L'indentation définit les blocs."
  },
  "pb-11": {
    prompt: "Lequel n'est <em>pas</em> un type Python standard présenté dans le chapitre ?",
    options: ["<code>int</code>", "<code>float</code>", "<code>str</code>", "<code>integer</code>"],
    why: [
      "<code>int</code> stocke les nombres entiers.",
      "<code>float</code> stocke les nombres réels.",
      "<code>str</code> stocke les chaînes de caractères.",
      "Correct : <code>integer</code> n'est pas un nom de type Python ; le type est <code>int</code>."
    ],
    hints: [
      "Trois de ces noms sont de vrais types intégrés.",
      "Le type entier a un nom de trois lettres."
    ],
    solution: [
      "Les types intégrés sont <code>int</code>, <code>float</code>, <code>str</code>, <code>bool</code>, <code>list</code>, <code>set</code> et <code>dict</code>.",
      "<code>integer</code> n'est pas un type Python."
    ],
    explanation: "Le type est int, pas integer."
  },
  "pb-12": {
    prompt: "Que renvoie <code>type(3.14)</code> ?",
    accept: ["float", "<class 'float'>", "class 'float'", "<class \"float\">"],
    hints: [
      "La valeur possède une partie décimale.",
      "Utilise le nom intégré du type à virgule flottante."
    ],
    solution: [
      "<code>type(3.14)</code> renvoie <code>&lt;class 'float'&gt;</code>.",
      "La valeur 3.14 est un nombre à virgule flottante, donc son type est <code>float</code>."
    ]
  },
  "pb-13": {
    prompt: "Quel est le type de <code>True</code> ?",
    options: ["<code>int</code>", "<code>bool</code>", "<code>str</code>", "<code>float</code>"],
    why: [
      "Bien que bool soit une sous-classe de int, le type affiché est bool.",
      "Correct : <code>True</code> et <code>False</code> sont des booléens.",
      "Une chaîne aurait besoin de guillemets : <code>\"True\"</code>.",
      "Un float aurait besoin d'un point décimal."
    ],
    hints: [
      "Les deux valeurs booléennes sont <code>True</code> et <code>False</code>.",
      "Le nom du type est l'abréviation de <em>boolean</em>."
    ],
    solution: [
      "<code>type(True)</code> vaut <code>&lt;class 'bool'&gt;</code>.",
      "Les booléens proviennent des comparaisons et des opérateurs logiques."
    ],
    explanation: "True est un bool."
  },
  "pb-14": {
    prompt: "Qu'affiche <code>print(\"Bonjour, S1 !\")</code> ?",
    accept: ["Bonjour, S1 !", "Bonjour, S1!", "Bonjour S1 !", "Bonjour S1!"],
    hints: [
      "Le texte entre guillemets est affiché tel quel.",
      "Aucune variable n'intervient ici."
    ],
    solution: [
      "Il affiche <code>Bonjour, S1 !</code>.",
      "<code>print</code> écrit ses arguments dans la console."
    ]
  },
  "pb-15": {
    prompt: "Quel type <code>input()</code> renvoie-t-il toujours ?",
    options: ["<code>int</code>", "<code>float</code>", "<code>str</code>", "<code>bool</code>"],
    why: [
      "Même des chiffres sont renvoyés sous forme de texte, pas d'int.",
      "Un décimal reste du texte tant qu'il n'est pas converti.",
      "Correct : input renvoie toujours une chaîne.",
      "Le résultat est du texte, pas un booléen."
    ],
    hints: [
      "L'utilisateur peut taper n'importe quoi, y compris des lettres.",
      "Le diaporama insiste sur la conversion explicite."
    ],
    solution: [
      "<code>input()</code> renvoie toujours un <code>str</code>.",
      "Utilise <code>int(input())</code> ou <code>float(input())</code> pour calculer avec la réponse."
    ],
    explanation: "input() renvoie une chaîne."
  },
  "pb-16": {
    prompt: "Quelle fonction intégrée convertit le texte renvoyé par <code>input()</code> en entier ?",
    accept: ["int", "int()", "int(input())", "la fonction int"],
    hints: [
      "La fonction porte le nom du type entier.",
      "Elle fait partie de la même famille que <code>float()</code> et <code>str()</code>."
    ],
    solution: [
      "Utilise <code>int(input())</code>.",
      "La fonction analyse le texte et renvoie un entier."
    ]
  },
  "pb-17": {
    prompt: "Quelle ligne construit correctement une f-string qui insère <code>nom</code> ?",
    options: [
      "<code>print(f\"Bonjour {nom}\")</code>",
      "<code>print(\"Bonjour {nom}\")</code>",
      "<code>print(f(\"Bonjour {nom}\"))</code>",
      "<code>print(f\"Bonjour nom\")</code>"
    ],
    why: [
      "Correct : le préfixe <code>f</code> active l'interpolation.",
      "Sans le préfixe, les accolades sont affichées littéralement.",
      "Le <code>f</code> est un préfixe dans la chaîne, pas un appel de fonction.",
      "Sans accolades autour de <code>nom</code>, le mot est affiché littéralement."
    ],
    hints: [
      "Le préfixe se place juste avant le guillemet ouvrant.",
      "Le nom de la variable doit être entre accolades."
    ],
    solution: [
      "<code>print(f\"Bonjour {nom}\")</code> insère la valeur de <code>nom</code>.",
      "Le préfixe <code>f</code> et les accolades sont tous deux nécessaires."
    ],
    explanation: "f-string : préfixe f + accolades autour de l'expression."
  },
  "pb-18": {
    prompt: "Qu'affiche ce programme ?",
    code: "a = 5\nb = a\na = 9\nprint(b)",
    accept: ["5", "cinq"],
    hints: [
      "L'affectation <code>b = a</code> copie la valeur courante de <code>a</code>.",
      "Changer <code>a</code> ensuite ne change pas <code>b</code>."
    ],
    solution: [
      "Après <code>b = a</code>, <code>b</code> vaut 5.",
      "Ensuite <code>a</code> devient 9, mais <code>b</code> garde sa propre valeur : l'affichage est 5."
    ]
  },
  "pb-19": {
    prompt: "Écris un programme qui demande le nom et l'âge d'un étudiant, puis affiche : <code>Bonjour Anas, vous avez 18 ans, bienvenue à l'université !</code> (avec les valeurs réelles).",
    hints: [
      "Lis le nom avec <code>input()</code> et convertis l'âge avec <code>int()</code>.",
      "Une f-string garde la phrase lisible : <code>f\"Bonjour {nom}, …\"</code>."
    ],
    solution: [
      "Lis le nom comme texte et l'âge comme entier.",
      "Construis la phrase avec une f-string pour insérer les deux variables.",
      "Affiche le résultat."
    ],
    modelAnswer: "nom = input(\"Votre nom : \")\nage = int(input(\"Votre âge : \"))\nprint(f\"Bonjour {nom}, vous avez {age} ans, bienvenue à l'université !\")",
    rubric: [
      "Le nom est lu avec <code>input()</code> et conservé comme chaîne.",
      "L'âge est converti avec <code>int()</code> avant utilisation.",
      "La phrase finale insère les deux valeurs, idéalement avec une f-string."
    ]
  },
  "pb-20": {
    prompt: "Écris un programme qui lit deux entiers et affiche leur somme et leur produit.",
    hints: [
      "Convertis les deux saisies avec <code>int()</code>.",
      "Calcule la somme et le produit avant de les afficher."
    ],
    solution: [
      "Lis <code>a</code> et <code>b</code> comme entiers.",
      "Calcule <code>a + b</code> et <code>a * b</code>.",
      "Affiche les deux résultats avec des libellés clairs."
    ],
    modelAnswer: "a = int(input(\"a : \"))\nb = int(input(\"b : \"))\nprint(\"somme =\", a + b)\nprint(\"produit =\", a * b)",
    rubric: [
      "Les deux valeurs sont lues et converties en entiers.",
      "La somme utilise <code>+</code> et le produit utilise <code>*</code>.",
      "Les deux résultats sont affichés."
    ]
  },
  "pb-21": {
    prompt: "Écris un programme qui lit une température en Celsius et l'affiche en Fahrenheit. La formule est <code>F = C × 9 / 5 + 32</code>.",
    hints: [
      "Utilise <code>float(input())</code> : la température peut avoir une partie décimale.",
      "Garde la multiplication avant la division, ou utilise directement <code>9 / 5</code>."
    ],
    solution: [
      "Lis la valeur Celsius comme float.",
      "Applique <code>f = c * 9 / 5 + 32</code>.",
      "Affiche la valeur Fahrenheit."
    ],
    modelAnswer: "c = float(input(\"Température en °C : \"))\nf = c * 9 / 5 + 32\nprint(f\"{c} °C = {f} °F\")",
    rubric: [
      "La saisie est convertie avec <code>float()</code>.",
      "La formule multiplie par 9, divise par 5, puis ajoute 32.",
      "La valeur convertie est affichée."
    ]
  },
  "pb-22": {
    prompt: "Qu'affiche ce programme ?",
    code: "X2 = 2\nX3 = X2 + 10\nX1 = 4\nX4 = X1\nX2 = X2 * X4\nX3 = X2 + 5\nX1 = 10 + 4 + X3\nX3 = X1 + X2 + X4\nprint(X1, X2, X3, X4)",
    accept: ["27 8 39 4", "27, 8, 39, 4", "27,8,39,4"],
    hints: [
      "Trace les variables ligne par ligne ; chaque affectation écrase la valeur précédente.",
      "Après les quatre premières lignes : X2 = 2, X3 = 12, X1 = 4, X4 = 4."
    ],
    solution: [
      "X2 = 2, X3 = 12, X1 = 4, X4 = 4.",
      "X2 = 2 × 4 = 8 ; X3 = 8 + 5 = 13 ; X1 = 10 + 4 + 13 = 27 ; X3 = 27 + 8 + 4 = 39.",
      "Le programme affiche <code>27 8 39 4</code>."
    ]
  },
  "pb-23": {
    prompt: "Que fait <code>a = b = 5</code> ?",
    options: [
      "Elle donne la valeur 5 à <code>a</code> et à <code>b</code>",
      "Elle donne 5 uniquement à <code>b</code>",
      "C'est une erreur de syntaxe",
      "Elle donne 5 à <code>a</code> et laisse <code>b</code> indéfini"
    ],
    why: [
      "Correct : l'affectation est évaluée de droite à gauche, donc les deux noms reçoivent 5.",
      "Les deux noms sont affectés.",
      "La forme est valide en Python.",
      "Les deux noms existent après la ligne."
    ],
    hints: [
      "L'affectation est évaluée de droite à gauche.",
      "La même valeur est liée aux deux noms."
    ],
    solution: [
      "<code>a = b = 5</code> lie d'abord <code>b</code> à 5, puis <code>a</code> à la même valeur.",
      "Les deux variables valent maintenant 5."
    ],
    explanation: "L'affectation multiple donne la même valeur à plusieurs noms."
  },
  "pb-24": {
    prompt: "Explique la différence entre compilation et interprétation, et précise où se situe Python.",
    hints: [
      "L'une traduit tout avant l'exécution ; l'autre exécute progressivement.",
      "Python produit d'abord du bytecode, puis l'interprète."
    ],
    solution: [
      "Un compilateur lit tout le source avant l'exécution et produit un fichier exécutable.",
      "Un interpréteur lit et exécute le code ligne par ligne, sans exécutable préalable.",
      "Python compile le source en bytecode, puis la machine virtuelle interprète ce bytecode."
    ],
    modelAnswer: "Un compilateur traduit tout le programme source avant l'exécution et produit un exécutable autonome contenant du code machine. Un interpréteur lit le programme et l'exécute progressivement, sans produire d'exécutable séparé. Python se situe entre les deux : il compile d'abord le source en bytecode, puis la machine virtuelle Python interprète ce bytecode.",
    rubric: [
      "La compilation est décrite comme une traduction complète avant exécution, produisant un exécutable.",
      "L'interprétation est décrite comme une exécution progressive sans exécutable préalable.",
      "Python est bien situé : source → bytecode → machine virtuelle."
    ]
  }
});
