/* French section metadata: titles, short labels, descriptions and recaps. */
window.SECTIONS_FR = {
  foundations: {
    title: "Fondations",
    short: "Algorithmes, données, expressions",
    desc: "Ce qu'est un algorithme, comment fonctionnent les données et les expressions, et les neuf fonctions prédéfinies utilisées dans le cours.",
    keyIdeas: [
      "Un algorithme a trois parties : l'<strong>en-tête</strong> (nom), les <strong>déclarations</strong> (constantes, variables, fonctions) et le <strong>corps</strong> (instructions).",
      "Cinq propriétés : entrée, sortie, définitude, finitude, efficacité. Les mêmes données doivent donner le même résultat.",
      "Types : entier, réel, caractère, chaîne, booléen. Une variable est une boîte nommée ; une constante est déclarée une fois et jamais réaffectée.",
      "Opérateurs : <code>+ − × / DIV mod</code> pour les nombres, <code>&amp;</code> ou <code>+</code> pour les chaînes, <code>ET OU NON</code> pour les booléens ; les comparaisons renvoient un booléen.",
      "Priorité : parenthèses, fonctions, <code>* / DIV mod</code>, <code>+ −</code>, comparaisons, <code>NON</code>, <code>ET</code>, <code>OU</code>."
    ]
  },
  sequential: {
    title: "Algorithmes séquentiels",
    short: "Lire, calculer, écrire",
    desc: "Des algorithmes en ligne droite où chaque instruction s'exécute une fois, dans l'ordre — et l'ordre est toute la leçon.",
    keyIdeas: [
      "La forme est toujours <strong>lire → calculer → écrire</strong>. Aucun branchement, aucune boucle.",
      "L'affectation n'est pas de l'algèbre : le côté droit est évalué d'abord, puis stocké. <code>A ← A + 1</code> signifie « ajouter un à A ».",
      "Initialise avant d'utiliser ; calcule dans l'ordre des dépendances ; affiche la variable que tu as réellement calculée.",
      "La division entière et <code>DIV</code>/<code>mod</code> sont les pièges habituels : <code>7 / 2</code> vaut 3,5 en Python, 3 en division entière C.",
      "Les constantes appartiennent au problème, pas à chaque mesure : <code>g = 9,81</code>, <code>taux = 0,20</code>."
    ]
  },
  c: {
    title: "Programmation en C",
    short: "Le langage du labo",
    desc: "Structure d'un programme, types et plages, printf/scanf, opérateurs, et la traduction du pseudo-code vers le C.",
    keyIdeas: [
      "Un programme C : directives de préprocesseur, déclarations, <code>int main(void) { … }</code>, instructions, <code>return 0;</code>.",
      "Formats <code>printf</code> : <code>%d</code> int, <code>%f</code> float/double, <code>%c</code> char, <code>%s</code> chaîne, <code>%ld</code> long.",
      "<code>scanf</code> a besoin de l'adresse : <code>scanf(\"%d\", &amp;n)</code>. Oublier le <code>&amp;</code> est un comportement indéfini.",
      "La division entière C tronque. <code>7 / 2</code> vaut 3 ; transtype un opérande en <code>float</code> pour 3,5.",
      "Opérateurs booléens : <code>&amp;&amp;</code>, <code>||</code>, <code>!</code>. La comparaison est <code>==</code> ; l'affectation est <code>=</code>."
    ]
  },
  selective: {
    title: "Structures sélectives",
    short: "Conditions et branchements",
    desc: "Logique booléenne, les trois structures sélectives, et les algorithmes conditionnels que l'examen redemande sans cesse.",
    keyIdeas: [
      "Le <code>Si … Alors … Fin Si</code> simple fait quelque chose ou rien ; l'alternative ajoute <code>Sinon</code> ; le choix multiple teste la même variable avec <code>Cas</code>.",
      "Une condition est une expression vraie ou fausse. Les comparaisons et les opérateurs booléens la construisent.",
      "Vérifie la borne : <code>&lt;</code> contre <code>≤</code>, c'est là que se perdent la plupart des points. Écris la condition dans le sens de la question.",
      "En C, <code>switch</code> a besoin de <code>break</code> ; sans lui, le contrôle tombe dans chaque cas suivant.",
      "Ordonne les branches du plus spécifique au plus général quand il y a des cas particuliers (second degré : <code>a = 0</code> d'abord)."
    ]
  },
  flowcharts: {
    title: "Organigrammes",
    short: "L'algorithme en schéma",
    desc: "Cinq symboles, un organigramme de remise travaillé, et la traduction entre schéma, pseudo-code et code.",
    keyIdeas: [
      "Ovale = début/fin ; parallélogramme = entrée/sortie ; rectangle = traitement ; losange = décision ; flèche = flux.",
      "Une décision a exactement deux flèches sortantes, étiquetées oui/non (ou vrai/faux).",
      "Le schéma doit correspondre à l'algorithme ligne par ligne : lire, tester, traiter, écrire, fin.",
      "L'exemple de la remise : si brut &gt; 1000 alors remise = brut × 0,05, sinon remise = 0."
    ]
  },
  loops: {
    title: "Boucles",
    short: "Pour, tant que, répéter",
    desc: "Les trois formes de boucle, les traces qu'elles produisent, et tous les exercices de boucles du diaporama — y compris les motifs d'étoiles.",
    keyIdeas: [
      "<strong>Pour</strong> : nombre d'itérations connu, compte ses tours. <strong>Tant Que</strong> : nombre inconnu, peut s'exécuter zéro fois. <strong>Répéter</strong> : nombre inconnu, s'exécute au moins une fois.",
      "Une boucle <code>Pour i ← 1 à n</code> s'exécute n fois ; avec un pas p, ⌊(n−1)/p⌋+1 fois. Si début &gt; fin avec un pas positif, zéro fois.",
      "Les accumulateurs partent de 0 pour une somme et de 1 pour un produit. Initialise avant la boucle, mets à jour dedans.",
      "Les boucles de validation relisent tant que la valeur est invalide ; le répéter est la forme naturelle car la première lecture doit avoir lieu.",
      "Boucles imbriquées : la boucle interne termine pour chaque valeur de la boucle externe."
    ]
  },
  arrays1d: {
    title: "Tableaux à une dimension",
    short: "Un nom, plusieurs cases",
    desc: "Le modèle de tableau, l'initialisation, les motifs de remplissage, max/min, la recherche, l'inversion et les versions C.",
    keyIdeas: [
      "Un tableau a un nom, une taille fixe N et des indices <code>0 … N−1</code>. Les cases sont contiguës ; <code>T[i]</code> est un accès direct.",
      "La déclaration n'initialise pas. En C, les cases contiennent n'importe quoi ; initialise avant de lire.",
      "Un seul parcours de gauche à droite résout somme, moyenne, max, min et recherche. L'inversion avance des deux extrémités.",
      "Max/min partent de <code>T[0]</code>, jamais de 0 — les tableaux tout négatifs révèlent ce bug.",
      "La recherche renvoie un indice, ou −1 en cas d'absence ; une version booléenne renvoie vrai/faux."
    ]
  },
  arrays2d: {
    title: "Tableaux à deux dimensions",
    short: "Matrices et doubles indices",
    desc: "Matrices, parcours imbriqué, sommes de diagonales, recherche, addition de matrices et position d'un maximum.",
    keyIdeas: [
      "Un tableau 2D est une matrice : <code>T[lignes][colonnes]</code>. La déclaration <code>T[3][4]</code> crée 3 × 4 = 12 cases.",
      "L'accès utilise deux indices : <code>T[i][j]</code> est la ligne i, colonne j. Les deux commencent à 0.",
      "Le parcours exige deux boucles imbriquées : la boucle externe parcourt les lignes, l'interne les colonnes.",
      "La diagonale principale est l'ensemble des cases où <code>i == j</code>.",
      "Un maximum a besoin de la valeur et de sa position : garde <code>max</code>, <code>posI</code>, <code>posJ</code>."
    ]
  },
  revision: {
    title: "Révision et examen",
    short: "Série mixte de fin de diaporama",
    desc: "Nombres parfaits, fréquences, nombres premiers, tri, sommes de tableaux et une récurrence — les exercices de révision du diaporama.",
    keyIdeas: [
      "Nombre parfait : somme les diviseurs propres (1 … n−1) et compare avec n.",
      "Fréquence : un parcours, incrémente un compteur chaque fois que <code>T[i] == cible</code>.",
      "Premier : exactement deux diviseurs, 1 et lui-même. Teste les diviseurs de 2 à n−1 (ou √n).",
      "Tri par sélection : pour chaque i, trouve le plus petit élément de i … n−1 et échange-le à sa place.",
      "Récurrence : calcule terme par terme ; <code>U₁ = 0</code>, <code>Uₙ₊₁ = 2Uₙ + 6</code>."
    ]
  },
  bonus: {
    title: "Au-delà des diaporamas",
    short: "Big-O et Python",
    desc: "L'enrichissement du guide : la complexité sans démonstrations, les traductions Python et les pièges qui suivent.",
    keyIdeas: [
      "Réponses Big-O : si n double, que devient le travail ? Supprime les constantes et les termes inférieurs ; suppose le pire cas.",
      "<code>O(1)</code> travail fixe, <code>O(n)</code> un parcours, <code>O(n²)</code> une boucle dans une boucle, <code>O(log n)</code> division par deux.",
      "Python : <code>/</code> est la division réelle, <code>//</code> la division entière, <code>%</code> garde le signe du diviseur.",
      "Court-circuit : <code>and</code>/<code>or</code> s'arrêtent dès que le résultat est connu. De Morgan : <code>not (A and B) = (not A) or (not B)</code>.",
      "Les diaporamas, c'est pseudo-code + C ; Python est le compagnon exécutable utilisé partout sur ce site."
    ]
  },
  "c-control": {
    title: "Conditions en C",
    short: "if, else, switch",
    desc: "Les branchements en C : l'échelle if/else, le switch, et les vérifications de bornes que les exercices ne cessent de tester.",
    keyIdeas: [
      "Une condition est une expression entière : <code>0</code> est faux, tout le reste est vrai. Les comparaisons produisent <code>0</code> ou <code>1</code>.",
      "<code>if (condition) { … } else { … }</code> — les accolades sont optionnelles pour une instruction, mais écris-les toujours.",
      "<code>else if</code> teste la condition suivante seulement si les précédentes ont échoué ; des <code>if</code> séparés s'exécutent tous.",
      "<code>switch (x) { case 1: … break; default: … }</code> — sans <code>break</code>, l'exécution tombe dans le cas suivant.",
      "Protège d'abord les cas particuliers : division par zéro, <code>a = 0</code> dans un second degré, entrée hors bornes."
    ]
  },
  "c-loops": {
    title: "Boucles en C",
    short: "for, while, do-while",
    desc: "Les trois boucles C, leurs traces, les accumulateurs, les boucles imbriquées et les exercices classiques sur les chiffres et les nombres premiers.",
    keyIdeas: [
      "<code>for (i = 1; i &lt;= n; i++)</code> — initialise, teste, corps, mise à jour. Le compteur est à toi.",
      "<code>while (condition)</code> teste d'abord et peut s'exécuter zéro fois ; <code>do { … } while (condition);</code> s'exécute toujours une fois.",
      "Les sommes partent de 0, les produits de 1. Initialise avant la boucle et mets à jour dedans.",
      "<code>n % 10</code> est le dernier chiffre ; <code>n / 10</code> le retire. Ce couple pilote le comptage et l'inversion des chiffres.",
      "Boucles imbriquées : la boucle interne termine pour chaque valeur de la boucle externe."
    ]
  },
  "c-arrays": {
    title: "Tableaux en C",
    short: "Tables et matrices",
    desc: "Déclarer, remplir, lire et parcourir les tableaux C — y compris la matrice 2D et le piège des bornes.",
    keyIdeas: [
      "<code>int T[10];</code> a 10 cases, indices <code>0 … 9</code>. Il n'y a pas de <code>T[10]</code>.",
      "Un tableau local n'est pas initialisé ; ses cases contiennent des valeurs indéterminées jusqu'à ce que tu les écrives.",
      "Un seul parcours de gauche à droite calcule somme, moyenne, max, min et recherche.",
      "<code>char jours[7] = {'L','M','M','J','V','S','D'};</code> — un tableau de caractères, affiché avec <code>%c</code>.",
      "Un tableau 2D <code>int M[3][4]</code> a 12 cases ; le parcours exige deux boucles imbriquées, ligne d'abord."
    ]
  },
  "python-basics": {
    title: "Bases de Python",
    short: "De l'algorithme au script",
    desc: "Comment Python s'exécute, ce qu'est une variable, les types standards et les premiers programmes avec print/input.",
    keyIdeas: [
      "Un <strong>algorithme</strong> est une suite ordonnée d'instructions ; un <strong>programme</strong> est cette solution écrite dans un langage que la machine peut exécuter.",
      "Python est interprété : source → <strong>bytecode</strong> → machine virtuelle Python. Aucun <code>.exe</code> n'est produit.",
      "Une variable est un nom lié à un objet. L'affectation la crée, et son type suit la valeur — Python est à typage dynamique.",
      "Les noms utilisent lettres, chiffres et tirets bas, ne commencent pas par un chiffre, respectent la casse et évitent les mots réservés.",
      "<code>input()</code> renvoie toujours une chaîne ; convertis avec <code>int()</code> ou <code>float()</code> avant de calculer. Les f-strings insèrent les valeurs dans le texte."
    ]
  },
  "python-operators": {
    title: "Opérateurs, conditions, boucles",
    short: "Expressions et contrôle",
    desc: "Arithmétique, comparaison et logique, manipulation des chaînes, if/elif/else et les boucles for/while du second diaporama du chapitre 1.",
    keyIdeas: [
      "<code>/</code> est la division vraie, <code>//</code> la division entière, <code>%</code> le reste, <code>**</code> la puissance. <code>7 / 2</code> vaut 3,5 ; <code>7 // 2</code> vaut 3.",
      "Les comparaisons et la logique renvoient des booléens : <code>and</code> et <code>or</code> combinent des conditions, <code>not</code> en inverse une.",
      "Les chaînes sont des séquences immuables : <code>+</code> concatène, <code>*</code> répète, <code>[i]</code> et les tranches <code>[a:b:p]</code> lisent des parties, les méthodes renvoient de nouvelles chaînes.",
      "<code>if</code>/<code>elif</code>/<code>else</code> teste les branches dans l'ordre et exécute la première vraie ; l'indentation définit le bloc.",
      "<code>for</code> parcourt une séquence connue (<code>range</code>), <code>while</code> répète tant qu'une condition tient ; <code>break</code> sort, <code>continue</code> saute au tour suivant."
    ]
  },
  "python-collections": {
    title: "Listes, tuples, dictionnaires, ensembles",
    short: "Les quatre collections",
    desc: "Les structures de données du chapitre 2 : indexation et tranches, méthodes des listes et alias, tuples immuables, dictionnaires clé/valeur et ensembles.",
    keyIdeas: [
      "Une liste est ordonnée et modifiable : <code>L[i]</code>, indices négatifs, tranches, <code>append</code>, <code>insert</code>, <code>remove</code>, <code>pop</code>, <code>sort</code>.",
      "<code>M = L</code> copie la référence, pas la liste ; <code>M = L[:]</code> ou <code>L.copy()</code> crée une copie indépendante.",
      "Un tuple est ordonné et immuable ; il accepte l'indexation, les tranches, le déballage, la concaténation et la répétition.",
      "Un dictionnaire associe des clés uniques à des valeurs : accès, ajout, mise à jour, <code>pop</code>, <code>keys()</code>, <code>values()</code>, <code>items()</code>.",
      "Un ensemble stocke des éléments uniques non ordonnés ; <code>|</code>, <code>&amp;</code>, <code>-</code>, <code>^</code> donnent union, intersection, différence et différence symétrique."
    ]
  },
  "python-functions": {
    title: "Fonctions",
    short: "def, arguments, return",
    desc: "Chapitre 3 : définir et appeler des fonctions, retours multiples, valeurs par défaut et arguments nommés, *args/**kwargs, portée, callbacks et récursion.",
    keyIdeas: [
      "<code>def nom(paramètres):</code> définit une fonction ; <code>return</code> renvoie une valeur, et une fonction sans return donne <code>None</code>.",
      "Une fonction peut renvoyer plusieurs valeurs sous forme de tuple ; l'appelant peut les déballer : <code>q, r = division(a, b)</code>.",
      "Les valeurs par défaut remplissent les arguments omis ; les arguments nommés peuvent être passés dans le désordre ; <code>*args</code> regroupe les positionnels et <code>**kwargs</code> les nommés.",
      "Les arguments sont passés par valeur : relier un paramètre immuable à une autre valeur dans la fonction ne change pas la variable de l'appelant.",
      "Les fonctions sont des objets : on peut en passer une en callback, la stocker dans un dictionnaire, en renvoyer une. <code>global</code> expose un nom du module ; la récursion appelle la fonction elle-même."
    ]
  }
};
