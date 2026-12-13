/* Algèbre 1 — Exercices du TD 2 : espace vectoriel euclidien Rⁿ. */
(function () {
  var A = window.ALGEBRA;
  A.exercises.push(
    {
      id: "td2-01", td: "TD2", tdTitle: "Espace vectoriel euclidien Rⁿ", chapter: "euclidien", num: 1, pdfNum: 1,
      title: "Opérations sur les vecteurs",
      difficulty: 1, importance: 4,
      statement: `<p>Soient x = (1, 2, −1), y = (2, 0, −3) et z = (1, 1, −1) dans R³.</p><p><strong>i.</strong> Calculer x + y, y − z, x + 2y, −y − 7z et x + y − 2z.</p><p><strong>ii.</strong> Donner un vecteur u colinéaire à x.</p>`,
      hint: `Additionner composante par composante. Pour la colinéarité, multiplier x par un réel non nul.`,
      solution: `<p><strong>i.</strong> x + y = <strong>(3, 2, −4)</strong> ; y − z = <strong>(1, −1, −2)</strong> ; x + 2y = <strong>(5, 2, −7)</strong> ; −y − 7z = <strong>(−9, −7, 10)</strong> ; x + y − 2z = <strong>(1, 0, −2)</strong>.</p><p><strong>ii.</strong> Par exemple u = 2x = <strong>(2, 4, −2)</strong>.</p>`
    },
    {
      id: "td2-02", td: "TD2", tdTitle: "Espace vectoriel euclidien Rⁿ", chapter: "euclidien", num: 2, pdfNum: "1 (bis)",
      title: "Colinéarité",
      difficulty: 2, importance: 4,
      statement: `<p><strong>i.</strong> Les vecteurs v = (6, −15, 9, −27) et w = (−2, 5, −3, 9) de R⁴ sont-ils colinéaires ?</p><p><strong>ii.</strong> Déterminer le réel x pour que u = (x, 5) et v = (x − 1, 3) soient colinéaires.</p><p><strong>iii.</strong> Déterminer les réels k pour que u = (k, 1) et v = (5, k + 1) soient colinéaires.</p>`,
      hint: `Deux vecteurs sont colinéaires si leur déterminant est nul. En dimension 2 : x₁y₂ − x₂y₁ = 0.`,
      solution: `<p><strong>i.</strong> v = −3w, donc <strong>oui</strong>.</p><p><strong>ii.</strong> 3x − 5(x − 1) = 0 ⇔ −2x + 5 = 0 ⇔ <strong>x = 5/2</strong>.</p><p><strong>iii.</strong> k(k + 1) − 5 = 0 ⇔ k² + k − 5 = 0 ⇔ <strong>k = (−1 ± √21)/2</strong>.</p>`
    },
    {
      id: "td2-03", td: "TD2", tdTitle: "Espace vectoriel euclidien Rⁿ", chapter: "euclidien", num: 3, pdfNum: 2,
      title: "Montrer qu'un ensemble n'est pas un espace vectoriel",
      difficulty: 2, importance: 4,
      statement: `<p>Justifier que les ensembles suivants ne sont pas des espaces vectoriels :</p><p>E₁ = {(x, y) ∈ R² | xy = 0} ; E₂ = {(x, y) ∈ R² | x = 1} ; E₃ = {(x, y) ∈ R² | x ≥ 0 et y ≥ 0} ; E₄ = {(x, y) ∈ R² | −1 ≤ x ≤ 1 et −1 ≤ y ≤ 1}.</p>`,
      hint: `Un seul contre-exemple suffit : vecteur nul absent, somme hors de l'ensemble, ou opposé hors de l'ensemble.`,
      solution: `<p><strong>E₁ :</strong> (1, 0) et (0, 1) sont dans E₁, mais leur somme (1, 1) n'y est pas : pas stable par addition.</p><p><strong>E₂ :</strong> (0, 0) ∉ E₂ : pas de vecteur nul.</p><p><strong>E₃ :</strong> (1, 1) ∈ E₃, mais −(1, 1) = (−1, −1) ∉ E₃ : pas stable par multiplication scalaire.</p><p><strong>E₄ :</strong> (1, 1) ∈ E₄, mais 2(1, 1) = (2, 2) ∉ E₄ : pas stable par multiplication scalaire.</p>`
    },
    {
      id: "td2-04", td: "TD2", tdTitle: "Espace vectoriel euclidien Rⁿ", chapter: "euclidien", num: 4, pdfNum: 3,
      title: "Reconnaître un sous-espace vectoriel",
      difficulty: 2, importance: 5,
      statement: `<p>Parmi les ensembles suivants, reconnaître ceux qui sont des sous-espaces vectoriels :</p><p><strong>a.</strong> {(x, y, z) ∈ R³ | x + y = 0} &nbsp; <strong>b.</strong> {(x, y, z, t) ∈ R⁴ | x = t et y = z} &nbsp; <strong>c.</strong> {(x, y, z) ∈ R³ | z = 1} &nbsp; <strong>d.</strong> {(x, y) ∈ R² | x² + xy ≥ 0} &nbsp; <strong>e.</strong> {(x, y) ∈ R² | x² + y² ≥ 1}.</p>`,
      hint: `Tester d'abord si 0 appartient à l'ensemble. Si oui, vérifier la stabilité par combinaison linéaire.`,
      solution: `<p><strong>a.</strong> Oui : 0 ∈ F et si x + y = 0, x′ + y′ = 0, alors (x + λx′) + (y + λy′) = 0.</p><p><strong>b.</strong> Oui : les conditions x = t et y = z sont linéaires et stables par combinaison.</p><p><strong>c.</strong> Non : (0, 0, 0) ne vérifie pas z = 1.</p><p><strong>d.</strong> Non : u = (1, 1) et v = (−2, 1) sont dans F, mais u + v = (−1, 2) donne 1 − 2 = −1 < 0.</p><p><strong>e.</strong> Non : (0, 0) ne vérifie pas x² + y² ≥ 1.</p>`
    },
    {
      id: "td2-05", td: "TD2", tdTitle: "Espace vectoriel euclidien Rⁿ", chapter: "euclidien", num: 5, pdfNum: 4,
      title: "Somme et intersection de sous-espaces",
      difficulty: 3, importance: 4,
      statement: `<p>Trouver des sous-espaces vectoriels distincts F et G de R³ tels que :</p><p><strong>(a)</strong> F + G = R³ et F ∩ G ≠ {0} &nbsp; <strong>(b)</strong> F + G ≠ R³ et F ∩ G = {0} &nbsp; <strong>(c)</strong> F + G = R³ et F ∩ G = {0} &nbsp; <strong>(d)</strong> F + G ≠ R³ et F ∩ G ≠ {0}.</p>`,
      hint: `Penser aux plans de coordonnées et aux droites engendrées par les vecteurs de base.`,
      solution: `<p><strong>(a)</strong> F = {(x, y, 0)} (plan xOy), G = {(0, y, z)} (plan yOz). Alors F + G = R³ et F ∩ G = {(0, y, 0)} ≠ {0}.</p><p><strong>(b)</strong> F = Vect{(1, 0, 0)}, G = Vect{(0, 1, 0)}. F ∩ G = {0}, mais F + G est le plan z = 0, différent de R³.</p><p><strong>(c)</strong> F = {(x, y, 0)}, G = Vect{(0, 0, 1)}. F + G = R³ et F ∩ G = {0}.</p><p><strong>(d)</strong> F = G = Vect{(1, 0, 0)}. F + G = F ≠ R³ et F ∩ G = F ≠ {0}.</p>`
    },
    {
      id: "td2-06", td: "TD2", tdTitle: "Espace vectoriel euclidien Rⁿ", chapter: "euclidien", num: 6, pdfNum: 5,
      title: "Produit scalaire, norme, distance et angle",
      difficulty: 2, importance: 5,
      statement: `<p>Soient x = (1, 2, 5), y = (7, −2, 3) et z = (1, −4, −1) dans R³.</p><p><strong>1.</strong> Calculer ⟨x, x⟩, ⟨x, y⟩, ⟨y, z⟩ et ⟨x + y, y + 2z⟩.</p><p><strong>2.</strong> Calculer ‖x‖, ‖y‖, ‖x + y‖ et ‖x − y + z‖.</p><p><strong>3.</strong> Calculer d(x, x), d(x, y), d(y, z) et d(x − y, x + y).</p><p>Soit B = (e₁, e₂, e₃) la base canonique de R³. On pose u₁ = e₁ − e₂ + 2e₃ et u₂ = −e₁ − 2e₂ + e₃. Calculer ⟨u₁, u₂⟩, ‖u₁‖, ‖u₂‖, d(u₁, u₂) et l'angle θ.</p>`,
      hint: `Utiliser ⟨x, y⟩ = Σ xᵢyᵢ, ‖x‖ = √⟨x, x⟩, d(x, y) = ‖x − y‖ et cos θ = ⟨u₁, u₂⟩/(‖u₁‖‖u₂‖).`,
      solution: `<p><strong>1.</strong> ⟨x, x⟩ = 30 ; ⟨x, y⟩ = 18 ; ⟨y, z⟩ = 12 ; x + y = (8, 0, 8), y + 2z = (9, −10, 1), donc ⟨x + y, y + 2z⟩ = 80.</p><p><strong>2.</strong> ‖x‖ = √30 ; ‖y‖ = √62 ; ‖x + y‖ = √128 = 8√2 ; x − y + z = (−5, 0, 1), donc ‖x − y + z‖ = √26.</p><p><strong>3.</strong> d(x, x) = 0 ; d(x, y) = √56 = 2√14 ; d(y, z) = 2√14 ; d(x − y, x + y) = 2‖y‖ = 2√62.</p><p>Avec u₁ = (1, −1, 2) et u₂ = (−1, −2, 1) : ⟨u₁, u₂⟩ = 3, ‖u₁‖ = ‖u₂‖ = √6, d(u₁, u₂) = √6, cos θ = 3/6 = 1/2, donc <strong>θ = π/3</strong>.</p>`
    },
    {
      id: "td2-07", td: "TD2", tdTitle: "Espace vectoriel euclidien Rⁿ", chapter: "euclidien", num: 7, pdfNum: 6,
      title: "Calculs dans R⁴",
      difficulty: 2, importance: 4,
      statement: `<p>Soit B = (e₁, e₂, e₃, e₄) la base canonique de R⁴. On pose u₁ = e₁ − e₂ + 2e₃ − e₄ et u₂ = −e₁ − 2e₂ + e₃ + 3e₄. Calculer ⟨u₁, u₂⟩, ‖u₁‖, ‖u₂‖, ‖u₁ + u₂‖, d(u₁, u₂), cos θ et sin θ, où θ est l'angle entre u₁ et u₂.</p>`,
      hint: `Écrire u₁ = (1, −1, 2, −1) et u₂ = (−1, −2, 1, 3). Pour sin θ, utiliser sin²θ = 1 − cos²θ.`,
      solution: `<p>⟨u₁, u₂⟩ = −1 + 2 + 2 − 3 = <strong>0</strong>. ‖u₁‖ = √7, ‖u₂‖ = √15. u₁ + u₂ = (0, −3, 3, 2), donc ‖u₁ + u₂‖ = √22. d(u₁, u₂) = ‖u₁ − u₂‖ = √22. Comme le produit scalaire est nul, cos θ = 0 et <strong>sin θ = 1</strong>, donc <strong>θ = π/2</strong>.</p>`
    },
    {
      id: "td2-08", td: "TD2", tdTitle: "Espace vectoriel euclidien Rⁿ", chapter: "euclidien", num: 8, pdfNum: "non numéroté",
      title: "Combinaison linéaire et familles avec paramètre",
      difficulty: 3, importance: 4,
      statement: `<p><strong>i.</strong> Pour quelle valeur de x le vecteur w = (1, −2, x) de R³ est-il combinaison linéaire de u = (1, 1, 1) et v = (1, 2, 3) ? Donner cette combinaison.</p><p><strong>ii.</strong> Pour quelles valeurs de t la famille {(−1, t), (t², −t)} est-elle libre dans R² ? Génératrice ? Même question pour la famille {(1, t, t²), (t², 1, 1), (1, t, 1)} dans R³.</p>`,
      hint: `Écrire w = αu + βv et résoudre le système. Pour la liberté, calculer le déterminant.`,
      solution: `<p><strong>i.</strong> α + β = 1, α + 2β = −2, α + 3β = x. Les deux premières donnent β = −3, α = 4, donc x = 4 − 9 = <strong>−5</strong>. Combinaison : <strong>w = 4u − 3v</strong>.</p><p><strong>ii.</strong> det = (−1)(−t) − t·t² = t(1 − t)(1 + t). La famille est libre (et génératrice, car 2 vecteurs dans R²) si et seulement si <strong>t ≠ 0, t ≠ ±1</strong>.</p><p>Pour les trois vecteurs de R³, det = (t − 1)²(t + 1)(t² + t + 1). La famille est libre (et base) si et seulement si <strong>t ≠ 1 et t ≠ −1</strong>.</p>`
    },
    {
      id: "td2-09", td: "TD2", tdTitle: "Espace vectoriel euclidien Rⁿ", chapter: "euclidien", num: 9, pdfNum: 7,
      title: "Familles libres, génératrices et égalité de Vect",
      difficulty: 3, importance: 4,
      statement: `<p>Soient a = (2, 3, −1), b = (1, −1, −2), c = (3, 7, 0), d = (5, 0, −7) et e = (1, 1, 1) dans R³.</p><p><strong>i.</strong> Les systèmes {a, b, c}, {a, b, d} et {a, b, e} sont-ils libres ? Générateurs de R³ ?</p><p><strong>ii.</strong> Montrer que Vect{a, b} = Vect{c, d}.</p>`,
      hint: `Calculer le déterminant de chaque famille de trois vecteurs. Pour l'égalité de Vect, exprimer c et d en fonction de a et b, puis inversement.`,
      solution: `<p><strong>i.</strong> det(a, b, c) = 0 et c = a + b : famille liée, non génératrice. det(a, b, d) = 0 et d = 2a − b : liée. det(a, b, e) = −9 ≠ 0 : <strong>libre et base de R³</strong>.</p><p><strong>ii.</strong> c = a + b et d = 2a − b, donc c, d ∈ Vect{a, b}. Réciproquement, a = (c + d)/3 et b = (2c − d)/3, donc a, b ∈ Vect{c, d}. D'où <strong>Vect{a, b} = Vect{c, d}</strong>.</p>`
    },
    {
      id: "td2-10", td: "TD2", tdTitle: "Espace vectoriel euclidien Rⁿ", chapter: "euclidien", num: 10, pdfNum: 8,
      title: "Compléter une famille en une base",
      difficulty: 3, importance: 5,
      statement: `<p>Dans R³, on considère A = {u, v}, avec u = (1, 2, 3) et v = (2, 3, 4).</p><p><strong>1.</strong> Montrer que A est libre. Peut-elle être une base de R³ ?</p><p><strong>2.</strong> Compléter A en une base B de R³.</p><p><strong>3.</strong> Donner les coordonnées de x = (1, 1, 1) dans la base B.</p>`,
      hint: `Deux vecteurs libres dans R³ ne suffisent pas. Ajouter un vecteur w tel que det(u, v, w) ≠ 0.`,
      solution: `<p><strong>1.</strong> αu + βv = 0 donne α + 2β = 0, 2α + 3β = 0, 3α + 4β = 0, d'où α = β = 0 : A est libre. Mais 2 vecteurs ne peuvent pas engendrer R³, donc A n'est pas une base.</p><p><strong>2.</strong> Prenons w = (1, 0, 0). det(u, v, w) = −1 ≠ 0, donc <strong>B = {u, v, w}</strong> est une base.</p><p><strong>3.</strong> On cherche x = αu + βv + γw : α + 2β + γ = 1, 2α + 3β = 1, 3α + 4β = 1. On trouve α = −1, β = 1, γ = 0. Donc <strong>x = −u + v</strong>, de coordonnées <strong>(−1, 1, 0)</strong> dans B.</p>`
    },
    {
      id: "td2-11", td: "TD2", tdTitle: "Espace vectoriel euclidien Rⁿ", chapter: "euclidien", num: 11, pdfNum: 9,
      title: "Familles orthogonales et orthonormées",
      difficulty: 2, importance: 4,
      statement: `<p>Étudier l'orthogonalité et l'orthonormalité de la famille A dans les cas suivants. Si A est orthogonale sans être orthonormée, peut-on la rendre orthonormée ?</p><p><strong>1.</strong> A = {u, v}, u = (1, 2), v = (2, −1).</p><p><strong>2.</strong> A = {u, v, w}, u = (1, 1, −4), v = (2, 2, 1), w = (−1, 1, 0).</p><p><strong>3.</strong> A = {u, v}, u = (2, 3), v = (1, a).</p>`,
      hint: `Calculer tous les produits scalaires deux à deux, puis les normes.`,
      solution: `<p><strong>1.</strong> ⟨u, v⟩ = 2 − 2 = 0 : orthogonale. ‖u‖ = ‖v‖ = √5 ≠ 1 : pas orthonormée. On normalise : <strong>{u/√5, v/√5}</strong>.</p><p><strong>2.</strong> ⟨u, v⟩ = 2 + 2 − 4 = 0, ⟨u, w⟩ = −1 + 1 = 0, ⟨v, w⟩ = −2 + 2 = 0 : orthogonale. ‖u‖ = 3√2, ‖v‖ = 3, ‖w‖ = √2. On normalise : <strong>{u/(3√2), v/3, w/√2}</strong>.</p><p><strong>3.</strong> ⟨u, v⟩ = 2 + 3a. Orthogonale si <strong>a = −2/3</strong>.</p>`
    },
    {
      id: "td2-12", td: "TD2", tdTitle: "Espace vectoriel euclidien Rⁿ", chapter: "euclidien", num: 12, pdfNum: 10,
      title: "Orthogonalité de {u − v, u + v}",
      difficulty: 3, importance: 3,
      statement: `<p>Soient u et v deux vecteurs de Rⁿ. La famille {u − v, u + v} est-elle orthogonale ? Sinon, quelle condition doivent satisfaire u et v pour qu'elle le soit ?</p>`,
      hint: `Calculer ⟨u − v, u + v⟩ et utiliser la bilinéarité.`,
      solution: `<p>⟨u − v, u + v⟩ = ‖u‖² − ‖v‖². La famille est orthogonale si et seulement si <strong>‖u‖ = ‖v‖</strong>.</p>`
    },
    {
      id: "td2-13", td: "TD2", tdTitle: "Espace vectoriel euclidien Rⁿ", chapter: "euclidien", num: 13, pdfNum: 11,
      title: "Bases et familles à compléter",
      difficulty: 3, importance: 4,
      statement: `<p>Soit B = {e₁, e₂, e₃} une base de R³.</p><p><strong>1.</strong> On pose u = e₁ + 2e₃, v = e₃ − e₁ et w = e₁ + 2e₂. La famille {u, v, w} est-elle une base de R³ ?</p><p><strong>2.</strong> On pose u₁ = e₁ + 2e₂ + 2e₃ et u₂ = e₂ + e₃. La famille A = {u₁, u₂} est-elle une base de R³ ?</p><p><strong>3.</strong> Compléter A en une base de R³.</p>`,
      hint: `Exprimer les vecteurs dans la base B et calculer le déterminant.`,
      solution: `<p><strong>1.</strong> u = (1, 0, 2), v = (−1, 0, 1), w = (1, 2, 0). det = −6 ≠ 0 : <strong>oui, c'est une base</strong>.</p><p><strong>2.</strong> u₁ = (1, 2, 2), u₂ = (0, 1, 1). Deux vecteurs dans R³ : ce n'est pas une base.</p><p><strong>3.</strong> Prenons u₃ = e₂ = (0, 1, 0). det(u₁, u₂, u₃) = −1 ≠ 0, donc <strong>{u₁, u₂, e₂}</strong> est une base.</p>`
    },
    {
      id: "td2-14", td: "TD2", tdTitle: "Espace vectoriel euclidien Rⁿ", chapter: "euclidien", num: 14, pdfNum: 12,
      title: "Appartenance à un sous-espace engendré",
      difficulty: 3, importance: 4,
      statement: `<p>Dans R³, on considère u = (1, −1, 1) et v = (2, 1, a), où a ∈ ℝ. Pour quelles valeurs de a le vecteur X = (1, 1, 2) appartient-il à Vect{u, v} ?</p>`,
      hint: `Écrire X = αu + βv et résoudre les deux premières équations, puis reporter dans la troisième.`,
      solution: `<p>X = αu + βv donne α + 2β = 1, −α + β = 1, α + aβ = 2. Les deux premières donnent β = 2/3 et α = −1/3. La troisième impose −1/3 + 2a/3 = 2, donc 2a = 7 et <strong>a = 7/2</strong>.</p>`
    },
    {
      id: "td2-15", td: "TD2", tdTitle: "Espace vectoriel euclidien Rⁿ", chapter: "euclidien", num: 15, pdfNum: 13,
      title: "Égalité de deux sous-espaces engendrés",
      difficulty: 3, importance: 3,
      statement: `<p>Dans R³, on considère u = (1, 1, 1) et v = (1, 0, −1). Montrer que Vect{u, v} = {(2a, a + b, 2b) | a, b ∈ ℝ}.</p>`,
      hint: `Calculer αu + βv et poser a = (α + β)/2, b = (α − β)/2.`,
      solution: `<p>αu + βv = (α + β, α, α − β). Posons a = (α + β)/2 et b = (α − β)/2. Alors α = a + b et β = a − b, et le vecteur s'écrit <strong>(2a, a + b, 2b)</strong>. Réciproquement, tout (2a, a + b, 2b) s'écrit (a + b)u + (a − b)v. Donc les deux ensembles sont égaux.</p>`
    },
    {
      id: "td2-16", td: "TD2", tdTitle: "Espace vectoriel euclidien Rⁿ", chapter: "euclidien", num: 16, pdfNum: 14,
      title: "Trouver des générateurs",
      difficulty: 3, importance: 4,
      statement: `<p>Dans R³, on considère E = {(x + y, x − y, 2y) | x, y ∈ ℝ} et F = {(x, y, z) ∈ R³ | x − y + z = 0}. Donner des générateurs de E et de F.</p>`,
      hint: `Écrire chaque vecteur comme combinaison linéaire de deux vecteurs en isolant x et y. Pour F, exprimer z en fonction de x et y.`,
      solution: `<p>E : (x + y, x − y, 2y) = x(1, 1, 0) + y(1, −1, 2). Donc <strong>E = Vect{(1, 1, 0), (1, −1, 2)}</strong>.</p><p>F : z = y − x, donc (x, y, z) = (x, y, y − x) = x(1, 0, −1) + y(0, 1, 1). Donc <strong>F = Vect{(1, 0, −1), (0, 1, 1)}</strong>.</p>`
    },
    {
      id: "td2-17", td: "TD2", tdTitle: "Espace vectoriel euclidien Rⁿ", chapter: "euclidien", num: 17, pdfNum: 15,
      title: "Orthogonal d'un vecteur et d'une droite",
      difficulty: 4, importance: 3,
      statement: `<p><strong>i.</strong> Soit X = (a, b) ∈ R². Déterminer le sous-espace X⊥.</p><p><strong>ii.</strong> Soit D = {(x, y) ∈ R² | ax + by = 0}. Montrer que D⊥ = {(x, y) ∈ R² | ay − bx = 0}.</p>`,
      hint: `X⊥ est l'ensemble des vecteurs dont le produit scalaire avec X est nul. Une droite dans R² est engendrée par un vecteur normal.`,
      solution: `<p><strong>i.</strong> X⊥ = {(x, y) | ax + by = 0}. Si (a, b) ≠ (0, 0), c'est la droite engendrée par <strong>(−b, a)</strong>.</p><p><strong>ii.</strong> D = Vect{(−b, a)}. Donc D⊥ = {(x, y) | −bx + ay = 0} = <strong>{(x, y) | ay − bx = 0}</strong>.</p>`
    },
    {
      id: "td2-18", td: "TD2", tdTitle: "Espace vectoriel euclidien Rⁿ", chapter: "euclidien", num: 18, pdfNum: 16,
      title: "Familles libres et génératrices",
      difficulty: 3, importance: 4,
      statement: `<p>Les familles suivantes sont-elles libres ? Génératrices de Rⁿ ?</p><p><strong>1.</strong> A = {(1, 3), (2, 5)}, n = 2.</p><p><strong>2.</strong> B = {(0, 1, 2), (1, 4, 4), (3, 0, 0)}, n = 3.</p><p><strong>3.</strong> C = {(0, 1, 1, 0), (2, 1, 2, 1), (1, 2, 1, 1)}, n = 4.</p>`,
      hint: `En dimension n, n vecteurs forment une base si le déterminant est non nul. Avec moins de n vecteurs, la famille ne peut pas être génératrice.`,
      solution: `<p><strong>1.</strong> det = 5 − 6 = −1 ≠ 0 : <strong>libre et génératrice</strong> de R².</p><p><strong>2.</strong> det = −12 ≠ 0 : <strong>libre et base</strong> de R³.</p><p><strong>3.</strong> Trois vecteurs dans R⁴ : la famille ne peut pas être génératrice. Pour la liberté, αu + βv + γw = 0 donne 2β + γ = 0, α + β + 2γ = 0, α + 2β + γ = 0, β + γ = 0. On en déduit α = β = γ = 0 : <strong>libre</strong>, mais pas génératrice.</p>`
    },
    {
      id: "td2-19", td: "TD2", tdTitle: "Espace vectoriel euclidien Rⁿ", chapter: "euclidien", num: 19, pdfNum: 17,
      title: "Décrire des ensembles par des générateurs",
      difficulty: 3, importance: 4,
      statement: `<p>Donner, par les générateurs, les ensembles suivants :</p><p><strong>1.</strong> E = {vecteurs de R² dont la somme des composantes est nulle}.</p><p><strong>2.</strong> F = {vecteurs de R² orthogonaux à u = (1, 3) et v = (2, −2)}.</p><p><strong>3.</strong> G = {vecteurs de R³ dont la somme des composantes vaut 1}.</p><p><strong>4.</strong> H = {(a, b, c, d) ∈ R⁴ | a + b + c = d}.</p>`,
      hint: `Pour chaque ensemble, exprimer une composante en fonction des autres, puis factoriser par les variables libres.`,
      solution: `<p><strong>1.</strong> y = −x, donc E = {(x, −x)} = <strong>Vect{(1, −1)}</strong>.</p><p><strong>2.</strong> x + 3y = 0 et 2x − 2y = 0 donnent x = y = 0, donc <strong>F = {0}</strong>.</p><p><strong>3.</strong> G ne contient pas 0 : ce n'est pas un s.e.v., mais un plan affine. On peut l'écrire (1, 0, 0) + Vect{(−1, 1, 0), (−1, 0, 1)}.</p><p><strong>4.</strong> d = a + b + c, donc H = <strong>Vect{(1, 0, 0, 1), (0, 1, 0, 1), (0, 0, 1, 1)}</strong>.</p>`
    },
    {
      id: "td2-20", td: "TD2", tdTitle: "Espace vectoriel euclidien Rⁿ", chapter: "euclidien", num: 20, pdfNum: 18,
      title: "Familles construites sur une famille libre",
      difficulty: 4, importance: 3,
      statement: `<p>Soit {a₁, a₂, a₃, a₄, a₅} une famille libre de Rⁿ. Les familles suivantes sont-elles libres ?</p><p><strong>1.</strong> E = {a₁ + a₂, 2a₁ + a₃, a₄ + 3a₅, a₃ + 2a₄ − a₅}. Dans quel cas E est-elle une base de Rⁿ ?</p><p><strong>2.</strong> F = {a₁, a₃, a₅}.</p><p><strong>3.</strong> G = {a₁ + 2a₂ − 5a₅, 2a₄ − 2a₃, −2a₁ − 4a₂ + 10a₅}.</p>`,
      hint: `Écrire une combinaison linéaire nulle et utiliser l'unicité des coordonnées dans la famille libre de départ.`,
      solution: `<p><strong>1.</strong> α(a₁ + a₂) + β(2a₁ + a₃) + γ(a₄ + 3a₅) + δ(a₃ + 2a₄ − a₅) = 0 donne (α + 2β)a₁ + αa₂ + (β + δ)a₃ + (γ + 2δ)a₄ + (3γ − δ)a₅ = 0. La famille initiale étant libre, α = β = γ = δ = 0 : <strong>E est libre</strong>. Elle est une base si n = 4.</p><p><strong>2.</strong> F est une sous-famille d'une famille libre : <strong>libre</strong>.</p><p><strong>3.</strong> Le troisième vecteur vaut −2 fois le premier : <strong>G est liée</strong>.</p>`
    },
    {
      id: "td2-21", td: "TD2", tdTitle: "Espace vectoriel euclidien Rⁿ", chapter: "euclidien", num: 21, pdfNum: 19,
      title: "Orthogonalité et partie génératrice",
      difficulty: 4, importance: 2,
      statement: `<p>Soit F un sous-espace vectoriel euclidien de Rⁿ. Montrer qu'un vecteur u de Rⁿ est orthogonal à F si et seulement s'il est orthogonal à une partie génératrice de F.</p>`,
      hint: `Utiliser la linéarité du produit scalaire : si u est orthogonal aux générateurs, il est orthogonal à toute combinaison linéaire.`,
      solution: `<p>Soit {f₁, …, fₚ} une partie génératrice de F. Si u ⊥ F, alors u ⊥ fᵢ pour tout i.</p><p>Réciproquement, si u ⊥ fᵢ pour tout i, alors pour tout v = Σ λᵢfᵢ ∈ F, ⟨u, v⟩ = Σ λᵢ⟨u, fᵢ⟩ = 0. Donc u ⊥ F.</p>`
    },
    {
      id: "td2-22", td: "TD2", tdTitle: "Espace vectoriel euclidien Rⁿ", chapter: "euclidien", num: 22, pdfNum: 20,
      title: "Orthonormalisation de Gram-Schmidt",
      difficulty: 4, importance: 5,
      statement: `<p>Appliquer la méthode d'orthonormalisation de Gram-Schmidt aux bases définies par les vecteurs suivants :</p><p><strong>1.</strong> u = (2, 1), v = (3, 2).</p><p><strong>2.</strong> u = (2, 1, 1), v = (2, 1, 3), w = (−1, 1, 3).</p><p><strong>3.</strong> u = (1, 0, 1), v = (1, 1, 1), w = (−1, 1, 0).</p>`,
      hint: `e₁ = u/‖u‖. Puis v′ = v − ⟨v, e₁⟩e₁ et e₂ = v′/‖v′‖. Pour e₃, retirer les projections sur e₁ et e₂.`,
      solution: `<p><strong>1.</strong> e₁ = (2, 1)/√5. ⟨v, e₁⟩ = 8/√5, v′ = (−1/5, 2/5), ‖v′‖ = 1/√5, donc <strong>e₂ = (−1, 2)/√5</strong>.</p><p><strong>2.</strong> e₁ = (2, 1, 1)/√6. v′ = (2, 1, 3) − (8/6)(2, 1, 1) = (−2/3, −1/3, 5/3), donc <strong>e₂ = (−2, −1, 5)/√30</strong>. Pour w : w′ = (−3/5, 6/5, 0), donc <strong>e₃ = (−1, 2, 0)/√5</strong>.</p><p><strong>3.</strong> e₁ = (1, 0, 1)/√2. v′ = (1, 1, 1) − (1, 0, 1) = (0, 1, 0), donc <strong>e₂ = (0, 1, 0)</strong>. w′ = (−1/2, 0, 1/2), donc <strong>e₃ = (−1, 0, 1)/√2</strong>.</p>`
    }
  );
})();
