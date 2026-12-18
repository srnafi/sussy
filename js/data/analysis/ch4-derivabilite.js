/* Analyse 1 - Chapitre 4 : Dérivabilité. */
(function () {
  var A = window.ANALYSIS; var H = window.ANAHELP;
  function tanFig() {
    var g = H.axes(-0.5, 4.5, -0.5, 5.5, { label: 'Tangente' });
    var f = function (x) { return 0.3 * x * x + 0.4; };
    var s = g.svg;
    s += H.path(g, f, '#0b5563', 2.2, null, -0.2, 4.2);
    var a = 2, fa = f(a), m = 0.6 * a;
    s += H.path(g, function (x) { return fa + m * (x - a); }, '#c77d2b', 1.8, '5,4', 0.2, 4.0);
    s += H.dot(g, a, fa, '#c77d2b', 3.5, 'A', 8, -8);
    s += H.label(g, 2.8, fa + m * (0.8), 'tangente', '#a35f12');
    return s + '</svg>';
  }
  function rolleFig() {
    var g = H.axes(-0.5, 5.5, -1.2, 2.5, { label: 'Théorème de Rolle' });
    var f = function (x) { return -(x - 1) * (x - 4) * 0.45; };
    var s = g.svg;
    s += H.path(g, f, '#0b5563', 2.2, null, 0.5, 4.5);
    s += H.dot(g, 1, f(1), '#7a5a7a', 3, 'f(a)=f(b)', -18, 14);
    s += H.dot(g, 4, f(4), '#7a5a7a', 3, '', 0, 0);
    s += H.dot(g, 2.5, f(2.5), '#c77d2b', 3.5, "f'(c)=0", 8, -10);
    s += H.hline(g, f(2.5), '#c77d2b', '4,4');
    return s + '</svg>';
  }
  A.topics.push(
    {
      id: "a11", chapter: "ch4", num: 1, title: "Dérivée : la pente de la tangente", difficulty: 2, importance: 5,
      summary: "La dérivée en un point donne la pente de la courbe à cet endroit. Positive = ça monte, négative = ça descend.",
      blocks: [
        { t: "p", html: "La dérivée, c'est la vitesse de variation. Sur une courbe, c'est la pente de la tangente." },
        { t: "formula", html: "f'(a)=lim_{x->a} (f(x)-f(a))/(x-a)" },
        { t: "svg", cap: "La tangente touche la courbe au point A et suit sa direction.", html: tanFig() },
        { t: "h", html: "Règles de calcul" },
        { t: "list", items: ["(u+v)' = u' + v'", "(k u)' = k u'", "(u v)' = u' v + u v'", "(u/v)' = (u'v - uv')/v^2", "(u^n)' = n u' u^{n-1}"] },
        { t: "h", html: "Dérivées usuelles" },
        { t: "list", items: ["(x^n)' = n x^{n-1}", "(sqrt(x))' = 1/(2sqrt(x))", "(1/x)' = -1/x^2", "(e^x)' = e^x", "(ln x)' = 1/x", "(sin x)' = cos x, (cos x)' = -sin x"] },
        { t: "example", title: "Calcul de dérivée", statement: "f(x)=3x^4 - 2x + 5.", solution: "On dérive terme par terme : f'(x)=12x^3 - 2." },
        { t: "warn", html: "<strong>Important :</strong> si f est dérivable en a, alors f est continue en a. Mais la réciproque est fausse (exemple : |x| en 0)." }
      ],
      exam: "Les calculs de dérivées tombent partout : variations, tangentes, convexité, DL."
    },
    {
      id: "a12", chapter: "ch4", num: 2, title: "Tangente et approximation", difficulty: 2, importance: 4,
      summary: "La tangente est la meilleure droite qui approche la courbe près d'un point.",
      blocks: [
        { t: "formula", html: "Équation de la tangente en a : y = f(a) + f'(a)(x-a)" },
        { t: "example", title: "Tangente", statement: "f(x)=x^2, tangente en a=1.", solution: "f(1)=1, f'(x)=2x donc f'(1)=2. Tangente : y = 1 + 2(x-1) = 2x - 1." },
        { t: "p", html: "Près de a, la tangente donne une approximation simple de f(x). C'est l'idée derrière les développements limités et certaines inégalités." }
      ],
      exam: "Savoir écrire l'équation d'une tangente rapidement."
    },
    {
      id: "a13", chapter: "ch4", num: 3, title: "Rolle et accroissements finis", difficulty: 4, importance: 5,
      summary: "Deux théorèmes clés : si une courbe revient au même niveau, sa pente s'annule quelque part ; en général, il existe un point où la pente instantanée vaut la pente moyenne.",
      blocks: [
        { t: "h", html: "Théorème de Rolle" },
        { t: "p", html: "Si f est continue sur [a,b], dérivable sur ]a,b[, et si f(a)=f(b), alors il existe c dans ]a,b[ tel que f'(c)=0." },
        { t: "svg", cap: "Si le départ et l'arrivée sont au même niveau, il y a un point où la tangente est horizontale.", html: rolleFig() },
        { t: "h", html: "Théorème des accroissements finis (TAF)" },
        { t: "formula", html: "f(b)-f(a)=f'(c)(b-a)   pour un certain c entre a et b" },
        { t: "p", html: "Lecture simple : la pente moyenne entre a et b est atteinte comme pente instantanée quelque part." },
        { t: "example", title: "Utiliser le TAF", statement: "Montrer que |sin b - sin a| <= |b-a|.", solution: "On applique le TAF à sin sur [a,b] : sin b - sin a = cos(c)(b-a). Comme |cos(c)| <= 1, on obtient |sin b - sin a| <= |b-a|." },
        { t: "warn", html: "<strong>Hypothèses à citer :</strong> continue sur le fermé [a,b], dérivable sur l'ouvert ]a,b[." }
      ],
      exam: "Savoir dériver vite et proprement. Les formules doivent être automatiques."
    },
    {
      id: "a11b", chapter: "ch4", num: 4, title: "Exemples difficiles : dérivation, tangente, Rolle/TAF", difficulty: 4, importance: 5,
      summary: "Des exercices qui reviennent souvent : tangente, position, et théorèmes de Rolle/accroissements finis.",
      blocks: [
        { t: "p", html: "En examen, on te demande rarement juste \"dérive\". On te demande d'utiliser la dérivée pour prouver quelque chose." },
        { t: "example", title: "Équation de la tangente", statement: "Soit f(x)=x^2 - 3x + 2. Donner la tangente au point d'abscisse a=2.", solution: "f(2)=4-6+2=0. f'(x)=2x-3 donc f'(2)=1.<br>Tangente : y = f(2) + f'(2)(x-2) = 0 + 1·(x-2).<br>Donc <strong>y = x - 2</strong>." },
        { t: "example", title: "Étudier le signe de f' pour trouver les variations", statement: "Soit f(x)=x^3 - 3x. Étudier les variations.", solution: "f'(x)=3x^2 - 3 = 3(x-1)(x+1).<br>f'(x)=0 en x=-1 et x=1.<br>Pour x < -1 : f' > 0 (croissante). Pour -1 < x < 1 : f' < 0 (décroissante). Pour x > 1 : f' > 0 (croissante).<br>Donc maximum local en x=-1 : f(-1)=2. Minimum local en x=1 : f(1)=-2." },
        { t: "example", title: "Rolle (idée)", statement: "Soit f continue sur [0,2], dérivable sur ]0,2[, avec f(0)=f(2). Que peut-on conclure ?", solution: "Par le théorème de Rolle, il existe au moins un c ∈ ]0,2[ tel que <strong>f'(c)=0</strong>.<br>Interprétation : la courbe a au moins un point où la tangente est horizontale." },
        { t: "example", title: "Accroissements finis (encadrement)", statement: "Montrer que pour tous a,b avec 0 < a < b, on a (b-a)/b <= ln(b)-ln(a) <= (b-a)/a.", solution: "On applique le TAF à ln sur [a,b]. Il existe c ∈ ]a,b[ tel que ln(b)-ln(a)= (b-a) * 1/c.<br>Comme a < c < b, on a 1/b < 1/c < 1/a.<br>En multipliant par (b-a) > 0 : <strong>(b-a)/b <= ln(b)-ln(a) <= (b-a)/a</strong>." },
        { t: "warn", html: "Pour Rolle/TAF, n'oublie jamais les hypothèses : <strong>continue sur [a,b]</strong> et <strong>dérivable sur ]a,b[</strong>." }
      ],
      exam:"Tangente + variations + Rolle/TAF : très classique."
    }
  );
})();