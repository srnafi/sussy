/* Algèbre 1 — Chapitre 3 : polynômes. */
(function () {
  var A = window.ALGEBRA;
  A.topics.push(
    {
      id: "p01",
      chapter: "polynomes",
      num: 1,
      title: "Monômes, polynômes et degré",
      difficulty: 1,
      importance: 4,
      summary: "Un polynôme est une somme finie de monômes aXⁿ. Son degré est le plus grand exposant dont le coefficient est non nul.",
      blocks: [
        { t: "p", html: "Dans tout le chapitre, <strong>K</strong> désigne ℝ ou ℂ. L'ensemble des polynômes à coefficients dans K est noté <strong>K[X]</strong>." },
        { t: "h", html: "Monôme" },
        { t: "p", html: "Un <strong>monôme</strong> est une expression de la forme <strong>aXⁿ</strong>, où a ∈ K est le coefficient, n ∈ ℕ le degré, et X l'indéterminée." },
        { t: "p", html: "Exemples : 7X³ est un monôme de coefficient 7 et de degré 3. 5X⁻¹ n'est pas un monôme. 9 = 9X⁰ est un monôme de degré 0." },
        { t: "h", html: "Polynôme" },
        { t: "p", html: "Un <strong>polynôme</strong> est une somme finie de monômes :" },
        { t: "formula", html: "P(X) = aₙXⁿ + aₙ₋₁Xⁿ⁻¹ + … + a₁X + a₀" },
        { t: "p", html: "Le <strong>degré</strong> de P est le plus grand entier k tel que aₖ ≠ 0. On le note deg(P). Par convention, <strong>deg(0) = −∞</strong>." },
        { t: "p", html: "Le <strong>terme dominant</strong> est aₙXⁿ, le <strong>coefficient dominant</strong> est aₙ. Si aₙ = 1, le polynôme est dit <strong>unitaire</strong>." },
        { t: "example", title: "Exemples du cours", statement: "P(X) = X³ + 5X + 34 est de degré 3. P(X) = 2 est constant de degré 0. Q(X) = 1 + (1 + i)X + iX² est à coefficients complexes de degré 2.", solution: "On lit le plus grand exposant dont le coefficient est non nul. Pour Q, le coefficient de X² est i ≠ 0." },
        { t: "example", title: "Exemple supplémentaire", statement: "Donner le degré, le terme dominant et le coefficient dominant de P(X) = 3X¹² − 3.", solution: "deg(P) = 12, terme dominant 3X¹², coefficient dominant <strong>3</strong>. Le polynôme n'est pas unitaire." },
        { t: "example", title: "Polynôme unitaire", statement: "P(X) = X¹⁰ − 5X⁹ − 3X + 21.", solution: "Le coefficient dominant est 1, donc P est <strong>unitaire</strong>." },
        { t: "warn", html: "Écrire P(X) = a₀ + a₁X + … + aₙXⁿ ne signifie pas que P est de degré n tant qu'on n'a pas précisé aₙ ≠ 0." }
      ],
      exam: "Savoir identifier degré, coefficient dominant et polynôme unitaire. C'est la base de tous les raisonnements sur les degrés."
    },
    {
      id: "p02",
      chapter: "polynomes",
      num: 2,
      title: "Opérations sur les polynômes",
      difficulty: 2,
      importance: 3,
      summary: "On additionne et multiplie les polynômes comme des expressions. Le degré du produit est la somme des degrés.",
      blocks: [
        { t: "h", html: "Égalité" },
        { t: "p", html: "Deux polynômes sont égaux si et seulement si leurs coefficients sont égaux terme à terme. En particulier, un polynôme est nul si et seulement si tous ses coefficients sont nuls." },
        { t: "h", html: "Addition et multiplication par un scalaire" },
        { t: "p", html: "On additionne les coefficients de même degré. Pour α ∈ K, αP s'obtient en multipliant tous les coefficients par α." },
        { t: "formula", html: "deg(P + Q) ≤ max(deg P, deg Q)" },
        { t: "p", html: "Si deg(P) ≠ deg(Q), alors deg(P + Q) = max(deg P, deg Q). Si les termes dominants s'annulent, le degré peut baisser." },
        { t: "h", html: "Produit" },
        { t: "formula", html: "deg(P × Q) = deg(P) + deg(Q)" },
        { t: "p", html: "Le produit est commutatif, associatif, distributif, et admet 1 pour élément neutre. De plus :" },
        { t: "formula", html: "P Q = 0 ⇔ P = 0 ou Q = 0" },
        { t: "p", html: "Ainsi, <strong>K[X]</strong> est un espace vectoriel sur K, et <strong>Kₙ[X]</strong> = {P ∈ K[X] | deg P ≤ n} est un s.e.v. de dimension n + 1, de base {1, X, …, Xⁿ}." },
        { t: "example", title: "Exemple du cours", statement: "P = X² + X + 1, Q = X³ − 3. Calculer P + Q et P Q.", solution: "P + Q = X³ + X² + X − 2. P Q = X⁵ + X⁴ + X³ − 3X² − 3X − 3." },
        { t: "example", title: "Exemple du cours", statement: "P = X² + X + 1, Q = −X² + 2X − 3. Calculer P + Q.", solution: "P + Q = 3X − 2. Le degré est 1, inférieur à 2, car les termes en X² s'éliminent." },
        { t: "example", title: "Exemple supplémentaire", statement: "P = X² + 1, Q = X − 1. Calculer P Q et vérifier le degré.", solution: "P Q = X³ − X² + X − 1. deg(P) = 2, deg(Q) = 1, et deg(PQ) = 3 = 2 + 1." },
        { t: "warn", html: "Le degré d'une somme peut être strictement inférieur au maximum : c'est le cas quand les termes dominants s'annulent. Ne pas écrire deg(P + Q) = max sans vérifier." }
      ],
      exam: "Les règles de degré servent à identifier un polynôme inconnu : si P' + XP = X² + 1, on compare les degrés avant de calculer."
    },
    {
      id: "p03",
      chapter: "polynomes",
      num: 3,
      title: "Division euclidienne",
      difficulty: 3,
      importance: 5,
      summary: "Comme dans ℤ : A = BQ + R avec deg R < deg B. Le quotient et le reste sont uniques.",
      blocks: [
        { t: "h", html: "Divisibilité" },
        { t: "p", html: "On dit que B divise A s'il existe Q ∈ K[X] tel que A = BQ. On note B | A." },
        { t: "h", html: "Théorème" },
        { t: "p", html: "Soient A, B ∈ K[X] avec B ≠ 0. Il existe un unique couple (Q, R) tel que :" },
        { t: "formula", html: "A = B Q + R &nbsp;&nbsp; et &nbsp;&nbsp; deg(R) < deg(B)" },
        { t: "p", html: "Q est le <strong>quotient</strong>, R le <strong>reste</strong>. On a R = 0 si et seulement si B | A." },
        { t: "h", html: "Théorème du reste" },
        { t: "p", html: "Pour tout a ∈ K, le reste de la division de P par <strong>X − a</strong> est <strong>P(a)</strong>." },
        { t: "formula", html: "P(X) = (X − a) Q(X) + P(a)" },
        { t: "h", html: "Méthode" },
        { t: "steps", items: [
          "Écrire A et B par puissances décroissantes, en complétant avec des 0.",
          "Diviser le terme dominant de A par le terme dominant de B : c'est le premier terme de Q.",
          "Multiplier B par ce terme, soustraire de A.",
          "Recommencer avec le reste partiel jusqu'à obtenir un degré strictement inférieur à deg(B)."
        ]},
        { t: "example", title: "Exemple du cours", statement: "Diviser A(X) = X³ + X² − 1 par B(X) = X − 1.", solution: "On trouve Q(X) = X² + 2X + 2 et R = 1. Donc X³ + X² − 1 = (X − 1)(X² + 2X + 2) + 1." },
        { t: "example", title: "Exemple du cours", statement: "Diviser A = 6X³ − 2X² + X + 3 par B = X² − X + 1.", solution: "Q = 6X + 4 et R = −X − 1. Donc A = (X² − X + 1)(6X + 4) − X − 1." },
        { t: "example", title: "Exemple supplémentaire", statement: "Quel est le reste de la division de P(X) = X³ − 2X + 5 par X − 2 ?", solution: "D'après le théorème du reste, c'est P(2) = 8 − 4 + 5 = <strong>9</strong>." },
        { t: "warn", html: "Le reste doit avoir un degré strictement inférieur à celui du diviseur. Si ce n'est pas le cas, la division n'est pas terminée." }
      ],
      exam: "La division euclidienne est le cœur du chapitre. Elle sert aussi à la décomposition en éléments simples des fractions rationnelles."
    },
    {
      id: "p04",
      chapter: "polynomes",
      num: 4,
      title: "Racines et multiplicité",
      difficulty: 3,
      importance: 5,
      summary: "a est racine de P si P(a) = 0, ce qui équivaut à (X − a) | P. La multiplicité se lit sur les dérivées successives.",
      blocks: [
        { t: "h", html: "Racine" },
        { t: "p", html: "Un scalaire a est une <strong>racine</strong> de P si <strong>P(a) = 0</strong>." },
        { t: "formula", html: "P(a) = 0 ⇔ (X − a) | P" },
        { t: "p", html: "Autrement dit, P se factorise par (X − a) : P(X) = (X − a)Q(X)." },
        { t: "h", html: "Multiplicité" },
        { t: "p", html: "a est une racine de <strong>multiplicité k</strong> si :" },
        { t: "formula", html: "P(a) = P′(a) = … = P<sup>(k−1)</sup>(a) = 0 &nbsp;&nbsp; et &nbsp;&nbsp; P<sup>(k)</sup>(a) ≠ 0" },
        { t: "p", html: "De façon équivalente, P = (X − a)ᵏQ avec Q(a) ≠ 0." },
        { t: "h", html: "Comment trouver les racines" },
        { t: "list", items: [
          "Tester des valeurs simples : 0, 1, −1, 2, −2, …",
          "Factoriser par (X − a) dès qu'une racine est trouvée, puis recommencer sur le quotient.",
          "Utiliser les identités remarquables (Xⁿ − 1, X³ ± 1, etc.)."
        ]},
        { t: "example", title: "Exemple du cours", statement: "2 est-il racine de P(X) = X² − 3X + 2 ?", solution: "P(2) = 4 − 6 + 2 = 0. Oui, 2 est racine. On factorise P(X) = (X − 2)(X − 1)." },
        { t: "example", title: "Exemple du cours", statement: "P(X) = X⁴ + 2X³ − 2X − 1. Étudier les racines 1 et −1.", solution: "P(1) = 0 et P′(1) ≠ 0 : 1 est racine simple. P(−1) = P′(−1) = P″(−1) = 0, donc −1 est racine au moins triple. Comme deg(P) = 4, P(X) = (X − 1)(X + 1)³." },
        { t: "example", title: "Exemple du TD 3 (exercice 6)", statement: "P = X⁶ + 4X⁵ + 8X⁴ + 10X³ + αX² + 4X + 1, avec −1 racine. Trouver α et la multiplicité.", solution: "P(−1) = 0 donne α = 8. Ensuite P′(−1) = 0 et P″(−1) = 2 ≠ 0, donc −1 est racine <strong>double</strong>." },
        { t: "warn", html: "Une racine simple annule P mais pas P′. Une racine double annule P et P′ mais pas P″. Ne pas confondre l'ordre de la dérivée et la multiplicité." }
      ],
      exam: "Le TD 3 exercices 2, 6 et 7 sont les modèles. Savoir dériver et évaluer en la racine sans erreur de calcul."
    },
    {
      id: "p05",
      chapter: "polynomes",
      num: 5,
      title: "Théorème de d'Alembert-Gauss",
      difficulty: 3,
      importance: 4,
      summary: "Tout polynôme complexe non constant a au moins une racine dans ℂ, et exactement n racines comptées avec multiplicité.",
      blocks: [
        { t: "h", html: "Théorème de d'Alembert-Gauss" },
        { t: "p", html: "Tout polynôme à coefficients complexes de degré n ≥ 1 admet au moins une racine dans ℂ. Il admet exactement <strong>n racines</strong> si on compte chaque racine avec sa multiplicité." },
        { t: "h", html: "Dans un corps quelconque" },
        { t: "p", html: "Pour K = ℝ ou ℚ, un polynôme de degré n admet <strong>au plus n racines</strong> dans K. Il peut en avoir moins : X² + 1 n'a aucune racine réelle." },
        { t: "example", title: "Exemple du cours", statement: "P(X) = X⁵ − X⁴ − 4X + 4 = (X − 1)(X² − 2)(X² + 2).", solution: "Dans ℚ : une seule racine, 1. Dans ℝ : trois racines, 1, √2, −√2. Dans ℂ : cinq racines, 1, ±√2, ±i√2." },
        { t: "example", title: "Exemple supplémentaire", statement: "Combien de racines complexes possède X⁴ + 1, comptées avec multiplicité ?", solution: "Quatre, car le degré est 4. On les calcule en résolvant X⁴ = −1 : ce sont les racines quatrièmes de e^{iπ}." },
        { t: "warn", html: "Le théorème garantit l'existence de racines dans ℂ, pas dans ℝ. Un polynôme réel de degré impair a au moins une racine réelle, mais un polynôme réel de degré pair peut n'en avoir aucune." }
      ],
      exam: "Sert à justifier qu'une factorisation est complète : si on a trouvé n racines comptées avec multiplicité, on a tout trouvé."
    },
    {
      id: "p06",
      chapter: "polynomes",
      num: 6,
      title: "Polynômes irréductibles",
      difficulty: 4,
      importance: 4,
      summary: "Un polynôme est irréductible s'il ne se factorise pas en produit de deux polynômes non constants. Cela dépend du corps.",
      blocks: [
        { t: "h", html: "Définition" },
        { t: "p", html: "Un polynôme P ∈ K[X] de degré ≥ 1 est <strong>irréductible</strong> dans K[X] si ses seuls diviseurs sont les constantes non nulles et les multiples λP de P." },
        { t: "p", html: "C'est l'analogue des nombres premiers dans ℤ." },
        { t: "h", html: "Selon le corps" },
        { t: "list", items: [
          "Dans ℂ[X], les irréductibles sont exactement les polynômes de <strong>degré 1</strong>.",
          "Dans ℝ[X], les irréductibles sont les polynômes de <strong>degré 1</strong> et les trinômes de <strong>degré 2</strong> à discriminant strictement négatif.",
          "Dans ℚ[X], un polynôme de degré 2 ou 3 sans racine rationnelle est irréductible."
        ]},
        { t: "example", title: "Exemples du cours", statement: "X² − 1, X² + 1, X² − 2.", solution: "X² − 1 = (X − 1)(X + 1) est réductible dans ℝ[X]. X² + 1 est irréductible dans ℝ[X] mais réductible dans ℂ[X] : (X − i)(X + i). X² − 2 est réductible dans ℝ[X] mais irréductible dans ℚ[X]." },
        { t: "example", title: "Exemple supplémentaire", statement: "X² + X + 1 est-il irréductible dans ℝ[X] ?", solution: "Son discriminant vaut 1 − 4 = −3 < 0, donc il n'a pas de racine réelle et il est <strong>irréductible</strong> dans ℝ[X]." },
        { t: "h", html: "Lemme d'Euclide" },
        { t: "p", html: "Si P est irréductible et P | AB, alors P | A ou P | B." },
        { t: "h", html: "Factorisation unique" },
        { t: "p", html: "Tout polynôme non constant de K[X] s'écrit de façon unique (à l'ordre près) comme produit de polynômes irréductibles unitaires." }
      ],
      exam: "Savoir dire si un trinôme est irréductible dans ℝ[X] grâce au discriminant, et connaître la différence entre ℝ[X] et ℂ[X]."
    },
    {
      id: "p07",
      chapter: "polynomes",
      num: 7,
      title: "Factorisation complète dans ℝ[X] et ℂ[X]",
      difficulty: 4,
      importance: 5,
      summary: "Dans ℂ[X], tout se factorise en facteurs (X − α). Dans ℝ[X], on regroupe les racines conjuguées en trinômes irréductibles.",
      blocks: [
        { t: "h", html: "Dans ℂ[X]" },
        { t: "formula", html: "P = λ (X − α₁)<sup>k₁</sup> (X − α₂)<sup>k₂</sup> … (X − αᵣ)<sup>kᵣ</sup>" },
        { t: "p", html: "Les αᵢ sont les racines distinctes, les kᵢ leurs multiplicités, et k₁ + … + kᵣ = deg(P)." },
        { t: "h", html: "Dans ℝ[X]" },
        { t: "formula", html: "P = λ (X − α₁)<sup>k₁</sup> … (X − αᵣ)<sup>kᵣ</sup> Q₁<sup>ℓ₁</sup> … Qₛ<sup>ℓₛ</sup>" },
        { t: "p", html: "Les αᵢ sont les racines réelles, les Qⱼ sont des trinômes irréductibles X² + βX + γ avec Δ < 0." },
        { t: "h", html: "Méthode" },
        { t: "steps", items: [
          "Chercher les racines évidentes et leur multiplicité.",
          "Factoriser par (X − a)ᵏ.",
          "Dans ℂ[X], continuer jusqu'à des facteurs de degré 1.",
          "Dans ℝ[X], regrouper les racines complexes conjuguées : (X − z)(X − z̄) = X² − 2Re(z)X + |z|²."
        ]},
        { t: "example", title: "Exemple du cours", statement: "P(X) = 2X⁴(X − 1)³(X² + 1)²(X² + X + 1).", solution: "Cette écriture est déjà la factorisation dans ℝ[X] : X² + 1 et X² + X + 1 sont irréductibles dans ℝ[X]. Dans ℂ[X], on remplace X² + 1 par (X − i)(X + i) et X² + X + 1 par (X − j)(X − j²), avec j = e^{2iπ/3}." },
        { t: "example", title: "Exemple du cours", statement: "Factoriser X⁴ + 1 dans ℂ[X] puis dans ℝ[X].", solution: "Les racines sont les racines quatrièmes de −1 : (±√2/2)(1 ± i). Dans ℂ[X] : X⁴ + 1 = (X − z₀)(X − z₁)(X − z₂)(X − z₃). Dans ℝ[X], en regroupant les conjugués : X⁴ + 1 = (X² + √2X + 1)(X² − √2X + 1)." },
        { t: "example", title: "Exemple supplémentaire", statement: "Factoriser X⁶ − 1 dans ℝ[X].", solution: "X⁶ − 1 = (X³ − 1)(X³ + 1) = (X − 1)(X² + X + 1)(X + 1)(X² − X + 1)." },
        { t: "warn", html: "Dans ℝ[X], un facteur de degré 2 à discriminant négatif ne se factorise pas davantage. Ne pas essayer de le couper en deux facteurs réels." }
      ],
      exam: "Le TD 3 exercices 8 et 9 couvrent tous les cas. Savoir factoriser Xⁿ ± 1 et reconnaître les racines complexes conjuguées."
    }
  );
})();
