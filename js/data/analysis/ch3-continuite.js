/* Analyse 1 - Chapitre 3 : Continuité. */
(function () {
  var A = window.ANALYSIS; var H = window.ANAHELP;
  function contFig() {
    var g = H.axes(-0.5, 5.5, -0.5, 4.5, { label: 'Fonction continue' });
    var s = g.svg;
    s += H.path(g, function (x) { return 0.2 * (x - 2) * (x - 2) + 1; }, '#0b5563', 2.2, null, -0.2, 5.2);
    s += H.dot(g, 2, 1, '#c77d2b', 3.5, 'point sans trou', 6, -10);
    return s + '</svg>';
  }
  function jumpFig() {
    var g = H.axes(-0.5, 5.5, -0.5, 4.5, { label: 'Discontinuité (saut)' });
    var s = g.svg;
    s += H.path(g, function (x) { return 0.5 * x + 0.5; }, '#0b5563', 2.2, null, -0.2, 1.95);
    s += H.path(g, function (x) { return 0.5 * x + 1.8; }, '#0b5563', 2.2, null, 2.05, 5.2);
    s += H.openDot(g, 2, 1.5, '#0b5563');
    s += H.dot(g, 2, 2.8, '#c77d2b', 3.5);
    s += H.vline(g, 2, '#d8c4a0', '4,4');
    s += H.label(g, 2.2, 1.5, 'limite à gauche', '#0b5563');
    s += H.label(g, 2.2, 3.0, 'valeur au point', '#a35f12');
    return s + '</svg>';
  }
  function tviFig() {
    var g = H.axes(-0.5, 5.5, -2.5, 2.5, { label: 'Théorème des valeurs intermédiaires' });
    var s = g.svg;
    var f = function (x) { return 0.12 * (x - 1) * (x - 3) * (x - 4) + 0.6; };
    s += H.hline(g, 0, '#8a999d', '4,4');
    s += H.path(g, f, '#0b5563', 2.2, null, 0.2, 5.2);
    s += H.dot(g, 0.5, f(0.5), '#7a5a7a', 3, 'f(a)', -30, -10);
    s += H.dot(g, 4.8, f(4.8), '#7a5a7a', 3, 'f(b)', 6, 0);
    s += H.dot(g, 1.0, 0, '#c77d2b', 3.5, 'c', -5, -12);
    s += H.vline(g, 1.0, '#c77d2b', '3,4');
    s += H.label(g, 2.7, 0.35, 'f(c)=0', '#a35f12');
    return s + '</svg>';
  }
  A.topics.push(
    {
      id: "a08", chapter: "ch3", num: 1, title: "Continuité en un point", difficulty: 2, importance: 5,
      summary: "Une fonction est continue en a si on peut tracer sa courbe sans lever le crayon en passant par a.",
      blocks: [
        { t: "p", html: "Intuition : pas de trou, pas de saut, pas de téléportation au point a." },
        { t: "formula", html: "f est continue en a  <=>  lim_{x->a} f(x) = f(a)" },
        {
          t: "steps", items: [
            "Calculer f(a) (la valeur au point).",
            "Calculer la limite de f(x) quand x tend vers a (à gauche et à droite si besoin).",
            "Si les deux sont égales, c'est continu. Sinon, c'est discontinu."
          ]
        },
        { t: "svg", cap: "Courbe continue : la valeur et la limite coïncident.", html: contFig() },
        { t: "example", title: "Vérifier une continuité", statement: "f(x)=x^2 en a=2.", solution: "f(2)=4. lim_{x->2} x^2 = 4. Les deux sont égaux, donc f est continue en 2." },
        { t: "svg", cap: "Un saut : la limite à gauche et la valeur au point ne coïncident pas.", html: jumpFig() },
        { t: "warn", html: "<strong>Piège :</strong> une fonction peut avoir une limite en a sans être continue en a (si f(a) est différent, ou si f(a) n'existe pas)." }
      ],
      exam: "Question classique : « montrer que f est continue en ... » ou « prolonger f par continuité »."
    },
    {
      id: "a09", chapter: "ch3", num: 2, title: "Prolongement par continuité", difficulty: 3, importance: 4,
      summary: "Quand f n'est pas définie en a mais a une limite, on peut « boucher le trou » en définissant f(a) = limite.",
      blocks: [
        { t: "p", html: "Parfois une formule n'est pas définie en a (division par 0), mais les valeurs autour se rapprochent d'un nombre L. On peut alors créer une nouvelle fonction continue en posant la valeur L en a." },
        { t: "example", title: "Boucher le trou", statement: "f(x)=(x^2-1)/(x-1) pour x!=1. Peut-on prolonger f en 1 ?", solution: "On simplifie pour x!=1 : f(x)=x+1. Donc lim_{x->1} f(x)=2. On définit alors g(1)=2 et g(x)=f(x) sinon. g est continue en 1." },
        { t: "formula", html: "g(a)=lim_{x->a} f(x)   (prolongement par continuité)" },
        { t: "warn", html: "<strong>Condition :</strong> le prolongement n'est possible que si la limite existe et est finie." }
      ],
      exam: "Méthode : simplifier l'expression, calculer la limite, puis donner la valeur du prolongement."
    },
    {
      id: "a10", chapter: "ch3", num: 3, title: "Théorème des valeurs intermédiaires (TVI)", difficulty: 3, importance: 5,
      summary: "Si une fonction continue passe d'une valeur négative à une valeur positive, elle passe forcément par 0.",
      blocks: [
        { t: "p", html: "C'est le théorème du « on ne peut pas traverser la rivière sans se mouiller ». Une courbe continue ne peut pas passer de -2 à +3 sans couper 0." },
        { t: "formula", html: "Si f est continue sur [a,b] et f(a) et f(b) ont des signes opposés, alors il existe c dans ]a,b[ tel que f(c)=0." },
        { t: "svg", cap: "La courbe continue coupe forcément l'axe des abscisses.", html: tviFig() },
        {
          t: "steps", items: [
            "Vérifier que f est continue sur l'intervalle.",
            "Calculer f(a) et f(b).",
            "Montrer que l'un est négatif et l'autre positif (ou que k est entre f(a) et f(b)).",
            "Conclure : il existe au moins un c tel que f(c)=0 (ou f(c)=k)."
          ]
        },
        { t: "example", title: "Montrer qu'une équation a une solution", statement: "Montrer que x^3 + x - 1 = 0 a une solution dans [0,1].", solution: "Soit f(x)=x^3+x-1. f est continue (polynôme). f(0)=-1 < 0. f(1)=1 > 0. Donc par le TVI, il existe c dans ]0,1[ tel que f(c)=0." },
        { t: "warn", html: "<strong>À ne pas oublier :</strong> il faut écrire que la fonction est continue avant d'appliquer le TVI." }
      ],
      exam: "Très classique : montrer l'existence d'une solution, puis l'unicité avec la monotonie."
    },
    {
      id: "a09b", chapter: "ch3", num: 4, title: "Exemples difficiles : TVI, dichotomie, unicité", difficulty: 3, importance: 5,
      summary: "Les exercices d'examen mélangent souvent TVI + monotonie + encadrement. Voici des modèles complets.",
      blocks: [
        { t: "p", html: "Le schéma qui revient tout le temps : <strong>continuité + changement de signe + monotonie stricte</strong>." },
        { t: "example", title: "Montrer qu'une équation a une seule solution", statement: "Montrer que x<sup>3</sup> + x - 1 = 0 admet une unique solution α dans R, puis que α ∈ ]0,1[.", solution: "On pose f(x)=x<sup>3</sup>+x-1. f est continue (polynôme) et f'(x)=3x<sup>2</sup>+1 > 0, donc f est strictement croissante sur R.<br>Limites : f(x)→-∞ en -∞ et f(x)→+∞ en +∞. Donc f passe du négatif au positif.<br>De plus f(0)=-1 < 0 et f(1)=1 > 0. Par le TVI, il existe α dans ]0,1[ avec f(α)=0. Comme f est strictement croissante, cette solution est <strong>unique</strong>." },
        { t: "example", title: "Dichotomie (encadrer la solution)", statement: "Avec l'équation précédente, donner un encadrement de α à 0,25 près.", solution: "On sait α ∈ ]0,1[. Milieu m=0,5 : f(0,5)=0,125+0,5-1=-0,375 < 0. Donc α est entre 0,5 et 1.<br>Milieu m=0,75 : f(0,75)=0,421875+0,75-1=0,171875 > 0. Donc α ∈ ]0,5 ; 0,75[.<br>Milieu m=0,625 : f(0,625)≈-0,131 < 0. Donc α ∈ ]0,625 ; 0,75[.<br>On peut conclure <strong>0,625 < α < 0,75</strong>." },
        { t: "example", title: "Piège classique", statement: "Pourquoi f(0)<0 et f(1)>0 ne suffit pas pour l'unicité ?", solution: "Le TVI donne l'existence, mais pas l'unicité. La courbe pourrait traverser l'axe plusieurs fois. Pour l'unicité, il faut ajouter un argument de monotonie stricte (ou injectivité)." },
        { t: "warn", html: "Au contrôle, écris les 3 ingrédients : <strong>continue</strong>, <strong>changement de signe</strong>, <strong>strictement monotone</strong> (pour l'unicité)." }
      ],
      exam: "Exercice type examen : existence + unicité + encadrement par dichotomie."
    }
  );
})();