/* Reference shelf, per language. Code stays identical; prose is translated. */
(function () {
  function esc(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function codeBlock(code, lang) {
    return '<pre class="codeblock">' + window.highlightCode(code, lang || "python") + "</pre>";
  }

  function refBlock(title, sub, body) {
    if (body.indexOf("<table>") !== -1) {
      body = body.replace(/<table>/g, '<div class="table-wrap"><table>').replace(/<\/table>/g, "</table></div>");
    }
    return '<section class="ref-block"><h2>' + title + '</h2><p class="sub">' + sub + '</p>' + body + "</section>";
  }

  function row(a, b, c, codeCols) {
    var vals = [a, b, c];
    var cells = "";
    for (var i = 0; i < vals.length; i++) {
      cells += "<td>" + (codeCols && codeCols.indexOf(i) !== -1 ? "<code>" + vals[i] + "</code>" : vals[i]) + "</td>";
    }
    return "<tr>" + cells + "</tr>";
  }

  function table(head, rows) {
    return "<table><thead><tr>" + head.map(function (h) { return "<th>" + h + "</th>"; }).join("") +
      "</tr></thead><tbody>" + rows.join("") + "</tbody></table>";
  }

  var C_SKELETON = "#include <stdio.h>\n\nint main(void) {\n    int n;\n\n    printf(\"n: \");\n    scanf(\"%d\", &n);\n    printf(\"n = %d\\n\", n);\n    return 0;\n}";
  var C_CONDITIONS = "if (n % 2 == 0) {\n    printf(\"even\\n\");\n} else {\n    printf(\"odd\\n\");\n}\n\nswitch (day) {\ncase 1: printf(\"Monday\\n\"); break;\ncase 2: printf(\"Tuesday\\n\"); break;\ndefault: printf(\"invalid\\n\"); break;\n}";
  var C_LOOPS = "for (i = 1; i <= n; i++) {\n    sum += i;\n}\n\nwhile (n > 0) {\n    n /= 10;\n}\n\ndo {\n    scanf(\"%d\", &n);\n} while (n < 0 || n > 20);";

  function algoHead(lang) {
    if (lang === "fr") {
      return '<div class="page-head"><div class="kicker">Mémo</div><h1>L\'étagère d\'une page.</h1>' +
        '<p class="lede">Les tableaux et les règles utilisés dans les exercices. Rien ici ne remplace une trace — c\'est ce qu\'on consulte pendant qu\'on trace.</p></div>';
    }
    return '<div class="page-head"><div class="kicker">Reference</div><h1>The one-page shelf.</h1>' +
      '<p class="lede">Tables and rules used across the exercises. Nothing here is a substitute for a trace — it is the lookup you use while tracing.</p></div>';
  }

  function cHead(lang) {
    if (lang === "fr") {
      return '<div class="page-head"><div class="kicker">Mémo · parcours C</div><h1>L\'étagère C.</h1>' +
        '<p class="lede">Syntaxe, formats et modèles utilisés dans les exercices C. Garde-la ouverte pendant que tu écris un programme.</p></div>';
    }
    return '<div class="page-head"><div class="kicker">Reference · C track</div><h1>The C shelf.</h1>' +
      '<p class="lede">Syntax, formats and templates used across the C exercises. Keep it open while you write a program.</p></div>';
  }

  function algoHtml(lang) {
    var fr = lang === "fr";

    var blocks = [];

    blocks.push(refBlock(
      fr ? "Pseudo-code → C → Python" : "Pseudo-code → C → Python",
      fr ? "La même instruction dans les trois notations du cours." : "The same instruction in the three notations used by the course.",
      table(
        fr ? ["Pseudo-code", "C", "Python"] : ["Pseudo-code", "C", "Python"],
        [
          row(fr ? "Variable a, b : entiers" : "Variable a, b : integers", "int a, b;", "a = b = 0", [0, 1, 2]),
          row(fr ? "a ← 5" : "a ← 5", "a = 5;", "a = 5", [0, 1, 2]),
          row(fr ? "Lire(a)" : "Read(a)", 'scanf("%d", &amp;a);', "a = int(input())", [0, 1, 2]),
          row(fr ? "Écrire(a)" : "Write(a)", 'printf("%d", a);', "print(a)", [0, 1, 2]),
          row(fr ? "Si c Alors … Sinon … Fin Si" : "If c Then … Else … EndIf", "if (c) { … } else { … }", "if c: … else: …", [0, 1, 2]),
          row(fr ? "Cas x vaut … Fin Cas" : "Case x Is … EndCase", "switch (x) { case 1: … break; }", "match x: case 1: …", [0, 1, 2]),
          row(fr ? "Pour i ← 1 à n Faire … Fin Pour" : "For i ← 1 to n Do … EndFor", "for (i=1; i&lt;=n; i++) { … }", "for i in range(1, n+1): …", [0, 1, 2]),
          row(fr ? "Tant Que c Faire … Fin Tant Que" : "While c Do … EndWhile", "while (c) { … }", "while c: …", [0, 1, 2]),
          row(fr ? "Répéter … Jusqu'à c" : "Do … While c", "do { … } while (c);", "while True: … if not c: break", [0, 1, 2]),
          row(fr ? "T[8] : entiers" : "T[8] : integers", "int T[8];", "T = [0] * 8", [0, 1, 2]),
          row(fr ? "T[i] ← 0" : "T[i] ← 0", "T[i] = 0;", "T[i] = 0", [0, 1, 2])
        ]
      )
    ));

    blocks.push(refBlock(
      fr ? "Opérateurs et priorité" : "Operators and precedence",
      fr ? "Du plus fort au plus faible. En cas de doute, ajoute des parenthèses." : "Highest first. When in doubt, add parentheses.",
      table(
        fr ? ["Niveau", "Opérateurs", "Remarques"] : ["Level", "Operators", "Notes"],
        [
          row("1", fr ? "Parenthèses ( )" : "Parentheses ( )", fr ? "Toujours prioritaires" : "Always win", [1]),
          row("2", fr ? "Fonctions : Sqrt, Abs, …" : "Functions: sqrt, abs, …", fr ? "Évaluer d'abord les arguments" : "Evaluate arguments first", [1]),
          row("3", "* / DIV mod", fr ? "De gauche à droite ; DIV tronque" : "Left to right; DIV truncates", [1]),
          row("4", "+ −", fr ? "De gauche à droite" : "Left to right", [1]),
          row("5", "= ≠ &lt; &gt; ≤ ≥", fr ? "Renvoient un booléen" : "Return a boolean", [1]),
          row("6", fr ? "NON" : "NOT", fr ? "Unaire" : "Unary", [1]),
          row("7", fr ? "ET" : "AND", fr ? "Les deux côtés doivent être vrais" : "Both sides must be true", [1]),
          row("8", fr ? "OU" : "OR", fr ? "Au moins un côté vrai" : "At least one side true", [1])
        ]
      )
    ));

    blocks.push(refBlock(
      fr ? "Choisir la bonne boucle" : "Choosing the right loop",
      fr ? "La seule vraie question : comment la boucle sait-elle qu'elle doit s'arrêter ?" : "The only real question is how the loop knows when to stop.",
      table(
        fr ? ["Boucle", "À utiliser quand", "Peut s'exécuter zéro fois ?"] : ["Loop", "Use when", "May run zero times?"],
        [
          row(fr ? "Pour" : "For", fr ? "Le nombre d'itérations est connu avant la boucle" : "The number of iterations is known before the loop", fr ? "Oui, si début &gt; fin avec un pas positif" : "Yes, if start &gt; end with a positive step", [0]),
          row(fr ? "Tant Que" : "While", fr ? "Le nombre est inconnu ; test avant le corps" : "The count is unknown; test before the body", fr ? "Oui" : "Yes", [0]),
          row(fr ? "Répéter" : "Do-while", fr ? "Le corps doit s'exécuter au moins une fois (lire, puis valider)" : "The body must run at least once (read, then validate)", fr ? "Non" : "No", [0])
        ]
      )
    ));

    blocks.push(refBlock(
      fr ? "Symboles d'organigramme" : "Flowchart symbols",
      fr ? "Cinq symboles portent tout le schéma." : "Five symbols carry the whole diagram.",
      table(
        fr ? ["Symbole", "Signification", "Exemple"] : ["Symbol", "Meaning", "Example"],
        [
          row(fr ? "Ovale" : "Oval", fr ? "Début / fin" : "Start / end", fr ? "Début, Fin" : "Begin, End", [2]),
          row(fr ? "Parallélogramme" : "Parallelogram", fr ? "Entrée / sortie" : "Input / output", fr ? "Lire brut, Écrire remise" : "Read gross, Write discount", [2]),
          row(fr ? "Rectangle" : "Rectangle", fr ? "Traitement" : "Process", fr ? "remise ← brut × 0,05" : "discount ← gross × 0.05", [2]),
          row(fr ? "Losange" : "Diamond", fr ? "Décision" : "Decision", fr ? "brut &gt; 1000 ?" : "gross &gt; 1000?", [2]),
          row(fr ? "Flèche" : "Arrow", fr ? "Flux de contrôle" : "Flow of control", fr ? "Étape suivante" : "Next step", [2])
        ]
      )
    ));

    blocks.push(refBlock(
      fr ? "Tableaux à deux dimensions" : "2D arrays",
      fr ? "Indice de ligne d'abord, indice de colonne ensuite. Les deux commencent à 0." : "Row index first, column index second. Both start at 0.",
      table(
        fr ? ["Opération", "Pseudo-code", "C"] : ["Operation", "Pseudo-code", "C"],
        [
          row(fr ? "Déclarer 3 × 4" : "Declare 3 × 4", fr ? "T[3][4] : entiers" : "T[3][4] : integers", "int T[3][4];", [1, 2]),
          row(fr ? "Lire une case" : "Read one cell", fr ? "Lire(T[i][j])" : "Read(T[i][j])", 'scanf("%d", &amp;T[i][j]);', [1, 2]),
          row(fr ? "Écrire une case" : "Write one cell", fr ? "T[i][j] ← valeur" : "T[i][j] ← value", "T[i][j] = value;", [1, 2]),
          row(fr ? "Parcourir toutes les cases" : "Visit every cell", fr ? "Pour i ← 0 à lignes−1 ; Pour j ← 0 à colonnes−1" : "For i ← 0 to rows−1; For j ← 0 to cols−1", "for (i=0;i&lt;rows;i++) for (j=0;j&lt;cols;j++)", [1, 2]),
          row(fr ? "Diagonale principale" : "Main diagonal", "i = j", "if (i == j)", [1, 2])
        ]
      )
    ));

    blocks.push(refBlock(
      fr ? "Complexité en un coup d'œil" : "Complexity at a glance",
      fr ? "Pire cas sauf mention contraire. Les constantes et les termes inférieurs sont supprimés." : "Worst case unless stated otherwise. Constants and lower terms are dropped.",
      table(
        fr ? ["Forme", "Code typique", "Exemple"] : ["Shape", "Typical code", "Example"],
        [
          row("O(1)", fr ? "Aucune boucle sur l'entrée" : "No loop over the input", fr ? "somme de deux nombres, max de trois" : "sum of two numbers, max of three", [0]),
          row("O(n)", fr ? "Un seul parcours" : "One pass", fr ? "somme, moyenne, max/min, recherche linéaire" : "sum, average, max/min, linear search", [0]),
          row("O(n²)", fr ? "Une boucle dans une boucle" : "Loop inside a loop", fr ? "table de multiplication, tri par sélection" : "multiplication table, selection sort", [0]),
          row("O(log n)", fr ? "Division par deux à chaque étape" : "Halving each step", fr ? "recherche dichotomique (hors cours)" : "binary search (not in this course)", [0])
        ]
      )
    ));

    return algoHead(lang) + '<div class="reference">' + blocks.join("") + "</div>";
  }

  function cHtml(lang) {
    var fr = lang === "fr";
    var blocks = [];

    blocks.push(refBlock(
      fr ? "Un programme C, de haut en bas" : "A C program, top to bottom",
      fr ? "Le squelette dont part chaque exercice." : "The skeleton every exercise starts from.",
      codeBlock(C_SKELETON, "c")
    ));

    blocks.push(refBlock(
      fr ? "printf et scanf" : "printf and scanf",
      fr ? "Le code de format décide comment une valeur est lue ou affichée. <code>scanf</code> a besoin de l'adresse de la variable." : "The format code decides how a value is read or printed. <code>scanf</code> needs the address of the variable.",
      table(
        fr ? ["Format", "Lit / affiche", "Exemple"] : ["Format", "Reads / prints", "Example"],
        [
          row("%d", "int", 'printf("%d", n);', [0, 2]),
          row("%f", "float / double", 'scanf("%f", &amp;x);', [0, 2]),
          row("%.2f", fr ? "float avec deux décimales" : "float with two decimals", 'printf("%.2f", x);', [0, 2]),
          row("%c", fr ? "un caractère" : "one character", 'printf("%c", c);', [0, 2]),
          row("%s", fr ? "chaîne" : "string", 'printf("%s", name);', [0, 2]),
          row("%ld", "long", 'printf("%ld", big);', [0, 2]),
          row("%%", fr ? "un signe pourcent littéral" : "a literal percent sign", 'printf("100%%");', [0, 2])
        ]
      )
    ));

    blocks.push(refBlock(
      fr ? "Types et plages typiques" : "Types and typical ranges",
      fr ? "Les tailles dépendent de la plateforme. La première colonne est la diapositive du cours ; la seconde est la valeur 32 bits habituelle." : "Sizes are platform-dependent. The first column is the course slide; the second is the usual 32-bit value.",
      table(
        fr ? ["Type", "Plage du cours", "Usage moderne typique"] : ["Type", "Course range", "Typical modern use"],
        [
          row("char", "0 … 255 (ASCII)", fr ? "un caractère, <code>%c</code>" : "one character, <code>%c</code>", [0]),
          row("int", "−32768 … 32767", fr ? "nombres entiers ; un int 32 bits va d'environ ±2,1 × 10⁹" : "whole numbers; a 32-bit int is about ±2.1 × 10⁹", [0]),
          row("long", "−2147483648 … 2147483647", fr ? "entiers plus grands, <code>%ld</code>" : "larger whole numbers, <code>%ld</code>", [0]),
          row("float", "≈ 2,9 × 10⁻³⁹ … 1,2 × 10³⁹", fr ? "réels, <code>%f</code>" : "real numbers, <code>%f</code>", [0]),
          row("double", "≈ 1,7 × 10⁻³⁰⁸ … 1,7 × 10³⁰⁸", fr ? "plus de précision, <code>%lf</code> dans scanf" : "more precision, <code>%lf</code> in scanf", [0])
        ]
      )
    ));

    blocks.push(refBlock(
      fr ? "Opérateurs" : "Operators",
      fr ? "Priorité décroissante. En cas de doute, ajoute des parenthèses." : "Highest precedence first. When in doubt, add parentheses.",
      table(
        fr ? ["Niveau", "Opérateurs", "Remarques"] : ["Level", "Operators", "Notes"],
        [
          row("1", "( )", fr ? "Les parenthèses gagnent" : "Parentheses win", [0]),
          row("2", "! ++ --", fr ? "Unaire : non logique, incrément, décrément" : "Unary: logical not, increment, decrement", [0]),
          row("3", "* / %", fr ? "De gauche à droite ; % seulement sur les entiers" : "Left to right; % only on integers", [0]),
          row("4", "+ −", fr ? "De gauche à droite" : "Left to right", [0]),
          row("5", "&lt; &lt;= &gt; &gt;=", fr ? "Les comparaisons renvoient 0 ou 1" : "Comparisons return 0 or 1", [0]),
          row("6", "== !=", fr ? "Égalité et inégalité" : "Equality and inequality", [0]),
          row("7", "&amp;&amp;", fr ? "ET logique (court-circuit)" : "Logical AND (short-circuits)", [0]),
          row("8", "||", fr ? "OU logique (court-circuit)" : "Logical OR (short-circuits)", [0]),
          row("9", "=", fr ? "Affectation, de droite à gauche" : "Assignment, right to left", [0])
        ]
      )
    ));

    blocks.push(refBlock(
      fr ? "Conditions" : "Conditions",
      fr ? "Test simple, alternative et choix multiple." : "Simple test, alternative, and multiple choice.",
      codeBlock(C_CONDITIONS, "c")
    ));

    blocks.push(refBlock(
      fr ? "Boucles" : "Loops",
      fr ? "Nombre connu → for ; test avant → while ; corps au moins une fois → do … while." : "Known count → for; test first → while; body at least once → do … while.",
      codeBlock(C_LOOPS, "c")
    ));

    blocks.push(refBlock(
      fr ? "Tableaux" : "Arrays",
      fr ? "Taille fixée à la déclaration, indices à partir de 0, aucune vérification de bornes." : "Size fixed at declaration, indices start at 0, no bounds checking.",
      table(
        fr ? ["Opération", "Code", "Remarque"] : ["Operation", "Code", "Note"],
        [
          row(fr ? "Déclarer 10 entiers" : "Declare 10 ints", "int T[10];", fr ? "indices 0 … 9" : "indices 0 … 9", [1]),
          row(fr ? "Initialiser" : "Initialise", "int T[3] = {2, 4, 6};", fr ? "ou remplir avec une boucle" : "or fill with a loop", [1]),
          row(fr ? "Lire une case" : "Read one cell", 'scanf("%d", &amp;T[i]);', fr ? "adresse de la case" : "address of the cell", [1]),
          row(fr ? "Écrire une case" : "Write one cell", "T[i] = value;", fr ? "affectation à la case" : "assignment to the cell", [1]),
          row(fr ? "Parcourir toutes les cases" : "Visit every cell", "for (i = 0; i &lt; 10; i++)", fr ? "un parcours de gauche à droite" : "one left-to-right pass", [1]),
          row(fr ? "Déclaration 2D" : "2D declaration", "int M[3][4];", fr ? "3 lignes × 4 colonnes" : "3 rows × 4 columns", [1]),
          row(fr ? "Parcours 2D" : "2D traversal", "for (i…) for (j…)", fr ? "ligne d'abord, colonne ensuite" : "row first, column second", [1]),
          row(fr ? "Diagonale principale" : "Main diagonal", "M[i][i]", fr ? "indice de ligne = indice de colonne" : "row index equals column index", [1])
        ]
      )
    ));

    return cHead(lang) + '<div class="reference">' + blocks.join("") + "</div>";
  }

  window.Reference = {
    html: function (track, lang) {
      return track === "c" ? cHtml(lang) : algoHtml(lang);
    }
  };
})();
