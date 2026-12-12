/* French text for the functions section. */
window.FR_EXERCISES = window.FR_EXERCISES || {};
Object.assign(window.FR_EXERCISES, {
  "pf-01": {
    prompt: "Quel mot-clé définit une fonction en Python ?",
    options: ["<code>def</code>", "<code>function</code>", "<code>fun</code>", "<code>lambda</code>"],
    why: [
      "Correct : <code>def</code> commence une définition de fonction.",
      "<code>function</code> n'est pas un mot-clé Python.",
      "<code>fun</code> n'est pas un mot-clé Python.",
      "<code>lambda</code> crée une fonction anonyme, mais les définitions nommées du chapitre utilisent <code>def</code>."
    ],
    hints: [
      "La ligne de déclaration du diaporama commence par un mot-clé de trois lettres.",
      "Il est suivi du nom de la fonction et de parenthèses."
    ],
    solution: [
      "<code>def nom_fonction(paramètres):</code> définit une fonction.",
      "Le corps est indenté sous les deux-points."
    ],
    explanation: "def définit une fonction nommée."
  },
  "pf-02": {
    prompt: "Quel mot-clé renvoie une valeur depuis une fonction ?",
    accept: ["return", "le mot-clé return", "return()"],
    hints: [
      "C'est le même mot que dans le modèle de déclaration du diaporama.",
      "La valeur suit le mot-clé."
    ],
    solution: [
      "<code>return</code> termine la fonction et envoie la valeur à l'appelant.",
      "Une fonction peut renvoyer plusieurs valeurs séparées par des virgules."
    ]
  },
  "pf-03": {
    prompt: "Que renvoie une fonction qui ne contient aucun <code>return</code> ?",
    options: ["0", "<code>None</code>", "<code>False</code>", "Cela lève une erreur"],
    why: [
      "Python ne renvoie pas 0 par défaut.",
      "Correct : la valeur de retour implicite est <code>None</code>.",
      "L'absence de valeur de retour n'est pas un booléen.",
      "Une fonction sans return est valide."
    ],
    hints: [
      "Python a une valeur spéciale signifiant « aucune valeur ».",
      "Une procédure est une fonction qui ne renvoie aucun résultat."
    ],
    solution: [
      "L'exécution atteint la fin du corps sans <code>return</code>.",
      "L'appel vaut <code>None</code>."
    ],
    explanation: "Pas de return → None."
  },
  "pf-04": {
    prompt: "Qu'est-ce qu'une procédure, dans le vocabulaire du chapitre ?",
    options: [
      "Une fonction qui ne renvoie aucun résultat",
      "Une fonction avec plus d'un paramètre",
      "Une fonction définie dans une autre fonction",
      "Une variable stockée dans un dictionnaire"
    ],
    why: [
      "Correct : le diaporama définit une procédure comme une fonction qui ne renvoie aucun résultat.",
      "Le nombre de paramètres ne définit pas une procédure.",
      "Les définitions imbriquées sont un autre concept.",
      "C'est une référence de fonction, pas une procédure."
    ],
    hints: [
      "La différence porte sur le résultat, pas sur les paramètres.",
      "Une procédure effectue une action, comme afficher."
    ],
    solution: [
      "Une procédure est une fonction qui effectue une action sans renvoyer de valeur.",
      "En Python, elle renvoie <code>None</code>."
    ],
    explanation: "Procédure = aucun résultat renvoyé."
  },
  "pf-05": {
    prompt: "Qu'affiche ce programme ?",
    code: "def Carre(x):\n    z = x ** 2\n    return z\n\nprint(Carre(3))",
    accept: ["9", "neuf"],
    hints: [
      "L'argument 3 est lié à x.",
      "<code>x ** 2</code> est le carré de 3."
    ],
    solution: [
      "<code>Carre(3)</code> calcule 3² = 9.",
      "La valeur renvoyée est affichée."
    ]
  },
  "pf-06": {
    prompt: "Quand une fonction renvoie plusieurs valeurs séparées par des virgules, quel type l'appelant reçoit-il ?",
    options: ["Une liste", "Un tuple", "Un dictionnaire", "Un ensemble"],
    why: [
      "Les valeurs ne sont pas entourées de crochets.",
      "Correct : plusieurs valeurs de retour sont regroupées dans un tuple.",
      "Aucune clé n'intervient.",
      "Le résultat conserve l'ordre et les doublons, contrairement à un ensemble."
    ],
    hints: [
      "Les valeurs reviennent sous la forme d'un seul objet.",
      "C'est le même type que celui utilisé par l'affectation multiple."
    ],
    solution: [
      "<code>return a, b</code> renvoie le tuple <code>(a, b)</code>.",
      "L'appelant peut le déballer : <code>q, r = division(a, b)</code>."
    ],
    explanation: "Retours multiples → tuple."
  },
  "pf-07": {
    prompt: "Avec <code>def division(a, b): return a // b, a % b</code>, quel quotient renvoie <code>division(5784, 654)</code> ?",
    accept: ["8", "huit"],
    hints: [
      "Le quotient est la première valeur renvoyée.",
      "654 × 8 = 5232, et 654 × 9 dépasse 5784."
    ],
    solution: [
      "<code>5784 // 654</code> vaut 8.",
      "Le reste est <code>5784 − 5232 = 552</code> ; la fonction renvoie <code>(8, 552)</code>."
    ]
  },
  "pf-08": {
    prompt: "Avec <code>def division(x, y=1): return x / y</code>, que renvoie <code>division(10)</code> ?",
    options: ["10.0", "1", "Une erreur", "10"],
    why: [
      "Correct : y prend sa valeur par défaut 1, et <code>/</code> renvoie un float.",
      "1 est la valeur par défaut de y, pas le résultat.",
      "L'appel est valide car y a une valeur par défaut.",
      "Le résultat de <code>/</code> est un float, 10.0."
    ],
    hints: [
      "L'argument omis utilise sa valeur par défaut.",
      "<code>10 / 1</code> utilise la division vraie."
    ],
    solution: [
      "<code>y</code> vaut 1 par défaut, donc l'appel calcule <code>10 / 1</code>.",
      "La division vraie renvoie 10.0."
    ],
    explanation: "Défaut y=1 ; / donne un float."
  },
  "pf-09": {
    prompt: "Avec <code>def plus_fois(a=0, b=0, c=0): return (a + b) * c</code>, que renvoie <code>plus_fois(c=5, b=3)</code> ?",
    options: ["0", "15", "8", "Une erreur"],
    why: [
      "a et b ne sont pas tous deux nuls après application des arguments nommés.",
      "Correct : a=0, b=3, c=5, donc (0 + 3) × 5 = 15.",
      "8 viendrait d'une autre expression.",
      "Les arguments nommés peuvent être passés dans le désordre."
    ],
    hints: [
      "Les arguments nommés remplissent b et c ; a garde sa valeur par défaut 0.",
      "Calcule <code>(a + b) * c</code> avec a=0, b=3, c=5."
    ],
    solution: [
      "L'appel fixe b = 3 et c = 5 ; a reste 0.",
      "<code>(0 + 3) * 5 = 15</code>."
    ],
    explanation: "Les arguments nommés remplissent par nom."
  },
  "pf-10": {
    prompt: "Quand un appel mélange arguments positionnels et nommés, quelle règle s'applique ?",
    options: [
      "Les arguments nommés doivent venir en premier",
      "Les arguments positionnels doivent venir en premier",
      "L'ordre n'a aucune importance",
      "Les mélanger est interdit"
    ],
    why: [
      "Les arguments nommés viennent après les positionnels.",
      "Correct : tous les arguments positionnels s'écrivent avant les nommés.",
      "L'ordre compte quand les deux types sont utilisés.",
      "Le mélange est autorisé, avec la partie positionnelle d'abord."
    ],
    hints: [
      "Python doit savoir quelles valeurs remplissent les premiers paramètres.",
      "La partie nommée vient après la partie non nommée."
    ],
    solution: [
      "Les arguments positionnels remplissent les paramètres de gauche à droite.",
      "Les arguments nommés suivent : <code>plus_fois(2, c=5, b=3)</code>."
    ],
    explanation: "Positionnels d'abord, nommés ensuite."
  },
  "pf-11": {
    prompt: "Que collecte <code>*args</code> dans une fonction ?",
    options: ["Une liste des arguments positionnels supplémentaires", "Un tuple des arguments positionnels supplémentaires", "Un dictionnaire des arguments nommés", "Le premier argument seulement"],
    why: [
      "Les valeurs collectées ne sont pas une liste.",
      "Correct : <code>*args</code> regroupe les arguments positionnels restants dans un tuple.",
      "Les arguments nommés sont collectés par <code>**kwargs</code>.",
      "Il collecte toutes les valeurs positionnelles supplémentaires, pas seulement la première."
    ],
    hints: [
      "Le même type que celui produit par un retour multiple.",
      "<code>**kwargs</code> gère les arguments nommés."
    ],
    solution: [
      "<code>def somme(x, *autres)</code> lie le premier argument positionnel à x.",
      "Les suivants sont regroupés dans le tuple <code>autres</code>."
    ],
    explanation: "*args → tuple des positionnels."
  },
  "pf-12": {
    prompt: "Que renvoie <code>somme(10, 2, 5)</code> ?",
    code: "def somme(x, *autres):\n    for elt in autres:\n        x += elt\n    return x",
    accept: ["17", "dix-sept", "dix sept"],
    hints: [
      "x commence à 10 ; le tuple <code>autres</code> vaut (2, 5).",
      "Ajoute chaque élément du tuple à x."
    ],
    solution: [
      "x = 10, autres = (2, 5).",
      "10 + 2 = 12, puis 12 + 5 = 17."
    ]
  },
  "pf-13": {
    prompt: "Avec <code>def produit(a, b, c): return a * b * c</code>, que renvoie <code>produit(*[1, 3, 5])</code> ?",
    accept: ["15", "quinze"],
    hints: [
      "<code>*</code> dans l'appel déballe la liste en trois arguments.",
      "Calcule 1 × 3 × 5."
    ],
    solution: [
      "La liste est déballée en a=1, b=3, c=5.",
      "Le produit vaut 15."
    ]
  },
  "pf-14": {
    prompt: "Que force un <code>*</code> seul dans <code>def somme(*, a, b)</code> ?",
    options: [
      "Les paramètres a et b doivent être passés par nom",
      "Les paramètres a et b doivent être passés positionnellement",
      "La fonction n'accepte aucun argument",
      "La fonction renvoie un tuple"
    ],
    why: [
      "Correct : tout ce qui suit le <code>*</code> seul est réservé aux arguments nommés.",
      "C'est l'inverse : les appels positionnels sont rejetés.",
      "La fonction accepte a et b, mais seulement par nom.",
      "Le type de retour est indépendant de la signature."
    ],
    hints: [
      "Le <code>*</code> seul n'est suivi d'aucun nom de paramètre.",
      "<code>somme(2, 3)</code> lève une erreur ; <code>somme(a=2, b=3)</code> fonctionne."
    ],
    solution: [
      "Un <code>*</code> seul marque la fin des paramètres positionnels.",
      "<code>a</code> et <code>b</code> ne peuvent être fournis que comme arguments nommés."
    ],
    explanation: "* seul → paramètres réservés aux noms."
  },
  "pf-15": {
    prompt: "Que collecte <code>**kwargs</code> dans une fonction ?",
    options: ["Un tuple d'arguments positionnels", "Une liste de noms", "Un dictionnaire d'arguments nommés", "Un ensemble de valeurs"],
    why: [
      "Les arguments positionnels sont collectés par <code>*args</code>.",
      "Il collecte des paires nom/valeur, pas une liste de noms.",
      "Correct : <code>**kwargs</code> regroupe les arguments nommés dans un dictionnaire.",
      "Le résultat est un dictionnaire."
    ],
    hints: [
      "Chaque argument nommé a un nom et une valeur.",
      "Cette paire est exactement une entrée de dictionnaire."
    ],
    solution: [
      "<code>**kwargs</code> reçoit les arguments nommés supplémentaires sous forme de dictionnaire.",
      "Parcours avec <code>kwargs.items()</code> pour voir chaque nom et sa valeur."
    ],
    explanation: "**kwargs → dict."
  },
  "pf-16": {
    prompt: "Qu'affiche cet appel ?",
    code: "def dire_bonjour(**kwargs):\n    for key, value in kwargs.items():\n        print(key, value, end=\" \")\n\ndire_bonjour(nom=\"serhane\", prenom=\"khadija\")",
    accept: ["nom serhane prenom khadija", "nom serhane prenom khadija "],
    hints: [
      "<code>kwargs</code> vaut <code>{\"nom\": \"serhane\", \"prenom\": \"khadija\"}</code>.",
      "<code>items()</code> donne chaque clé avec sa valeur ; <code>end=\" \"</code> garde tout sur une ligne."
    ],
    solution: [
      "La boucle visite <code>(\"nom\", \"serhane\")</code>, puis <code>(\"prenom\", \"khadija\")</code>.",
      "Chaque paire s'affiche clé, espace, valeur, espace : <code>nom serhane prenom khadija</code>."
    ]
  },
  "pf-17": {
    prompt: "Une fonction reçoit un entier et relie son paramètre à une nouvelle valeur. Que devient la variable de l'appelant ?",
    options: [
      "Elle garde sa valeur d'origine",
      "Elle reçoit la nouvelle valeur",
      "Elle devient <code>None</code>",
      "Cela lève une erreur"
    ],
    why: [
      "Correct : le paramètre est une copie locale de la valeur ; le relier à autre chose ne touche pas l'appelant.",
      "La nouvelle liaison n'existe qu'à l'intérieur de la fonction.",
      "La variable de l'appelant est inchangée.",
      "Aucune erreur ne se produit."
    ],
    hints: [
      "Le diaporama parle de <em>passage par valeur</em>.",
      "Un entier est immuable ; la fonction modifie une copie."
    ],
    solution: [
      "La fonction reçoit la valeur, pas la variable de l'appelant.",
      "Relier le paramètre à une autre valeur ne change que le nom local, donc la variable de l'appelant garde sa valeur."
    ],
    explanation: "Passage par valeur : l'appelant garde sa valeur."
  },
  "pf-18": {
    prompt: "Qu'affiche ce programme ?",
    code: "def ajoute(a):\n    a = a + 1\n    return a\n\nb = 5\najoute(b)\nprint(b)",
    accept: ["5", "cinq"],
    hints: [
      "La fonction renvoie 6, mais la valeur de retour n'est pas stockée.",
      "Le paramètre <code>a</code> est une copie locale."
    ],
    solution: [
      "<code>ajoute(b)</code> renvoie 6 mais ne modifie pas b.",
      "Le programme affiche 5."
    ]
  },
  "pf-19": {
    prompt: "Qu'est-ce qu'un callback ?",
    options: [
      "Une fonction passée en argument à une autre fonction",
      "Une fonction qui s'appelle elle-même",
      "Une variable déclarée avec <code>global</code>",
      "Une fonction qui ne renvoie rien"
    ],
    why: [
      "Correct : la fonction receveuse la rappelle plus tard.",
      "Une fonction qui s'appelle elle-même est une récursion.",
      "<code>global</code> concerne la portée, pas les callbacks.",
      "C'est une procédure."
    ],
    hints: [
      "La fonction est utilisée comme valeur dans la liste des arguments.",
      "Le diaporama passe <code>somme</code> et <code>produit</code> à <code>operation</code>."
    ],
    solution: [
      "Un callback est une fonction passée en paramètre.",
      "La fonction extérieure l'appelle, éventuellement pour choisir entre plusieurs comportements."
    ],
    explanation: "Callback = fonction passée en argument."
  },
  "pf-20": {
    prompt: "Qu'affiche <code>operation(3, 5, somme)</code> ?",
    code: "def somme(a, b):\n    return a + b\n\ndef operation(a, b, fonction):\n    print(fonction(a, b))",
    accept: ["8", "huit"],
    hints: [
      "Le troisième argument est la fonction <code>somme</code>.",
      "<code>operation</code> appelle <code>fonction(a, b)</code>, donc calcule 3 + 5."
    ],
    solution: [
      "Le callback <code>somme</code> est appelé avec 3 et 5.",
      "Il renvoie 8, qui est affiché."
    ]
  },
  "pf-21": {
    prompt: "Avec <code>operation = {\"add\": somme, \"mul\": produit}</code>, que renvoie <code>operation[\"mul\"](4, 5)</code> ?",
    options: ["9", "20", "45", "Une erreur"],
    why: [
      "9 est la somme, sélectionnée par <code>\"add\"</code>.",
      "Correct : la clé sélectionne <code>produit</code>, et 4 × 5 = 20.",
      "Les valeurs sont multipliées, pas concaténées.",
      "L'appel est valide : un dictionnaire peut stocker des fonctions."
    ],
    hints: [
      "La clé <code>\"mul\"</code> correspond à la fonction de multiplication.",
      "La fonction sélectionnée est ensuite appelée avec 4 et 5."
    ],
    solution: [
      "<code>operation[\"mul\"]</code> vaut la fonction <code>produit</code>.",
      "<code>produit(4, 5)</code> renvoie 20."
    ],
    explanation: "Dictionnaire de fonctions, appel par clé."
  },
  "pf-22": {
    prompt: "Que se passe-t-il quand <code>print(x)</code> est exécuté hors d'une fonction après que <code>x</code> a été affecté seulement dans cette fonction ?",
    options: [
      "Cela affiche la valeur locale",
      "Cela lève <code>NameError</code>",
      "Cela affiche <code>None</code>",
      "Cela crée un x global"
    ],
    why: [
      "La valeur locale n'est pas visible à l'extérieur de la fonction.",
      "Correct : le nom n'existe pas dans la portée globale.",
      "Le nom est indéfini, pas None.",
      "Lire un nom ne le crée pas."
    ],
    hints: [
      "Une variable créée dans une fonction est locale.",
      "Les noms locaux disparaissent à la fin de l'appel."
    ],
    solution: [
      "L'affectation a créé une variable locale dans la fonction.",
      "Hors de la fonction, le nom est inconnu, donc Python lève <code>NameError</code>."
    ],
    explanation: "Les variables locales ne sont pas visibles dehors."
  },
  "pf-23": {
    prompt: "Que fait l'instruction <code>global x</code> dans une fonction ?",
    options: [
      "Elle crée une nouvelle variable locale x",
      "Elle fait que les affectations à x touchent le x du module",
      "Elle supprime le x global",
      "Elle copie x dans la fonction"
    ],
    why: [
      "L'instruction fait l'inverse : elle évite de créer un nom local.",
      "Correct : la fonction lit et écrit alors la liaison globale.",
      "Elle ne supprime rien.",
      "Elle crée un alias vers le nom global ; aucune copie n'est faite."
    ],
    hints: [
      "Sans elle, affecter x dans la fonction crée un x local.",
      "Avec elle, l'affectation est visible après l'appel."
    ],
    solution: [
      "<code>global x</code> indique à Python que x désigne la variable du module.",
      "Les affectations dans la fonction modifient alors la valeur globale."
    ],
    explanation: "global expose la liaison du module."
  },
  "pf-24": {
    prompt: "Que renvoie <code>factorielle(5)</code> ?",
    code: "def factorielle(n):\n    if n == 0 or n == 1:\n        return 1\n    return n * factorielle(n - 1)",
    accept: ["120", "cent vingt"],
    hints: [
      "Le cas récursif est <code>n * factorielle(n - 1)</code>.",
      "5! = 5 × 4 × 3 × 2 × 1."
    ],
    solution: [
      "Le cas de base renvoie 1 pour 0 et 1.",
      "La récursion calcule 5 × 4 × 3 × 2 × 1 = 120."
    ]
  },
  "pf-25": {
    prompt: "Écris une fonction <code>factorielle(n)</code> qui renvoie n! avec une boucle.",
    hints: [
      "Initialise le résultat à 1, pas à 0.",
      "Multiplie par chaque entier de 2 à n."
    ],
    solution: [
      "Pose <code>result = 1</code>.",
      "Parcours <code>range(2, n + 1)</code> en multipliant.",
      "Renvoie le résultat ; la boucle est vide pour n = 0 ou 1, ce qui renvoie correctement 1."
    ],
    modelAnswer: "def factorielle(n):\n    result = 1\n    for i in range(2, n + 1):\n        result *= i\n    return result",
    rubric: [
      "L'accumulateur commence à 1.",
      "La boucle couvre chaque entier de 2 à n inclus.",
      "La fonction renvoie le produit accumulé."
    ]
  },
  "pf-26": {
    prompt: "Écris une fonction <code>pairs_et_impairs(liste)</code> qui renvoie le nombre de nombres pairs et le nombre de nombres impairs de la liste.",
    hints: [
      "Utilise deux compteurs, tous deux initialisés à 0.",
      "Teste <code>elt % 2 == 0</code> pour les nombres pairs.",
      "Renvoie les deux compteurs séparés par une virgule."
    ],
    solution: [
      "Initialise <code>pairs</code> et <code>impairs</code> à 0.",
      "Pour chaque élément, incrémente le compteur choisi par le test de parité.",
      "Renvoie <code>pairs, impairs</code> ; l'appelant reçoit un tuple."
    ],
    modelAnswer: "def pairs_et_impairs(liste):\n    pairs = 0\n    impairs = 0\n    for elt in liste:\n        if elt % 2 == 0:\n            pairs += 1\n        else:\n            impairs += 1\n    return pairs, impairs",
    rubric: [
      "Deux compteurs sont initialisés à 0.",
      "Le test de parité utilise <code>elt % 2 == 0</code>.",
      "Les deux compteurs sont incrémentés dans les bonnes branches.",
      "Les deux valeurs sont renvoyées ensemble."
    ]
  },
  "pf-27": {
    prompt: "Explique, avec l'exemple <code>ajoute</code>, pourquoi modifier un paramètre dans une fonction ne change pas la variable de l'appelant.",
    hints: [
      "La fonction reçoit la valeur, pas la variable de l'appelant.",
      "Un entier est immuable ; relier le nom local à une autre valeur crée une nouvelle liaison."
    ],
    solution: [
      "L'appel copie la valeur de l'argument dans le paramètre.",
      "La fonction relie son paramètre local à une autre valeur, ce qui n'affecte pas le nom de l'appelant.",
      "Les entiers sont immuables, donc aucun objet partagé ne peut être modifié sur place."
    ],
    modelAnswer: "Lors de l'appel ajoute(b), la valeur 5 est copiée dans le paramètre a. Dans la fonction, a = a + 1 relie le nom local a à 6 ; cela ne touche pas la variable b de l'appelant. Comme les entiers sont immuables, il n'y a aucun objet partagé à modifier sur place. Au retour de l'appel, b vaut toujours 5.",
    rubric: [
      "L'argument est décrit comme passé par valeur (une copie de la valeur).",
      "Le fait de relier le paramètre à une autre valeur est distingué de la modification de la variable de l'appelant.",
      "Le rôle de l'immuabilité des entiers est mentionné.",
      "La conclusion pour l'exemple est correcte : b reste 5."
    ]
  }
});
