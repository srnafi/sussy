/* French text for the operators, conditions and loops section. */
window.FR_EXERCISES = window.FR_EXERCISES || {};
Object.assign(window.FR_EXERCISES, {
  "po-01": {
    prompt: "Quelle est la valeur de <code>7 // 2</code> ?",
    options: ["3", "3,5", "4", "2"],
    why: [
      "Correct : <code>//</code> est la division entière, la partie décimale est supprimée.",
      "3,5 est le résultat de la division vraie avec <code>/</code>.",
      "La division entière arrondit vers le bas à 3, pas à 4.",
      "Le quotient est 3, pas 2."
    ],
    hints: [
      "<code>//</code> est la division entière (plancher).",
      "Compare avec <code>7 / 2</code>, qui donne 3,5."
    ],
    solution: [
      "<code>7 // 2</code> divise 7 par 2 et garde le plancher : 3.",
      "<code>7 / 2</code> donnerait 3,5 ; le double slash supprime la partie décimale."
    ],
    explanation: "// est la division entière."
  },
  "po-02": {
    prompt: "Quelle est la valeur de <code>7 % 2</code> ?",
    accept: ["1", "un"],
    hints: [
      "<code>%</code> renvoie le reste de la division.",
      "7 est impair, donc le reste après division par 2 n'est pas nul."
    ],
    solution: [
      "7 = 3 × 2 + 1, donc le reste est 1.",
      "<code>7 % 2</code> vaut 1."
    ]
  },
  "po-03": {
    prompt: "Quelle est la valeur de <code>2 ** 5</code> ?",
    accept: ["32", "trente-deux", "trente deux"],
    hints: [
      "<code>**</code> est l'opérateur d'exposant.",
      "2 × 2 × 2 × 2 × 2."
    ],
    solution: [
      "<code>2 ** 5</code> signifie 2 puissance 5.",
      "2⁵ = 32."
    ]
  },
  "po-04": {
    prompt: "Quelle est la valeur de <code>-7 // 2</code> en Python ?",
    options: ["−3", "−3,5", "−4", "3"],
    why: [
      "−3 tronque vers zéro, mais Python arrondit vers le bas.",
      "−3,5 est le résultat de <code>-7 / 2</code>, pas de <code>//</code>.",
      "Correct : la division entière descend vers l'entier inférieur, −4.",
      "Le résultat est négatif."
    ],
    hints: [
      "La division entière arrondit vers moins l'infini, pas vers zéro.",
      "Le quotient vrai est −3,5 ; le plancher de −3,5 est −4."
    ],
    solution: [
      "<code>-7 / 2</code> vaut −3,5.",
      "La division entière prend le plus grand entier inférieur ou égal à −3,5, soit −4.",
      "Donc <code>-7 // 2</code> vaut −4."
    ],
    explanation: "// descend vers moins l'infini."
  },
  "po-05": {
    prompt: "Quelle est la valeur de <code>7 / 2</code> ?",
    accept: ["3.5", "3,5"],
    hints: [
      "Un seul slash est la division vraie.",
      "Le résultat garde la partie décimale."
    ],
    solution: [
      "<code>7 / 2</code> vaut 3,5.",
      "En Python 3, <code>/</code> renvoie toujours un float."
    ]
  },
  "po-06": {
    prompt: "Après <code>x = 10</code> et <code>x += 3</code>, que vaut <code>x</code> ?",
    options: ["13", "3", "103", "Cela lève une erreur"],
    why: [
      "Correct : <code>x += 3</code> équivaut à <code>x = x + 3</code>.",
      "La valeur est ajoutée au x courant, pas stockée seule.",
      "Les valeurs sont additionnées, pas concaténées comme du texte.",
      "L'affectation augmentée est valide en Python."
    ],
    hints: [
      "<code>+=</code> signifie « ajouter, puis affecter ».",
      "Réécris-la sous la forme <code>x = x + 3</code>."
    ],
    solution: [
      "<code>x += 3</code> évalue <code>10 + 3</code> et stocke 13 dans <code>x</code>.",
      "Le résultat est 13."
    ],
    explanation: "x += 3 est x = x + 3."
  },
  "po-07": {
    prompt: "Quelle est la valeur finale de <code>x</code> ?",
    code: "x = 4\nx *= 2\nx -= 1",
    accept: ["7", "sept"],
    hints: [
      "<code>x *= 2</code> double x.",
      "Ensuite <code>x -= 1</code> soustrait un."
    ],
    solution: [
      "<code>x = 4</code>, puis <code>x *= 2</code> donne 8.",
      "<code>x -= 1</code> donne 7."
    ]
  },
  "po-08": {
    prompt: "Quel est le type du résultat de <code>10 > 5</code> ?",
    options: ["<code>int</code>", "<code>float</code>", "<code>bool</code>", "<code>str</code>"],
    why: [
      "La comparaison ne renvoie pas 10 ou 5.",
      "Aucune valeur décimale n'intervient.",
      "Correct : les comparaisons renvoient un booléen, ici <code>True</code>.",
      "Le résultat n'est pas du texte."
    ],
    hints: [
      "Les comparaisons répondent à une question oui/non.",
      "Les deux résultats possibles sont <code>True</code> et <code>False</code>."
    ],
    solution: [
      "<code>10 > 5</code> vaut <code>True</code>.",
      "Son type est <code>bool</code>."
    ],
    explanation: "Les comparaisons renvoient des booléens."
  },
  "po-09": {
    prompt: "Quelle est la valeur de <code>5 != 5</code> ?",
    accept: ["faux", "false", "False", "0"],
    hints: [
      "<code>!=</code> signifie « différent de ».",
      "Les deux côtés sont égaux, donc l'inégalité est fausse."
    ],
    solution: [
      "<code>5 != 5</code> vaut <code>False</code>.",
      "Les valeurs sont égales, donc « différent » ne tient pas."
    ]
  },
  "po-10": {
    prompt: "Quelle est la valeur de <code>not (3 > 2)</code> ?",
    accept: ["faux", "false", "False", "0"],
    hints: [
      "Évalue d'abord la comparaison entre parenthèses.",
      "<code>not</code> inverse le booléen."
    ],
    solution: [
      "<code>3 > 2</code> vaut <code>True</code>.",
      "<code>not True</code> vaut <code>False</code>."
    ]
  },
  "po-11": {
    prompt: "Que vaut <code>True and False</code> ?",
    options: ["<code>True</code>", "<code>False</code>", "<code>0</code>", "Une erreur"],
    why: [
      "<code>and</code> exige que les deux côtés soient vrais.",
      "Correct : un côté est faux, donc l'expression entière est fausse.",
      "Le résultat booléen s'affiche <code>False</code>, pas 0.",
      "L'expression est valide."
    ],
    hints: [
      "<code>and</code> est vrai seulement si les deux opérandes sont vrais.",
      "L'une des deux valeurs est fausse."
    ],
    solution: [
      "<code>True and False</code> vaut <code>False</code>.",
      "<code>and</code> renvoie vrai seulement si les deux opérandes sont vrais."
    ],
    explanation: "and exige que les deux côtés soient vrais."
  },
  "po-12": {
    prompt: "Que vaut <code>True or False</code> ?",
    accept: ["vrai", "true", "True", "1"],
    hints: [
      "<code>or</code> n'a besoin que d'un opérande vrai.",
      "Le premier opérande est déjà vrai."
    ],
    solution: [
      "<code>True or False</code> vaut <code>True</code>.",
      "<code>or</code> renvoie vrai quand au moins un côté est vrai."
    ]
  },
  "po-13": {
    prompt: "Quelle est la valeur de <code>2 + 3 * 4</code> ?",
    options: ["20", "14", "24", "9"],
    why: [
      "20 viendrait de <code>(2 + 3) * 4</code>.",
      "Correct : la multiplication passe avant l'addition, donc 2 + 12 = 14.",
      "24 viendrait de <code>2 * 3 * 4</code>.",
      "9 ignore l'ordre de la multiplication."
    ],
    hints: [
      "La multiplication a une priorité supérieure à l'addition.",
      "Évalue <code>3 * 4</code> d'abord."
    ],
    solution: [
      "<code>3 * 4 = 12</code>.",
      "Puis <code>2 + 12 = 14</code>."
    ],
    explanation: "* avant +."
  },
  "po-14": {
    prompt: "Quelle est la valeur de <code>\"ab\" + \"cd\"</code> ?",
    accept: ["abcd", "\"abcd\"", "'abcd'", "ab cd"],
    hints: [
      "<code>+</code> sur deux chaînes les concatène.",
      "Aucun espace n'est inséré automatiquement."
    ],
    solution: [
      "Les deux chaînes sont mises bout à bout.",
      "Le résultat est <code>abcd</code>."
    ]
  },
  "po-15": {
    prompt: "Quelle est la valeur de <code>\"ab\" * 3</code> ?",
    accept: ["ababab", "\"ababab\"", "'ababab'"],
    hints: [
      "<code>*</code> répète la chaîne.",
      "Le motif est écrit trois fois."
    ],
    solution: [
      "La chaîne <code>ab</code> est répétée trois fois.",
      "Le résultat est <code>ababab</code>."
    ]
  },
  "po-16": {
    prompt: "Que renvoie <code>\"python\"[2]</code> ?",
    options: ["p", "y", "t", "h"],
    why: [
      "L'indice 0 est p.",
      "L'indice 1 est y.",
      "Correct : l'indice 2 est t.",
      "L'indice 3 est h."
    ],
    hints: [
      "Les indices commencent à 0.",
      "Compte p=0, y=1, t=2."
    ],
    solution: [
      "L'indice 2 sélectionne le troisième caractère.",
      "<code>\"python\"[2]</code> vaut <code>t</code>."
    ],
    explanation: "Les chaînes sont indexées à partir de 0."
  },
  "po-17": {
    prompt: "Quelle est la valeur de <code>\"python\"[1:4]</code> ?",
    accept: ["yth", "\"yth\"", "'yth'"],
    hints: [
      "L'indice de début est inclus ; l'indice de fin est exclu.",
      "Les caractères aux indices 1, 2 et 3."
    ],
    solution: [
      "La tranche commence à l'indice 1 (y) et s'arrête avant l'indice 4 (o).",
      "Elle contient y, t, h : <code>yth</code>."
    ]
  },
  "po-18": {
    prompt: "Que renvoie <code>\"python\"[-1]</code> ?",
    accept: ["n", "\"n\"", "'n'"],
    hints: [
      "Les indices négatifs comptent depuis la fin.",
      "−1 est le dernier caractère."
    ],
    solution: [
      "L'indice −1 sélectionne le dernier caractère.",
      "Le dernier caractère de <code>python</code> est <code>n</code>."
    ]
  },
  "po-19": {
    prompt: "Que vaut <code>len(\"python\")</code> ?",
    accept: ["6", "six"],
    hints: [
      "<code>len</code> compte les caractères.",
      "p-y-t-h-o-n."
    ],
    solution: [
      "La chaîne possède six caractères.",
      "<code>len(\"python\")</code> vaut 6."
    ]
  },
  "po-20": {
    prompt: "Que renvoie <code>\"a,b,c\".split(\",\")</code> ?",
    options: [
      "<code>['a', 'b', 'c']</code>",
      "<code>'abc'</code>",
      "<code>['a,b,c']</code>",
      "<code>('a', 'b', 'c')</code>"
    ],
    why: [
      "Correct : split coupe la chaîne à chaque virgule et renvoie une liste.",
      "Les virgules servent de séparateurs, elles ne sont pas simplement retirées.",
      "Le séparateur sert à découper la chaîne.",
      "split renvoie une liste, pas un tuple."
    ],
    hints: [
      "L'argument est le séparateur.",
      "<code>split</code> renvoie une liste de morceaux."
    ],
    solution: [
      "La chaîne est coupée à chaque virgule.",
      "Le résultat est la liste <code>['a', 'b', 'c']</code>."
    ],
    explanation: "split(séparateur) renvoie une liste de morceaux."
  },
  "po-21": {
    prompt: "Quelle est la valeur de <code>\"  hi  \".strip()</code> ?",
    accept: ["hi", "\"hi\"", "'hi'"],
    hints: [
      "<code>strip</code> supprime les espaces aux deux extrémités.",
      "Les lettres du milieu sont intactes."
    ],
    solution: [
      "Les espaces de début et de fin sont supprimés.",
      "Le résultat est <code>hi</code>."
    ]
  },
  "po-22": {
    prompt: "Quelle méthode de chaîne renvoie −1 quand le texte cherché est absent ?",
    options: ["<code>find()</code>", "<code>index()</code>", "Les deux", "Aucune"],
    why: [
      "Correct : <code>find()</code> renvoie −1 quand la sous-chaîne est absente.",
      "<code>index()</code> lève <code>ValueError</code> à la place.",
      "Elles diffèrent précisément sur le cas absent.",
      "L'une des deux gère l'absence sans erreur."
    ],
    hints: [
      "Une méthode signale l'absence ; l'autre lève une exception.",
      "<code>find</code> est la tolérante."
    ],
    solution: [
      "<code>find(x)</code> renvoie l'indice, ou −1 si x est absent.",
      "<code>index(x)</code> renvoie l'indice, mais lève <code>ValueError</code> si x est absent."
    ],
    explanation: "find renvoie -1 ; index lève une exception."
  },
  "po-23": {
    prompt: "Qu'affiche ce programme ?",
    code: "note = 8\nif note >= 10:\n    print(\"validé\")\nelif note >= 5:\n    print(\"rattrapage\")\nelse:\n    print(\"non validé\")",
    accept: ["rattrapage"],
    hints: [
      "La première condition est fausse car 8 < 10.",
      "La seconde condition demande si la note est au moins 5."
    ],
    solution: [
      "<code>note >= 10</code> est faux.",
      "<code>note >= 5</code> est vrai, donc le programme affiche <code>rattrapage</code>."
    ]
  },
  "po-24": {
    prompt: "Quelle séquence produit <code>range(5)</code> ?",
    options: ["1, 2, 3, 4, 5", "0, 1, 2, 3, 4", "0, 1, 2, 3, 4, 5", "5"],
    why: [
      "range commence à 0 par défaut.",
      "Correct : cinq valeurs, de 0 à 4.",
      "La valeur d'arrêt est exclue.",
      "range(5) produit cinq valeurs, pas la seule valeur 5."
    ],
    hints: [
      "Le début vaut 0 par défaut.",
      "La valeur d'arrêt n'est pas incluse."
    ],
    solution: [
      "<code>range(5)</code> produit 0, 1, 2, 3, 4.",
      "La boucle s'exécute donc cinq fois."
    ],
    explanation: "range(n) = 0 … n−1."
  },
  "po-25": {
    prompt: "Quelle séquence produit <code>range(1, 10, 2)</code> ?",
    accept: ["1, 3, 5, 7, 9", "1,3,5,7,9", "1 3 5 7 9", "13579"],
    hints: [
      "Le début est 1, l'arrêt 10, le pas 2.",
      "La valeur d'arrêt est exclue."
    ],
    solution: [
      "Commence à 1 et ajoute 2 à chaque fois : 1, 3, 5, 7, 9.",
      "La valeur suivante serait 11, au-delà de l'arrêt 10."
    ]
  },
  "po-26": {
    prompt: "Qu'affiche cette boucle ?",
    code: "for i in range(5):\n    if i == 2:\n        break\n    print(i)",
    accept: ["0 1", "0, 1", "01", "0 et 1", "0\n1"],
    hints: [
      "<code>break</code> quitte immédiatement la boucle.",
      "La boucle s'arrête avant d'afficher 2."
    ],
    solution: [
      "i = 0 et i = 1 sont affichés.",
      "Quand i atteint 2, <code>break</code> quitte la boucle, rien d'autre n'est affiché."
    ]
  },
  "po-27": {
    prompt: "Qu'affiche cette boucle ?",
    code: "for i in range(5):\n    if i == 2:\n        continue\n    print(i)",
    accept: ["0 1 3 4", "0, 1, 3, 4", "0,1,3,4", "0134"],
    hints: [
      "<code>continue</code> saute seulement le reste du tour courant.",
      "Seul l'affichage de 2 est sauté."
    ],
    solution: [
      "La boucle s'exécute toujours pour chaque valeur de 0 à 4.",
      "Quand i = 2, <code>continue</code> saute l'affichage : la sortie est 0, 1, 3, 4."
    ]
  },
  "po-28": {
    prompt: "Écris un programme qui lit un entier <code>n</code> et affiche la somme 1 + 2 + … + n avec une boucle <code>for</code>.",
    hints: [
      "Initialise un accumulateur à 0 avant la boucle.",
      "Utilise <code>range(1, n + 1)</code> pour inclure n."
    ],
    solution: [
      "Lis n comme entier et pose <code>total = 0</code>.",
      "Pour chaque i de 1 à n, ajoute i à total.",
      "Affiche total après la boucle."
    ],
    modelAnswer: "n = int(input(\"n : \"))\ntotal = 0\nfor i in range(1, n + 1):\n    total += i\nprint(total)",
    rubric: [
      "L'accumulateur est initialisé à 0 avant la boucle.",
      "La plage inclut n, par exemple <code>range(1, n + 1)</code>.",
      "La somme est mise à jour dans la boucle et affichée après."
    ]
  },
  "po-29": {
    prompt: "Écris un programme qui lit un entier et affiche <code>pair</code> s'il est pair, <code>impair</code> sinon.",
    hints: [
      "Un nombre est pair quand <code>n % 2 == 0</code>.",
      "Utilise <code>if … else …</code>."
    ],
    solution: [
      "Lis l'entier.",
      "Teste le reste par 2.",
      "Affiche le mot correspondant."
    ],
    modelAnswer: "n = int(input(\"n : \"))\nif n % 2 == 0:\n    print(\"pair\")\nelse:\n    print(\"impair\")",
    rubric: [
      "L'entrée est convertie en entier.",
      "Le test utilise le reste <code>n % 2</code>.",
      "Les deux branches affichent le bon mot."
    ]
  },
  "po-30": {
    prompt: "Explique la différence entre <code>break</code> et <code>continue</code> dans une boucle.",
    hints: [
      "L'un quitte la boucle ; l'autre saute seulement le tour courant.",
      "Après <code>continue</code>, l'itération suivante a toujours lieu."
    ],
    solution: [
      "<code>break</code> quitte immédiatement la boucle ; l'exécution reprend après elle.",
      "<code>continue</code> saute le reste de l'itération courante et passe à la suivante.",
      "La boucle continue après <code>continue</code>, mais s'arrête après <code>break</code>."
    ],
    modelAnswer: "break termine immédiatement la boucle : les instructions restantes du tour courant sont sautées et l'exécution reprend après la boucle. continue saute seulement le reste du tour courant ; la boucle passe ensuite à l'itération suivante. Avec break la boucle est finie ; avec continue elle continue.",
    rubric: [
      "<code>break</code> est décrit comme quittant toute la boucle.",
      "<code>continue</code> est décrit comme sautant seulement l'itération courante.",
      "L'explication précise ce qui arrive aux itérations suivantes."
    ]
  }
});
