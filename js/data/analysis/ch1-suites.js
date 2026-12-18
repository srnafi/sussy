/* Analyse 1 - Chapitre 1 : Suites réelles. */
(function () {
  var A = window.ANALYSIS;
  var H = window.ANAHELP;
  function suiteFig() {
    var g = H.axes(-0.5, 10.5, -0.2, 2.2, { label: 'Suite qui converge vers 1' });
    var s = g.svg;
    for (var n = 1; n <= 10; n++) { var u = 1 + Math.pow(-0.6, n); s += '<line x1="' + g.sx(n) + '" y1="' + g.sy(0) + '" x2="' + g.sx(n) + '" y2="' + g.sy(u) + '" stroke="#d7e6e8" stroke-width="1"/>'; s += H.dot(g, n, u, '#0b5563', 3); }
    s += H.hline(g, 1, '#c77d2b', '5,4');
    s += H.label(g, 0.2, 1.08, 'limite l = 1', '#a35f12');
    s += H.textAt(g, 9.2, 0.15, 'n', '#6b7b80', 11);
    return s + '</svg>';
  }
  function monotoneFig() {
    var g = H.axes(-0.5, 8.5, -0.2, 5.2, { label: 'Suite croissante' });
    var s = g.svg; var u = 0.4; for (var n = 0; n <= 8; n++) { u = 0.5 * u + 1.2; s += H.dot(g, n, u, '#2f6f5e', 3); }
    s += H.label(g, 3.2, 4.6, 'les points montent', '#2f6f5e');
    return s + '</svg>';
  }
  function borneFig() {
    var g = H.axes(-0.5, 10.5, -1.5, 1.8, { label: 'Suite bornée' });
    var s = g.svg;
    s += H.hline(g, 1, '#c77d2b', '5,4'); s += H.hline(g, -1, '#c77d2b', '5,4');
    s += H.label(g, 0.2, 1.12, 'plafond M = 1', '#a35f12');
    s += H.label(g, 0.2, -1.28, 'plancher m = -1', '#a35f12');
    for (var n = 1; n <= 10; n++) { var un = Math.sin(n * 1.1) / (0.6 + n * 0.08); s += H.dot(g, n, un, '#0b5563', 3); }
    return s + '</svg>';
  }

  A.topics.push(
    {
      id: "a01", chapter: "ch1", num: 1, title: "C'est quoi une suite ?", difficulty: 1, importance: 5,
      summary: "Une suite est une liste de nombres numérotés : u0, u1, u2... On apprend à lire la notation et à calculer des termes.",
      blocks: [
        { t: "p", html: "Une <strong>suite</strong>, c'est juste une liste de nombres dans un ordre précis. On donne un numéro à chaque nombre : le numéro s'appelle le <strong>rang</strong> (n), et le nombre à ce rang s'appelle le <strong>terme</strong> (u<sub>n</sub>)." },
        { t: "formula", html: "u_0, u_1, u_2, u_3, ... , u_n, ..." },
        { t: "p", html: "On note la suite <strong>(u<sub>n</sub>)</strong>. Attention : u<sub>n</sub> est un seul terme ; (u<sub>n</sub>) est toute la suite." },
        { t: "h", html: "Deux façons de définir une suite" },
        {
          t: "list", items: [
            "<strong>Formule directe</strong> : u<sub>n</sub> = 2n + 1. On calcule directement n'importe quel terme.",
            "<strong>Par récurrence</strong> : u<sub>0</sub> = 1 et u<sub>n+1</sub> = 3u<sub>n</sub>. Pour calculer un terme, on a besoin du précédent."
          ]
        },
        { t: "example", title: "Calculer des termes", statement: "Soit u_n = n^2 - 1. Calculer u_0, u_1, u_3.", solution: "On remplace n par le rang demandé : u_0 = 0^2 - 1 = -1. u_1 = 1^2 - 1 = 0. u_3 = 3^2 - 1 = 8." },
        { t: "example", title: "Suite par récurrence", statement: "u_0 = 2 et u_{n+1} = u_n + 5. Calculer u_1, u_2, u_3.", solution: "u_1 = u_0 + 5 = 7. u_2 = u_1 + 5 = 12. u_3 = u_2 + 5 = 17. On ajoute 5 à chaque fois." },
        { t: "warn", html: "<strong>Piège :</strong> ne confonds pas u<sub>n+1</sub> (le terme suivant) et u<sub>n</sub> + 1 (le terme actuel plus 1). Ce n'est pas la même chose." }
      ],
      exam: "Savoir calculer les premiers termes est la base de tous les exercices sur les suites."
    },
    {
      id: "a02", chapter: "ch1", num: 2, title: "Suites arithmétiques et géométriques", difficulty: 1, importance: 5,
      summary: "Deux familles simples : on ajoute toujours la même chose (arithmétique) ou on multiplie toujours par la même chose (géométrique).",
      blocks: [
        { t: "h", html: "Suite arithmétique : on ajoute" },
        { t: "p", html: "Si on passe d'un terme au suivant en <strong>ajoutant toujours le même nombre r</strong>, la suite est arithmétique de raison r." },
        { t: "formula", html: "u_{n+1} = u_n + r   =>   u_n = u_0 + n r" },
        { t: "h", html: "Suite géométrique : on multiplie" },
        { t: "p", html: "Si on passe d'un terme au suivant en <strong>multipliant toujours par le même nombre q</strong>, la suite est géométrique de raison q." },
        { t: "formula", html: "u_{n+1} = q × u_n   =>   u_n = u_0 × q^n" },
        { t: "example", title: "Reconnaître la nature", statement: "u_n = 3n - 2. Arithmétique ou géométrique ?", solution: "u_{n+1} - u_n = 3(n+1)-2 - (3n-2) = 3. La différence est constante : c'est arithmétique de raison 3 et de premier terme u_0 = -2." },
        { t: "example", title: "Géométrique", statement: "v_0 = 5 et v_{n+1} = 2v_n. Donner v_n.", solution: "On multiplie par 2 à chaque fois, donc v_n = 5 × 2^n. Par exemple v_3 = 5 × 8 = 40." },
        { t: "warn", html: "<strong>Cas utile :</strong> si |q| < 1, alors q^n tend vers 0. Si q > 1, alors q^n devient très grand." }
      ],
      exam: "Les suites géométriques servent très souvent dans les exercices de convergence (suite auxiliaire v_n)."
    },
    {
      id: "a03", chapter: "ch1", num: 3, title: "Suite croissante, décroissante, bornée", difficulty: 2, importance: 5,
      summary: "On regarde si la suite monte, descend, ou reste coincée entre deux valeurs.",
      blocks: [
        { t: "h", html: "Sens de variation" },
        {
          t: "list", items: [
            "<strong>Croissante</strong> : u_{n+1} >= u_n (ça monte ou ça reste égal).",
            "<strong>Décroissante</strong> : u_{n+1} <= u_n (ça descend ou ça reste égal).",
            "<strong>Constante</strong> : u_{n+1} = u_n."
          ]
        },
        { t: "h", html: "Comment faire en pratique ?" },
        {
          t: "steps", items: [
            "Calculer u_{n+1} - u_n.",
            "Si le résultat est >= 0 pour tout n, la suite est croissante.",
            "Si le résultat est <= 0 pour tout n, la suite est décroissante.",
            "Si les termes sont tous positifs, on peut aussi comparer u_{n+1}/u_n à 1."
          ]
        },
        { t: "example", title: "Étudier le sens de variation", statement: "u_n = 2n + 3.", solution: "u_{n+1} - u_n = (2(n+1)+3) - (2n+3) = 2 > 0. Donc la suite est strictement croissante." },
        { t: "h", html: "Suite bornée" },
        { t: "p", html: "Une suite est <strong>majorée</strong> si elle ne dépasse jamais un plafond M (u_n <= M). Elle est <strong>minorée</strong> si elle ne descend jamais sous un plancher m (u_n >= m). Elle est <strong>bornée</strong> si elle est les deux à la fois." },
        { t: "formula", html: "m <= u_n <= M   pour tout n" },
        { t: "svg", cap: "Une suite bornée : elle reste entre un plancher et un plafond.", html: borneFig() },
        { t: "svg", cap: "Une suite croissante : les valeurs montent.", html: monotoneFig() },
        { t: "warn", html: "<strong>Piège :</strong> croissante ne veut pas dire \"va vers +∞\". Une suite peut monter tout en restant sous un plafond (par exemple 0,9 ; 0,99 ; 0,999...)." }
      ],
      exam: "Pour une suite récurrente, la monotonie se montre souvent par récurrence ou en étudiant le signe de f(x)-x."
    },
    {
      id: "a04", chapter: "ch1", num: 4, title: "Limite d'une suite (convergence)", difficulty: 3, importance: 5,
      summary: "Converger, c'est se rapprocher d'un nombre fixe l quand n devient très grand.",
      blocks: [
        { t: "p", html: "Dire que la suite (u_n) converge vers l, c'est dire : quand n devient très grand, les termes u_n se rapprochent de l autant qu'on veut." },
        { t: "formula", html: "lim_{n -> +∞} u_n = l" },
        { t: "svg", cap: "Les points se rapprochent de la ligne l = 1.", html: suiteFig() },
        { t: "h", html: "Limites utiles" },
        {
          t: "list", items: [
            "1/n -> 0, 1/n^2 -> 0, 1/sqrt(n) -> 0.",
            "q^n -> 0 si |q| < 1.",
            "q^n -> +∞ si q > 1.",
            "Si |q| > 1 et q est négatif, q^n n'a pas de limite."
          ]
        },
        { t: "example", title: "Calculer une limite", statement: "u_n = (2n+1)/(n+3).", solution: "On divise haut et bas par n : u_n = (2 + 1/n)/(1 + 3/n). Comme 1/n -> 0, on obtient lim u_n = 2/1 = 2." },
        { t: "warn", html: "<strong>Piège :</strong> une suite qui ne converge pas peut partir vers +∞, vers -∞, ou osciller (comme (-1)^n)." }
      ],
      exam: "La méthode « diviser par la plus grande puissance de n » revient tout le temps."
    },
    {
      id: "a05", chapter: "ch1", num: 5, title: "Théorèmes de convergence", difficulty: 3, importance: 5,
      summary: "Gendarmes, suite croissante majorée, suites adjacentes : les outils pour prouver une limite sans calcul direct.",
      blocks: [
        { t: "h", html: "1) Théorème des gendarmes" },
        { t: "formula", html: "Si v_n <= u_n <= w_n et lim v_n = lim w_n = l, alors lim u_n = l." },
        { t: "example", title: "Gendarmes", statement: "u_n = (-1)^n / n.", solution: "On a -1/n <= u_n <= 1/n. Les deux bornes tendent vers 0, donc u_n -> 0." },
        { t: "h", html: "2) Suite croissante et majorée" },
        { t: "p", html: "Si une suite est <strong>croissante</strong> et <strong>majorée</strong> (elle a un plafond), alors elle converge. Si elle est <strong>décroissante</strong> et <strong>minorée</strong>, elle converge aussi." },
        { t: "h", html: "3) Suites adjacentes" },
        { t: "p", html: "Deux suites (u_n) et (v_n) sont adjacentes si l'une monte, l'autre descend, et leur écart tend vers 0. Dans ce cas, elles convergent vers la même limite." },
        { t: "example", title: "Idée examen", statement: "u_0=1, u_{n+1}=sqrt(u_n+1).", solution: "On montre par récurrence : 1 <= u_n <= 2 (bornée) et u_{n+1}-u_n >= 0 (croissante). Donc elle converge. La limite l vérifie l=sqrt(l+1), donc l^2-l-1=0 et l=(1+sqrt(5))/2 (la solution positive)." },
        { t: "warn", html: "<strong>Plan type examen :</strong> 1) bornée  2) monotone  3) donc converge  4) passer à la limite dans la relation." }
      ],
      exam: "Savoir reconnaître le type de suite (arithmétique, géométrique, arithmético-géométrique)."
    },
    {
      id: "a04b", chapter: "ch1", num: 6, title: "Exemples difficiles : suites et récurrence", difficulty: 4, importance: 5,
      summary: "Les exercices longs de TD/examen : suite récurrente, suite auxiliaire, puis formule explicite.",
      blocks: [
        { t: "p", html: "Le piège n'est pas le calcul. Le piège est de perdre le fil. On avance étape par étape." },
        { t: "example", title: "Suite arithmético-géométrique (méthode complète)", statement: "Soit u_0=1 et u_{n+1}=2u_n+3. Trouver u_n.", solution: "1) Point fixe : l = 2l + 3 => l = -3.<br>2) Suite auxiliaire : v_n = u_n - l = u_n + 3.<br>3) Calcul : v_{n+1}=u_{n+1}+3 = 2u_n+3+3 = 2u_n+6 = 2(u_n+3)=2v_n.<br>Donc (v_n) est géométrique de raison 2 et v_0=u_0+3=4.<br>4) Retour : v_n=4*2^n, donc <strong>u_n = 4*2^n - 3</strong>.<br>Vérif : u_0=4-3=1 OK, u_1=2+3=5 et 4*2-3=5 OK." },
        { t: "example", title: "Montrer une inégalité par récurrence", statement: "Pour u_0=0 et u_{n+1}=(u_n+2)/(u_n+3), montrer que 0 <= u_n <= 1.", solution: "<strong>Initialisation :</strong> u_0=0, donc 0 <= u_0 <= 1.<br><strong>Hérédité :</strong> supposons 0 <= u_n <= 1. Alors numérateur u_n+2 est entre 2 et 3, dénominateur u_n+3 entre 3 et 4. Donc u_{n+1} > 0. Aussi u_{n+1} <= 3/3 = 1 (borne simple) ; plus propre : u_{n+1}-1=(u_n+2-u_n-3)/(u_n+3)=-1/(u_n+3) < 0 donc u_{n+1} < 1.<br>Conclusion : la propriété est vraie pour tout n." },
        { t: "example", title: "Convergence d'une suite récurrente", statement: "Si u_{n+1}=f(u_n), u_n dans un intervalle stable, u_n monotone et bornée, que conclure ?", solution: "Par le théorème de convergence monotone, u_n converge vers une limite l. Si f est continue, alors en passant à la limite dans u_{n+1}=f(u_n), on obtient <strong>l=f(l)</strong>. On résout cette équation pour trouver les limites possibles." },
        { t: "warn", html: "Dans une récurrence, écris clairement : <strong>initialisation</strong>, <strong>hérédité</strong>, <strong>conclusion</strong>. C'est souvent noté." }
      ],
      exam:"Type TD/examen : suite auxiliaire + limite + récurrence."
    }
  );
})();