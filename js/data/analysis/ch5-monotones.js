/* Analyse 1 - Chapitre 5 : Fonctions monotones et réciproques. */
(function () {
  var A = window.ANALYSIS; var H = window.ANAHELP;
  function recipFig() {
    var g = H.axes(-0.5, 4.5, -0.5, 4.5, { label: 'Fonction et réciproque' });
    var s = g.svg;
    s += H.path(g, function (x) { return Math.exp(x / 2) - 0.8; }, '#0b5563', 2.2, null, -0.2, 3.5);
    s += H.path(g, function (x) { return 2 * Math.log(x + 0.8); }, '#2f6f5e', 2.2, null, -0.6, 4.2);
    s += H.path(g, function (x) { return x; }, '#c77d2b', 1.4, '5,4', -0.2, 4.2);
    s += H.label(g, 2.2, 2.9, 'f', '#0b5563');
    s += H.label(g, 2.8, 1.9, 'f^{-1}', '#2f6f5e');
    s += H.label(g, 3.2, 3.4, 'y=x', '#a35f12');
    return s + '</svg>';
  }
  A.topics.push(
    {
      id: "a14", chapter: "ch5", num: 1, title: "Monotonie et dérivée", difficulty: 2, importance: 5,
      summary: "Le signe de la dérivée donne le sens de variation de la fonction.",
      blocks: [
        { t: "p", html: "C'est le lien le plus utile du chapitre dérivées." },
        { t: "list", items: ["Si f'(x) > 0 sur un intervalle, f est strictement croissante.", "Si f'(x) < 0 sur un intervalle, f est strictement décroissante.", "Si f'(x) = 0 sur un intervalle, f est constante."] },
        { t: "example", title: "Étudier les variations", statement: "f(x)=x^3 - 3x.", solution: "f'(x)=3x^2 - 3 = 3(x-1)(x+1). Donc f' est positive sur ]-∞,-1] et [1,+∞[, négative sur [-1,1]. f monte, puis descend, puis monte." },
        { t: "warn", html: "<strong>Attention :</strong> on conclut sur un intervalle où f est dérivable. Vérifie aussi le domaine." }
      ],
      exam: "Tableau de variation = dérivée + signe + valeurs utiles."
    },
    {
      id: "a15", chapter: "ch5", num: 2, title: "Bijection et fonction réciproque", difficulty: 3, importance: 5,
      summary: "Une fonction strictement monotone et continue crée une correspondance parfaite : chaque valeur de sortie vient d'une seule entrée. On peut alors inverser la fonction.",
      blocks: [
        { t: "p", html: "Si f est continue et strictement monotone sur un intervalle I, alors f est une bijection de I vers f(I). Elle admet une fonction réciproque f^{-1}." },
        { t: "formula", html: "y=f(x) <=> x=f^{-1}(y)" },
        { t: "steps", items: ["Montrer que f est continue.", "Montrer que f est strictement monotone (souvent via f').", "Calculer les limites/valeurs aux bornes pour trouver l'intervalle image J=f(I).", "Conclure : f est une bijection de I vers J, donc f^{-1} existe de J vers I."] },
        { t: "svg", cap: "Une fonction et sa réciproque sont symétriques par rapport à la droite y=x.", html: recipFig() },
        { t: "example", title: "Montrer qu'une réciproque existe", statement: "f(x)=x^3+1 sur R.", solution: "f est continue et f'(x)=3x^2 >= 0 (strictement croissante sur R, nulle seulement en un point isolé). lim_{-∞} f=-∞ et lim_{+∞} f=+∞. Donc f est une bijection de R vers R." },
        { t: "warn", html: "<strong>Piège :</strong> monotonie stricte = pas de plateau. Croissante au sens large ne suffit pas toujours pour l'injectivité." }
      ],
      exam: "Question typique : « montrer que f admet une bijection réciproque »."
    },
    {
      id: "a16", chapter: "ch5", num: 3, title: "Dérivée de la réciproque", difficulty: 3, importance: 4,
      summary: "On peut calculer la dérivée de f^{-1} sans calculer f^{-1} explicitement.",
      blocks: [
        { t: "formula", html: "(f^{-1})'(y_0) = 1 / f'(x_0)   avec y_0=f(x_0), f'(x_0)!=0" },
        { t: "example", title: "Application", statement: "f(x)=x^3+1, calculer (f^{-1})'(2).", solution: "On cherche x_0 tel que f(x_0)=2 : x_0^3+1=2 => x_0=1. f'(x)=3x^2 donc f'(1)=3. Alors (f^{-1})'(2)=1/3." },
        { t: "warn", html: "<strong>Réflexe :</strong> trouver d'abord l'antécédent x_0 (la valeur qui donne y_0)." }
      ],
      exam: "Souvent demandé avec une valeur simple comme f(0), f(1), etc."
    }
  );
})();
