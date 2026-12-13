/* Algèbre 1 — Chapitre 2 : espace vectoriel euclidien Rⁿ. */
(function () {
  var A = window.ALGEBRA;
  A.topics.push(
    {
      id: "e01",
      chapter: "euclidien",
      num: 1,
      title: "Vecteurs de Rⁿ et opérations",
      difficulty: 1,
      importance: 4,
      summary: "Un vecteur de Rⁿ est un n-uplet de réels. On l'additionne composante par composante et on le multiplie par un scalaire.",
      blocks: [
        { t: "p", html: "Rⁿ est l'ensemble des <strong>n-uplets</strong> de réels :" },
        { t: "formula", html: "Rⁿ = { (x₁, x₂, …, xₙ) | xᵢ ∈ ℝ }" },
        { t: "p", html: "Exemples : (3, −8) ∈ R², (−1, 3, 8) ∈ R³, (√2, −1, 3, 8) ∈ R⁴." },
        { t: "h", html: "Égalité et vecteur nul" },
        { t: "formula", html: "(x₁, …, xₙ) = (y₁, …, yₙ) ⇔ xᵢ = yᵢ pour tout i" },
        { t: "p", html: "Le vecteur nul de Rⁿ est <strong>0 = (0, 0, …, 0)</strong>." },
        { t: "h", html: "Addition et multiplication par un scalaire" },
        { t: "formula", html: "(x₁, …, xₙ) + (y₁, …, yₙ) = (x₁ + y₁, …, xₙ + yₙ)" },
        { t: "formula", html: "α(x₁, …, xₙ) = (αx₁, …, αxₙ)" },
        { t: "example", title: "Exemple du cours", statement: "Dans R³, x = (1, 2, −1), y = (2, 0, −3). Calculer x + y et 2x.", solution: "x + y = (3, 2, −4) et 2x = (2, 4, −2)." },
        { t: "example", title: "Exemple supplémentaire", statement: "Dans R⁴, x = (1, 0, −2, 3), y = (2, 1, 0, −1). Calculer 3x − y.", solution: "3x = (3, 0, −6, 9), donc 3x − y = <strong>(1, −1, −6, 10)</strong>." },
        { t: "warn", html: "L'ordre des composantes compte : (1, 2) ≠ (2, 1). Un vecteur de Rⁿ a exactement n composantes." }
      ],
      exam: "Les calculs de vecteurs sont la base de tous les exercices de Rⁿ. Aucune difficulté, mais les erreurs de signe coûtent cher."
    },
    {
      id: "e02",
      chapter: "euclidien",
      num: 2,
      title: "Espace vectoriel Rⁿ et colinéarité",
      difficulty: 2,
      importance: 4,
      summary: "Rⁿ muni de l'addition et de la multiplication par un scalaire est un espace vectoriel. Deux vecteurs sont colinéaires si l'un est multiple de l'autre.",
      blocks: [
        { t: "p", html: "L'ensemble Rⁿ, muni de l'addition et de la multiplication par un réel, vérifie les propriétés habituelles d'un espace vectoriel." },
        { t: "h", html: "Les 8 propriétés" },
        { t: "list", items: [
          "x + y = y + x (commutativité)",
          "x + (y + z) = (x + y) + z (associativité)",
          "x + 0 = 0 + x = x (élément neutre)",
          "x + (−x) = 0 (opposé)",
          "α(x + y) = αx + αy",
          "(α + β)x = αx + βx",
          "α(βx) = (αβ)x",
          "1 · x = x"
        ]},
        { t: "p", html: "On note <strong>(Rⁿ, +, ·)</strong> cet espace vectoriel. Ses éléments sont des <strong>vecteurs</strong>, les réels sont des <strong>scalaires</strong>." },
        { t: "h", html: "Colinéarité" },
        { t: "p", html: "Deux vecteurs x et y sont <strong>colinéaires</strong> (ou liés) s'il existe α ∈ ℝ tel que <strong>y = αx</strong> (ou x = αy)." },
        { t: "example", title: "Exemple du cours", statement: "y = (4, −8, 12) et x = (2, −4, 6).", solution: "y = 2x, donc les deux vecteurs sont colinéaires." },
        { t: "example", title: "Exemple supplémentaire", statement: "Les vecteurs u = (1, 2) et v = (2, 4) sont-ils colinéaires ? Et u = (1, 2), w = (2, 3) ?", solution: "v = 2u, donc u et v sont colinéaires. Pour w, on cherche α tel que (2, 3) = α(1, 2) : α = 2 puis 3 = 4, impossible. Donc u et w ne sont pas colinéaires." },
        { t: "warn", html: "La notion générale d'espace vectoriel (avec d'autres objets que des n-uplets) sera étudiée en Algèbre 2. Ici, on travaille uniquement dans Rⁿ." }
      ],
      exam: "La colinéarité sert à tester la liberté d'une famille de deux vecteurs : deux vecteurs sont liés si et seulement s'ils sont colinéaires."
    },
    {
      id: "e03",
      chapter: "euclidien",
      num: 3,
      title: "Sous-espaces vectoriels",
      difficulty: 2,
      importance: 5,
      summary: "Un sous-espace vectoriel est une partie non vide de Rⁿ stable par addition et multiplication scalaire. En pratique : il contient 0 et il est stable par combinaison linéaire.",
      blocks: [
        { t: "p", html: "Une partie F de Rⁿ est un <strong>sous-espace vectoriel</strong> (s.e.v.) si elle est non vide et stable par les deux opérations :" },
        { t: "list", items: [
          "F ≠ ∅",
          "pour tous x, y ∈ F : x + y ∈ F",
          "pour tout x ∈ F et tout α ∈ ℝ : αx ∈ F"
        ]},
        { t: "h", html: "Critère pratique" },
        { t: "p", html: "F est un s.e.v. de Rⁿ si et seulement si :" },
        { t: "formula", html: "0 ∈ F &nbsp;&nbsp; et &nbsp;&nbsp; ∀x, y ∈ F, ∀α, β ∈ ℝ, αx + βy ∈ F" },
        { t: "p", html: "C'est la version à utiliser dans les exercices : on teste d'abord <strong>0 ∈ F</strong>, puis on prend deux vecteurs quelconques et deux scalaires." },
        { t: "h", html: "Exemples du cours" },
        { t: "list", items: [
          "F₁ = {(a, 0) | a ∈ ℝ} est un s.e.v. de R².",
          "F₂ = {(0, b) | b ∈ ℝ} est un s.e.v. de R².",
          "F₃ = {(a, 0, 0) | a ∈ ℝ} est un s.e.v. de R³.",
          "F₄ = {(a, b, 0) | a, b ∈ ℝ} est un s.e.v. de R³.",
          "F₅ = {(a, b, 1) | a, b ∈ ℝ} n'est pas un s.e.v. car (0, 0, 0) ∉ F₅."
        ]},
        { t: "example", title: "Exemple du TD 2 (exercice 4)", statement: "F = {(x, y, z) ∈ R³ | x + y = 0}. Est-ce un s.e.v. ?", solution: "0 = (0, 0, 0) vérifie 0 + 0 = 0, donc 0 ∈ F. Soient (x, y, z), (x′, y′, z′) ∈ F et λ ∈ ℝ. Alors (x + λx′) + (y + λy′) = (x + y) + λ(x′ + y′) = 0. Donc F est un s.e.v." },
        { t: "example", title: "Exemple du TD 2 (exercice 4)", statement: "F = {(x, y) ∈ R² | x² + y² ≥ 1}. Est-ce un s.e.v. ?", solution: "Non : (0, 0) ne vérifie pas 0² + 0² ≥ 1. Il suffit d'un contre-exemple pour conclure." },
        { t: "example", title: "Exemple supplémentaire", statement: "F = {(x, y) ∈ R² | x + y = 1}. Est-ce un s.e.v. ?", solution: "Non, car (0, 0) ne vérifie pas x + y = 1. C'est une droite affine, pas vectorielle." },
        { t: "warn", html: "Toujours tester 0 en premier. Si 0 ∉ F, c'est fini : F n'est pas un s.e.v. Si 0 ∈ F, il faut encore vérifier la stabilité par combinaison linéaire." }
      ],
      exam: "Le TD 2 exercices 3 et 4 sont le modèle. Savoir rédiger : « 0 ∈ F », puis « soient x, y ∈ F et α, β ∈ ℝ », puis le calcul."
    },
    {
      id: "e04",
      chapter: "euclidien",
      num: 4,
      title: "Somme, intersection et somme directe",
      difficulty: 3,
      importance: 4,
      summary: "F + G est l'ensemble des sommes x + y. F ∩ G est un s.e.v. La somme est directe quand F ∩ G = {0}.",
      blocks: [
        { t: "h", html: "Somme et intersection" },
        { t: "formula", html: "F + G = { x + y | x ∈ F, y ∈ G }" },
        { t: "p", html: "Si F et G sont des s.e.v. de Rⁿ, alors <strong>F ∩ G</strong> et <strong>F + G</strong> sont des s.e.v. En revanche, <strong>F ∪ G</strong> n'est pas un s.e.v. en général." },
        { t: "example", title: "Exemple du cours", statement: "Dans R², F = {(a, 0)} et G = {(0, b)}. Montrer que F ∪ G n'est pas un s.e.v.", solution: "(3, 0) ∈ F et (0, −5) ∈ G, mais (3, 0) + (0, −5) = (3, −5) ∉ F ∪ G. Donc F ∪ G n'est pas stable par addition." },
        { t: "h", html: "Somme directe" },
        { t: "p", html: "La somme F + G est <strong>directe</strong>, notée F ⊕ G, si tout élément de F + G s'écrit de manière unique comme somme d'un élément de F et d'un élément de G." },
        { t: "formula", html: "F ⊕ G ⇔ F ∩ G = {0}" },
        { t: "p", html: "Deux s.e.v. sont <strong>supplémentaires</strong> dans Rⁿ si Rⁿ = F ⊕ G, c'est-à-dire F ∩ G = {0} et F + G = Rⁿ." },
        { t: "example", title: "Exemple du cours", statement: "F = {(a, 0) | a ∈ ℝ} et G = {(0, b) | b ∈ ℝ} dans R².", solution: "F ∩ G = {(0, 0)} et F + G = R², donc F et G sont supplémentaires : R² = F ⊕ G." },
        { t: "example", title: "Exemple du TD 2 (exercice 5)", statement: "Dans R³, F = {(x, y, 0)} et G = {(0, y, z)}. Calculer F + G et F ∩ G.", solution: "F + G = R³ car tout (x, y, z) = (x, y, 0) + (0, 0, z). Mais F ∩ G = {(0, y, 0)} ≠ {0} : la somme n'est pas directe." },
        { t: "warn", html: "F + G = Rⁿ ne suffit pas pour avoir une somme directe. Il faut aussi F ∩ G = {0}." }
      ],
      exam: "Savoir exhiber les quatre cas du TD 2 exercice 5 (somme directe ou non, égale à R³ ou non) est un bon test de compréhension."
    },
    {
      id: "e05",
      chapter: "euclidien",
      num: 5,
      title: "Produit scalaire, norme et distance",
      difficulty: 2,
      importance: 5,
      summary: "Le produit scalaire mesure l'angle et la projection. Il définit la norme (longueur) et la distance.",
      blocks: [
        { t: "h", html: "Produit scalaire" },
        { t: "formula", html: "⟨x, y⟩ = x₁y₁ + x₂y₂ + … + xₙyₙ = Σ xᵢyᵢ" },
        { t: "p", html: "Le produit scalaire est <strong>bilinéaire</strong>, <strong>symétrique</strong>, <strong>positif</strong> (⟨x, x⟩ ≥ 0) et <strong>défini</strong> (⟨x, x⟩ = 0 ⇔ x = 0)." },
        { t: "h", html: "Norme" },
        { t: "formula", html: "‖x‖ = √⟨x, x⟩ = √(x₁² + x₂² + … + xₙ²)" },
        { t: "p", html: "Un vecteur de norme 1 est <strong>unitaire</strong>. Pour x ≠ 0, les vecteurs unitaires colinéaires à x sont x/‖x‖ et −x/‖x‖." },
        { t: "h", html: "Distance" },
        { t: "formula", html: "d(x, y) = ‖x − y‖ = √Σ (xᵢ − yᵢ)²" },
        { t: "example", title: "Exemple du cours", statement: "x = (2, 4), y = (−2, 8) dans R². Calculer ⟨x, y⟩.", solution: "⟨x, y⟩ = 2(−2) + 4(8) = −4 + 32 = <strong>28</strong>." },
        { t: "example", title: "Exemple du cours", statement: "x = (7, 5) et y = (3, −4). Calculer d(x, y).", solution: "d(x, y) = √((7 − 3)² + (5 + 4)²) = √(16 + 81) = <strong>√97</strong>." },
        { t: "example", title: "Exemple supplémentaire", statement: "x = (1, 2, 2). Calculer ‖x‖ et le vecteur unitaire associé.", solution: "‖x‖ = √(1 + 4 + 4) = 3. Le vecteur unitaire est <strong>(1/3, 2/3, 2/3)</strong>." },
        { t: "warn", html: "⟨x, y⟩ peut être négatif : ce n'est pas une norme. Seul ⟨x, x⟩ est toujours positif." }
      ],
      exam: "Les calculs de produit scalaire, norme et distance ouvrent presque tous les exercices de Rⁿ. Ils doivent être automatiques."
    },
    {
      id: "e06",
      chapter: "euclidien",
      num: 6,
      title: "Cauchy-Schwarz, inégalité triangulaire et angle",
      difficulty: 3,
      importance: 4,
      summary: "|⟨x, y⟩| ≤ ‖x‖‖y‖ permet de définir le cosinus de l'angle entre deux vecteurs.",
      blocks: [
        { t: "h", html: "Inégalité de Cauchy-Schwarz" },
        { t: "formula", html: "|⟨x, y⟩| ≤ ‖x‖ ‖y‖" },
        { t: "p", html: "Il y a égalité si et seulement si x et y sont colinéaires." },
        { t: "h", html: "Angle" },
        { t: "p", html: "Comme |⟨x, y⟩|/(‖x‖‖y‖) ≤ 1, il existe un unique α ∈ [0, π] tel que :" },
        { t: "formula", html: "cos α = ⟨x, y⟩ / (‖x‖ ‖y‖)" },
        { t: "p", html: "α est l'<strong>angle non orienté</strong> entre x et y." },
        { t: "h", html: "Inégalité triangulaire (Minkowski)" },
        { t: "formula", html: "‖x + y‖ ≤ ‖x‖ + ‖y‖" },
        { t: "h", html: "Identités de polarisation" },
        { t: "formula", html: "‖x + y‖² = ‖x‖² + 2⟨x, y⟩ + ‖y‖²" },
        { t: "formula", html: "‖x − y‖² = ‖x‖² − 2⟨x, y⟩ + ‖y‖²" },
        { t: "example", title: "Exemple du TD 2 (exercice 6)", statement: "u₁ = (1, −1, 2), u₂ = (−1, −2, 1). Calculer l'angle θ.", solution: "⟨u₁, u₂⟩ = −1 + 2 + 2 = 3. ‖u₁‖ = ‖u₂‖ = √6. Donc cos θ = 3/6 = 1/2, soit <strong>θ = π/3</strong>." },
        { t: "example", title: "Exemple supplémentaire", statement: "x = (1, 2), y = (2, 1). Calculer cos θ.", solution: "⟨x, y⟩ = 4, ‖x‖ = ‖y‖ = √5, donc cos θ = <strong>4/5</strong>." },
        { t: "warn", html: "L'angle est défini dans [0, π]. Un cosinus négatif signifie un angle obtus, pas une erreur." }
      ],
      exam: "Le calcul d'angle est un grand classique. La formule cos θ = ⟨x, y⟩/(‖x‖‖y‖) doit être connue par cœur."
    },
    {
      id: "e07",
      chapter: "euclidien",
      num: 7,
      title: "Familles libres, génératrices et bases",
      difficulty: 3,
      importance: 5,
      summary: "Une base est une famille à la fois libre et génératrice. Dans Rⁿ, n vecteurs forment une base si leur déterminant est non nul.",
      blocks: [
        { t: "h", html: "Famille libre" },
        { t: "p", html: "Une famille {X₁, …, Xₚ} est <strong>libre</strong> si la seule combinaison linéaire nulle est celle dont tous les coefficients sont nuls :" },
        { t: "formula", html: "α₁X₁ + … + αₚXₚ = 0 ⇒ α₁ = … = αₚ = 0" },
        { t: "p", html: "Sinon, elle est <strong>liée</strong>." },
        { t: "h", html: "Famille génératrice" },
        { t: "p", html: "Une famille est <strong>génératrice</strong> de Rⁿ si tout vecteur de Rⁿ s'écrit comme combinaison linéaire de ses éléments." },
        { t: "h", html: "Base et dimension" },
        { t: "p", html: "Une <strong>base</strong> de Rⁿ est une famille à la fois libre et génératrice. Toutes les bases ont le même nombre d'éléments : c'est la <strong>dimension</strong>, et dim(Rⁿ) = n." },
        { t: "p", html: "La <strong>base canonique</strong> de Rⁿ est {e₁, …, eₙ}, où eᵢ a un 1 en position i et des 0 ailleurs." },
        { t: "h", html: "Méthode dans Rⁿ" },
        { t: "steps", items: [
          "Pour n vecteurs de Rⁿ : calculer le déterminant. S'il est non nul, c'est une base.",
          "Pour p < n vecteurs : tester la liberté en résolvant α₁X₁ + … + αₚXₚ = 0.",
          "Pour p > n vecteurs : la famille est forcément liée.",
          "Pour montrer qu'une famille est génératrice, exprimer un vecteur quelconque (a, b, …) comme combinaison linéaire."
        ]},
        { t: "example", title: "Exemple du cours", statement: "A = {(1, 2), (−3, 1)} est-elle une base de R² ?", solution: "Le déterminant vaut 1·1 − 2·(−3) = 7 ≠ 0. Donc A est libre et, avec 2 vecteurs dans R², c'est une base." },
        { t: "example", title: "Exemple du cours", statement: "B = {(1, 2, 3), (−2, 1, 3), (6, 2, 2)} est-elle libre dans R³ ?", solution: "det = 1(1·2 − 3·2) − (−2)(2·2 − 3·6) + 6(2·3 − 1·6) = −4 + 2(−14) + 0 = −32 ≠ 0. Donc B est libre, et c'est une base de R³." },
        { t: "example", title: "Exemple supplémentaire", statement: "Les vecteurs (1, 0), (0, 1) forment-ils une base de R² ?", solution: "Oui : c'est la base canonique. det = 1 ≠ 0, et tout (a, b) = a(1, 0) + b(0, 1)." },
        { t: "warn", html: "Une famille libre de Rⁿ a au plus n vecteurs. Une famille génératrice en a au moins n. Si elle a exactement n vecteurs et qu'elle est libre (ou génératrice), c'est une base." }
      ],
      exam: "Le déterminant est l'outil roi dans R² et R³. Pour R⁴, on résout le système ou on échelonne."
    },
    {
      id: "e08",
      chapter: "euclidien",
      num: 8,
      title: "Sous-espace engendré et générateurs",
      difficulty: 3,
      importance: 5,
      summary: "Vect{X₁, …, Xₚ} est l'ensemble de toutes les combinaisons linéaires. C'est le plus petit s.e.v. contenant la famille.",
      blocks: [
        { t: "h", html: "Combinaison linéaire" },
        { t: "p", html: "Une <strong>combinaison linéaire</strong> des vecteurs X₁, …, Xₚ est un vecteur de la forme :" },
        { t: "formula", html: "u = α₁X₁ + α₂X₂ + … + αₚXₚ" },
        { t: "h", html: "Sous-espace engendré" },
        { t: "p", html: "L'ensemble de toutes les combinaisons linéaires de X₁, …, Xₚ est un s.e.v. noté <strong>Vect{X₁, …, Xₚ}</strong>. On dit que {X₁, …, Xₚ} est une <strong>famille génératrice</strong> de ce sous-espace." },
        { t: "example", title: "Exemple du cours", statement: "Dans R², X₁ = (2, 1), X₂ = (−3, 5). Calculer 5X₁ + 7X₂.", solution: "5(2, 1) + 7(−3, 5) = (10, 5) + (−21, 35) = <strong>(−11, 40)</strong>." },
        { t: "example", title: "Exemple du cours", statement: "La famille {(1, 0), (0, 1)} engendre-t-elle R² ?", solution: "Oui : pour tout (a, b) ∈ R², (a, b) = a(1, 0) + b(0, 1)." },
        { t: "example", title: "Exemple du TD 2 (exercice 16)", statement: "E = {(x + y, x − y, 2y) | x, y ∈ ℝ}. Trouver des générateurs de E.", solution: "(x + y, x − y, 2y) = x(1, 1, 0) + y(1, −1, 2). Donc E = Vect{(1, 1, 0), (1, −1, 2)}." },
        { t: "warn", html: "Vect{X₁, …, Xₚ} ne change pas si on remplace un vecteur par ce vecteur plus une combinaison linéaire des autres. C'est la base de la méthode du pivot." }
      ],
      exam: "Savoir passer d'une description par équations à une description par générateurs, et inversement, est central dans les exercices de s.e.v."
    },
    {
      id: "e09",
      chapter: "euclidien",
      num: 9,
      title: "Orthogonalité et familles orthonormées",
      difficulty: 3,
      importance: 4,
      summary: "Deux vecteurs sont orthogonaux si leur produit scalaire est nul. Une famille orthonormée est libre et simplifie les coordonnées.",
      blocks: [
        { t: "h", html: "Orthogonalité" },
        { t: "p", html: "Deux vecteurs x et y sont <strong>orthogonaux</strong> si ⟨x, y⟩ = 0. On note x ⊥ y." },
        { t: "p", html: "Pour une partie A de Rⁿ, <strong>A⊥</strong> est l'ensemble des vecteurs orthogonaux à tous les éléments de A. C'est toujours un s.e.v." },
        { t: "h", html: "Supplémentaire orthogonal" },
        { t: "p", html: "Si F est un s.e.v. de Rⁿ, alors Rⁿ = F ⊕ F⊥ et dim(F) + dim(F⊥) = n." },
        { t: "h", html: "Familles orthogonales et orthonormées" },
        { t: "p", html: "Une famille est <strong>orthogonale</strong> si ses vecteurs sont orthogonaux deux à deux. Elle est <strong>orthonormée</strong> si, en plus, chaque vecteur est de norme 1." },
        { t: "p", html: "Toute famille orthogonale de vecteurs non nuls est <strong>libre</strong>." },
        { t: "h", html: "Pythagore et coordonnées" },
        { t: "formula", html: "x ⊥ y ⇔ ‖x + y‖² = ‖x‖² + ‖y‖²" },
        { t: "p", html: "Dans une base orthonormée {e₁, …, eₙ}, les coordonnées se lisent avec le produit scalaire :" },
        { t: "formula", html: "x = Σ ⟨x, eᵢ⟩ eᵢ" },
        { t: "example", title: "Exemple du cours", statement: "Dans R³, x = (2, −1, −1) et y = (1, 1, 1). Sont-ils orthogonaux ?", solution: "⟨x, y⟩ = 2 − 1 − 1 = 0. Oui, x ⊥ y." },
        { t: "example", title: "Exemple du cours", statement: "u = (cos θ, sin θ) et v = (sin θ, −cos θ).", solution: "⟨u, v⟩ = cos θ sin θ − sin θ cos θ = 0, et ‖u‖ = ‖v‖ = 1. La famille {u, v} est orthonormée dans R²." },
        { t: "example", title: "Exemple supplémentaire", statement: "A = {(1, 2), (2, −1)}. Est-elle orthogonale ? Orthonormée ?", solution: "⟨(1, 2), (2, −1)⟩ = 2 − 2 = 0 : elle est orthogonale. Mais ‖(1, 2)‖ = √5 ≠ 1, donc elle n'est pas orthonormée. On la normalise en divisant chaque vecteur par √5." },
        { t: "warn", html: "Une famille orthogonale peut contenir le vecteur nul ; dans ce cas elle n'est pas libre. La définition d'une famille orthonormée exige des vecteurs non nuls." }
      ],
      exam: "L'orthogonalité intervient dans Gram-Schmidt, les projections et les bases orthonormées. Savoir vérifier ⟨x, y⟩ = 0 est le minimum."
    },
    {
      id: "e10",
      chapter: "euclidien",
      num: 10,
      title: "Procédé de Gram-Schmidt",
      difficulty: 4,
      importance: 5,
      summary: "À partir d'une base quelconque, on construit une base orthonormée en retirant les projections successives.",
      blocks: [
        { t: "p", html: "Le procédé de Gram-Schmidt transforme une base {x₁, …, xₙ} en une base orthonormée {e₁, …, eₙ}." },
        { t: "h", html: "Formules" },
        { t: "formula", html: "e₁ = x₁ / ‖x₁‖" },
        { t: "formula", html: "e₂ = (x₂ − ⟨x₂, e₁⟩e₁) / ‖x₂ − ⟨x₂, e₁⟩e₁‖" },
        { t: "formula", html: "e₃ = (x₃ − ⟨x₃, e₁⟩e₁ − ⟨x₃, e₂⟩e₂) / ‖x₃ − ⟨x₃, e₁⟩e₁ − ⟨x₃, e₂⟩e₂‖" },
        { t: "p", html: "Et ainsi de suite : à l'étape k, on retire à xₖ ses projections sur tous les eⱼ déjà construits, puis on normalise." },
        { t: "h", html: "Méthode pas à pas" },
        { t: "steps", items: [
          "Calculer ‖x₁‖ et poser e₁ = x₁/‖x₁‖.",
          "Calculer ⟨x₂, e₁⟩, puis v₂ = x₂ − ⟨x₂, e₁⟩e₁.",
          "Normaliser v₂ pour obtenir e₂.",
          "Pour e₃, retirer les projections sur e₁ et e₂, puis normaliser.",
          "Vérifier à la fin que les eᵢ sont de norme 1 et orthogonaux deux à deux."
        ]},
        { t: "example", title: "Exemple du cours", statement: "Orthonormaliser x₁ = (3, 1), x₂ = (1, 2).", solution: "‖x₁‖ = √10, donc e₁ = (3/√10, 1/√10). ⟨x₂, e₁⟩ = 5/√10 = √10/2. v₂ = x₂ − (√10/2)e₁ = (−1/2, 3/2). ‖v₂‖ = √(1/4 + 9/4) = √10/2. Donc e₂ = (−1/√10, 3/√10)." },
        { t: "example", title: "Exemple du cours", statement: "Orthonormaliser x₁ = (1, 1, 1), x₂ = (1, 2, 3), x₃ = (1, −1, 3).", solution: "e₁ = (1/√3)(1, 1, 1). v₂ = x₂ − 2e₁ = (1, 2, 3) − (2/3)(1, 1, 1) = (1/3, 4/3, 7/3), puis e₂ = (1/√66)(1, 4, 7). Pour x₃, on retire ses projections sur e₁ et e₂, puis on normalise." },
        { t: "example", title: "Exemple supplémentaire", statement: "Orthonormaliser u = (1, 0), v = (1, 1).", solution: "e₁ = (1, 0). ⟨v, e₁⟩ = 1, donc v₂ = (1, 1) − (1, 0) = (0, 1). e₂ = (0, 1). On retrouve la base canonique." },
        { t: "warn", html: "À chaque étape, on soustrait les projections du vecteur d'origine xₖ, pas du vecteur précédent. Une erreur fréquente est d'oublier une projection." }
      ],
      exam: "C'est l'exercice le plus prévisible du chapitre. Le TD 2 exercice 20 donne trois cas ; savoir les refaire sans regarder est un objectif réaliste."
    },
    {
      id: "e11",
      chapter: "euclidien",
      num: 11,
      title: "Applications linéaires, formes linéaires, endomorphismes orthogonaux",
      difficulty: 4,
      importance: 2,
      summary: "Une application linéaire respecte l'addition et la multiplication scalaire. Une forme linéaire va de Rⁿ vers R.",
      blocks: [
        { t: "p", html: "Une application f : Rⁿ → Rᵐ est <strong>linéaire</strong> si :" },
        { t: "list", items: [
          "f(x + y) = f(x) + f(y) pour tous x, y",
          "f(αx) = αf(x) pour tout x et tout α ∈ ℝ"
        ]},
        { t: "p", html: "Une <strong>forme linéaire</strong> sur Rⁿ est une application linéaire de Rⁿ dans R. Elle s'écrit toujours :" },
        { t: "formula", html: "f(x₁, …, xₙ) = a₁x₁ + a₂x₂ + … + aₙxₙ" },
        { t: "p", html: "La i-ième projection pᵢ(x₁, …, xₙ) = xᵢ est une forme linéaire." },
        { t: "h", html: "Endomorphismes" },
        { t: "p", html: "Une application linéaire de Rⁿ dans Rⁿ est un <strong>endomorphisme</strong>. Si elle est bijective, c'est un <strong>automorphisme</strong>." },
        { t: "p", html: "Un endomorphisme f est <strong>orthogonal</strong> s'il conserve le produit scalaire :" },
        { t: "formula", html: "⟨f(x), f(y)⟩ = ⟨x, y⟩ pour tous x, y" },
        { t: "p", html: "Un endomorphisme orthogonal est toujours bijectif, et il conserve aussi la norme : ‖f(x)‖ = ‖x‖." },
        { t: "example", title: "Exemple du cours", statement: "f : R³ → R², f(x, y, z) = (x, y + 2z). Est-elle linéaire ?", solution: "Oui : f((x, y, z) + (x′, y′, z′)) = f(x + x′, y + y′, z + z′) = (x + x′, y + y′ + 2(z + z′)) = f(x, y, z) + f(x′, y′, z′), et f(α(x, y, z)) = αf(x, y, z)." },
        { t: "example", title: "Exemple du cours", statement: "f : R² → R, f(x, y) = xy. Est-elle linéaire ?", solution: "Non : f(1, 1) = 1 mais f(2, 2) = 4 ≠ 2f(1, 1). Le produit xy n'est pas linéaire." },
        { t: "warn", html: "Une application linéaire envoie toujours 0 sur 0. Si f(0) ≠ 0, elle n'est pas linéaire." }
      ],
      exam: "Section courte et peu pondérée. Retenir la définition, l'écriture d'une forme linéaire et la conservation du produit scalaire."
    }
  );
})();
