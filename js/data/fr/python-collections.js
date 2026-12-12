/* French text for the lists, tuples, dictionaries and sets section. */
window.FR_EXERCISES = window.FR_EXERCISES || {};
Object.assign(window.FR_EXERCISES, {
  "pc-01": {
    prompt: "Quelle description correspond à une liste Python ?",
    options: [
      "Une collection ordonnée et modifiable écrite entre crochets",
      "Une collection non ordonnée de valeurs uniques",
      "Une séquence immuable écrite entre parenthèses",
      "Une collection de paires clé/valeur"
    ],
    why: [
      "Correct : une liste conserve l'ordre et ses éléments peuvent être modifiés.",
      "Cela décrit un ensemble.",
      "Cela décrit un tuple.",
      "Cela décrit un dictionnaire."
    ],
    hints: [
      "Le diaporama écrit les listes avec <code>[ ]</code>.",
      "Les listes sont ordonnées et modifiables."
    ],
    solution: [
      "Une liste est une suite ordonnée d'objets, écrite entre crochets.",
      "Ses éléments peuvent être remplacés, ajoutés ou supprimés."
    ],
    explanation: "Liste = ordonnée + modifiable + [ ]."
  },
  "pc-02": {
    prompt: "Que renvoie <code>L[2]</code> quand <code>L = [10, 20, 30, 40]</code> ?",
    accept: ["30", "trente"],
    hints: [
      "Les indices commencent à 0.",
      "L[0] vaut 10, L[1] vaut 20."
    ],
    solution: [
      "L'indice 2 est le troisième élément.",
      "<code>L[2]</code> vaut 30."
    ]
  },
  "pc-03": {
    prompt: "Que renvoie <code>L[-1]</code> quand <code>L = [10, 20, 30, 40]</code> ?",
    accept: ["40", "quarante"],
    hints: [
      "Les indices négatifs comptent depuis la fin.",
      "−1 est le dernier élément."
    ],
    solution: [
      "L'indice −1 sélectionne le dernier élément.",
      "<code>L[-1]</code> vaut 40."
    ]
  },
  "pc-04": {
    prompt: "Que se passe-t-il quand on lit <code>L[4]</code> sur <code>L = [10, 20, 30, 40]</code> ?",
    options: ["Cela renvoie 40", "Cela renvoie <code>None</code>", "Cela lève <code>IndexError</code>", "Cela renvoie 0"],
    why: [
      "40 est à l'indice 3, pas 4.",
      "Python ne renvoie pas None pour un indice hors limites.",
      "Correct : les indices valides vont de 0 à 3.",
      "Un accès hors limites est une erreur, pas un zéro."
    ],
    hints: [
      "La liste possède quatre éléments.",
      "Le dernier indice valide est 3."
    ],
    solution: [
      "Les indices d'une liste de quatre éléments sont 0, 1, 2 et 3.",
      "L'indice 4 est hors de la liste, donc Python lève <code>IndexError: list index out of range</code>."
    ],
    explanation: "Un indice hors limites lève IndexError."
  },
  "pc-05": {
    prompt: "Que renvoie <code>L[1:3]</code> quand <code>L = [10, 20, 30, 40]</code> ?",
    accept: ["[20, 30]", "[20,30]", "20, 30", "20,30"],
    hints: [
      "L'indice de début est inclus ; l'indice de fin est exclu.",
      "La tranche garde les indices 1 et 2."
    ],
    solution: [
      "La tranche commence à l'indice 1 (20) et s'arrête avant l'indice 3 (40).",
      "Elle renvoie <code>[20, 30]</code>."
    ]
  },
  "pc-06": {
    prompt: "Que renvoie <code>L[::2]</code> quand <code>L = [10, 20, 30, 40]</code> ?",
    accept: ["[10, 30]", "[10,30]", "10, 30", "10,30"],
    hints: [
      "La troisième valeur d'une tranche est le pas.",
      "Garde un élément sur deux, en partant de l'indice 0."
    ],
    solution: [
      "La tranche part du début, va jusqu'à la fin et prend un élément sur deux.",
      "Elle renvoie <code>[10, 30]</code>."
    ]
  },
  "pc-07": {
    prompt: "Que renvoie <code>L[::-1]</code> quand <code>L = [10, 20, 30, 40]</code> ?",
    accept: ["[40, 30, 20, 10]", "[40,30,20,10]", "40, 30, 20, 10", "40,30,20,10"],
    hints: [
      "Un pas de −1 parcourt de la fin vers le début.",
      "Le résultat est la liste inversée."
    ],
    solution: [
      "Le pas négatif inverse le sens du parcours.",
      "Le résultat est <code>[40, 30, 20, 10]</code>."
    ]
  },
  "pc-08": {
    prompt: "Que renvoie <code>2 in [1, 2, 3]</code> ?",
    accept: ["vrai", "true", "True", "1"],
    hints: [
      "<code>in</code> teste l'appartenance.",
      "2 est l'un des éléments."
    ],
    solution: [
      "La valeur 2 est présente dans la liste.",
      "<code>2 in [1, 2, 3]</code> renvoie <code>True</code>."
    ]
  },
  "pc-09": {
    prompt: "Quelle est la différence entre <code>append(x)</code> et <code>insert(i, x)</code> ?",
    options: [
      "<code>append</code> ajoute à la fin ; <code>insert</code> ajoute à la position i",
      "<code>append</code> ajoute à la position i ; <code>insert</code> ajoute à la fin",
      "Les deux ajoutent à la fin",
      "<code>append</code> retire x ; <code>insert</code> ajoute x"
    ],
    why: [
      "Correct : append étend toujours la fin, insert place la valeur à un indice.",
      "Les rôles sont inversés.",
      "Seul append ajoute à la fin.",
      "append ne retire rien."
    ],
    hints: [
      "<code>insert</code> prend un indice comme premier argument.",
      "<code>append</code> ne prend que la valeur."
    ],
    solution: [
      "<code>L.append(x)</code> ajoute x après le dernier élément.",
      "<code>L.insert(i, x)</code> insère x à l'indice i, en décalant les éléments suivants."
    ],
    explanation: "append = fin ; insert = à l'indice."
  },
  "pc-10": {
    prompt: "Que vaut <code>L</code> après ce code ?",
    code: "L = [1, 2]\nL.append(3)",
    accept: ["[1, 2, 3]", "[1,2,3]", "1, 2, 3", "1,2,3"],
    hints: [
      "<code>append</code> ajoute un élément à la fin.",
      "L'ordre existant est inchangé."
    ],
    solution: [
      "3 est ajouté après 2.",
      "La liste devient <code>[1, 2, 3]</code>."
    ]
  },
  "pc-11": {
    prompt: "Que vaut <code>L</code> après ce code ?",
    code: "L = [1, 2, 3]\nL.insert(1, 9)",
    accept: ["[1, 9, 2, 3]", "[1,9,2,3]", "1, 9, 2, 3", "1,9,2,3"],
    hints: [
      "<code>insert(1, 9)</code> place 9 à l'indice 1.",
      "L'ancien élément de l'indice 1 se décale vers la droite."
    ],
    solution: [
      "9 est inséré avant l'élément courant de l'indice 1.",
      "La liste devient <code>[1, 9, 2, 3]</code>."
    ]
  },
  "pc-12": {
    prompt: "Quelle est la différence entre <code>remove(x)</code> et <code>pop(i)</code> ?",
    options: [
      "<code>remove</code> supprime la première occurrence d'une valeur ; <code>pop</code> supprime par indice et renvoie la valeur",
      "<code>remove</code> supprime par indice ; <code>pop</code> supprime par valeur",
      "Les deux suppriment par valeur",
      "<code>remove</code> renvoie la valeur supprimée ; <code>pop</code> ne renvoie rien"
    ],
    why: [
      "Correct : remove cherche par valeur, pop travaille par indice.",
      "Les rôles sont inversés.",
      "Seul remove cherche par valeur.",
      "pop renvoie l'élément supprimé ; remove ne le renvoie pas."
    ],
    hints: [
      "Une méthode reçoit une valeur, l'autre un indice.",
      "<code>pop(2)</code> supprime l'élément d'indice 2."
    ],
    solution: [
      "<code>L.remove(x)</code> supprime le premier élément égal à x.",
      "<code>L.pop(i)</code> supprime et renvoie l'élément d'indice i."
    ],
    explanation: "remove par valeur ; pop par indice."
  },
  "pc-13": {
    prompt: "Quelle est la valeur de <code>x</code> ?",
    code: "L = [10, 20, 30]\nx = L.pop(1)",
    accept: ["20", "vingt"],
    hints: [
      "<code>pop(1)</code> supprime l'élément d'indice 1.",
      "La valeur supprimée est renvoyée."
    ],
    solution: [
      "L'indice 1 contient 20.",
      "<code>pop(1)</code> le supprime et renvoie 20."
    ]
  },
  "pc-14": {
    prompt: "Que produit <code>[3, 1, 2].sort(reverse=True)</code> ?",
    options: [
      "<code>[3, 2, 1]</code>",
      "<code>[1, 2, 3]</code>",
      "<code>[2, 1, 3]</code>",
      "Une erreur"
    ],
    why: [
      "Correct : la liste est triée par ordre décroissant.",
      "C'est l'ordre croissant.",
      "Ce n'est pas un tri, seulement deux éléments échangés.",
      "L'appel est valide."
    ],
    hints: [
      "<code>reverse=True</code> inverse l'ordre du tri.",
      "La plus grande valeur vient en premier."
    ],
    solution: [
      "La liste est triée du plus grand au plus petit.",
      "Le résultat est <code>[3, 2, 1]</code>."
    ],
    explanation: "sort(reverse=True) trie en décroissant."
  },
  "pc-15": {
    prompt: "Qu'affiche ce programme ?",
    code: "L = [1, 2, 3]\nM = L\nM[0] = 42\nprint(L)",
    options: ["<code>[1, 2, 3]</code>", "<code>[42, 2, 3]</code>", "Une erreur", "<code>[42]</code>"],
    why: [
      "Le changement est visible via L car les deux noms désignent la même liste.",
      "Correct : M et L sont deux références vers un seul objet.",
      "Le code est valide.",
      "Une seule case est modifiée."
    ],
    hints: [
      "<code>M = L</code> copie la référence, pas les éléments.",
      "Modifier l'objet via un nom le modifie pour l'autre."
    ],
    solution: [
      "M et L désignent le même objet liste.",
      "<code>M[0] = 42</code> modifie cet objet, donc L affiche <code>[42, 2, 3]</code>."
    ],
    explanation: "L'affectation simple crée un alias."
  },
  "pc-16": {
    prompt: "Qu'affiche ce programme ?",
    code: "L = [1, 2, 3]\nM = L[:]\nM[0] = 42\nprint(L)",
    options: ["<code>[1, 2, 3]</code>", "<code>[42, 2, 3]</code>", "Une erreur", "<code>[42]</code>"],
    why: [
      "Correct : la tranche crée une seconde liste, L n'est pas touchée.",
      "Seul M est modifié.",
      "Le code est valide.",
      "Une seule case de M est modifiée."
    ],
    hints: [
      "<code>L[:]</code> construit une nouvelle liste avec les mêmes éléments.",
      "Deux objets différents peuvent contenir des valeurs égales."
    ],
    solution: [
      "La tranche <code>L[:]</code> crée une copie indépendante.",
      "Modifier M ne change pas L, qui affiche toujours <code>[1, 2, 3]</code>."
    ],
    explanation: "L[:] crée une copie."
  },
  "pc-17": {
    prompt: "Quelle propriété appartient à un tuple ?",
    options: [
      "Il est ordonné et immuable",
      "Il est ordonné et modifiable",
      "Il est non ordonné et unique",
      "Il associe des clés à des valeurs"
    ],
    why: [
      "Correct : les tuples conservent l'ordre et ne peuvent pas être modifiés après création.",
      "Les listes sont la collection ordonnée modifiable.",
      "Cela décrit un ensemble.",
      "Cela décrit un dictionnaire."
    ],
    hints: [
      "Les tuples s'écrivent entre parenthèses.",
      "Le diaporama dit que leurs composantes ne peuvent pas être réaffectées."
    ],
    solution: [
      "Un tuple est une collection ordonnée et immuable.",
      "L'indexation et le découpage fonctionnent, mais l'affectation d'une case lève <code>TypeError</code>."
    ],
    explanation: "Les tuples sont immuables."
  },
  "pc-18": {
    prompt: "Qu'affiche ce programme ?",
    code: "T = (1, 22, 'abc')\na, b, c = T\nprint(b)",
    accept: ["22", "vingt-deux", "vingt deux"],
    hints: [
      "Les trois noms reçoivent les trois éléments dans l'ordre.",
      "b est le deuxième élément."
    ],
    solution: [
      "Le déballage affecte 1 à a, 22 à b et 'abc' à c.",
      "Le programme affiche 22."
    ]
  },
  "pc-19": {
    prompt: "Que produit <code>tuple('abc')</code> ?",
    accept: ["('a', 'b', 'c')", "('a','b','c')", "\"('a', 'b', 'c')\"", "(a, b, c)"],
    hints: [
      "La chaîne est parcourue caractère par caractère.",
      "Chaque caractère devient un élément du tuple."
    ],
    solution: [
      "Le constructeur consomme la chaîne caractère par caractère.",
      "Il produit <code>('a', 'b', 'c')</code>."
    ]
  },
  "pc-20": {
    prompt: "Que se passe-t-il avec <code>(1, 2) + 3</code> ?",
    options: [
      "Cela produit <code>(1, 2, 3)</code>",
      "Cela lève <code>TypeError</code> ; le côté droit doit aussi être un tuple",
      "Cela produit <code>6</code>",
      "Cela produit <code>(1, 2, 3, 3)</code>"
    ],
    why: [
      "L'entier n'est pas converti automatiquement en tuple.",
      "Correct : la concaténation de tuples exige deux tuples ; utilise <code>(1, 2) + (3,)</code>.",
      "L'addition de tuples concatène, elle n'additionne pas leurs éléments.",
      "L'opération ne répète pas l'entier."
    ],
    hints: [
      "<code>+</code> entre tuples les concatène.",
      "Un tuple à un élément a besoin d'une virgule finale : <code>(3,)</code>."
    ],
    solution: [
      "Les deux opérandes de <code>+</code> doivent être des tuples.",
      "3 est un int, donc Python lève <code>TypeError</code>. La forme correcte est <code>(1, 2) + (3,)</code>."
    ],
    explanation: "Tuple + tuple ; (3,) est un tuple à un élément."
  },
  "pc-21": {
    prompt: "Quel littéral crée correctement un dictionnaire ?",
    options: [
      "<code>{\"nom\": \"Ali\", \"age\": 20}</code>",
      "<code>[\"nom\": \"Ali\", \"age\": 20]</code>",
      "<code>(\"nom\": \"Ali\", \"age\": 20)</code>",
      "<code>{\"nom\" = \"Ali\", \"age\" = 20}</code>"
    ],
    why: [
      "Correct : accolades, clé, deux-points, valeur, virgules entre les paires.",
      "Les crochets construisent une liste, pas un dictionnaire.",
      "Les parenthèses construisent un tuple.",
      "Le séparateur entre clé et valeur est deux-points, pas <code>=</code>."
    ],
    hints: [
      "Les dictionnaires utilisent accolades et deux-points.",
      "Chaque entrée est <code>clé: valeur</code>."
    ],
    solution: [
      "Un littéral de dictionnaire s'écrit <code>{clé: valeur, …}</code>.",
      "La forme correcte est <code>{\"nom\": \"Ali\", \"age\": 20}</code>."
    ],
    explanation: "dict = {clé: valeur}."
  },
  "pc-22": {
    prompt: "Qu'affiche ce programme ?",
    code: "etudiant = {\"nom\": \"Ali\", \"age\": 20}\nprint(etudiant[\"age\"])",
    accept: ["20", "vingt"],
    hints: [
      "La valeur est cherchée par sa clé.",
      "La clé est la chaîne <code>age</code>."
    ],
    solution: [
      "La clé <code>\"age\"</code> correspond à 20.",
      "Le programme affiche 20."
    ]
  },
  "pc-23": {
    prompt: "Que fait <code>etudiant[\"ville\"] = \"Larache\"</code> quand la clé <code>ville</code> n'existe pas encore ?",
    accept: ["ajoute une nouvelle clé", "ajoute la clé", "crée une nouvelle clé", "ajoute un nouvel item", "nouvelle entrée", "ajoute une nouvelle paire clé-valeur"],
    hints: [
      "Affecter via une nouvelle clé est autorisé pour les dictionnaires.",
      "La paire est ajoutée au dictionnaire existant."
    ],
    solution: [
      "La clé n'existe pas, donc l'affectation la crée.",
      "Une nouvelle paire clé/valeur <code>\"ville\": \"Larache\"</code> est ajoutée."
    ]
  },
  "pc-24": {
    prompt: "Que se passe-t-il quand <code>etudiant[\"age\"] = 25</code> est exécuté alors que la clé <code>age</code> existe déjà ?",
    options: [
      "La valeur existante est remplacée par 25",
      "Une clé en double est ajoutée",
      "Une <code>KeyError</code> est levée",
      "L'affectation est ignorée"
    ],
    why: [
      "Correct : affecter une clé existante met à jour sa valeur.",
      "Les clés d'un dictionnaire sont uniques.",
      "Aucune erreur n'est levée pour une clé existante.",
      "La nouvelle valeur est stockée."
    ],
    hints: [
      "Les clés sont uniques dans un dictionnaire.",
      "La seconde affectation gagne."
    ],
    solution: [
      "La clé existe déjà, donc sa valeur associée est écrasée.",
      "Le dictionnaire associe maintenant <code>\"age\"</code> à 25."
    ],
    explanation: "Clé existante → valeur remplacée."
  },
  "pc-25": {
    prompt: "Quelle méthode de dictionnaire renvoie toutes les clés ?",
    accept: ["keys", "keys()", ".keys()", "dict.keys()"],
    hints: [
      "Le nom de la méthode est le pluriel de <em>clé</em> en anglais.",
      "Il existe une méthode <code>values()</code> correspondante."
    ],
    solution: [
      "<code>etudiant.keys()</code> renvoie les clés.",
      "Le résultat est une vue comme <code>dict_keys(['nom', 'age'])</code>."
    ]
  },
  "pc-26": {
    prompt: "Quelle description correspond à un ensemble (set) ?",
    options: [
      "Une collection ordonnée qui autorise les doublons",
      "Une collection non ordonnée d'éléments uniques",
      "Une séquence immuable",
      "Une collection de paires clé/valeur"
    ],
    why: [
      "Les ensembles ne garantissent pas l'ordre et ne gardent jamais les doublons.",
      "Correct : unicité et absence d'ordre garanti définissent un ensemble.",
      "Les tuples sont la séquence immuable.",
      "Les dictionnaires contiennent des paires clé/valeur."
    ],
    hints: [
      "Le diaporama insiste sur <em>unique</em> et <em>non ordonné</em>.",
      "Les doublons sont silencieusement supprimés."
    ],
    solution: [
      "Un ensemble est une collection non ordonnée d'éléments uniques.",
      "Ajouter une valeur déjà présente ne la duplique pas."
    ],
    explanation: "Set = unique + non ordonné."
  },
  "pc-27": {
    prompt: "Que produit <code>set([1, 5, 2, 3, 2, 7, 5, 2, 1, 3, 2])</code> ?",
    accept: ["{1, 2, 3, 5, 7}", "{1,2,3,5,7}", "1, 2, 3, 5, 7", "1,2,3,5,7"],
    hints: [
      "Le constructeur d'ensemble supprime les doublons.",
      "Les valeurs restantes sont 1, 2, 3, 5 et 7."
    ],
    solution: [
      "Chaque valeur répétée n'est gardée qu'une fois.",
      "Le résultat est <code>{1, 2, 3, 5, 7}</code>."
    ]
  },
  "pc-28": {
    prompt: "Quel est le résultat de <code>{1, 2, 3, 4} &amp; {3, 4, 5, 6}</code> ?",
    accept: ["{3, 4}", "{3,4}", "3, 4", "3,4"],
    hints: [
      "<code>&amp;</code> est l'intersection d'ensembles.",
      "Garde seulement les éléments présents dans les deux ensembles."
    ],
    solution: [
      "Les éléments communs sont 3 et 4.",
      "Le résultat est <code>{3, 4}</code>."
    ]
  },
  "pc-29": {
    prompt: "Quel est le résultat de <code>{1, 2, 3, 4} | {3, 4, 5, 6}</code> ?",
    accept: ["{1, 2, 3, 4, 5, 6}", "{1,2,3,4,5,6}", "1, 2, 3, 4, 5, 6", "1,2,3,4,5,6"],
    hints: [
      "<code>|</code> est l'union d'ensembles.",
      "Combine tous les éléments, sans répéter 3 et 4."
    ],
    solution: [
      "L'union garde chaque élément des deux ensembles une seule fois.",
      "Le résultat est <code>{1, 2, 3, 4, 5, 6}</code>."
    ]
  },
  "pc-30": {
    prompt: "Que se passe-t-il quand une liste est passée à <code>set.add()</code> ?",
    options: [
      "La liste est ajoutée comme un seul élément",
      "Cela lève <code>TypeError</code> car une liste n'est pas hachable",
      "La liste est convertie en tuple",
      "Ses éléments sont ajoutés un par un"
    ],
    why: [
      "Les éléments d'un ensemble doivent être hachables, et les listes ne le sont pas.",
      "Correct : les objets non hachables comme les listes ne peuvent pas être éléments d'un ensemble.",
      "Aucune conversion automatique n'a lieu.",
      "<code>update()</code> ajoute les éléments un par un, mais <code>add()</code> non."
    ],
    hints: [
      "Les éléments d'un ensemble doivent être immuables/hachables.",
      "Un tuple peut être ajouté ; une liste non."
    ],
    solution: [
      "<code>add()</code> attend un élément hachable.",
      "Une liste n'est pas hachable, donc <code>set.add([1, 2])</code> lève <code>TypeError</code> ; un tuple fonctionnerait."
    ],
    explanation: "Les ensembles n'acceptent que des éléments hachables."
  },
  "pc-31": {
    prompt: "Écris un programme qui calcule et affiche la somme de tous les nombres d'une liste <code>notes = [15, 12, 9, 14]</code>.",
    hints: [
      "Commence un accumulateur à 0.",
      "Utilise <code>for note in notes:</code> et ajoute chaque valeur."
    ],
    solution: [
      "Initialise <code>total = 0</code>.",
      "Parcours la liste avec une boucle <code>for</code> en ajoutant chaque élément à total.",
      "Affiche l'accumulateur après la boucle."
    ],
    modelAnswer: "notes = [15, 12, 9, 14]\ntotal = 0\nfor note in notes:\n    total += note\nprint(total)",
    rubric: [
      "L'accumulateur commence à 0.",
      "La boucle visite chaque élément de la liste.",
      "La somme finale est affichée après la boucle."
    ]
  },
  "pc-32": {
    prompt: "Compare les listes, tuples, dictionnaires et ensembles : syntaxe, mutabilité, ordre et mode d'accès principal.",
    hints: [
      "L'un s'écrit avec <code>[ ]</code>, un autre avec <code>( )</code>, deux avec <code>{ }</code>.",
      "Seul le dictionnaire utilise des clés ; seul l'ensemble supprime les doublons."
    ],
    solution: [
      "Liste : <code>[ ]</code>, modifiable, ordonnée, accès par indice, doublons autorisés.",
      "Tuple : <code>( )</code>, immuable, ordonné, accès par indice, doublons autorisés.",
      "Dictionnaire : <code>{clé: valeur}</code>, modifiable, ordre d'insertion, accès par clé, clés uniques.",
      "Ensemble : <code>{ }</code>, modifiable, ordre non garanti, test d'appartenance, éléments uniques."
    ],
    modelAnswer: "Une liste utilise des crochets, est ordonnée et modifiable, se lit par indice et autorise les doublons. Un tuple utilise des parenthèses, est ordonné mais immuable, se lit par indice et autorise les doublons. Un dictionnaire utilise des accolades avec des paires clé: valeur, est modifiable, conserve l'ordre d'insertion, se lit par clé et a des clés uniques. Un ensemble utilise des accolades avec des valeurs seules, est modifiable, ne garantit pas l'ordre, sert surtout au test d'appartenance et ne garde chaque valeur qu'une fois.",
    rubric: [
      "Les quatre syntaxes sont distinguées : [ ], ( ), {clé: valeur}, { }.",
      "La mutabilité est correcte : les tuples sont immuables, les autres modifiables.",
      "L'ordre et le mode d'accès sont corrects : indice pour liste/tuple, clé pour dictionnaire, appartenance pour ensemble.",
      "Les règles d'unicité sont énoncées : clés uniques dans un dictionnaire, éléments uniques dans un ensemble."
    ]
  }
});
