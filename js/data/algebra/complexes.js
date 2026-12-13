/* Algèbre 1 — Chapitre 1 : nombres complexes. */
(function () {
  var A = window.ALGEBRA;
  A.topics.push(
    {
      id: "c01",
      chapter: "complexes",
      num: 1,
      title: "Définition et forme algébrique",
      difficulty: 1,
      importance: 5,
      summary: "Un complexe est un couple (a, b) noté a + ib. Savoir lire sa partie réelle et sa partie imaginaire.",
      blocks: [
        { t: "p", html: "L'équation <strong>x² + 1 = 0</strong> n'a aucune solution réelle. Pour la résoudre, on introduit un nombre <strong>i</strong> tel que <strong>i² = −1</strong>. Les nombres complexes sont construits à partir de i et des réels." },
        { t: "h", html: "Définition" },
        { t: "p", html: "Un nombre complexe est un couple <strong>(a, b)</strong> de réels, que l'on écrit <strong>z = a + ib</strong>. Cette écriture s'appelle la <strong>forme algébrique</strong>." },
        { t: "formula", html: "z = a + ib &nbsp;&nbsp; avec &nbsp; a, b ∈ ℝ" },
        { t: "list", items: [
          "<strong>a</strong> est la <strong>partie réelle</strong> : Re(z) = a.",
          "<strong>b</strong> est la <strong>partie imaginaire</strong> : Im(z) = b. C'est un réel, pas ib.",
          "Si b = 0, z est <strong>réel</strong> : ℝ est contenu dans ℂ.",
          "Si a = 0 et b ≠ 0, z est <strong>imaginaire pur</strong>."
        ]},
        { t: "h", html: "Égalité" },
        { t: "p", html: "Deux complexes sont égaux si et seulement si leurs parties réelles et imaginaires sont égales :" },
        { t: "formula", html: "a + ib = a′ + ib′ &nbsp; ⇔ &nbsp; a = a′ &nbsp; et &nbsp; b = b′" },
        { t: "p", html: "En particulier, <strong>z = 0 ⇔ Re(z) = 0 et Im(z) = 0</strong>." },
        { t: "h", html: "Exemples du cours" },
        { t: "example", title: "Reconnaître la nature d'un complexe", statement: "Pour z = 3 + 2i : Re(z) = 3 et Im(z) = 2. Pour z = −5 : Re(z) = −5 et Im(z) = 0, donc z est réel. Pour z = 2i : Re(z) = 0 et Im(z) = 2, donc z est imaginaire pur.", solution: "On lit simplement les coefficients. Le mot « imaginaire » ne veut pas dire que le nombre n'existe pas : c'est un nombre de ℂ." },
        { t: "example", title: "Exemple supplémentaire", statement: "Écrire (1 + i)² sous forme algébrique.", solution: "(1 + i)² = 1 + 2i + i² = 1 + 2i − 1 = <strong>2i</strong>. C'est un imaginaire pur." },
        { t: "warn", html: "Il n'y a <strong>pas d'ordre</strong> dans ℂ : on n'écrit jamais z ≥ 0 ou z ≤ z′. On compare seulement les modules, qui sont des réels positifs." }
      ],
      exam: "Question de départ classique : identifier Re(z) et Im(z), ou montrer qu'un nombre est réel / imaginaire pur en résolvant Im(z) = 0 ou Re(z) = 0."
    },
    {
      id: "c02",
      chapter: "complexes",
      num: 2,
      title: "Opérations : addition, multiplication, inverse, division",
      difficulty: 2,
      importance: 5,
      summary: "Calculer avec i comme avec une lettre, en remplaçant i² par −1. Diviser = multiplier par le conjugué.",
      blocks: [
        { t: "p", html: "On calcule avec les complexes comme avec les réels, avec une seule règle supplémentaire : <strong>i² = −1</strong>." },
        { t: "h", html: "Addition et multiplication" },
        { t: "formula", html: "(a + ib) + (c + id) = (a + c) + i(b + d)" },
        { t: "formula", html: "(a + ib)(c + id) = (ac − bd) + i(ad + bc)" },
        { t: "p", html: "Pour la multiplication, on développe normalement puis on remplace i² par −1." },
        { t: "h", html: "Inverse et division" },
        { t: "p", html: "L'inverse de z = a + ib (z ≠ 0) s'obtient en multipliant en haut et en bas par le conjugué a − ib :" },
        { t: "formula", html: "1/(a + ib) = (a − ib)/(a² + b²)" },
        { t: "p", html: "Pour diviser par z′, on multiplie par l'inverse, ou directement par le conjugué de z′." },
        { t: "h", html: "Puissances de i" },
        { t: "p", html: "Les puissances de i se répètent tous les 4 rangs :" },
        { t: "formula", html: "i⁰ = 1, &nbsp; i¹ = i, &nbsp; i² = −1, &nbsp; i³ = −i, &nbsp; i⁴ = 1, …" },
        { t: "p", html: "Pour calculer iⁿ, on écrit n = 4q + r et on garde iʳ." },
        { t: "h", html: "Somme géométrique" },
        { t: "formula", html: "1 + z + z² + … + zⁿ = (1 − zⁿ⁺¹)/(1 − z) &nbsp; (z ≠ 1)" },
        { t: "example", title: "Exemple du TD 1 (exercice 1)", statement: "Mettre Z = (3 + 6i)/(3 − 4i) sous forme algébrique.", solution: "On multiplie par le conjugué du dénominateur : Z = (3 + 6i)(3 + 4i)/(3² + 4²) = (9 + 12i + 18i − 24)/25 = (−15 + 30i)/25 = <strong>−3/5 + (6/5)i</strong>." },
        { t: "example", title: "Exemple supplémentaire", statement: "Calculer (2 + i)(3 − 2i).", solution: "= 6 − 4i + 3i − 2i² = 6 − i + 2 = <strong>8 − i</strong>." },
        { t: "example", title: "Puissances", statement: "Calculer i²⁰⁰⁶ et i²⁰⁰⁹.", solution: "2006 = 4 × 501 + 2, donc i²⁰⁰⁶ = i² = <strong>−1</strong>. 2009 = 4 × 502 + 1, donc i²⁰⁰⁹ = i¹ = <strong>i</strong>." },
        { t: "warn", html: "On ne divise jamais les numérateurs et les dénominateurs séparément : (a + ib)/(c + id) ≠ a/c + i b/d." }
      ],
      exam: "Le calcul de forme algébrique d'un quotient est un quasi-incontournable. Toujours multiplier par le conjugué du dénominateur."
    },
    {
      id: "c03",
      chapter: "complexes",
      num: 3,
      title: "Conjugué, module et inégalité triangulaire",
      difficulty: 2,
      importance: 5,
      summary: "Le conjugué change le signe de la partie imaginaire ; le module est la distance à l'origine. Leur produit vaut |z|².",
      blocks: [
        { t: "h", html: "Conjugué" },
        { t: "p", html: "Le <strong>conjugué</strong> de z = a + ib est <strong>z̄ = a − ib</strong>. Géométriquement, c'est le symétrique de z par rapport à l'axe réel." },
        { t: "formula", html: "Re(z̄) = Re(z), &nbsp; Im(z̄) = −Im(z)" },
        { t: "list", items: [
          "z + z′ avec barre = z̄ + z̄′",
          "z z′ avec barre = z̄ · z̄′",
          "z̄̄ = z",
          "z = z̄ ⇔ z ∈ ℝ"
        ]},
        { t: "h", html: "Module" },
        { t: "p", html: "Le <strong>module</strong> de z = a + ib est sa distance à l'origine :" },
        { t: "formula", html: "|z| = √(a² + b²)" },
        { t: "p", html: "Comme z · z̄ = a² + b², on a aussi <strong>|z|² = z z̄</strong>." },
        { t: "list", items: [
          "|z| ≥ 0 et |z| = 0 ⇔ z = 0",
          "|z z′| = |z| · |z′|",
          "|z/z′| = |z|/|z′|",
          "|z̄| = |z|",
          "|Re(z)| ≤ |z| et |Im(z)| ≤ |z|"
        ]},
        { t: "h", html: "Inégalité triangulaire" },
        { t: "formula", html: "|z + z′| ≤ |z| + |z′|" },
        { t: "p", html: "C'est l'inégalité vue au lycée pour les distances : le chemin direct est plus court que le détour." },
        { t: "example", title: "Exemple du cours", statement: "Calculer le module de z = 3 + 4i.", solution: "|z| = √(3² + 4²) = √25 = <strong>5</strong>." },
        { t: "example", title: "Exemple supplémentaire", statement: "Calculer |(1 + i)/(1 − i)|.", solution: "|1 + i| = √2 et |1 − i| = √2, donc le quotient vaut <strong>1</strong>." },
        { t: "example", title: "Identité du parallélogramme", statement: "Montrer que |u + v|² + |u − v|² = 2(|u|² + |v|²).", solution: "On développe avec |w|² = w w̄ : |u + v|² = |u|² + u v̄ + ū v + |v|² et |u − v|² = |u|² − u v̄ − ū v + |v|². En additionnant, les termes croisés s'annulent : <strong>2(|u|² + |v|²)</strong>." },
        { t: "warn", html: "|z + z′| n'est pas égal à |z| + |z′| en général. Exemple : |1 + (−1)| = 0, alors que |1| + |−1| = 2." }
      ],
      exam: "Le module sert partout : formes trigonométrique et exponentielle, équations, lieux géométriques. Savoir que |z|² = z z̄ est le réflexe central."
    },
    {
      id: "c04",
      chapter: "complexes",
      num: 4,
      title: "Argument et forme trigonométrique",
      difficulty: 2,
      importance: 5,
      summary: "Tout complexe non nul s'écrit r(cos θ + i sin θ). θ est l'angle avec l'axe réel, défini modulo 2π.",
      blocks: [
        { t: "p", html: "Un complexe non nul z peut être repéré par sa distance à l'origine (le module) et par un angle (l'argument)." },
        { t: "h", html: "Définition" },
        { t: "p", html: "Un <strong>argument</strong> de z ≠ 0 est un réel θ tel que :" },
        { t: "formula", html: "z = r(cos θ + i sin θ), &nbsp; avec r = |z|" },
        { t: "p", html: "L'argument est défini <strong>modulo 2π</strong>. L'argument principal est celui qui appartient à ]−π, π]." },
        { t: "h", html: "Comment le calculer" },
        { t: "p", html: "On calcule d'abord r = |z|, puis :" },
        { t: "formula", html: "cos θ = a/r &nbsp;&nbsp; et &nbsp;&nbsp; sin θ = b/r" },
        { t: "p", html: "On reconnaît l'angle sur le cercle trigonométrique, en vérifiant le quadrant grâce aux signes de a et b." },
        { t: "h", html: "Propriétés" },
        { t: "list", items: [
          "arg(z z′) ≡ arg(z) + arg(z′) (mod 2π)",
          "arg(zⁿ) ≡ n arg(z) (mod 2π)",
          "arg(1/z) ≡ −arg(z) (mod 2π)",
          "arg(z̄) ≡ −arg(z) (mod 2π)"
        ]},
        { t: "example", title: "Exemple du cours", statement: "Calculer l'argument principal de z = 2√3 + 2i.", solution: "|z| = √(12 + 4) = 4. Donc cos θ = √3/2 et sin θ = 1/2. Sur le cercle, θ = <strong>π/6</strong>." },
        { t: "example", title: "Exemple du cours (quadrant 2)", statement: "Calculer l'argument de z = −2√3 + 2i.", solution: "|z| = 4, cos θ = −√3/2 et sin θ = 1/2. L'angle est dans le deuxième quadrant : θ = <strong>5π/6</strong>." },
        { t: "example", title: "Exemple supplémentaire", statement: "Donner module et argument de z = 1 − i.", solution: "|z| = √2, cos θ = 1/√2 et sin θ = −1/√2, donc θ = <strong>−π/4</strong> (ou 7π/4 modulo 2π)." },
        { t: "warn", html: "Deux complexes peuvent avoir le même cosinus et le même sinus à 2π près. Toujours préciser « modulo 2π » ou choisir l'argument principal." }
      ],
      exam: "Savoir passer de la forme algébrique à la forme trigonométrique, et inversement, est indispensable pour les produits, quotients et puissances."
    },
    {
      id: "c05",
      chapter: "complexes",
      num: 5,
      title: "Forme exponentielle et formule de Moivre",
      difficulty: 3,
      importance: 5,
      summary: "e^(iθ) = cos θ + i sin θ. Cette notation rend les produits, quotients et puissances immédiats.",
      blocks: [
        { t: "h", html: "Notation exponentielle" },
        { t: "formula", html: "e<sup>iθ</sup> = cos θ + i sin θ" },
        { t: "p", html: "Tout complexe non nul s'écrit alors <strong>z = r e^{iθ}</strong>, où r = |z| et θ = arg(z)." },
        { t: "h", html: "Opérations" },
        { t: "formula", html: "z z′ = r r′ e<sup>i(θ+θ′)</sup>" },
        { t: "formula", html: "zⁿ = rⁿ e<sup>inθ</sup>" },
        { t: "formula", html: "1/z = (1/r) e<sup>−iθ</sup> &nbsp;&nbsp; et &nbsp;&nbsp; z̄ = r e<sup>−iθ</sup>" },
        { t: "p", html: "Autrement dit : on <strong>multiplie les modules</strong> et on <strong>additionne les arguments</strong>. Pour un quotient, on divise les modules et on soustrait les arguments." },
        { t: "h", html: "Formule de Moivre" },
        { t: "formula", html: "(cos θ + i sin θ)ⁿ = cos(nθ) + i sin(nθ)" },
        { t: "h", html: "Formules d'Euler" },
        { t: "formula", html: "cos θ = (e<sup>iθ</sup> + e<sup>−iθ</sup>)/2 &nbsp;&nbsp; et &nbsp;&nbsp; sin θ = (e<sup>iθ</sup> − e<sup>−iθ</sup>)/(2i)" },
        { t: "example", title: "Exemples du cours", statement: "Valeurs remarquables : e<sup>i0</sup> = 1, e<sup>iπ</sup> = −1, e<sup>iπ/2</sup> = i, e<sup>iπ/4</sup> = (√2/2)(1 + i).", solution: "On applique e^{iθ} = cos θ + i sin θ avec les valeurs du cercle trigonométrique." },
        { t: "example", title: "Exemple supplémentaire", statement: "Calculer (1 + i)⁸.", solution: "1 + i = √2 e<sup>iπ/4</sup>. Donc (1 + i)⁸ = (√2)⁸ e<sup>i8π/4</sup> = 16 e<sup>i2π</sup> = <strong>16</strong>." },
        { t: "example", title: "Quotient", statement: "Calculer (1 + i√3)/(1 − i) sous forme exponentielle.", solution: "1 + i√3 = 2 e<sup>iπ/3</sup> et 1 − i = √2 e<sup>−iπ/4</sup>. Le quotient vaut (2/√2) e<sup>i(π/3 + π/4)</sup> = <strong>√2 e<sup>i7π/12</sup></strong>." },
        { t: "warn", html: "Dans z = r e^{iθ}, on prend <strong>r > 0</strong>. L'écriture exponentielle n'est pas unique : θ et θ + 2kπ donnent le même nombre." }
      ],
      exam: "La forme exponentielle est l'outil le plus rapide pour les puissances et les racines. Maîtriser Moivre et Euler est obligatoire."
    },
    {
      id: "c06",
      chapter: "complexes",
      num: 6,
      title: "Racines carrées d'un nombre complexe",
      difficulty: 3,
      importance: 4,
      summary: "Tout complexe non nul a exactement deux racines carrées opposées. On les trouve en résolvant un petit système.",
      blocks: [
        { t: "p", html: "Une <strong>racine carrée</strong> de z est un complexe ω tel que <strong>ω² = z</strong>. Contrairement aux réels positifs, on ne privilégie aucune des deux racines." },
        { t: "h", html: "Méthode algébrique" },
        { t: "p", html: "On pose z = a + ib et ω = x + iy. L'égalité ω² = z donne :" },
        { t: "formula", html: "x² − y² = a &nbsp;&nbsp; et &nbsp;&nbsp; 2xy = b" },
        { t: "p", html: "On ajoute l'égalité des modules <strong>x² + y² = |z| = √(a² + b²)</strong>. On obtient alors x² et y², puis on choisit les signes de x et y pour que 2xy = b." },
        { t: "h", html: "Méthode exponentielle" },
        { t: "p", html: "Si z = r e^{iθ}, alors les racines carrées sont <strong>±√r e^{iθ/2}</strong>." },
        { t: "example", title: "Exemple du cours", statement: "Calculer les racines carrées de i.", solution: "On résout x² − y² = 0, 2xy = 1 et x² + y² = 1. On trouve x² = y² = 1/2, et 2xy = 1 impose x et y de même signe. Donc ω = ±(√2/2)(1 + i)." },
        { t: "example", title: "Exemple du TD 1 (exercice 5)", statement: "Calculer les racines carrées de 3 + 4i.", solution: "|z| = 5. Donc x² + y² = 5 et x² − y² = 3, d'où x² = 4 et y² = 1. Comme 2xy = 4 > 0, x et y ont le même signe : <strong>±(2 + i)</strong>." },
        { t: "example", title: "Exemple supplémentaire", statement: "Calculer les racines carrées de −5 + 12i.", solution: "|z| = 13. x² + y² = 13 et x² − y² = −5 donnent x² = 4 et y² = 9. Comme 2xy = 12 > 0, x et y ont le même signe : <strong>±(2 + 3i)</strong>." },
        { t: "warn", html: "Ne jamais écrire « la racine carrée de z » au singulier : il y en a deux, opposées. On note parfois ±ω." }
      ],
      exam: "Les racines carrées servent à résoudre les équations du second degré à coefficients complexes. Savoir les calculer rapidement fait gagner beaucoup de temps."
    },
    {
      id: "c07",
      chapter: "complexes",
      num: 7,
      title: "Équations du second degré dans ℂ",
      difficulty: 3,
      importance: 5,
      summary: "La formule du discriminant fonctionne encore, à condition de savoir prendre une racine carrée complexe de Δ.",
      blocks: [
        { t: "p", html: "Soit l'équation <strong>az² + bz + c = 0</strong>, avec a, b, c ∈ ℂ et a ≠ 0." },
        { t: "formula", html: "Δ = b² − 4ac" },
        { t: "p", html: "Soit δ une racine carrée de Δ (δ² = Δ). Les solutions sont :" },
        { t: "formula", html: "z₁ = (−b + δ)/(2a) &nbsp;&nbsp; et &nbsp;&nbsp; z₂ = (−b − δ)/(2a)" },
        { t: "p", html: "Si Δ = 0, il y a une solution double z = −b/(2a)." },
        { t: "h", html: "Cas des coefficients réels" },
        { t: "list", items: [
          "Δ > 0 : deux solutions réelles.",
          "Δ = 0 : une solution double réelle.",
          "Δ < 0 : deux solutions complexes conjuguées (−b ± i√(−Δ))/(2a)."
        ]},
        { t: "example", title: "Exemple du cours", statement: "Résoudre z² + z + 1 = 0.", solution: "Δ = 1 − 4 = −3 = (i√3)². Donc z = (−1 ± i√3)/2. Ce sont les racines cubiques de l'unité autres que 1 : j et j²." },
        { t: "example", title: "Exemple du cours (Δ complexe)", statement: "Résoudre z² + z + 1 − i/4 = 0.", solution: "Δ = 1 − 4(1 − i/4) = i. Une racine carrée de i est (√2/2)(1 + i). Donc z = (−1 ± (√2/2)(1 + i))/2 = −1/2 ± (√2/4)(1 + i)." },
        { t: "example", title: "Exemple du TD 1 (exercice 8)", statement: "Résoudre z² − (1 + 2i)z + i − 1 = 0.", solution: "Δ = (1 + 2i)² − 4(i − 1) = −3 + 4i − 4i + 4 = 1. Donc δ = 1 et z = ((1 + 2i) ± 1)/2. Les solutions sont <strong>1 + i</strong> et <strong>i</strong>." },
        { t: "warn", html: "Toujours vérifier que δ² = Δ. Une erreur de racine carrée fausse toutes les solutions." }
      ],
      exam: "Le schéma est toujours le même : calculer Δ, trouver δ, appliquer la formule. Les exercices du TD 1 donnent les variantes à connaître."
    },
    {
      id: "c08",
      chapter: "complexes",
      num: 8,
      title: "Racines n-ièmes et racines de l'unité",
      difficulty: 3,
      importance: 4,
      summary: "L'équation zⁿ = a a exactement n solutions, régulièrement réparties sur un cercle.",
      blocks: [
        { t: "p", html: "Une <strong>racine n-ième</strong> de z est un complexe ω tel que <strong>ωⁿ = z</strong>." },
        { t: "p", html: "Si z = r e^{iθ}, les n racines n-ièmes sont :" },
        { t: "formula", html: "ω<sub>k</sub> = r<sup>1/n</sup> e<sup>i(θ + 2kπ)/n</sup>, &nbsp; k = 0, 1, …, n − 1" },
        { t: "p", html: "Elles forment un polygone régulier à n côtés centré sur l'origine." },
        { t: "h", html: "Racines n-ièmes de l'unité" },
        { t: "p", html: "Pour z = 1, les racines sont <strong>e^{2ikπ/n}</strong>. Leur somme est nulle :" },
        { t: "formula", html: "1 + ω + ω² + … + ωⁿ⁻¹ = 0 &nbsp; (ω ≠ 1)" },
        { t: "example", title: "Exemple du cours", statement: "Résoudre z³ = 1.", solution: "Les solutions sont 1, j = e^{2iπ/3} = −1/2 + i√3/2 et j² = e^{4iπ/3}. On a 1 + j + j² = 0." },
        { t: "example", title: "Exemple supplémentaire", statement: "Résoudre z⁴ = 1.", solution: "Les quatre racines sont e^{2ikπ/4} pour k = 0, 1, 2, 3 : <strong>1, i, −1, −i</strong>." },
        { t: "example", title: "Exemple du TD 1 (exercice 9)", statement: "Trouver les racines cubiques de 2 − 2i.", solution: "2 − 2i = 2√2 e^{−iπ/4}. Les racines sont (2√2)^{1/3} e^{i(−π/12 + 2kπ/3)}, k = 0, 1, 2, soit √2 e^{−iπ/12}, √2 e^{i7π/12} et √2 e^{i5π/4} = −1 − i." },
        { t: "warn", html: "Ne pas oublier le module r^{1/n} : les racines ne sont pas toutes sur le cercle unité si r ≠ 1." }
      ],
      exam: "Savoir résoudre zⁿ = a et utiliser 1 + j + j² = 0. Les racines de l'unité reviennent dans les factorisations de Xⁿ − 1."
    },
    {
      id: "c09",
      chapter: "complexes",
      num: 9,
      title: "Développement et linéarisation",
      difficulty: 4,
      importance: 3,
      summary: "Moivre et Euler permettent d'exprimer cos(nθ), sin(nθ) en puissances, ou l'inverse.",
      blocks: [
        { t: "p", html: "Deux transformations classiques :" },
        { t: "list", items: [
          "<strong>Développement</strong> : exprimer cos(nθ) et sin(nθ) avec des puissances de cos θ et sin θ.",
          "<strong>Linéarisation</strong> : exprimer cosⁿ θ et sinⁿ θ comme combinaison de cos(kθ) et sin(kθ)."
        ]},
        { t: "h", html: "Méthode de développement" },
        { t: "p", html: "On écrit <strong>cos(nθ) + i sin(nθ) = (cos θ + i sin θ)ⁿ</strong>, on développe avec le binôme de Newton, puis on identifie les parties réelle et imaginaire." },
        { t: "h", html: "Méthode de linéarisation" },
        { t: "p", html: "On remplace cos θ et sin θ par les formules d'Euler, on développe, puis on regroupe les exponentielles conjuguées pour faire apparaître des cos(kθ) et sin(kθ)." },
        { t: "example", title: "Exemple du cours (développement)", statement: "Développer cos 3θ et sin 3θ.", solution: "(cos θ + i sin θ)³ = cos³θ + 3i cos²θ sin θ − 3 cos θ sin²θ − i sin³θ. Par identification : cos 3θ = cos³θ − 3 cos θ sin²θ et sin 3θ = 3 cos²θ sin θ − sin³θ." },
        { t: "example", title: "Exemple du cours (linéarisation)", statement: "Linéariser sin³ θ.", solution: "sin³θ = ((e^{iθ} − e^{−iθ})/(2i))³ = (1/(−8i))(e^{3iθ} − 3e^{iθ} + 3e^{−iθ} − e^{−3iθ}) = −sin 3θ/4 + 3 sin θ/4." },
        { t: "example", title: "Exemple supplémentaire", statement: "Linéariser cos² θ.", solution: "cos²θ = ((e^{iθ} + e^{−iθ})/2)² = (e^{2iθ} + 2 + e^{−2iθ})/4 = <strong>(1 + cos 2θ)/2</strong>." },
        { t: "warn", html: "Dans la linéarisation de sinⁿ θ, le dénominateur (2i)ⁿ introduit des signes et des i. Écrire les étapes intermédiaires évite les erreurs." }
      ],
      exam: "Moins fréquent que les équations, mais très rentable quand il tombe : les méthodes sont mécaniques."
    },
    {
      id: "c10",
      chapter: "complexes",
      num: 10,
      title: "Géométrie : droites et cercles",
      difficulty: 4,
      importance: 4,
      summary: "Un point du plan a une affixe z. Les distances et les lieux se traduisent par des équations sur z et z̄.",
      blocks: [
        { t: "p", html: "À tout point M(x, y) du plan, on associe le complexe <strong>z = x + iy</strong>, appelé son <strong>affixe</strong>. La distance AM vaut alors |z − a|, où a est l'affixe de A." },
        { t: "h", html: "Droite" },
        { t: "p", html: "Une droite d'équation réelle ax + by = c s'écrit, avec z = x + iy :" },
        { t: "formula", html: "ω̄ z + ω z̄ = k &nbsp;&nbsp; avec ω = a + ib ≠ 0 et k = 2c ∈ ℝ" },
        { t: "p", html: "Pour la droite passant par deux points d'affixes a et b, on peut aussi écrire z = a + t(b − a), t ∈ ℝ." },
        { t: "h", html: "Cercle" },
        { t: "p", html: "Le cercle de centre Ω d'affixe ω et de rayon r est l'ensemble des points M tels que :" },
        { t: "formula", html: "|z − ω| = r" },
        { t: "example", title: "Exemple du cours", statement: "Équation du cercle de centre 1 + 2i passant par i.", solution: "Le rayon est |i − (1 + 2i)| = |−1 − i| = √2. Donc <strong>|z − (1 + 2i)| = √2</strong>." },
        { t: "example", title: "Exemple supplémentaire", statement: "Équation de la droite passant par les points d'affixes 1 et i.", solution: "La médiatrice ? Non : la droite elle-même. Un point z est sur la droite si z = 1 + t(i − 1), t ∈ ℝ. Sous forme cartésienne, les points (1, 0) et (0, 1) donnent <strong>x + y = 1</strong>." },
        { t: "example", title: "Cercle", statement: "Décrire l'ensemble |z − (1 + i)| = 2.", solution: "C'est le cercle de centre Ω(1, 1) et de rayon <strong>2</strong>." },
        { t: "warn", html: "|z − a| = |z − b| est une droite (la médiatrice de [AB]), pas un cercle. C'est un cas particulier du prochain point." }
      ],
      exam: "Les exercices de lieux demandent de traduire une condition géométrique en équation, puis de reconnaître droite ou cercle."
    },
    {
      id: "c11",
      chapter: "complexes",
      num: 11,
      title: "Lieux du type |z − a| / |z − b| = k",
      difficulty: 4,
      importance: 4,
      summary: "Le rapport des distances à deux points fixes donne une médiatrice si k = 1, un cercle sinon.",
      blocks: [
        { t: "p", html: "Soient A et B deux points fixes d'affixes a et b, et k > 0. On cherche l'ensemble des points M d'affixe z tels que :" },
        { t: "formula", html: "|z − a| / |z − b| = k" },
        { t: "p", html: "La réponse dépend de k :" },
        { t: "list", items: [
          "Si <strong>k = 1</strong>, l'ensemble est la <strong>médiatrice</strong> du segment [AB].",
          "Si <strong>k ≠ 1</strong>, l'ensemble est un <strong>cercle</strong>."
        ]},
        { t: "h", html: "Méthode" },
        { t: "steps", items: [
          "Élever au carré : |z − a|² = k² |z − b|².",
          "Remplacer |z − a|² par (z − a)(z̄ − ā).",
          "Développer et regrouper les termes en z z̄, z, z̄.",
          "Si k = 1, les termes z z̄ disparaissent : c'est une droite.",
          "Si k ≠ 1, diviser par (1 − k²) et reconnaître l'équation d'un cercle."
        ]},
        { t: "example", title: "Exemple du cours", statement: "A a pour affixe 1, B a pour affixe −1, et k = 2. Décrire l'ensemble MA = 2 MB.", solution: "On obtient un cercle. En posant z = x + iy, |z − 1|² = 4|z + 1|² donne (x − 1)² + y² = 4((x + 1)² + y²), soit 3x² + 3y² + 10x + 3 = 0. C'est un cercle de centre (−5/3, 0)." },
        { t: "example", title: "Exemple du TD 1 (exercice 11)", statement: "Décrire |(z − 3)/(z − 5)| = 1.", solution: "|z − 3| = |z − 5| : M est équidistant de A(3) et B(5). C'est la médiatrice de [AB], d'équation <strong>x = 4</strong>." },
        { t: "example", title: "Exemple du TD 1 (exercice 11)", statement: "Décrire |(z − 3)/(z − 5)| = √2/2.", solution: "On élève au carré : 2|z − 3|² = |z − 5|². En développant, on trouve x² + y² − 2x − 7 = 0, soit (x − 1)² + y² = 8. C'est le cercle de centre <strong>(1, 0)</strong> et de rayon <strong>2√2</strong>." },
        { t: "warn", html: "Il faut exclure le point B (z = b), car le dénominateur s'annule. Le cercle ou la droite est privé de ce point." }
      ],
      exam: "Le TD 1 exercice 11 est le modèle exact. Savoir développer |z − a|² = (x − a)² + y² sans erreur de signe."
    }
  );
})();
