/* Algèbre 1 — Chapitre 4 : fractions rationnelles. */
(function () {
  var A = window.ALGEBRA;
  A.topics.push(
    {
      id: "f01",
      chapter: "fractions",
      num: 1,
      title: "Définition, degré, pôles et zéros",
      difficulty: 2,
      importance: 4,
      summary: "Une fraction rationnelle est un quotient de polynômes. Ses pôles sont les racines du dénominateur, ses zéros celles du numérateur.",
      blocks: [
        { t: "p", html: "Une <strong>fraction rationnelle</strong> à coefficients dans K est une expression de la forme :" },
        { t: "formula", html: "F(X) = P(X) / Q(X), &nbsp; avec P, Q ∈ K[X] et Q ≠ 0" },
        { t: "p", html: "L'ensemble des fractions rationnelles est noté <strong>K(X)</strong>." },
        { t: "h", html: "Degré" },
        { t: "formula", html: "deg(F) = deg(P) − deg(Q)" },
        { t: "p", html: "Une fraction est <strong>irréductible</strong> si P et Q sont premiers entre eux et deg(Q) ≥ 1. Dans la suite, on travaille toujours avec la forme irréductible." },
        { t: "h", html: "Pôles et zéros" },
        { t: "p", html: "Pour F = P/Q irréductible :" },
        { t: "list", items: [
          "Un <strong>pôle</strong> est une racine de Q. Sa multiplicité est celle de la racine dans Q.",
          "Un <strong>zéro</strong> est une racine de P. Sa multiplicité est celle de la racine dans P."
        ]},
        { t: "example", title: "Exemple du cours", statement: "F(X) = (X − 1)(X + 2)²(X² + 4) / ((X + 1)(X − 2)³(X² + 1)).", solution: "Dans ℝ(X), les zéros sont 1 (multiplicité 1) et −2 (multiplicité 2) ; les pôles sont −1 (multiplicité 1) et 2 (multiplicité 3). Dans ℂ(X), X² + 4 = (X − 2i)(X + 2i) ajoute deux zéros, et X² + 1 = (X − i)(X + i) ajoute deux pôles." },
        { t: "example", title: "Exemple supplémentaire", statement: "F(X) = (X − 3)/(X² − 1). Donner les pôles et les zéros dans ℝ(X).", solution: "Zéro : 3 (multiplicité 1). Pôles : 1 et −1 (multiplicité 1 chacun)." },
        { t: "warn", html: "Si P et Q ont une racine commune, il faut d'abord simplifier la fraction. Sinon, on compte un faux pôle ou un faux zéro." }
      ],
      exam: "Savoir lire pôles, zéros et multiplicités avant de décomposer. C'est la première question de presque tous les exercices."
    },
    {
      id: "f02",
      chapter: "fractions",
      num: 2,
      title: "Partie polynomiale",
      difficulty: 3,
      importance: 5,
      summary: "Si le numérateur a un degré supérieur ou égal au dénominateur, on divise d'abord pour isoler un polynôme.",
      blocks: [
        { t: "p", html: "Avant de décomposer, il faut que le degré du numérateur soit <strong>strictement inférieur</strong> à celui du dénominateur." },
        { t: "h", html: "Méthode" },
        { t: "p", html: "Si deg(P) ≥ deg(Q), on effectue la division euclidienne de P par Q :" },
        { t: "formula", html: "P = E Q + R, &nbsp; deg(R) < deg(Q)" },
        { t: "p", html: "Alors :" },
        { t: "formula", html: "F = P/Q = E + R/Q" },
        { t: "p", html: "E est la <strong>partie polynomiale</strong> (ou partie entière). On décompose ensuite R/Q, dont le numérateur est de degré inférieur." },
        { t: "example", title: "Exemple du cours", statement: "F(X) = (2X⁶ + 3X⁵ − 3X⁴ − 3X³ − 3X² − 18X − 5) / (X⁵ + X⁴ − 2X³ − X² − X + 2).", solution: "La division donne F(X) = 2X + 1 + (X³ − 21X − 7)/(X⁵ + X⁴ − 2X³ − X² − X + 2). La partie polynomiale est <strong>2X + 1</strong>." },
        { t: "example", title: "Exemple du cours", statement: "F(X) = (X⁵ − 2X³ + 4X² + 11)/(X³ − 3X + 2).", solution: "La division donne P = Q(X² + 1) + (2X² − 5X + 9), donc E(X) = X² + 1. On décompose ensuite (2X² − 5X + 9)/(X³ − 3X + 2)." },
        { t: "example", title: "Exemple supplémentaire", statement: "F(X) = (X³ + 1)/(X + 1). Quelle est la partie polynomiale ?", solution: "X³ + 1 = (X + 1)(X² − X + 1), donc F = X² − X + 1 et la partie polynomiale est <strong>X² − X + 1</strong> (le reste est nul)." },
        { t: "warn", html: "Si deg(P) < deg(Q), la partie polynomiale est nulle : E = 0. On passe directement à la décomposition de P/Q." }
      ],
      exam: "Oublier la division préalable est l'erreur la plus fréquente. Vérifier les degrés avant toute chose."
    },
    {
      id: "f03",
      chapter: "fractions",
      num: 3,
      title: "Théorème de décomposition en éléments simples",
      difficulty: 3,
      importance: 4,
      summary: "Toute fraction se décompose en une partie polynomiale plus des fractions simples liées aux pôles.",
      blocks: [
        { t: "h", html: "Dans ℂ(X)" },
        { t: "p", html: "Si Q = (X − a₁)<sup>k₁</sup> … (X − aᵣ)<sup>kᵣ</sup>, alors il existe une unique écriture :" },
        { t: "formula", html: "P/Q = E + Σ<sub>i</sub> [ α<sub>i,1</sub>/(X − aᵢ)<sup>kᵢ</sup> + … + α<sub>i,kᵢ</sub>/(X − aᵢ) ]" },
        { t: "p", html: "Les termes en 1/(X − aᵢ)ʲ sont les <strong>éléments simples de première espèce</strong>. Leur somme pour un pôle donné est la <strong>partie polaire</strong>." },
        { t: "h", html: "Dans ℝ(X)" },
        { t: "p", html: "Si Q contient aussi des facteurs quadratiques irréductibles (X² + bX + c)<sup>h</sup>, on ajoute des termes de la forme :" },
        { t: "formula", html: "(βX + γ) / (X² + bX + c)<sup>j</sup>" },
        { t: "p", html: "Ce sont les <strong>éléments simples de deuxième espèce</strong>." },
        { t: "example", title: "Exemple du cours", statement: "F(X) = (X⁵ − X⁴ + 2X³ + 3X² − 3X) / ((X − 1)(X² + 1)).", solution: "Dans ℝ(X) : F(X) = X² + 1 + 1/(X − 1) + 4X/(X² + 1). Dans ℂ(X), X² + 1 = (X − i)(X + i), et la décomposition devient X² + 1 + 1/(X − 1) + 2/(X + i) + 2/(X − i)." },
        { t: "example", title: "Exemple supplémentaire", statement: "Quelle est la forme de la décomposition de 1/((X − 1)²(X + 2)) dans ℝ(X) ?", solution: "F = a/(X − 1)² + b/(X − 1) + c/(X + 2). Il y a deux termes pour le pôle double 1, et un terme pour le pôle simple −2." },
        { t: "warn", html: "La forme de la décomposition se déduit de la factorisation du dénominateur. Une erreur de factorisation fausse toute la suite." }
      ],
      exam: "Savoir écrire la forme générale avant de calculer les coefficients. C'est souvent noté comme une étape à part entière."
    },
    {
      id: "f04",
      chapter: "fractions",
      num: 4,
      title: "Pôles simples : méthode des coefficients",
      difficulty: 3,
      importance: 5,
      summary: "Pour un pôle simple a, le coefficient de 1/(X − a) s'obtient en multipliant par (X − a) et en évaluant en a.",
      blocks: [
        { t: "p", html: "Si a est un pôle simple, la décomposition contient un terme <strong>A/(X − a)</strong>." },
        { t: "h", html: "Formule" },
        { t: "formula", html: "A = lim<sub>X→a</sub> (X − a) F(X)" },
        { t: "p", html: "Si F = P/Q avec Q(a) = 0 et Q′(a) ≠ 0, on peut aussi écrire :" },
        { t: "formula", html: "A = P(a) / Q′(a)" },
        { t: "example", title: "Exemple du TD 3 (exercice 10)", statement: "Décomposer F₁ = X³/((X − 1)(X − 2)).", solution: "Division : X³ = (X + 3)(X² − 3X + 2) + (7X − 6). Donc F₁ = X + 3 + (7X − 6)/((X − 1)(X − 2)). Pour le pôle 1 : A = (X³/(X − 2)) en X = 1 = −1. Pour le pôle 2 : B = (X³/(X − 1)) en X = 2 = 8. Finalement F₁ = X + 3 − 1/(X − 1) + 8/(X − 2)." },
        { t: "example", title: "Exemple du cours", statement: "Décomposer 1/(X² + 1) dans ℂ(X).", solution: "X² + 1 = (X − i)(X + i). Les pôles sont i et −i. A = 1/(X + i) en X = i = 1/(2i) = −i/2. B = 1/(X − i) en X = −i = −1/(2i) = i/2. Donc 1/(X² + 1) = (−i/2)/(X − i) + (i/2)/(X + i)." },
        { t: "example", title: "Exemple supplémentaire", statement: "Décomposer 1/((X − 1)(X + 1)).", solution: "A = 1/(X + 1) en X = 1 = 1/2. B = 1/(X − 1) en X = −1 = −1/2. Donc 1/((X − 1)(X + 1)) = 1/2/(X − 1) − 1/2/(X + 1)." },
        { t: "warn", html: "La méthode ne s'applique qu'aux pôles simples. Pour un pôle double, le coefficient du terme en 1/(X − a)² se calcule en multipliant par (X − a)², mais le coefficient de 1/(X − a) demande une étape supplémentaire." }
      ],
      exam: "C'est la méthode la plus rentable du chapitre. Savoir la vérifier en recombinant les fractions."
    },
    {
      id: "f05",
      chapter: "fractions",
      num: 5,
      title: "Pôles multiples",
      difficulty: 4,
      importance: 4,
      summary: "Pour un pôle d'ordre k, il y a k termes. Le coefficient du terme le plus fort se calcule directement, les autres par identification ou limites.",
      blocks: [
        { t: "p", html: "Si a est un pôle d'ordre k, la partie polaire s'écrit :" },
        { t: "formula", html: "A<sub>k</sub>/(X − a)<sup>k</sup> + A<sub>k−1</sub>/(X − a)<sup>k−1</sup> + … + A₁/(X − a)" },
        { t: "h", html: "Calcul de Aₖ" },
        { t: "formula", html: "A<sub>k</sub> = lim<sub>X→a</sub> (X − a)<sup>k</sup> F(X)" },
        { t: "h", html: "Calcul des autres coefficients" },
        { t: "p", html: "On peut :" },
        { t: "list", items: [
          "multiplier par (X − a)ᵏ, puis développer et identifier ;",
          "évaluer la fraction en des points bien choisis ;",
          "utiliser une limite en +∞ ;",
          "dériver après multiplication par (X − a)ᵏ."
        ]},
        { t: "example", title: "Exemple du TD 3 (exercice 10)", statement: "Décomposer F₂ = X/((X − 1)²(X + 2)).", solution: "Forme : a/(X − 1)² + b/(X − 1) + c/(X + 2). a = X/(X + 2) en X = 1 = 1/3. c = X/(X − 1)² en X = −2 = −2/9. En multipliant par X et en faisant tendre X → +∞ : 0 = b + c, donc b = 2/9. Finalement F₂ = 1/3/(X − 1)² + 2/9/(X − 1) − 2/9/(X + 2)." },
        { t: "example", title: "Exemple du cours", statement: "Décomposer (2X² − 5X + 9)/((X − 1)²(X + 2)).", solution: "Forme : a/(X − 1)² + b/(X − 1) + c/(X + 2). a = 2, c = 3, puis b = −1 par évaluation en 0. Donc F = 2/(X − 1)² − 1/(X − 1) + 3/(X + 2)." },
        { t: "example", title: "Exemple supplémentaire", statement: "Décomposer 1/(X²(X + 1)).", solution: "Forme : a/X² + b/X + c/(X + 1). a = 1, c = 1 (en X = −1), puis b = −1 (limite ou évaluation). Donc 1/(X²(X + 1)) = 1/X² − 1/X + 1/(X + 1)." },
        { t: "warn", html: "Ne pas oublier les termes intermédiaires : pour un pôle double, il y a deux fractions, pas une seule." }
      ],
      exam: "Le TD 3 exercice 10.2 et 10.3 sont les modèles. La limite en +∞ est souvent le moyen le plus rapide pour le coefficient restant."
    },
    {
      id: "f06",
      chapter: "fractions",
      num: 6,
      title: "Facteurs quadratiques irréductibles",
      difficulty: 5,
      importance: 4,
      summary: "Dans ℝ(X), un facteur X² + pX + q sans racine réelle donne un terme (aX + b)/(X² + pX + q).",
      blocks: [
        { t: "p", html: "Si le dénominateur contient un facteur irréductible <strong>X² + pX + q</strong> (Δ < 0), la décomposition contient un terme :" },
        { t: "formula", html: "(aX + b) / (X² + pX + q)" },
        { t: "p", html: "Si ce facteur est élevé à la puissance h, il y a h termes, avec des puissances décroissantes au dénominateur." },
        { t: "h", html: "Méthode" },
        { t: "p", html: "Pour trouver a et b, on multiplie par X² + pX + q, puis on évalue en une racine complexe μ de ce trinôme (par exemple i pour X² + 1). On peut aussi identifier ou utiliser la parité." },
        { t: "example", title: "Exemple du cours", statement: "Décomposer F = (X² + X + 1)/((X² + 1)(X² − 1)).", solution: "Forme : (aX + b)/(X² + 1) + c/(X − 1) + d/(X + 1). On trouve c = 3/4, d = −1/4, puis en évaluant en i : ai + b = −i/2, donc a = −1/2 et b = 0. Finalement F = (−X/2)/(X² + 1) + (3/4)/(X − 1) − (1/4)/(X + 1)." },
        { t: "example", title: "Exemple du cours", statement: "Décomposer 1/((X + 1)(X² + X + 1)²).", solution: "Forme : a/(X + 1) + (bX + c)/(X² + X + 1) + (dX + e)/(X² + X + 1)². On trouve a = 1, d = −1, e = 0, puis b = −1, c = 0. Donc F = 1/(X + 1) − X/(X² + X + 1) − X/(X² + X + 1)²." },
        { t: "example", title: "Exemple du cours (parité)", statement: "Décomposer (X² + 1)/(X⁴ + X² + 1).", solution: "X⁴ + X² + 1 = (X² + X + 1)(X² − X + 1). La fraction est paire, donc les coefficients vérifient a = −c et b = d. On trouve b = d = 1/2 et a = c = 0. Donc F = 1/2/(X² + X + 1) + 1/2/(X² − X + 1)." },
        { t: "warn", html: "Un facteur quadratique irréductible ne se coupe pas en deux facteurs réels. Dans ℝ(X), on le laisse tel quel et on met un numérateur de degré 1." }
      ],
      exam: "C'est le cas le plus technique. Toujours vérifier en remplaçant X par une valeur simple après avoir trouvé les coefficients."
    }
  );
})();
