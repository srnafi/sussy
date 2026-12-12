/* French text for section III — Programmation en C. */
window.FR_EXERCISES = window.FR_EXERCISES || {};
Object.assign(window.FR_EXERCISES, {
  "c-01": {
    prompt: "Quelle fonction est le point d'entrée d'un programme C ?",
    options: ["start()", "main()", "begin()", "program()"],
    why: ["C n'a pas de point d'entrée start().", "Correct : l'exécution commence dans main().", "begin n'est pas un point d'entrée C.", "program n'est pas un point d'entrée C."],
    hints: ["Tout programme C en a exactement une.", "C'est la fonction appelée par le système d'exploitation."],
    solution: ["L'exécution commence à <code>main</code>.", "La signature habituelle est <code>int main(void)</code>, et elle renvoie un statut entier au système d'exploitation."],
    explanation: "main() est le point d'entrée."
  },
  "c-02": {
    prompt: "Quel en-tête faut-il inclure pour utiliser <code>printf</code> et <code>scanf</code> ?",
    options: ["<code>math.h</code>", "<code>stdio.h</code>", "<code>string.h</code>", "<code>stdlib.h</code>"],
    why: ["math.h fournit les fonctions mathématiques.", "Correct : stdio.h est la bibliothèque standard d'entrée/sortie.", "string.h fournit les fonctions de chaînes.", "stdlib.h fournit des utilitaires généraux, pas printf/scanf."],
    hints: ["Le nom signifie standard input/output.", "C'est le premier include de presque tous les exemples."],
    solution: ["<code>#include &lt;stdio.h&gt;</code> déclare <code>printf</code> et <code>scanf</code>.", "Sans lui, le compilateur ne connaît pas leurs signatures."],
    explanation: "stdio.h = entrée/sortie standard."
  },
  "c-03": {
    prompt: "Que signale au système d'exploitation le <code>return 0;</code> à la fin de <code>main</code> ?",
    accept: ["succès", "succes", "réussi", "reussi", "aucune erreur", "0", "ok"],
    hints: ["Zéro est le statut conventionnel de succès.", "Une valeur non nulle signale généralement une erreur."],
    solution: ["<code>return 0;</code> signale une terminaison réussie.", "Le système d'exploitation reçoit 0 comme statut de sortie du programme."]
  },
  "c-04": {
    prompt: "Quelle est la signature moderne et standard de <code>main</code> ?",
    options: ["<code>void main()</code>", "<code>int main(void)</code>", "<code>main(int)</code>", "<code>float main()</code>"],
    why: ["void main est un raccourci courant en cours, mais pas du C standard.", "Correct : main renvoie un int et ne prend pas d'argument ici.", "Le type de retour de main est int, et la forme du paramètre est incomplète.", "main renvoie un int, pas un float."],
    hints: ["Le type de retour doit correspondre à la valeur renvoyée à la fin.", "Les diapositives du cours utilisent <code>void main()</code>, mais le C standard utilise int."],
    solution: ["C standard : <code>int main(void)</code>.", "Elle renvoie un statut int, généralement 0 pour le succès."],
    explanation: "int main(void) est la forme standard."
  },
  "c-05": {
    prompt: "Quel type convient à la valeur <code>3.14</code> ?",
    options: ["<code>int</code>", "<code>char</code>", "<code>float</code>", "<code>void</code>"],
    why: ["int stocke les nombres entiers.", "char stocke un caractère.", "Correct : float (ou double) stocke une valeur réelle.", "void signifie « pas de type »."],
    hints: ["La valeur a une partie décimale.", "Utilise un type à virgule flottante."],
    solution: ["<code>float</code> (ou <code>double</code> pour plus de précision) stocke 3.14.", "<code>int</code> la tronquerait à 3."],
    explanation: "Les valeurs réelles utilisent float/double."
  },
  "c-06": {
    prompt: "Quelle est la plage typique d'un <code>char</code> C sur la plateforme du cours ?",
    accept: ["0 à 255", "0..255", "0-255", "0 à 255 (ASCII)"],
    hints: ["Un char fait un octet.", "Il suit le code ASCII."],
    solution: ["Un char fait un octet, typiquement 0 … 255 (ASCII).", "Le signe dépend de la plateforme, mais le cours utilise la vue 0 … 255."]
  },
  "c-07": {
    prompt: "Quelle est la plage typique d'un <code>int</code> 32 bits ?",
    options: ["−32 768 … 32 767", "−2 147 483 648 … 2 147 483 647", "0 … 255", "−1,7 × 10³⁰⁸ … 1,7 × 10³⁰⁸"],
    why: ["C'est un short 16 bits.", "Correct pour un int 32 bits.", "C'est un char.", "C'est un double."],
    hints: ["Les diapositives montrent un int 16 bits, mais les compilateurs modernes utilisent généralement 32 bits.", "Environ ±2,1 milliards."],
    solution: ["Un int 32 bits va de −2 147 483 648 à 2 147 483 647.", "La plage 16 bits des diapositives correspond à <code>short</code> sur les plateformes modernes."],
    explanation: "Un int moderne fait généralement 32 bits."
  },
  "c-08": {
    prompt: "Quelle ligne déclare correctement deux entiers en C ?",
    options: ["<code>int a, b;</code>", "<code>integer a, b;</code>", "<code>int a; b;</code>", "<code>a, b : int;</code>"],
    why: ["Correct : un type, deux noms séparés par une virgule.", "integer n'est pas un type C.", "b n'a pas de type.", "C'est une syntaxe proche du pseudo-code, pas du C."],
    hints: ["Le type vient en premier.", "Sépare les noms par une virgule."],
    solution: ["<code>int a, b;</code> déclare les deux comme int.", "Chaque déclaration se termine par un point-virgule."],
    explanation: "type nom1, nom2;"
  },
  "c-09": {
    prompt: "Quel code de format affiche un <code>int</code> avec <code>printf</code> ?",
    options: ["%f", "%c", "%d", "%s"],
    why: ["%f est pour float/double.", "%c est pour un caractère.", "Correct : %d (ou %i) affiche un int.", "%s est pour une chaîne."],
    hints: ["d signifie decimal integer.", "Le même code est utilisé par scanf pour un int."],
    solution: ["<code>printf(\"%d\", 42)</code> affiche 42.", "<code>%d</code> et <code>%i</code> affichent tous deux des entiers."],
    explanation: "%d affiche un entier."
  },
  "c-10": {
    prompt: "Quel code de format affiche un seul caractère ?",
    accept: ["%c", "c"],
    hints: ["c signifie char.", "C'est une lettre après le signe pourcent."],
    solution: ["<code>%c</code> affiche un char : <code>printf(\"%c\", 'A')</code>.", "Le code de format doit correspondre au type de l'argument."]
  },
  "c-11": {
    prompt: "Que manque-t-il dans <code>scanf(\"%d\", n);</code> ?",
    options: ["Une chaîne de format", "Le <code>&amp;</code> devant <code>n</code>", "Un point-virgule", "Un retour à la ligne"],
    answer: 1,
    why: ["La chaîne de format est présente.", "Correct : scanf a besoin de l'adresse de n.", "Le point-virgule est présent.", "Un retour à la ligne n'est pas requis."],
    hints: ["scanf doit savoir où stocker la valeur.", "Passe l'adresse, pas la valeur."],
    solution: ["<code>scanf(\"%d\", &amp;n);</code>", "Sans <code>&amp;</code>, scanf reçoit la valeur actuelle de n au lieu de son adresse — comportement indéfini."],
    explanation: "scanf a besoin de &amp;n."
  },
  "c-12": {
    prompt: "Explique ce qui peut arriver quand on écrit <code>scanf(\"%d\", n)</code> sans <code>&amp;</code>.",
    hints: ["scanf attend une adresse.", "Sans l'adresse, il traite la valeur comme une adresse."],
    solution: ["<code>scanf</code> écrit la valeur lue à l'adresse qu'il reçoit.", "Sans <code>&amp;</code>, il reçoit la valeur actuelle de n, pas son adresse, et essaie d'écrire à cet emplacement.", "Le résultat est un comportement indéfini : plantage, corruption de mémoire, ou apparence de succès par accident."],
    modelAnswer: "scanf attend un pointeur vers la variable. Sans &, il reçoit la valeur actuelle de n et traite ce nombre comme une adresse, donc il écrit l'entier lu à un emplacement mémoire arbitraire. C'est un comportement indéfini : le programme peut planter, corrompre d'autres données, ou sembler fonctionner par hasard.",
    rubric: ["Indique que scanf a besoin d'une adresse/un pointeur.", "Explique que la valeur de n est utilisée comme adresse.", "Nomme le comportement indéfini et une conséquence possible."]
  },
  "c-13": {
    prompt: "En C, avec deux opérandes <code>int</code>, que vaut <code>7 / 2</code> ?",
    accept: ["3"],
    hints: ["La division entière tronque.", "Elle n'arrondit pas ; elle abandonne la partie décimale."],
    solution: ["<code>7 / 2</code> est une division entière, donc le résultat est 3.", "Le reste 1 est abandonné ; utilise <code>%</code> pour l'obtenir."]
  },
  "c-14": {
    prompt: "Que vaut <code>7.0 / 2</code> en C ?",
    accept: ["3.5", "3,5"],
    hints: ["Un opérande est un littéral flottant.", "La division devient réelle."],
    solution: ["<code>7.0</code> est un double, donc <code>7.0 / 2</code> vaut 3.5.", "Transtyper un opérande en float/double est la correction standard de la division entière."]
  },
  "c-15": {
    prompt: "Que vaut <code>7 % 2</code> en C ?",
    accept: ["1"],
    hints: ["% est l'opérateur de reste.", "7 = 3 × 2 + ?"],
    solution: ["7 divisé par 2 donne 3 reste 1, donc <code>7 % 2</code> vaut 1.", "% renvoie le reste, pas le quotient."]
  },
  "c-16": {
    prompt: "Quel opérateur C signifie ET logique ?",
    options: ["<code>&amp;</code>", "<code>&amp;&amp;</code>", "<code>ET</code>", "<code>+</code>"],
    why: ["Un seul &amp; est le ET bit à bit.", "Correct : &amp;&amp; est le ET logique avec court-circuit.", "ET est du pseudo-code, pas du C.", "+ est l'addition ou la concaténation."],
    hints: ["Les opérateurs logiques utilisent deux caractères.", "Il court-circuite : le côté droit est ignoré quand le gauche est faux."],
    solution: ["<code>&amp;&amp;</code> est le ET logique ; <code>||</code> est le OU logique ; <code>!</code> est NON.", "Un seul <code>&amp;</code> est bit à bit."],
    explanation: "&amp;&amp; est le ET logique."
  },
  "c-17": {
    prompt: "Quelle est la différence entre <code>=</code> et <code>==</code> en C ?",
    options: ["Ils sont interchangeables", "<code>=</code> affecte, <code>==</code> compare", "<code>=</code> compare, <code>==</code> affecte", "Les deux comparent"],
    why: ["Les mélanger est un bug classique.", "Correct : affectation contre comparaison.", "Les rôles sont inversés.", "Seul == compare."],
    hints: ["L'un stocke une valeur ; l'autre pose une question.", "Le double égal est la comparaison."],
    solution: ["<code>x = 5;</code> stocke 5 dans x.", "<code>if (x == 5)</code> compare x avec 5."],
    explanation: "= affecte ; == compare."
  },
  "c-18": {
    prompt: "Que fait <code>max = (a &gt; b) ? a : b;</code> ?",
    options: ["Échange a et b", "Stocke le plus grand de a et b dans max", "Stocke le plus petit de a et b", "Teste si a est égal à b"],
    why: ["Aucun échange n'a lieu.", "Correct : l'opérateur conditionnel choisit a quand a > b, sinon b.", "Il choisit le plus grand, pas le plus petit.", "Il ne teste pas l'égalité."],
    hints: ["<code>? :</code> est l'opérateur conditionnel.", "La condition est <code>a &gt; b</code>."],
    solution: ["Si <code>a &gt; b</code>, l'expression vaut a ; sinon elle vaut b.", "Le résultat est stocké dans max, donc max devient la plus grande valeur."],
    explanation: "Le ternaire choisit l'une de deux valeurs."
  },
  "c-19": {
    prompt: "Après <code>int x = 5; x += 3;</code>, que vaut x ?",
    accept: ["8"],
    hints: ["<code>+=</code> ajoute le côté droit à la variable.", "5 + 3."],
    solution: ["<code>x += 3</code> est l'abréviation de <code>x = x + 3</code>.", "x devient 8."]
  },
  "c-20": {
    prompt: "Dans <code>y = x++;</code>, quelle valeur est affectée à y ?",
    options: ["La valeur de x après incrémentation", "La valeur de x avant incrémentation", "Toujours 0", "L'adresse de x"],
    why: ["Cela décrit <code>++x</code>.", "Correct : le post-incrément donne l'ancienne valeur, puis incrémente x.", "Le résultat est l'ancienne valeur, pas forcément 0.", "Aucune adresse n'intervient."],
    hints: ["Le post-incrément utilise la valeur d'abord.", "Le pré-incrément (<code>++x</code>) incrémente d'abord."],
    solution: ["<code>x++</code> renvoie la valeur actuelle de x, puis incrémente x.", "Donc y reçoit l'ancienne valeur. <code>++x</code> incrémenterait d'abord."],
    explanation: "Le post-incrément renvoie l'ancienne valeur."
  },
  "c-21": {
    prompt: "Écris la déclaration C d'un tableau de 8 entiers nommé <code>T</code>.",
    accept: ["int T[8];", "int T[8]", "int T [8];"],
    hints: ["Le type vient en premier.", "La taille va entre crochets."],
    solution: ["<code>int T[8];</code>", "Les indices valides vont de 0 à 7."]
  },
  "c-22": {
    prompt: "Quelle instruction C traduit <code>Lire(a)</code> pour un entier a ?",
    options: ["<code>printf(\"%d\", a);</code>", "<code>scanf(\"%d\", &amp;a);</code>", "<code>a = read();</code>", "<code>Lire(a);</code>"],
    why: ["printf écrit, il ne lit pas.", "Correct : scanf avec l'adresse.", "C n'a pas de fonction read() dans stdio.", "Lire est du pseudo-code, pas du C."],
    hints: ["La lecture nécessite scanf.", "Passe l'adresse de a."],
    solution: ["<code>scanf(\"%d\", &amp;a);</code>", "Le code de format correspond au type ; l'esperluette passe l'adresse."],
    explanation: "Lire(a) → scanf(\"%d\", &amp;a)."
  },
  "c-23": {
    prompt: "Traduis <code>Écrire(s)</code> en C, où s est un <code>int</code>.",
    accept: ["printf(\"%d\", s);", "printf(\"%d\",s);", "printf(\"%d\", s)"],
    hints: ["L'écriture utilise printf.", "Utilise %d pour un int."],
    solution: ["<code>printf(\"%d\", s);</code>", "Le code de format doit correspondre au type."]
  },
  "c-24": {
    prompt: "Écris un programme C complet qui lit deux entiers et affiche leur somme.",
    hints: ["Inclus stdio.h.", "Déclare a, b et s comme int.", "Utilise scanf avec &amp;a et &amp;b."],
    solution: ["Inclus <code>&lt;stdio.h&gt;</code>.", "Déclare <code>int a, b, s;</code>.", "Lis les deux avec <code>scanf(\"%d %d\", &amp;a, &amp;b);</code>.", "Calcule <code>s = a + b;</code> et affiche avec <code>printf(\"%d\\n\", s);</code>.", "Renvoie 0."],
    modelAnswer: "#include <stdio.h>\n\nint main(void) {\n    int a, b, s;\n\n    printf(\"Enter two integers: \");\n    scanf(\"%d %d\", &a, &b);\n    s = a + b;\n    printf(\"Sum = %d\\n\", s);\n    return 0;\n}",
    rubric: ["Inclut stdio.h.", "Déclare les trois variables int.", "Utilise scanf avec &amp;a et &amp;b.", "Calcule et affiche la somme.", "Renvoie 0."]
  }
});
