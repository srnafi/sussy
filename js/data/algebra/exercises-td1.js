/* Algèbre 1 — Exercices du TD 1 : nombres complexes. */
(function () {
  var A = window.ALGEBRA;
  A.exercises.push(
    {
      id: "td1-01", td: "TD1", tdTitle: "Nombres complexes", chapter: "complexes", num: 1, pdfNum: 1,
      title: "Forme algébrique et opérations",
      difficulty: 2, importance: 5,
      statement: `<p><strong>1.</strong> Mettre sous la forme a + ib :</p><p>(3 + 6i)/(3 − 4i) &nbsp;;&nbsp; ((1 + i)/(2 − i))² + (3 + 6i)/(3 − 4i) &nbsp;;&nbsp; (2 + 5i)/(1 − i) + (2 − 5i)/(1 + i).</p><p><strong>2.</strong> On donne z = 3 + √3 i et z′ = −1 + 2i. Écrire sous forme algébrique z₁ = z − z′, z₂ = z z̄, z₃ = z², z₄ = z′³ et z₅ = z/z′.</p>`,
      hint: `Pour un quotient, multiplier numérateur et dénominateur par le conjugué du dénominateur. Pour z₂, utiliser z z̄ = |z|².`,
      solution: `<p><strong>1.</strong> (3 + 6i)/(3 − 4i) = (3 + 6i)(3 + 4i)/25 = (−15 + 30i)/25 = <strong>−3/5 + (6/5)i</strong>.</p><p>(1 + i)/(2 − i) = (1 + i)(2 + i)/5 = (1 + 3i)/5, donc son carré vaut (−8 + 6i)/25. En ajoutant (−15 + 30i)/25, on obtient <strong>(−23 + 36i)/25</strong>.</p><p>(2 + 5i)/(1 − i) + (2 − 5i)/(1 + i) = 2 Re((2 + 5i)/(1 − i)) = 2 Re((2 + 5i)(1 + i)/2) = 2 Re((−3 + 7i)/2) = <strong>−3</strong>.</p><p><strong>2.</strong> z − z′ = (3 + √3 i) − (−1 − 2i) = <strong>4 + (2 + √3)i</strong>. z z̄ = |z|² = 9 + 3 = <strong>12</strong>. z² = 9 + 6√3 i − 3 = <strong>6 + 6√3 i</strong>. z′³ = <strong>11 − 2i</strong>. z/z′ = (3 + √3 i)(−1 − 2i)/5 = <strong>(2√3 − 3)/5 − ((6 + √3)/5)i</strong>.</p>`
    },
    {
      id: "td1-02", td: "TD1", tdTitle: "Nombres complexes", chapter: "complexes", num: 2, pdfNum: 2,
      title: "Puissances de i",
      difficulty: 1, importance: 4,
      statement: `<p><strong>1.</strong> Calculer i², i³ et i⁴.</p><p><strong>2.</strong> En déduire i²⁰⁰⁶ et i²⁰⁰⁹, puis les entiers naturels n tels que iⁿ soit imaginaire pur.</p><p><strong>3.</strong> Déterminer les entiers naturels n tels que (1 + i)ⁿ soit un réel négatif.</p>`,
      hint: `Les puissances de i sont périodiques de période 4. Pour (1 + i)ⁿ, passer en forme exponentielle.`,
      solution: `<p><strong>1.</strong> i² = −1, i³ = −i, i⁴ = 1.</p><p><strong>2.</strong> 2006 = 4 × 501 + 2, donc i²⁰⁰⁶ = i² = <strong>−1</strong>. 2009 = 4 × 502 + 1, donc i²⁰⁰⁹ = <strong>i</strong>. iⁿ est imaginaire pur si iⁿ = ±i, c'est-à-dire n ≡ 1 ou 3 (mod 4), soit <strong>n impair</strong>.</p><p><strong>3.</strong> 1 + i = √2 e^{iπ/4}, donc (1 + i)ⁿ = 2^{n/2} e^{inπ/4}. Ce nombre est réel négatif si nπ/4 ≡ π (mod 2π), soit n/4 ≡ 1 (mod 2). Les solutions sont <strong>n = 8k + 4</strong>, k ∈ ℕ.</p>`
    },
    {
      id: "td1-03", td: "TD1", tdTitle: "Nombres complexes", chapter: "complexes", num: 3, pdfNum: 3,
      title: "Passer de la forme polaire à la forme algébrique",
      difficulty: 2, importance: 5,
      statement: `<p>Écrire sous la forme a + ib les nombres complexes suivants :</p><p><strong>1.</strong> Nombre de module 2 et d'argument π/3.</p><p><strong>2.</strong> Nombre de module 3 et d'argument −π/8.</p>`,
      hint: `Utiliser z = r(cos θ + i sin θ). Pour π/8, utiliser les formules de cos(π/8) et sin(π/8).`,
      solution: `<p><strong>1.</strong> z₁ = 2(cos π/3 + i sin π/3) = 2(1/2 + i√3/2) = <strong>1 + i√3</strong>.</p><p><strong>2.</strong> z₂ = 3(cos(−π/8) + i sin(−π/8)) = 3 cos(π/8) − 3i sin(π/8). Avec cos(π/8) = √(2 + √2)/2 et sin(π/8) = √(2 − √2)/2, on obtient <strong>z₂ = (3/2)√(2 + √2) − i(3/2)√(2 − √2)</strong>.</p>`
    },
    {
      id: "td1-04", td: "TD1", tdTitle: "Nombres complexes", chapter: "complexes", num: 4, pdfNum: 4,
      title: "Module, argument et forme trigonométrique",
      difficulty: 3, importance: 4,
      statement: `<p><strong>1.</strong> Calculer le module et l'argument de u = (√6 − i√2)/2 et v = 1 − i. En déduire le module et l'argument de w = u/v.</p><p><strong>2.</strong> Mettre sous forme trigonométrique z = sin θ − i cos θ.</p><p><strong>3.</strong> Calculer le module et l'argument de e^{e^{iα}} et de e^{iθ} + e^{2iθ}.</p>`,
      hint: `Écrire chaque nombre sous la forme r e^{iθ}. Pour e^{iθ} + e^{2iθ}, factoriser par e^{i3θ/2}.`,
      solution: `<p><strong>1.</strong> u = √2(√3/2 − i/2) = √2 e^{−iπ/6}, donc |u| = √2 et arg(u) ≡ −π/6. v = √2 e^{−iπ/4}, donc |v| = √2 et arg(v) ≡ −π/4. Par quotient, <strong>|w| = 1 et arg(w) ≡ π/12</strong>.</p><p><strong>2.</strong> sin θ − i cos θ = −i(cos θ + i sin θ) = e^{−iπ/2} e^{iθ} = <strong>e^{i(θ − π/2)}</strong>.</p><p><strong>3.</strong> e^{e^{iα}} = e^{cos α + i sin α} = e^{cos α} e^{i sin α}, donc <strong>module e^{cos α}, argument sin α</strong>. e^{iθ} + e^{2iθ} = e^{i3θ/2}(e^{−iθ/2} + e^{iθ/2}) = 2 cos(θ/2) e^{i3θ/2}. Si cos(θ/2) > 0 : module 2 cos(θ/2), argument 3θ/2. Si cos(θ/2) < 0 : module −2 cos(θ/2), argument 3θ/2 + π. Si cos(θ/2) = 0, le nombre est nul.</p>`
    },
    {
      id: "td1-05", td: "TD1", tdTitle: "Nombres complexes", chapter: "complexes", num: 5, pdfNum: 5,
      title: "Racines carrées",
      difficulty: 3, importance: 4,
      statement: `<p><strong>1.</strong> Calculer les racines carrées de 1, i, 3 + 4i, 8 − 6i et 7 + 24i.</p><p><strong>2.</strong> Calculer les racines carrées de (1 + i)/√2. En déduire cos(π/8) et sin(π/8).</p><p><strong>3.</strong> Calculer cos(π/12) et sin(π/12).</p>`,
      hint: `Poser ω = x + iy et résoudre x² − y² = a, 2xy = b, x² + y² = |z|.`,
      solution: `<p><strong>1.</strong> ±1 ; ±(√2/2)(1 + i) ; ±(2 + i) ; ±(3 − i) ; ±(4 + 3i).</p><p><strong>2.</strong> (1 + i)/√2 = e^{iπ/4}, donc ses racines carrées sont ±e^{iπ/8} = ±(cos(π/8) + i sin(π/8)). Par identification avec la méthode algébrique : <strong>cos(π/8) = √(2 + √2)/2</strong> et <strong>sin(π/8) = √(2 − √2)/2</strong>.</p><p><strong>3.</strong> e^{iπ/12} = u/v = (√6 − i√2)/(2(1 − i)) = (√6 + √2)/4 + i(√6 − √2)/4. Donc <strong>cos(π/12) = (√6 + √2)/4</strong> et <strong>sin(π/12) = (√6 − √2)/4</strong>.</p>`
    },
    {
      id: "td1-06", td: "TD1", tdTitle: "Nombres complexes", chapter: "complexes", num: 6, pdfNum: 6,
      title: "Calculer un module et un argument par le carré",
      difficulty: 4, importance: 3,
      statement: `<p>Soit z = √(10 + 2√5) + i(√5 − 1).</p><p><strong>1.</strong> Calculer z², puis le module et un argument de z², puis écrire z² sous forme trigonométrique.</p><p><strong>2.</strong> En déduire le module et un argument de z.</p><p><strong>3.</strong> En déduire cos(π/10) et sin(π/10).</p>`,
      hint: `Calculer z² en développant, puis reconnaître cos(π/5) et sin(π/5).`,
      solution: `<p><strong>1.</strong> z² = (10 + 2√5) − (√5 − 1)² + 2i(√5 − 1)√(10 + 2√5) = 4 + 4√5 + 2i√(40 − 8√5) = 16(1 + √5)/4 + i·16√(10 − 2√5)/4. On reconnaît cos(π/5) = (√5 + 1)/4 et sin(π/5) = √(10 − 2√5)/4. Donc <strong>|z²| = 16 et arg(z²) ≡ π/5</strong>.</p><p><strong>2.</strong> |z| = √16 = 4. Comme Re(z) > 0 et Im(z) > 0, arg(z) = (1/2)arg(z²) = <strong>π/10</strong>.</p><p><strong>3.</strong> z = 4(cos π/10 + i sin π/10) = √(10 + 2√5) + i(√5 − 1), donc <strong>cos(π/10) = √(10 + 2√5)/4</strong> et <strong>sin(π/10) = (√5 − 1)/4</strong>.</p>`
    },
    {
      id: "td1-07", td: "TD1", tdTitle: "Nombres complexes", chapter: "complexes", num: 7, pdfNum: 7,
      title: "Sommes de cosinus et de sinus",
      difficulty: 4, importance: 3,
      statement: `<p>Soient n ∈ ℕ* et θ ∈ ℝ. Calculer :</p><p>Uₙ = Σ_{k=0}^{n} cos(kθ) &nbsp;&nbsp; et &nbsp;&nbsp; Vₙ = Σ_{k=0}^{n} sin(kθ).</p>`,
      hint: `Considérer Sₙ = Uₙ + iVₙ = Σ (e^{iθ})^k, puis utiliser la somme géométrique.`,
      solution: `<p>Sₙ = Σ_{k=0}^{n} e^{ikθ}. Si θ ≡ 0 (mod 2π), Sₙ = n + 1, donc Uₙ = n + 1 et Vₙ = 0.</p><p>Sinon, Sₙ = (1 − e^{i(n+1)θ})/(1 − e^{iθ}) = e^{inθ/2} · sin((n+1)θ/2)/sin(θ/2). En prenant les parties réelle et imaginaire :</p><p><strong>Uₙ = sin((n+1)θ/2) cos(nθ/2) / sin(θ/2)</strong> et <strong>Vₙ = sin((n+1)θ/2) sin(nθ/2) / sin(θ/2)</strong>.</p>`
    },
    {
      id: "td1-08", td: "TD1", tdTitle: "Nombres complexes", chapter: "complexes", num: 8, pdfNum: 8,
      title: "Équations du second degré",
      difficulty: 3, importance: 5,
      statement: `<p>Résoudre dans ℂ :</p><p>z² + z + 1 = 0 &nbsp;;&nbsp; z² − (1 + 2i)z + i − 1 = 0 &nbsp;;&nbsp; z² − √3 z − i = 0 &nbsp;;&nbsp; z² − (5 − 14i)z − 2(5i + 12) = 0 &nbsp;;&nbsp; z² − (3 + 4i)z − 1 + 5i = 0 &nbsp;;&nbsp; 4z² − 2z + 1 = 0 &nbsp;;&nbsp; z⁴ + 10z² + 169 = 0 &nbsp;;&nbsp; z⁴ + 2z² + 4 = 0.</p>`,
      hint: `Calculer Δ, trouver une racine carrée δ de Δ, puis appliquer z = (−b ± δ)/(2a). Pour les équations bicarrées, poser Z = z².`,
      solution: `<p><strong>1.</strong> Δ = −3, δ = i√3 : S = {(−1 + i√3)/2, (−1 − i√3)/2} = {j, j²}.</p><p><strong>2.</strong> Δ = 1, δ = 1 : S = <strong>{1 + i, i}</strong>.</p><p><strong>3.</strong> Δ = 3 + 4i = (2 + i)² : S = {(√3 + 2 + i)/2, (√3 − 2 − i)/2}.</p><p><strong>4.</strong> Δ = −75 − 100i = (5 − 10i)² : S = <strong>{5 − 12i, −2i}</strong>.</p><p><strong>5.</strong> Δ = −3 + 4i = (1 + 2i)² : S = <strong>{2 + 3i, 1 + i}</strong>.</p><p><strong>6.</strong> Δ′ = 1 − 4 = −3 : S = {(1 ± i√3)/4}.</p><p><strong>7.</strong> Z = z², Δ = −576 = (24i)² : Z = −5 ± 12i. Les racines carrées de −5 + 12i sont ±(2 + 3i), celles de −5 − 12i sont ±(2 − 3i). S = <strong>{2 + 3i, −2 − 3i, 2 − 3i, −2 + 3i}</strong>.</p><p><strong>8.</strong> Z = z², Z² + 2Z + 4 = 0 : Z = −1 ± i√3 = 2e^{±2iπ/3}. Les racines sont ±(√2 + i√6)/2 et ±(√2 − i√6)/2.</p>`
    },
    {
      id: "td1-09", td: "TD1", tdTitle: "Nombres complexes", chapter: "complexes", num: 9, pdfNum: 9,
      title: "Racines de l'unité et racines cubiques",
      difficulty: 3, importance: 4,
      statement: `<p><strong>1.</strong> Résoudre z³ = 1 et montrer que les racines s'écrivent 1, j, j². Calculer 1 + j + j² et en déduire les racines de 1 + z + z² = 0.</p><p><strong>2.</strong> Résoudre zⁿ = 1 et montrer que les racines s'écrivent 1, ε, …, εⁿ⁻¹. En déduire les racines de 1 + z + … + zⁿ⁻¹ = 0. Calculer, pour p ∈ ℕ, 1 + εᵖ + ε²ᵖ + … + ε⁽ⁿ⁻¹⁾ᵖ.</p><p><strong>3.</strong> Trouver les racines cubiques de 2 − 2i et de 11 + 2i.</p>`,
      hint: `Écrire 1 = e^{2ikπ} et appliquer la formule des racines n-ièmes. Pour 11 + 2i, remarquer que (−1 − 2i)³ = 11 + 2i.`,
      solution: `<p><strong>1.</strong> z³ = 1 ⇔ z = e^{2ikπ/3}, k = 0, 1, 2 : <strong>1, j = e^{2iπ/3}, j² = e^{4iπ/3}</strong>. On a 1 + j + j² = (1 − j³)/(1 − j) = 0. Comme z³ − 1 = (z − 1)(z² + z + 1), les racines de 1 + z + z² = 0 sont <strong>j et j²</strong>.</p><p><strong>2.</strong> zⁿ = 1 ⇔ z = e^{2ikπ/n} = εᵏ, k = 0, …, n − 1, avec ε = e^{2iπ/n}. Les racines de 1 + z + … + zⁿ⁻¹ = 0 sont <strong>ε, ε², …, εⁿ⁻¹</strong>. Pour Sₚ = Σ_{k=0}^{n−1} (εᵖ)ᵏ : Sₚ = n si p est multiple de n, et <strong>0 sinon</strong>.</p><p><strong>3.</strong> 2 − 2i = 2√2 e^{−iπ/4}, donc les racines cubiques sont √2 e^{i(−π/12 + 2kπ/3)}, k = 0, 1, 2. Pour 11 + 2i, on remarque que (−1 − 2i)³ = 11 + 2i. Les racines sont <strong>−1 − 2i, (−1 − 2i)j, (−1 − 2i)j²</strong>.</p>`
    },
    {
      id: "td1-10", td: "TD1", tdTitle: "Nombres complexes", chapter: "complexes", num: 10, pdfNum: 10,
      title: "Racines cubiques communes et équation en z³",
      difficulty: 4, importance: 3,
      statement: `<p><strong>1.</strong> Soient z₁, z₂, z₃ trois nombres complexes distincts ayant le même cube. Exprimer z₂ et z₃ en fonction de z₁.</p><p><strong>2.</strong> Donner, sous forme polaire, les solutions dans ℂ de z⁶ + (7 − i)z³ − 8 − 8i = 0.</p>`,
      hint: `Si z₁³ = z₂³, alors (z₂/z₁)³ = 1. Pour la deuxième question, poser Z = z³.`,
      solution: `<p><strong>1.</strong> (z₂/z₁)³ = 1 et (z₃/z₁)³ = 1. Comme les trois complexes sont distincts, z₂/z₁ et z₃/z₁ sont les deux racines cubiques de l'unité différentes de 1 : <strong>z₂ = j z₁ et z₃ = j² z₁</strong> (à permutation près).</p><p><strong>2.</strong> Posons Z = z³. L'équation devient Z² + (7 − i)Z − 8 − 8i = 0. Δ = (9 + i)², donc Z₁ = 1 + i = √2 e^{iπ/4} et Z₂ = −8 = 8e^{iπ}. On résout z³ = Z₁ et z³ = Z₂ : les solutions sont <strong>[2^{1/6}, π/12], [2^{1/6}, 3π/4], [2^{1/6}, 17π/12]</strong> et <strong>[2, π/3], [2, π], [2, 5π/3]</strong> (en notation [module, argument]).</p>`
    },
    {
      id: "td1-11", td: "TD1", tdTitle: "Nombres complexes", chapter: "complexes", num: 11, pdfNum: 11,
      title: "Lieux géométriques",
      difficulty: 3, importance: 4,
      statement: `<p>Déterminer l'ensemble des nombres complexes z tels que :</p><p><strong>1.</strong> |(z − 3)/(z − 5)| = 1 &nbsp; <strong>2.</strong> |(z − 3)/(z − 5)| = √2/2 &nbsp; <strong>3.</strong> |z − 3| = |z − 3i| &nbsp; <strong>4.</strong> |2 − 3i + z| = |2 + 3i| &nbsp; <strong>5.</strong> |z̄ − 4 + i| = 1 &nbsp; <strong>6.</strong> arg(z̄) = arg(−z) (2π).</p>`,
      hint: `Poser z = x + iy et traduire chaque égalité en équation cartésienne. Pour les modules, élever au carré.`,
      solution: `<p><strong>1.</strong> |z − 3| = |z − 5| : médiatrice de [3, 5], <strong>x = 4</strong>.</p><p><strong>2.</strong> 2|z − 3|² = |z − 5|² donne x² + y² − 2x − 7 = 0, soit (x − 1)² + y² = 8 : cercle de centre <strong>(1, 0)</strong> et de rayon <strong>2√2</strong>.</p><p><strong>3.</strong> |z − 3| = |z − 3i| : médiatrice de [3, 3i], <strong>y = x</strong>.</p><p><strong>4.</strong> |z − (−2 + 3i)| = √13 : cercle de centre <strong>−2 + 3i</strong> et de rayon <strong>√13</strong>.</p><p><strong>5.</strong> |z − (4 + i)| = 1 : cercle de centre <strong>4 + i</strong> et de rayon <strong>1</strong>.</p><p><strong>6.</strong> −arg(z) ≡ arg(z) + π (mod 2π), donc 2arg(z) ≡ π (mod 2π), soit arg(z) ≡ π/2 (mod π). C'est l'axe des imaginaires purs privé de 0 : <strong>iℝ*</strong>.</p>`
    },
    {
      id: "td1-12", td: "TD1", tdTitle: "Nombres complexes", chapter: "complexes", num: 12, pdfNum: 12,
      title: "Identité du parallélogramme",
      difficulty: 3, importance: 3,
      statement: `<p>Montrer que pour u, v ∈ ℂ : |u + v|² + |u − v|² = 2(|u|² + |v|²). Donner une interprétation géométrique.</p>`,
      hint: `Utiliser |z|² = z z̄ et développer.`,
      solution: `<p>|u + v|² = (u + v)(ū + v̄) = |u|² + u v̄ + ū v + |v|². De même, |u − v|² = |u|² − u v̄ − ū v + |v|². En additionnant, les termes croisés s'annulent : <strong>2(|u|² + |v|²)</strong>.</p><p>Interprétation : dans un parallélogramme construit sur u et v, la somme des carrés des diagonales est égale à la somme des carrés des quatre côtés.</p>`
    },
    {
      id: "td1-13", td: "TD1", tdTitle: "Nombres complexes", chapter: "complexes", num: 13, pdfNum: 13,
      title: "Produit de puissances conjuguées",
      difficulty: 4, importance: 2,
      statement: `<p>Soit z un nombre complexe de module ρ et d'argument θ, et soit z̄ son conjugué. Calculer (z + z̄)(z² + z̄²)…(zⁿ + z̄ⁿ) en fonction de ρ et θ.</p>`,
      hint: `zᵏ + z̄ᵏ = 2ρᵏ cos(kθ).`,
      solution: `<p>z = ρ e^{iθ}, donc zᵏ + z̄ᵏ = ρᵏ(e^{ikθ} + e^{−ikθ}) = 2ρᵏ cos(kθ). Le produit vaut donc :</p><p><strong>2ⁿ ρ^{n(n+1)/2} ∏_{k=1}^{n} cos(kθ)</strong>.</p>`
    },
    {
      id: "td1-14", td: "TD1", tdTitle: "Nombres complexes", chapter: "complexes", num: 14, pdfNum: 14,
      title: "Développement de cos 5θ et puissances",
      difficulty: 4, importance: 3,
      statement: `<p><strong>1.</strong> En utilisant les nombres complexes, calculer cos 5θ et sin 5θ en fonction de cos θ et sin θ.</p><p><strong>2.</strong> Écrire 1 + i√3 et 1 − i sous forme trigonométrique et simplifier z = ((1 + i√3)/(1 − i))²⁰.</p>`,
      hint: `Utiliser Moivre et le binôme de Newton. Pour la puissance 20, passer par les modules et arguments.`,
      solution: `<p><strong>1.</strong> (cos θ + i sin θ)⁵ = Σ C(5,k) cos^{5−k}θ (i sin θ)ᵏ. En séparant : <strong>cos 5θ = 16 cos⁵θ − 20 cos³θ + 5 cos θ</strong> et <strong>sin 5θ = 16 sin⁵θ − 20 sin³θ + 5 sin θ</strong>.</p><p><strong>2.</strong> 1 + i√3 = 2e^{iπ/3} et 1 − i = √2 e^{−iπ/4}. Le quotient vaut √2 e^{i7π/12}, donc z = (√2)²⁰ e^{i140π/12} = 2¹⁰ e^{i35π/3} = 1024 e^{−iπ/3} = <strong>512(1 − i√3)</strong>.</p>`
    },
    {
      id: "td1-15", td: "TD1", tdTitle: "Nombres complexes", chapter: "complexes", num: 15, pdfNum: 15,
      title: "Entiers de Gauss ℤ[i]",
      difficulty: 5, importance: 1,
      statement: `<p>Soit ℤ[i] = {a + ib | a, b ∈ ℤ}.</p><p><strong>1.</strong> Montrer que si α, β ∈ ℤ[i], alors α + β et αβ ∈ ℤ[i].</p><p><strong>2.</strong> Trouver les éléments inversibles de ℤ[i].</p><p><strong>3.</strong> Vérifier que pour tout ω ∈ ℂ, il existe α ∈ ℤ[i] tel que |ω − α| < 1.</p><p><strong>4.</strong> Montrer qu'il existe une division euclidienne dans ℤ[i] : α = βq + r avec |r| < |β|.</p>`,
      hint: `Pour les inversibles, utiliser |α|²|β|² = 1 avec des entiers. Pour la division, prendre q l'entier de Gauss le plus proche de α/β.`,
      solution: `<p><strong>1.</strong> α + β = (a + c) + i(b + d) et αβ = (ac − bd) + i(ad + bc), avec des coefficients entiers.</p><p><strong>2.</strong> Si αβ = 1, alors |α|²|β|² = 1. Comme |α|² = a² + b² ∈ ℕ, on a a² + b² = 1. Les inversibles sont <strong>{1, −1, i, −i}</strong>.</p><p><strong>3.</strong> Soit ω = x + iy. On choisit x₀, y₀ ∈ ℤ les plus proches de x et y, puis α = x₀ + iy₀. Alors |ω − α|² ≤ 1/4 + 1/4 = 1/2 < 1.</p><p><strong>4.</strong> Soit ω = α/β. D'après 3, il existe q ∈ ℤ[i] avec |α/β − q| < 1. Posons r = α − βq. Alors r ∈ ℤ[i] et |r| = |β||α/β − q| < |β|.</p>`
    }
  );
})();
