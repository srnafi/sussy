/* French text for section I — Fondations. */
window.FR_EXERCISES = window.FR_EXERCISES || {};
Object.assign(window.FR_EXERCISES, {
  "f-01": {
    prompt: "Laquelle de ces propositions n'est <strong>pas</strong> l'une des trois parties d'un algorithme ?",
    options: ["En-tête", "Déclarations", "Corps", "Compilateur"],
    why: ["L'en-tête porte le nom de l'algorithme.", "Les déclarations listent les constantes, les variables et les fonctions.", "Le corps contient les instructions à exécuter.", "Un compilateur traduit un programme ; il ne fait pas partie de l'algorithme."],
    hints: ["Pense au squelette du pseudo-code : nom, listes, instructions.", "L'une des quatre est un outil, pas une partie de la description."],
    solution: ["Un algorithme a un <strong>en-tête</strong> (nom), des <strong>déclarations</strong> (constantes, variables, fonctions) et un <strong>corps</strong> (instructions).", "Un compilateur appartient à la chaîne d'outils du langage, pas à la structure de l'algorithme."],
    explanation: "En-tête, déclarations, corps. Le compilateur ne fait pas partie de l'algorithme."
  },
  "f-02": {
    prompt: "« Pour les mêmes données, l'algorithme doit toujours donner le même résultat. » De quelle propriété s'agit-il ?",
    options: ["Finitude", "Déterminisme", "Efficacité", "Entrée"],
    why: ["La finitude concerne la fin après un nombre fini d'étapes.", "Le déterminisme est exactement cela : mêmes données, même résultat.", "L'efficacité signifie que chaque étape est assez simple pour être exécutée.", "L'entrée concerne les données fournies de l'extérieur."],
    hints: ["La propriété parle de reproductibilité.", "C'est le contraire d'une procédure aléatoire ou ambiguë."],
    solution: ["Déterminisme : la même entrée produit la même sortie à chaque fois.", "La finitude est une autre propriété : l'algorithme doit se terminer."],
    explanation: "Mêmes données, même résultat : le déterminisme."
  },
  "f-03": {
    prompt: "Combien de parties un algorithme a-t-il dans le modèle de pseudo-code du cours ?",
    accept: ["3", "trois"],
    hints: ["Nomme-les : en-tête, déclarations, corps.", "Compte les noms."],
    solution: ["Les trois parties sont l'en-tête, les déclarations et le corps.", "Les déclarations contiennent elles-mêmes les constantes, les variables et les fonctions, mais elles forment une seule partie."]
  },
  "f-04": {
    prompt: "« Chaque instruction doit être définie sans ambiguïté. » Quelle propriété est décrite ?",
    options: ["Finitude", "Définitude", "Entrée", "Sortie"],
    why: ["La finitude concerne la terminaison.", "La définitude (absence d'ambiguïté) est exactement cette exigence.", "L'entrée concerne les valeurs fournies à l'algorithme.", "La sortie concerne le résultat produit."],
    hints: ["On l'appelle parfois l'absence d'ambiguïté.", "Elle exclut les instructions qu'on pourrait lire de deux façons."],
    solution: ["Définitude : chaque instruction a un sens unique.", "C'est ce qui rend la trace à la main possible — deux personnes doivent exécuter la même étape de la même façon."],
    explanation: "Instructions non ambiguës = définitude."
  },
  "f-05": {
    prompt: "Quelle propriété exige que l'algorithme se termine après un nombre fini d'opérations ?",
    accept: ["finitude", "fini", "finie", "terminaison"],
    hints: ["C'est la propriété qui exclut les boucles infinies.", "Le mot commence par « fini- »."],
    solution: ["Finitude : l'algorithme doit se terminer après un nombre fini d'opérations.", "Une procédure qui peut tourner indéfiniment n'est pas un algorithme selon cette définition."]
  },
  "f-06": {
    prompt: "Quelle ligne est une déclaration en pseudo-code valide ?",
    options: ["Variable age : entier", "int age;", "age := entier", "Variable : age entier"],
    why: ["Correct : le mot-clé, le nom, deux-points, puis le type.", "C'est de la syntaxe C, pas le pseudo-code du cours.", "Le type vient après les deux-points, pas après une affectation.", "Le nom et le type sont dans le mauvais ordre."],
    hints: ["Le modèle est <code>Variable nom : type</code>.", "Les deux-points séparent le nom du type."],
    solution: ["Déclaration en pseudo-code : <code>Variable age : entier</code>.", "Le C déclare avec <code>int age;</code>, mais c'est une autre notation."],
    explanation: "La syntaxe du cours est Variable nom : type."
  },
  "f-07": {
    prompt: "Qu'est-ce qui distingue une constante d'une variable ?",
    options: ["Une constante ne peut contenir que des entiers", "Une constante est déclarée une fois et jamais réaffectée", "Une variable ne peut pas être affichée", "Une constante n'a pas de nom"],
    why: ["Les constantes peuvent aussi contenir des réels ou d'autres types.", "C'est la différence essentielle.", "Les variables s'affichent couramment avec Écrire.", "Les constantes ont un nom comme toute donnée."],
    hints: ["Pense à <code>g = 9,81</code> ou <code>MAX = 20</code>.", "La différence porte sur la réaffectation, pas sur le type."],
    solution: ["Une constante est une valeur nommée fixée à la déclaration ; le programme ne doit pas la réaffecter.", "Une variable est censée changer pendant l'exécution."],
    explanation: "Les constantes sont invariantes ; les variables changent."
  },
  "f-08": {
    prompt: "Quel est le type de la valeur <code>'A'</code> ?",
    accept: ["caractère", "caractere", "char"],
    hints: ["Les guillemets simples marquent généralement un seul symbole.", "Ce n'est pas une chaîne de longueur arbitraire."],
    solution: ["<code>'A'</code> est un <strong>caractère</strong> : un seul symbole.", "Une chaîne serait plusieurs caractères, comme <code>\"Algo\"</code>."]
  },
  "f-09": {
    prompt: "Quel est le type de la valeur <code>\"Algo\"</code> ?",
    options: ["Caractère", "Chaîne", "Entier", "Booléen"],
    why: ["Un caractère, c'est un seul symbole, pas quatre.", "Correct : une chaîne est une suite de caractères.", "Un entier est un nombre sans partie décimale.", "Un booléen vaut vrai ou faux."],
    hints: ["Compte les symboles : quatre.", "Le type contient du texte de longueur quelconque."],
    solution: ["<code>\"Algo\"</code> est une <strong>chaîne</strong> de caractères.", "Un caractère serait <code>'A'</code>."],
    explanation: "Du texte de longueur quelconque est une chaîne."
  },
  "f-10": {
    prompt: "Quelle valeur est booléenne ?",
    options: ["42", "'T'", "VRAI", "3,14"],
    why: ["42 est un entier.", "'T' est un caractère.", "VRAI est l'une des deux valeurs booléennes.", "3,14 est un réel."],
    hints: ["Un booléen n'a que deux valeurs possibles.", "Les deux valeurs sont VRAI et FAUX."],
    solution: ["Les valeurs booléennes sont <code>VRAI</code> et <code>FAUX</code>.", "Les autres options sont numériques ou des caractères."],
    explanation: "VRAI est booléen."
  },
  "f-11": {
    prompt: "Quel est le type de <code>3,14</code> ?",
    accept: ["réel", "reel", "float", "double"],
    hints: ["Il a une partie décimale.", "Ce n'est pas un entier."],
    solution: ["<code>3,14</code> est une valeur <strong>réelle</strong> (virgule flottante).", "En C, elle serait stockée en <code>float</code> ou <code>double</code>."]
  },
  "f-12": {
    prompt: "Quel nom de variable suit la règle de nommage du cours ?",
    options: ["1note", "note 1", "note_1", "note-1"],
    why: ["Un nom ne peut pas commencer par un chiffre.", "Les espaces sont interdits dans un nom.", "Correct : lettres, chiffres et tiret bas, en commençant par une lettre.", "Le tiret est interdit ; il se lit comme une soustraction."],
    hints: ["Commence par une lettre.", "Pas d'espaces ni de ponctuation autre que le tiret bas."],
    solution: ["Un nom valide commence par une lettre et continue avec des lettres, des chiffres ou des tirets bas.", "<code>note_1</code> est la seule option valide."],
    explanation: "Commence par une lettre ; évite les espaces et les tirets."
  },
  "f-13": {
    prompt: "Trace la séquence. Quelle est la valeur finale de <code>B</code> ?<br><code>A ← 5 ; B ← A + 4 ; A ← A + 1 ; B ← A − 4</code>",
    accept: ["2"],
    hints: ["Exécute une ligne à la fois, en réécrivant les valeurs.", "Après la troisième ligne, A vaut 6 ; utilise cette valeur dans la dernière."],
    solution: ["Ligne 1 : A = 5.", "Ligne 2 : B = 5 + 4 = 9.", "Ligne 3 : A = 5 + 1 = 6.", "Ligne 4 : B = 6 − 4 = 2."]
  },
  "f-14": {
    prompt: "Pour la même séquence, quelle est la valeur finale de <code>A</code> ?<br><code>A ← 5 ; B ← A + 4 ; A ← A + 1 ; B ← A − 4</code>",
    accept: ["6"],
    hints: ["Seule la troisième ligne modifie A.", "A part de 5 et est incrémenté une fois."],
    solution: ["La ligne 1 met A à 5.", "La ligne 3 remplace A par A + 1 = 6.", "Rien ensuite ne change A, donc la valeur finale est 6."]
  },
  "f-15": {
    prompt: "Que signifie <code>A ← A + 1</code> ?",
    options: ["A est comparé à A + 1", "A est remplacé par sa valeur actuelle plus un", "A est déclaré comme constante", "A devient la chaîne « A + 1 »"],
    why: ["← est une affectation, pas une comparaison.", "Correct : évalue le côté droit, puis stocke-le dans A.", "Une constante ne peut pas être réaffectée.", "Le côté droit est arithmétique, pas du texte."],
    hints: ["La flèche va de la valeur vers la variable.", "Le côté droit est calculé d'abord."],
    solution: ["Évalue <code>A + 1</code> avec la valeur actuelle de A.", "Stocke le résultat dans A. Si A valait 5, il devient 6."],
    explanation: "L'affectation met à jour la variable ; ce n'est pas une équation."
  },
  "f-16": {
    prompt: "Trace la séquence et donne la valeur finale de <code>x</code>.<br><code>x ← 2 ; y ← x + 3 ; x ← y * 2 ; y ← x − y</code>",
    accept: ["10"],
    hints: ["Suis x et y côte à côte.", "Après la ligne 2, y = 5 ; la ligne 3 le double dans x."],
    solution: ["x = 2.", "y = 2 + 3 = 5.", "x = 5 × 2 = 10.", "y = 10 − 5 = 5 (cela ne change pas x)."]
  },
  "f-17": {
    prompt: "Pour la même séquence, quelle est la valeur finale de <code>y</code> ?<br><code>x ← 2 ; y ← x + 3 ; x ← y * 2 ; y ← x − y</code>",
    accept: ["5"],
    hints: ["Utilise le x mis à jour de la ligne 3.", "y est écrasé à la dernière ligne."],
    solution: ["Après la ligne 2, y = 5.", "Après la ligne 3, x = 10.", "Ligne 4 : y = 10 − 5 = 5."]
  },
  "f-18": {
    prompt: "Que vaut <code>17 DIV 5</code> ?",
    accept: ["3"],
    hints: ["DIV est la division entière : combien de fois 5 tient-il en entier ?", "N'arrondis pas ; tronque."],
    solution: ["5 tient trois fois entières dans 17 (3 × 5 = 15).", "Le reste 2 est abandonné par DIV, donc le résultat est 3."]
  },
  "f-19": {
    prompt: "Que vaut <code>17 mod 5</code> ?",
    accept: ["2"],
    hints: ["mod est le reste de la division entière.", "17 − 15 = ?"],
    solution: ["17 DIV 5 = 3, et 3 × 5 = 15.", "Le reste est 17 − 15 = 2."]
  },
  "f-20": {
    prompt: "Quel opérateur concatène deux chaînes ?",
    options: ["+", "ET", "mod", "DIV"],
    why: ["Correct : + (ou &amp; dans la notation du cours) colle les chaînes.", "ET est un opérateur booléen.", "mod est un reste numérique.", "DIV est la division entière."],
    hints: ["Le cours utilise soit <code>&amp;</code>, soit un signe arithmétique familier.", "C'est le même symbole que l'addition."],
    solution: ["La concaténation de chaînes utilise <code>+</code> ou <code>&amp;</code> en pseudo-code.", "Par exemple, <code>'algo' + 'rithm'</code> donne <code>'algorithm'</code>."],
    explanation: "+ (ou &amp;) concatène les chaînes."
  },
  "f-21": {
    prompt: "Évalue <code>NON (VRAI ET FAUX)</code>.",
    accept: ["vrai", "true", "1"],
    hints: ["Évalue d'abord les parenthèses.", "VRAI ET FAUX est faux ; NON l'inverse."],
    solution: ["<code>VRAI ET FAUX</code> vaut FAUX, car ET exige que les deux côtés soient vrais.", "<code>NON FAUX</code> vaut VRAI."]
  },
  "f-22": {
    prompt: "Évalue <code>3 + 4 * 2</code>.",
    accept: ["11"],
    hints: ["La multiplication est prioritaire sur l'addition.", "Calcule 4 × 2 d'abord."],
    solution: ["4 × 2 = 8.", "3 + 8 = 11."]
  },
  "f-23": {
    prompt: "Évalue <code>(3 + 4) * 2</code>.",
    accept: ["14"],
    hints: ["Les parenthèses d'abord.", "7 × 2."],
    solution: ["3 + 4 = 7.", "7 × 2 = 14."]
  },
  "f-24": {
    prompt: "Quelle fonction prédéfinie renvoie la partie entière d'un nombre ?",
    options: ["Abs", "Ent", "Sqrt", "Majus"],
    why: ["Abs renvoie la valeur absolue.", "Ent tronque pour garder la partie entière.", "Sqrt renvoie la racine carrée.", "Majus renvoie la majuscule d'un caractère."],
    hints: ["Le nom vient de « entier ».", "<code>Ent(15,3)</code> doit donner 15."],
    solution: ["<code>Ent(15,3)</code> renvoie 15.", "Elle tronque la partie décimale au lieu d'arrondir."],
    explanation: "Ent = partie entière."
  },
  "f-25": {
    prompt: "Que vaut <code>Abs(−12)</code> ?",
    accept: ["12"],
    hints: ["La valeur absolue retire le signe.", "C'est la distance à zéro."],
    solution: ["<code>Abs(−12)</code> renvoie 12.", "Une valeur absolue est toujours positive ou nulle."]
  },
  "f-26": {
    prompt: "Que vaut <code>Sqrt(16)</code> ?",
    accept: ["4"],
    hints: ["Quel nombre multiplié par lui-même donne 16 ?", "4 × 4 = 16."],
    solution: ["<code>Sqrt(16)</code> renvoie 4.", "La racine carrée de 16 est 4."]
  },
  "f-27": {
    prompt: "Que renvoie <code>Majus('b')</code> ?",
    options: ["'b'", "'B'", "2", "VRAI"],
    why: ["Majus convertit en majuscule ; 'b' est déjà en minuscule.", "Correct : 'b' devient 'B'.", "Le résultat est un caractère, pas un nombre.", "Le résultat est un caractère, pas un booléen."],
    hints: ["« Majus » veut dire majuscule.", "L'entrée est le b minuscule."],
    solution: ["<code>Majus('b')</code> renvoie <code>'B'</code>.", "Si le caractère est déjà en majuscule, il est renvoyé inchangé."],
    explanation: "Majus met un caractère en majuscule."
  },
  "f-28": {
    prompt: "Une procédure lit un nombre et continue de le doubler tant qu'il est positif. Explique quelle propriété d'un algorithme elle peut violer, et comment tu la corrigerais.",
    hints: ["Pense à ce qui se passe si le nombre ne devient jamais non positif.", "La propriété concerne la terminaison."],
    solution: ["La procédure peut violer la <strong>finitude</strong> : si la condition de la boucle ne devient jamais fausse, elle tourne indéfiniment.", "Corrige-la en modifiant la valeur dans la boucle pour que la condition finisse par échouer — par exemple en divisant par 2 au lieu de doubler, ou en ajoutant une borne d'itérations."],
    modelAnswer: "La boucle peut ne jamais se terminer : doubler un nombre positif le garde positif, donc la condition du tant que reste vraie indéfiniment. Cela viole la finitude. Corrige-le en faisant progresser la valeur vers la condition de sortie (par exemple en divisant le nombre par 2 à chaque itération) ou en ajoutant une limite explicite d'itérations.",
    rubric: ["Nomme la finitude (terminaison) comme propriété menacée.", "Explique que la condition de boucle peut ne jamais devenir fausse.", "Donne une correction concrète qui fait progresser vers la terminaison."]
  }
});
