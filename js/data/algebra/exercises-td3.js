/* Algèbre 1 — Exercices du TD 3 : polynômes et fractions rationnelles. */
(function () {
  var A = window.ALGEBRA;
  A.exercises.push(
    {
      id: "td3-01", td: "TD3", tdTitle: "Polynômes et fractions rationnelles", chapter: "polynomes", num: 1, pdfNum: 1,
      title: "Interpolation : trouver un polynôme de degré ≤ 3",
      difficulty: 2, importance: 5,
      statement: `<p>Trouver le polynôme P de degré inférieur ou égal à 3 tel que P(0) = 1, P(1) = 0, P(−1) = −2 et P(2) = 4.</p>`,
      hint: `Poser P(X) = aX³ + bX² + cX + d et traduire les quatre conditions en un système linéaire.`,
      solution: `<p>P(0) = 1 donne d = 1. Les autres conditions donnent : a + b + c = −1, −a + b − c = −3, 8a + 4b + 2c = 3. En additionnant les deux premières : 2b = −4, donc b = −2. Puis c = 1 − a. En reportant dans la troisième : 8a − 8 + 2(1 − a) = 3, soit 6a = 9, donc a = 3/2 et c = −1/2.</p><p><strong>P(X) = (3/2)X³ − 2X² − (1/2)X + 1</strong>.</p>`
    },
    {
      id: "td3-02", td: "TD3", tdTitle: "Polynômes et fractions rationnelles", chapter: "polynomes", num: 2, pdfNum: 2,
      title: "Racine multiple avec paramètres",
      difficulty: 3, importance: 4,
      statement: `<p>Soit n ∈ ℕ* et P(X) = aXⁿ⁺¹ + bXⁿ + c ∈ ℝ[X]. Peut-on choisir a, b, c pour que P admette 1 comme racine multiple ? Quel est alors l'ordre de cette racine ?</p>`,
      hint: `Racine au moins double signifie P(1) = 0 et P′(1) = 0. Calculer ensuite P″(1) pour connaître l'ordre exact.`,
      solution: `<p>P(1) = a + b + c = 0 et P′(1) = a(n + 1) + bn = 0. On en déduit b = −(n + 1)a/n et c = a/n, avec a ≠ 0.</p><p>P″(1) = a(n + 1)n + bn(n − 1) = a(n + 1) ≠ 0. Donc <strong>1 est racine double exactement</strong>.</p>`
    },
    {
      id: "td3-03", td: "TD3", tdTitle: "Polynômes et fractions rationnelles", chapter: "polynomes", num: 3, pdfNum: 3,
      title: "Somme de polynômes et récurrence",
      difficulty: 5, importance: 2,
      statement: `<p>On note P₀ = 1 et, pour tout n ∈ ℕ*, Pₙ(X) = (1/n!)X(X + 1)…(X + n − 1). Montrer que pour tout n ∈ ℕ :</p><p>Σ_{k=0}^{n} Pₖ(X) = Pₙ(X + 1).</p>`,
      hint: `Récurrence sur n. Pour l'hérédité, factoriser Pₙ(X + 1) + Pₙ₊₁(X) par (X + 1)…(X + n)/(n + 1)!.`,
      solution: `<p>Initialisation : n = 0, P₀(X) = 1 = P₀(X + 1).</p><p>Hérédité : supposons Σ_{k=0}^{n} Pₖ(X) = Pₙ(X + 1). Alors Σ_{k=0}^{n+1} Pₖ(X) = Pₙ(X + 1) + Pₙ₊₁(X). Or Pₙ(X + 1) = (X + 1)…(X + n)/n! et Pₙ₊₁(X) = X(X + 1)…(X + n)/(n + 1)!. En factorisant par (X + 1)…(X + n)/(n + 1)!, on obtient ((n + 1) + X)/(n + 1)! fois ce produit, soit (X + 1)…(X + n + 1)/(n + 1)! = Pₙ₊₁(X + 1).</p>`
    },
    {
      id: "td3-04", td: "TD3", tdTitle: "Polynômes et fractions rationnelles", chapter: "polynomes", num: 4, pdfNum: 4,
      title: "Équation différentielle polynomiale",
      difficulty: 4, importance: 3,
      statement: `<p>Trouver tous les polynômes P ∈ ℝ[X] tels que P′ + XP = X² + 1.</p>`,
      hint: `Commencer par comparer les degrés. Si deg(P) = n, alors deg(XP) = n + 1 et deg(P′) = n − 1.`,
      solution: `<p>P = 0 ne convient pas. Si deg(P) = n ≥ 0, alors deg(P′ + XP) = n + 1. Le second membre est de degré 2, donc n + 1 = 2 et n = 1.</p><p>Posons P(X) = aX + b. Alors P′ + XP = a + aX² + bX = aX² + bX + a. Par identification avec X² + 1 : a = 1, b = 0, a = 1. Donc <strong>P(X) = X</strong>.</p>`
    },
    {
      id: "td3-05", td: "TD3", tdTitle: "Polynômes et fractions rationnelles", chapter: "polynomes", num: 5, pdfNum: 5,
      title: "Restes de divisions euclidiennes",
      difficulty: 3, importance: 5,
      statement: `<p><strong>1.</strong> Déterminer le reste de la division euclidienne dans ℝ[X] de A = Xⁿ + (X + 1)ⁿ par B = X² − 1.</p><p><strong>2.</strong> Déterminer, pour tout n ≥ 2, le quotient et le reste de la division euclidienne de A = Xⁿ⁺¹ + 1 par B = Xⁿ − 1.</p>`,
      hint: `Le reste par X² − 1 est de la forme aX + b. L'évaluer en les racines 1 et −1. Pour la deuxième division, faire apparaître X(Xⁿ − 1).`,
      solution: `<p><strong>1.</strong> R(X) = aX + b. En évaluant en 1 et −1 : A(1) = 1 + 2ⁿ = a + b et A(−1) = (−1)ⁿ = −a + b. Donc <strong>a = (2ⁿ + 1 − (−1)ⁿ)/2</strong> et <strong>b = (2ⁿ + 1 + (−1)ⁿ)/2</strong>.</p><p><strong>2.</strong> Xⁿ⁺¹ + 1 = X(Xⁿ − 1) + (X + 1). Comme deg(X + 1) = 1 < n = deg(B), le quotient est <strong>Q = X</strong> et le reste est <strong>R = X + 1</strong>.</p>`
    },
    {
      id: "td3-06", td: "TD3", tdTitle: "Polynômes et fractions rationnelles", chapter: "polynomes", num: 6, pdfNum: 6,
      title: "Racine double, racine multiple et factorisation",
      difficulty: 4, importance: 4,
      statement: `<p>Soit P = X⁶ + 4X⁵ + 8X⁴ + 10X³ + αX² + 4X + 1. On suppose que −1 est une racine de P.</p><p><strong>1.</strong> Déterminer α.</p><p><strong>2.</strong> Montrer que −1 est une racine double de P.</p><p><strong>3.</strong> Montrer que j est une racine multiple de P.</p><p><strong>4.</strong> Factoriser P dans ℂ[X] puis dans ℝ[X].</p>`,
      hint: `Utiliser P(−1) = 0, puis P′(−1) et P″(−1). Pour j, utiliser j³ = 1 et 1 + j + j² = 0.`,
      solution: `<p><strong>1.</strong> P(−1) = 1 − 4 + 8 − 10 + α − 4 + 1 = α − 8, donc <strong>α = 8</strong>.</p><p><strong>2.</strong> Avec α = 8, P′(−1) = 0 et P″(−1) = 2 ≠ 0 : −1 est racine <strong>double</strong>.</p><p><strong>3.</strong> P(j) = 12(j² + j + 1) = 0 et P′(j) = 36(j² + j + 1) = 0, donc j est racine au moins double. Comme P est réel, j² = j̄ est aussi racine.</p><p><strong>4.</strong> Les multiplicités totales valent 6 : P = <strong>(X + 1)²(X − j)²(X − j²)²</strong> dans ℂ[X], et <strong>(X + 1)²(X² + X + 1)²</strong> dans ℝ[X].</p>`
    },
    {
      id: "td3-07", td: "TD3", tdTitle: "Polynômes et fractions rationnelles", chapter: "polynomes", num: 7, pdfNum: 7,
      title: "Multiplicité via les dérivées successives",
      difficulty: 3, importance: 4,
      statement: `<p>On considère P(X) = X⁶ − 2X⁵ + 3X⁴ − 4X³ + 3X² − 2X + 1 et Q(X) = X⁵ − 9X⁴ + 25X³ − 9X² − 54X + 54. En utilisant les dérivées successives, montrer que 1 est racine double de P et que 3 est racine d'ordre 3 de Q.</p>`,
      hint: `Calculer P(1), P′(1), P″(1), puis Q(3), Q′(3), Q″(3), Q‴(3).`,
      solution: `<p>P(1) = 0, P′(1) = 0 et P″(1) = 8 ≠ 0 : <strong>1 est racine double de P</strong>.</p><p>Q(3) = 0, Q′(3) = 0, Q″(3) = 0 et Q‴(3) = 42 ≠ 0 : <strong>3 est racine d'ordre 3 de Q</strong>.</p>`
    },
    {
      id: "td3-08", td: "TD3", tdTitle: "Polynômes et fractions rationnelles", chapter: "polynomes", num: 8, pdfNum: 8,
      title: "Factoriser dans ℝ[X]",
      difficulty: 4, importance: 5,
      statement: `<p>Factoriser en produit de polynômes irréductibles dans ℝ[X] :</p><p><strong>1.</strong> X⁶ + 9X³ + 8 &nbsp; <strong>2.</strong> X⁴ − 2X² + 9 &nbsp; <strong>3.</strong> X⁴ + X² − 6 &nbsp; <strong>4.</strong> X⁶ − 1.</p>`,
      hint: `Poser Y = X³ ou Y = X² quand c'est possible. Pour X⁴ − 2X² + 9, faire apparaître une différence de carrés.`,
      solution: `<p><strong>1.</strong> Y = X³ : Y² + 9Y + 8 = (Y + 1)(Y + 8). Donc <strong>(X + 1)(X + 2)(X² − X + 1)(X² − 2X + 4)</strong>.</p><p><strong>2.</strong> X⁴ − 2X² + 9 = (X² + 3)² − 8X² = <strong>(X² − 2√2X + 3)(X² + 2√2X + 3)</strong>.</p><p><strong>3.</strong> Y = X² : Y² + Y − 6 = (Y − 2)(Y + 3). Donc <strong>(X − √2)(X + √2)(X² + 3)</strong>.</p><p><strong>4.</strong> X⁶ − 1 = (X³ − 1)(X³ + 1) = <strong>(X − 1)(X + 1)(X² − X + 1)(X² + X + 1)</strong>.</p>`
    },
    {
      id: "td3-09", td: "TD3", tdTitle: "Polynômes et fractions rationnelles", chapter: "polynomes", num: 9, pdfNum: 9,
      title: "Factoriser dans ℝ[X] et ℂ[X]",
      difficulty: 4, importance: 4,
      statement: `<p><strong>1.</strong> Factoriser dans ℝ[X] et ℂ[X] : a) X³ − 3 &nbsp; b) X⁶ + 1.</p><p><strong>2.</strong> Factoriser dans ℂ[X] : a) X² + (3i − 1)X − 2 − i &nbsp; b) X³ + (4 + i)X² + (5 − 2i)X + 2 − 3i.</p>`,
      hint: `Pour X³ − 3, utiliser les racines cubiques de 3. Pour X⁶ + 1, résoudre X⁶ = −1. Pour les polynômes complexes, chercher une racine évidente puis diviser.`,
      solution: `<p><strong>1a.</strong> Dans ℝ[X] : (X − ∛3)(X² + ∛3 X + ∛9). Dans ℂ[X] : <strong>(X − ∛3)(X − ∛3 j)(X − ∛3 j²)</strong>.</p><p><strong>1b.</strong> Dans ℂ[X], les racines sont e^{i(π + 2kπ)/6}, k = 0, …, 5. Dans ℝ[X] : <strong>(X² + 1)(X² − √3X + 1)(X² + √3X + 1)</strong>.</p><p><strong>2a.</strong> Δ = −2i = (1 − i)². Les racines sont 1 − 2i et −i. Donc <strong>(X − 1 + 2i)(X + i)</strong>.</p><p><strong>2b.</strong> −1 est racine évidente. La division donne (X + 1)(X² + (3 + i)X + 2 − 3i). Le discriminant vaut (3 + 3i)², et les racines sont i et −3 − 2i. Donc <strong>(X + 1)(X − i)(X + 3 + 2i)</strong>.</p>`
    },
    {
      id: "td3-10", td: "TD3", tdTitle: "Polynômes et fractions rationnelles", chapter: "fractions", num: 10, pdfNum: 10,
      title: "Décomposer en éléments simples dans ℝ(X)",
      difficulty: 5, importance: 5,
      statement: `<p>Décomposer en éléments simples dans ℝ(X) les fractions rationnelles suivantes :</p><p><strong>1.</strong> X³/((X − 1)(X − 2)) &nbsp; <strong>2.</strong> X/((X − 1)²(X + 2)) &nbsp; <strong>3.</strong> (X⁵ + 1)/(X²(X − 1)²) &nbsp; <strong>4.</strong> (X⁴ + X + 1)/(X(X² + 1)³).</p>`,
      hint: `Commencer par la division euclidienne si le degré du numérateur est supérieur ou égal à celui du dénominateur. Puis utiliser les méthodes des pôles simples, multiples et des facteurs quadratiques.`,
      solution: `<p><strong>1.</strong> X³ = (X + 3)(X² − 3X + 2) + (7X − 6). Donc <strong>X + 3 − 1/(X − 1) + 8/(X − 2)</strong>.</p><p><strong>2.</strong> Forme a/(X − 1)² + b/(X − 1) + c/(X + 2). On trouve a = 1/3, c = −2/9, b = 2/9. Donc <strong>(1/3)/(X − 1)² + (2/9)/(X − 1) − (2/9)/(X + 2)</strong>.</p><p><strong>3.</strong> Partie entière X + 2. Décomposition : <strong>X + 2 + 1/X² + 2/X + 2/(X − 1)² + 1/(X − 1)</strong>.</p><p><strong>4.</strong> Forme a/X + (b₃X + c₃)/(X² + 1)³ + (b₂X + c₂)/(X² + 1)² + (b₁X + c₁)/(X² + 1). On trouve a = 1, b₁ = −1, c₁ = 0, b₂ = c₂ = 0, b₃ = −2, c₃ = 1. Donc <strong>1/X − X/(X² + 1) + (−2X + 1)/(X² + 1)³</strong>.</p>`
    },
    {
      id: "td3-11", td: "TD3", tdTitle: "Polynômes et fractions rationnelles", chapter: "fractions", num: 11, pdfNum: 11,
      title: "Racines simples de Xⁿ − 1 et décomposition",
      difficulty: 5, importance: 3,
      statement: `<p>Soit n ∈ ℕ, n ≥ 2.</p><p><strong>1.</strong> Montrer que toutes les racines de P = Xⁿ − 1 dans ℂ sont simples.</p><p><strong>2.</strong> Montrer que si ω est une racine de P, alors P = (X − ω)(Xⁿ⁻¹ + ωXⁿ⁻² + … + ωⁿ⁻²X + ωⁿ⁻¹).</p><p><strong>3.</strong> En déduire la décomposition en éléments simples dans ℂ(X) de F = 1/(Xⁿ − 1).</p><p><strong>4.</strong> Décomposer 1/(X⁴ − 1) dans ℂ(X) puis dans ℝ(X).</p>`,
      hint: `Pour les racines simples, calculer P′(ω). Pour la décomposition, utiliser la formule du coefficient d'un pôle simple : 1/P′(ω).`,
      solution: `<p><strong>1.</strong> Les racines sont ωₖ = e^{2ikπ/n}. P′(X) = nXⁿ⁻¹, donc P′(ωₖ) = nωₖⁿ⁻¹ ≠ 0. Aucune racine n'annule P′ : elles sont <strong>simples</strong>.</p><p><strong>2.</strong> Utiliser Aⁿ − Bⁿ = (A − B)(Aⁿ⁻¹ + Aⁿ⁻²B + … + Bⁿ⁻¹) avec A = X et B = ω.</p><p><strong>3.</strong> F = Σ_{k=0}^{n−1} λₖ/(X − ωₖ) avec λₖ = 1/P′(ωₖ) = 1/(nωₖⁿ⁻¹) = ωₖ/n. Donc <strong>1/(Xⁿ − 1) = (1/n) Σ ωₖ/(X − ωₖ)</strong>.</p><p><strong>4.</strong> Pour n = 4, les racines sont 1, i, −1, −i. Dans ℂ(X) : 1/(X⁴ − 1) = 1/(4(X − 1)) + i/(4(X − i)) − 1/(4(X + 1)) − i/(4(X + i)). Dans ℝ(X), en regroupant les termes conjugués : <strong>1/(4(X − 1)) − 1/(4(X + 1)) − 1/(2(X² + 1))</strong>.</p>`
    }
  );
})();
