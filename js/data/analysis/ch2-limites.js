/* Analyse 1 - Chapitre 2 : Limites de fonctions. */
(function () {
  var A = window.ANALYSIS;
  var H = window.ANAHELP;
  function limFig(){
    var g=H.axes(-0.5,5.5,-0.5,5.5,{label:'Limite quand x tend vers 2'});
    var s=g.svg;
    s+=H.path(g,function(x){ return 0.5*x+1; }, '#0b5563',2.2,null, -0.2,5.2);
    s+=H.vline(g,2,'#c77d2b','4,4');
    s+=H.hline(g,2,'#c77d2b','4,4');
    s+=H.openDot(g,2,2,'#c77d2b');
    s+=H.dot(g,2,2,'#c77d2b',3);
    s+=H.label(g,2.1,0.35,'x=2','#a35f12');
    s+=H.label(g,0.2,2.25,'limite = 2','#a35f12');
    return s+'</svg>';
  }
  function infFig(){
    var g=H.axes(-4.5,4.5,-4.5,4.5,{label:'1/x : limites infinies'});
    var s=g.svg;
    s+=H.path(g,function(x){ return 1/x; }, '#0b5563',2.2,null,-4.5,-0.15);
    s+=H.path(g,function(x){ return 1/x; }, '#0b5563',2.2,null,0.15,4.5);
    s+=H.vline(g,0,'#c77d2b','4,4');
    s+=H.hline(g,0,'#2f6f5e','4,4');
    s+=H.label(g,2.4,1.1,'y=1/x','#0b5563');
    return s+'</svg>';
  }
  A.topics.push(
    {id:"a04",chapter:"ch2",num:1,title:"Limite : l'idée simple",difficulty:2,importance:5,
     summary:"La limite, c'est la valeur vers laquelle la fonction se rapproche quand x se rapproche d'un point.",
     blocks:[
      {t:"p",html:"Dire que <strong>f(x) tend vers L quand x tend vers a</strong>, ça veut dire : quand x se rapproche de a, f(x) se rapproche de L. On ne demande pas forcément que f(a) existe."},
      {t:"formula",html:"lim_{x \\to a} f(x) = L"},
      {t:"p",html:"On peut regarder la limite en un point (x → 2), à l'infini (x → +∞), à gauche (x → a⁻) ou à droite (x → a⁺)."},
      {t:"svg",cap:"Même si le point est « troué », la limite décrit la valeur visée.",html:limFig()},
      {t:"h",html:"Limites à connaître"},
      {t:"list",items:[
        "lim_{x→+∞} x = +∞,  lim_{x→+∞} 1/x = 0.",
        "lim_{x→0^+} 1/x = +∞,  lim_{x→0^-} 1/x = -∞.",
        "lim_{x→+∞} e^x = +∞,  lim_{x→-∞} e^x = 0.",
        "lim_{x→0} sin(x)/x = 1."
      ]},
      {t:"svg",cap:"La fonction 1/x : comportement différent à gauche et à droite de 0.",html:infFig()},
      {t:"warn",html:"<strong>Piège :</strong> une limite peut ne pas exister. Exemple : 1/x n'a pas la même limite à gauche et à droite de 0."}
     ],
     exam:"Savoir lire une limite sur un graphique et connaître les limites usuelles."
    },
    {id:"a05",chapter:"ch2",num:2,title:"Calculer une limite sans forme indéterminée",difficulty:2,importance:5,
     summary:"On remplace x par la valeur visée. Si ça donne un nombre normal, c'est fini.",
     blocks:[
      {t:"p",html:"Quand il n'y a pas de problème, on calcule directement."},
      {t:"steps",items:[
        "Remplacer x par la valeur (ou regarder le comportement à l'infini).",
        "Si le résultat est un nombre réel, une valeur infinie claire, ou 0, on conclut.",
        "Si on obtient une forme bizarre comme 0/0 ou ∞-∞, c'est une forme indéterminée : il faut transformer l'expression."
      ]},
      {t:"example",title:"Calcul direct",statement:"Calculer lim_{x→2} (x^2 + 3x - 1).",solution:"On remplace x par 2 : 2^2 + 3×2 - 1 = 4 + 6 - 1 = 9. Donc la limite vaut 9."},
      {t:"example",title:"À l'infini",statement:"Calculer lim_{x→+∞} (3x^2 - 5).",solution:"x^2 devient très grand, donc 3x^2 - 5 tend vers +∞."},
      {t:"warn",html:"<strong>À retenir :</strong> les formes 0/0, ∞/∞, ∞-∞, 0×∞ sont indéterminées. Cela ne veut pas dire « pas de limite » ; ça veut dire « il faut travailler l'expression »."}
     ],
     exam:"Toujours tester le remplacement direct avant d'appliquer une technique."
    },
    {id:"a06",chapter:"ch2",num:3,title:"Lever une indétermination (factoriser, conjugué)",difficulty:3,importance:5,
     summary:"Quand on tombe sur 0/0 ou ∞-∞, on simplifie l'expression : factorisation, quantité conjuguée, mise en facteur du terme dominant.",
     blocks:[
      {t:"h",html:"Technique 1 : factoriser (souvent pour 0/0)"},
      {t:"example",title:"Factorisation",statement:"lim_{x→1} (x^2 - 1)/(x - 1)",solution:"C'est 0/0. On factorise : x^2 - 1 = (x-1)(x+1). Donc (x^2-1)/(x-1)=x+1 (pour x!=1). La limite vaut 2."},
      {t:"h",html:"Technique 2 : quantité conjuguée (racines)"},
      {t:"example",title:"Conjugué",statement:"lim_{x→0} (sqrt(1+x) - 1)/x",solution:"On multiplie haut et bas par sqrt(1+x)+1 : (1+x-1)/(x(sqrt(1+x)+1)) = x/(x(sqrt(1+x)+1)) = 1/(sqrt(1+x)+1). La limite vaut 1/2."},
      {t:"h",html:"Technique 3 : terme dominant à l'infini"},
      {t:"example",title:"Polynôme à l'infini",statement:"lim_{x→+∞} (2x^2 - x + 1)/(x^2 + 3)",solution:"On met x^2 en facteur : (x^2(2 - 1/x + 1/x^2))/(x^2(1 + 3/x^2)) = (2 - 1/x + 1/x^2)/(1 + 3/x^2). Les termes en 1/x tendent vers 0, donc la limite vaut 2."},
      {t:"warn",html:"<strong>Réflexe examen :</strong> 0/0 avec un polynôme => factoriser. 0/0 avec une racine => conjugué. ∞/∞ avec des polynômes => diviser par la plus grande puissance."}
     ],
     exam:"C'est exactement le type de calcul attendu au TD 2 et aux examens."
    },
    {id:"a07",chapter:"ch2",num:4,title:"Théorème des gendarmes",difficulty:3,importance:4,
     summary:"Si une fonction est coincée entre deux fonctions qui vont au même endroit, elle y va aussi.",
     blocks:[
      {t:"p",html:"Le théorème des gendarmes (ou d'encadrement) est très pratique quand la fonction oscille."},
      {t:"formula",html:"Si g(x) <= f(x) <= h(x) et lim g(x)=lim h(x)=L, alors lim f(x)=L."},
      {t:"example",title:"Exemple classique",statement:"Calculer lim_{x→+∞} sin(x)/x.",solution:"On sait que -1 <= sin(x) <= 1. Donc -1/x <= sin(x)/x <= 1/x pour x>0. Or -1/x et 1/x tendent vers 0. Donc sin(x)/x tend vers 0."},
      {t:"p",html:"Image mentale : deux gendarmes emmènent un suspect au même endroit ; le suspect est obligé d'aller au même endroit."},
      {t:"warn",html:"<strong>À vérifier :</strong> il faut les deux inégalités ET la même limite des deux côtés."}
     ],
      exam: "Très utile quand il y a sin, cos, ou (-1)^n qui oscillent."
    },
    {
      id: "a06b", chapter: "ch2", num: 5, title: "Exemples difficiles : limites piégeuses", difficulty: 4, importance: 5,
      summary: "Les vraies difficultés : factoriser, conjugué, sin(x)/x, et changement de variable.",
      blocks: [
        { t: "p", html: "Quand on tombe sur 0/0 ou ∞/∞, on ne devine pas. On transforme l'expression." },
        { t: "example", title: "0/0 avec racine (conjugué)", statement: "Calculer lim_{x→1} (√x - 1)/(x - 1).", solution: "Forme 0/0. On multiplie par le conjugué :<br>(√x - 1)/(x - 1) = (√x - 1)(√x + 1)/((x-1)(√x+1)) = (x-1)/((x-1)(√x+1)) = 1/(√x+1).<br>Donc la limite vaut <strong>1/2</strong>." },
        { t: "example", title: "0/0 trigonométrique", statement: "Calculer lim_{x→0} sin(3x)/x.", solution: "On utilise la limite de référence sin(u)/u → 1 quand u→0.<br>sin(3x)/x = 3 · sin(3x)/(3x).<br>Donc la limite vaut <strong>3</strong>." },
        { t: "example", title: "∞ - ∞ avec racines", statement: "Calculer lim_{x→+∞} (√(x<sup>2</sup> + x) - x).", solution: "Forme ∞ - ∞. Conjugué :<br>(√(x<sup>2</sup>+x)-x)(√(x<sup>2</sup>+x)+x)/(√(x<sup>2</sup>+x)+x) = (x<sup>2</sup>+x-x<sup>2</sup>)/(√(x<sup>2</sup>+x)+x) = x/(√(x<sup>2</sup>+x)+x).<br>On factorise x en haut et en bas. Pour x>0, ça donne 1/(√(1+1/x)+1) → <strong>1/2</strong>." },
        { t: "example", title: "Changement de variable", statement: "Calculer lim_{x→0} (ln(1+2x))/x.", solution: "On pose u=2x (u→0). Alors (ln(1+2x))/x = 2 · ln(1+u)/u.<br>Comme ln(1+u)/u → 1, la limite vaut <strong>2</strong>." },
        { t: "warn", html: "Avant de calculer, écris toujours la forme (0/0, ∞/∞, ...). C'est ce qui justifie la méthode." }
      ],
      exam:"Très fréquent en TD/examen : conjugué, sin(x)/x, ln(1+x)/x, e^x-1/x."
    }
  );
})();