/* Analyse 1 - Chapitre 6 : Convexité. */
(function () {
  var A = window.ANALYSIS; var H = window.ANAHELP;
  function convFig() {
    var g = H.axes(-2.5, 2.5, -0.5, 5.5, { label: 'Fonction convexe' });
    var s = g.svg;
    var f = function (x) { return x * x * 0.7 + 0.5; };
    s += H.path(g, f, '#0b5563', 2.2, null, -2.3, 2.3);
    var x1 = -1.5, x2 = 1.8;
    s += H.segment(g, x1, f(x1), x2, f(x2), '#c77d2b', '5,4', 1.6);
    s += H.dot(g, x1, f(x1), '#c77d2b', 3);
    s += H.dot(g, x2, f(x2), '#c77d2b', 3);
    s += H.label(g, 0.1, 3.9, 'corde au-dessus', '#a35f12');
    s += H.label(g, -2.1, 4.5, 'courbe en dessous', '#0b5563');
    return s + '</svg>';
  }
  function inflFig() {
    var g = H.axes(-2.5, 2.5, -3.5, 3.5, { label: "Point d'inflexion" });
    var s = g.svg;
    var f = function (x) { return x * x * x / 3; };
    s += H.path(g, f, '#0b5563', 2.2, null, -2.2, 2.2);
    s += H.dot(g, 0, 0, '#c77d2b', 4, 'inflexion', 8, -10);
    s += H.hline(g, 0, '#d8c4a0', '4,4');
    return s + '</svg>';
  }
  A.topics.push(
    {
      id: "a17", chapter: "ch6", num: 1, title: "Convexe / concave : l'image", difficulty: 2, importance: 4,
      summary: "Convexe = la courbe fait un bol. Concave = la courbe fait un dôme. La corde est au-dessus pour une convexe.",
      blocks: [
        { t: "p", html: "Une fonction est <strong>convexe</strong> si, entre deux points, la courbe est sous la corde. Elle est <strong>concave</strong> si la courbe est au-dessus de la corde." },
        { t: "svg", cap: "Fonction convexe : la corde (pointillée) est au-dessus de la courbe.", html: convFig() },
        { t: "list", items: ["Convexe : forme de bol / sourire. Exemple : x^2, e^x.", "Concave : forme de dôme. Exemple : ln(x), sqrt(x) sur ]0,+∞[."] },
        { t: "warn", html: "<strong>Astuce :</strong> convexe ressemble à un U (comme x^2)." }
      ],
      exam: "Savoir reconnaître convexe/concave à partir du signe de f''."
    },
    {
      id: "a18", chapter: "ch6", num: 2, title: "Caractérisation par les dérivées", difficulty: 3, importance: 5,
      summary: "Le signe de la dérivée seconde dit si la fonction est convexe ou concave.",
      blocks: [
        { t: "list", items: ["Si f''(x) >= 0 sur I, alors f est convexe sur I.", "Si f''(x) <= 0 sur I, alors f est concave sur I.", "Si f'' s'annule en changeant de signe, on a un point d'inflexion."] },
        { t: "example", title: "Étudier la convexité", statement: "f(x)=x^3 - 3x.", solution: "f'(x)=3x^2-3. f''(x)=6x. Donc f''(x) < 0 si x < 0 (concave) et f''(x) > 0 si x > 0 (convexe). En 0, f'' change de signe : point d'inflexion." },
        { t: "svg", cap: "Point d'inflexion en 0 : la courbe change de forme.", html: inflFig() },
        { t: "formula", html: "Point d'inflexion : f''(a)=0 et changement de signe" }
      ],
      exam: "Méthode standard : calculer f'', étudier son signe, conclure."
    },
    {
      id: "a19", chapter: "ch6", num: 3, title: "Inégalités de convexité", difficulty: 4, importance: 3,
      summary: "La convexité donne des inégalités utiles : la tangente est sous la courbe (convexe), la corde au-dessus.",
      blocks: [
        { t: "p", html: "Pour une fonction convexe :" },
        { t: "list", items: ["La courbe est au-dessus de ses tangentes.", "La courbe est en dessous de ses cordes."] },
        { t: "example", title: "Inégalité classique", statement: "Montrer que e^x >= 1+x pour tout x.", solution: "La fonction e^x est convexe (dérivée seconde e^x > 0). La tangente en 0 est y = e^0 + e^0(x-0) = 1+x. Comme la courbe convexe est au-dessus de sa tangente : e^x >= 1+x." },
        { t: "warn", html: "<strong>À l'examen :</strong> on te donne souvent l'inégalité à démontrer ; pense à reconnaître une tangente ou une corde." }
      ],
      exam: "Lien classique : f' croissante <=> f convexe <=> f'' >= 0."
    },
    {
      id: "a18b", chapter: "ch6", num: 4, title: "Exemples difficiles : convexité et inégalités", difficulty: 4, importance: 4,
      summary: "La convexité sert souvent à prouver une inégalité ou la position d'une courbe par rapport à sa tangente.",
      blocks: [
        { t: "p", html: "Astuce fréquente : si f est convexe, sa courbe est au-dessus de ses tangentes. Ça donne des inégalités utiles." },
        { t: "example", title: "Inégalité via la tangente", statement: "Montrer que pour tout x > -1, ln(1+x) <= x.", solution: "Soit f(x)=ln(1+x). f'(x)=1/(1+x), f''(x)=-1/(1+x)^2 <= 0. Donc f est concave.<br>Tangente en 0 : f(0)=0, f'(0)=1, donc y = x.<br>Comme f est concave, sa courbe est sous la tangente : <strong>ln(1+x) <= x</strong>." },
        { t: "example", title: "Point d'inflexion", statement: "Trouver le point d'inflexion de f(x)=x^3.", solution: "f'(x)=3x^2, f''(x)=6x.<br>f'' change de signe en 0 (négatif avant, positif après).<br>Donc le point (0,0) est un <strong>point d'inflexion</strong> : la courbe passe de concave à convexe." },
        { t: "example", title: "Comparer convexe / concave", statement: "Sur R+, f(x)=x^2 est-elle convexe ou concave ?", solution: "f''(x)=2 >= 0. Donc f est <strong>convexe</strong> sur R+. La courbe est en forme de U." }
      ],
      exam:"Savoir utiliser f'' et la tangente pour justifier une inégalité."
    }
  );
})();