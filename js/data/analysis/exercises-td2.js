/* Analyse 1 - exercices TD 2 (Limites, continuité, dérivabilité). */
(function () {
  var A = window.ANALYSIS;
  var ex = [
    { id:"an-td2-01", chapter:"ch2", num:1, td:"TD2", tdTitle:"Limites, continuité, dérivabilité", pdfNum:"1.1",
      difficulty:2, importance:5,
      statement:`<p>Calculer : lim_{x→1} (x^2 + x - 2) / (x - 1).</p>`,
      hint:"C'est une forme 0/0. Factorise le numérateur.",
      solution:`<p>On remplace x par 1 : on obtient 0/0. On factorise : x^2 + x - 2 = (x-1)(x+2).</p>
      <p>Donc (x^2+x-2)/(x-1) = x+2 pour x ≠ 1. La limite vaut 1+2 = <strong>3</strong>.</p>` },
    { id:"an-td2-02", chapter:"ch2", num:2, td:"TD2", tdTitle:"Limites, continuité, dérivabilité", pdfNum:"1.2",
      difficulty:3, importance:5,
      statement:`<p>Calculer : lim_{x→2} sin(x^2 - 4) / (x - 2).</p>`,
      hint:"Fais apparaître (x^2-4)/(x-2) et utilise lim_{u→0} sin(u)/u = 1.",
      solution:`<p>Forme 0/0. On écrit : sin(x^2-4)/(x-2) = [sin(x^2-4)/(x^2-4)] × (x+2), car x^2-4=(x-2)(x+2).</p>
      <p>Quand x→2, u=x^2-4→0 donc sin(u)/u → 1, et (x+2)→4.</p>
      <p>La limite vaut 1 × 4 = <strong>4</strong>.</p>` },
    { id:"an-td2-03", chapter:"ch2", num:3, td:"TD2", tdTitle:"Limites, continuité, dérivabilité", pdfNum:"1.3",
      difficulty:3, importance:4,
      statement:`<p>Calculer : lim_{x→-2} |x^2 + x - 2| / (x + 2).</p>`,
      hint:"Factorise x^2+x-2 = (x-1)(x+2), puis étudie le signe selon que x est à droite ou à gauche de -2.",
      solution:`<p>x^2 + x - 2 = (x-1)(x+2), donc |x^2+x-2| = |x-1|·|x+2|.</p>
      <p>Pour x > -2 (proche de -2) : |x+2| = x+2, donc l'expression vaut |x-1| → |-3| = 3.</p>
      <p>Pour x < -2 : |x+2| = -(x+2), donc l'expression vaut -|x-1| → -3.</p>
      <p>Limite à droite = 3, limite à gauche = -3 : <strong>la limite n'existe pas</strong>.</p>` },
    { id:"an-td2-04", chapter:"ch2", num:4, td:"TD2", tdTitle:"Limites, continuité, dérivabilité", pdfNum:"2.1",
      difficulty:3, importance:5,
      statement:`<p>Calculer : lim_{x→1} ( 1/(1-x) - 2/(1-x^2) ).</p>`,
      hint:"Mets au même dénominateur. Attention : 1-x^2 = (1-x)(1+x).",
      solution:`<p>Forme ∞ - ∞. Dénominateur commun : 1-x^2 = (1-x)(1+x).</p>
      <p>1/(1-x) - 2/(1-x^2) = (1+x - 2)/((1-x)(1+x)) = (x-1)/((1-x)(1+x)).</p>
      <p>Or x-1 = -(1-x), donc l'expression vaut -1/(1+x).</p>
      <p>Quand x→1 : -1/2. <strong>Réponse : -1/2</strong>.</p>` },
    { id:"an-td2-05", chapter:"ch2", num:5, td:"TD2", tdTitle:"Limites, continuité, dérivabilité", pdfNum:"2.2",
      difficulty:2, importance:5,
      statement:`<p>Calculer : lim_{x→1} (√x - 1) / (x - 1).</p>`,
      hint:"Multiplie par la quantité conjuguée √x + 1.",
      solution:`<p>Forme 0/0. On multiplie haut et bas par (√x + 1) :</p>
      <p>(√x - 1)/(x-1) = (x-1)/((x-1)(√x+1)) = 1/(√x+1).</p>
      <p>Quand x→1 : 1/2. <strong>Réponse : 1/2</strong>.</p>` },
    { id:"an-td2-06", chapter:"ch2", num:6, td:"TD2", tdTitle:"Limites, continuité, dérivabilité", pdfNum:"2.3",
      difficulty:2, importance:5,
      statement:`<p>Calculer : lim_{x→+∞} (x^3 + x + 5) / (5x^3 + 7x^2 + 8).</p>`,
      hint:"Mets x^3 en facteur en haut et en bas.",
      solution:`<p>On factorise par x^3 :</p>
      <p>(x^3(1 + 1/x^2 + 5/x^3)) / (x^3(5 + 7/x + 8/x^3)) = (1 + 1/x^2 + 5/x^3) / (5 + 7/x + 8/x^3).</p>
      <p>Quand x→+∞, les termes en 1/x, 1/x^2, 1/x^3 tendent vers 0. <strong>Réponse : 1/5</strong>.</p>` },
    { id:"an-td2-07", chapter:"ch2", num:7, td:"TD2", tdTitle:"Limites, continuité, dérivabilité", pdfNum:"2.4",
      difficulty:3, importance:4,
      statement:`<p>Calculer : lim_{x→+∞} (x + cos x) / (x + sin x).</p>`,
      hint:"Mets x en facteur, puis utilise le fait que sin(x)/x et cos(x)/x tendent vers 0.",
      solution:`<p>On met x en facteur : (x(1 + cos(x)/x)) / (x(1 + sin(x)/x)) = (1 + cos(x)/x) / (1 + sin(x)/x).</p>
      <p>Comme -1 ≤ cos(x) ≤ 1, on a -1/x ≤ cos(x)/x ≤ 1/x, donc cos(x)/x → 0. De même sin(x)/x → 0.</p>
      <p><strong>Réponse : 1</strong>.</p>` },
    { id:"an-td2-08", chapter:"ch2", num:8, td:"TD2", tdTitle:"Limites, continuité, dérivabilité", pdfNum:"2.5",
      difficulty:4, importance:4,
      statement:`<p>Calculer : lim_{x→+∞} (x ln(x+1) - x ln(x)).</p>`,
      hint:"Mets x en facteur puis écris la différence de ln comme un seul ln. Pose t=1/x.",
      solution:`<p>Forme ∞ - ∞. On factorise : x(ln(x+1) - ln(x)) = x ln((x+1)/x) = x ln(1 + 1/x).</p>
      <p>On pose t = 1/x (donc t → 0^+ quand x→+∞) : l'expression devient ln(1+t)/t.</p>
      <p>Limite classique : ln(1+t)/t → 1 quand t→0.</p>
      <p><strong>Réponse : 1</strong>.</p>` },
    { id:"an-td2-09", chapter:"ch2", num:9, td:"TD2", tdTitle:"Limites, continuité, dérivabilité", pdfNum:"3.1",
      difficulty:2, importance:5,
      statement:`<p>Calculer : lim_{x→0} (e^{3x} - 1) / x.</p>`,
      hint:"Fais apparaître la forme (e^u - 1)/u avec u=3x.",
      solution:`<p>On écrit (e^{3x} - 1)/x = 3 × (e^{3x} - 1)/(3x). On pose u=3x → 0.</p>
      <p>Comme (e^u - 1)/u → 1, la limite vaut 3 × 1 = <strong>3</strong>.</p>` },
    { id:"an-td2-10", chapter:"ch2", num:10, td:"TD2", tdTitle:"Limites, continuité, dérivabilité", pdfNum:"3.2",
      difficulty:2, importance:4,
      statement:`<p>Calculer : lim_{x→+∞} (x^2 + 3x) / e^x.</p>`,
      hint:"L'exponentielle l'emporte sur toute puissance de x.",
      solution:`<p>On décompose : x^2/e^x + 3x/e^x. Les limites classiques donnent x^2/e^x → 0 et x/e^x → 0.</p>
      <p><strong>Réponse : 0</strong>.</p>` },
    { id:"an-td2-11", chapter:"ch2", num:11, td:"TD2", tdTitle:"Limites, continuité, dérivabilité", pdfNum:"3.3",
      difficulty:2, importance:4,
      statement:`<p>Calculer : lim_{x→+∞} e^{2x} / x^3.</p>`,
      hint:"L'exponentielle domine x^3. Pose u=2x si tu veux être précis.",
      solution:`<p>On pose u=2x, donc x=u/2 : e^{2x}/x^3 = e^u/(u/2)^3 = 8 e^u/u^3.</p>
      <p>Or e^u/u^3 → +∞ quand u→+∞. <strong>Réponse : +∞</strong>.</p>` },
    { id:"an-td2-12", chapter:"ch3", num:12, td:"TD2", tdTitle:"Limites, continuité, dérivabilité", pdfNum:"4",
      difficulty:3, importance:4,
      statement:`<p>Étudier le prolongement par continuité de la fonction suivante en 0 et en 1 :</p>
      <p>f(x) = (x^2 ln x) / (x^2 - 1).</p>`,
      hint:"En 0, regarde la limite de x^2 ln x. En 1, écris x^2-1=(x-1)(x+1) et utilise la limite de ln(x)/(x-1).",
      solution:`<p><strong>En 0 :</strong> lim_{x→0^+} x^2 ln x = 0 (croissance comparée) et lim_{x→0^+} (x^2 - 1) = -1. Donc lim_{x→0^+} f(x) = 0. On peut prolonger par f̃(0)=0.</p>
      <p><strong>En 1 :</strong> on écrit f(x) = x^2/(x+1) × ln(x)/(x-1). Quand x→1, x^2/(x+1) → 1/2 et ln(x)/(x-1) → 1 (limite classique, ou dérivée de ln en 1).</p>
      <p>Donc lim_{x→1} f(x) = 1/2. On peut prolonger par f̃(1)=1/2.</p>
      <p><strong>Conclusion :</strong> f est prolongeable par continuité en 0 et en 1.</p>` },
    { id:"an-td2-13", chapter:"ch3", num:13, td:"TD2", tdTitle:"Limites, continuité, dérivabilité", pdfNum:"5",
      difficulty:3, importance:4,
      statement:`<p>Déterminer la valeur de α ∈ R pour laquelle la fonction f est continue en 1.</p>
      <p>f(x) = 3x^2 - 1 si x ≥ 1, &nbsp;&nbsp; f(x) = α sin(x^2 - 1)/(x-1) + 1 si x < 1.</p>`,
      hint:"Calcule la limite à gauche en faisant apparaître (x^2-1)/(x-1). Il faut qu'elle soit égale à f(1).",
      solution:`<p>f(1) = 3×1 - 1 = 2 (et limite à droite = 2).</p>
      <p>Pour x < 1 : sin(x^2-1)/(x-1) = [sin(x^2-1)/(x^2-1)] × (x+1). Quand x→1, sin(x^2-1)/(x^2-1) → 1 et (x+1)→2. Donc la limite à gauche vaut α × 2 + 1 = 2α + 1.</p>
      <p>Continuité en 1 ⇔ 2α + 1 = 2 ⇔ 2α = 1 ⇔ <strong>α = 1/2</strong>.</p>` },
    { id:"an-td2-14", chapter:"ch3", num:14, td:"TD2", tdTitle:"Limites, continuité, dérivabilité", pdfNum:"6",
      difficulty:3, importance:4,
      statement:`<p>Soit m ∈ R. On considère f définie sur [0,1] par : f(x)=x^m ln(x) si x ≠ 0, et f(0)=0.</p>
      <p>Pour quelles valeurs de m la fonction f est-elle continue en 0 ?</p>`,
      hint:"Distingue les cas m > 0, m = 0, m < 0. Pour m > 0, pose t=1/x et utilise ln(t)/t^m → 0.",
      solution:`<p><strong>Cas m > 0 :</strong> on pose t=1/x. Alors x^m ln(x) = -ln(t)/t^m → 0 quand t→+∞. Donc lim_{x→0^+} f(x)=0=f(0) : continue.</p>
      <p><strong>Cas m = 0 :</strong> f(x)=ln(x) → -∞. Pas continue.</p>
      <p><strong>Cas m < 0 :</strong> x^m → +∞ et ln(x) → -∞, donc le produit → -∞. Pas continue.</p>
      <p><strong>Conclusion :</strong> f est continue en 0 si et seulement si <strong>m > 0</strong>.</p>` },
    { id:"an-td2-15", chapter:"ch3", num:15, td:"TD2", tdTitle:"Limites, continuité, dérivabilité", pdfNum:"7",
      difficulty:3, importance:5,
      statement:`<p>En utilisant le théorème des valeurs intermédiaires, montrer que chaque équation admet au moins une solution dans l'intervalle indiqué :</p>
      <ol>
        <li>x^3 + x + 4 = 0 sur ]-2, -1[.</li>
        <li>(1/2)cos(x) - 1/(x+1)^2 = 0 sur ]2π, 3π[.</li>
      </ol>`,
      hint:"Pour chaque équation, définis une fonction f, vérifie la continuité, puis compare les signes aux bornes.",
      solution:`<p><strong>1.</strong> Soit f(x)=x^3+x+4. f est continue sur [-2,-1] (polynôme). f(-2) = -8 -2 +4 = -6 < 0. f(-1) = -1 -1 +4 = 2 > 0. Donc f(-2)×f(-1) < 0. Par le TVI, il existe c ∈ ]-2,-1[ tel que f(c)=0.</p>
      <p><strong>2.</strong> Soit g(x)=(1/2)cos(x) - 1/(x+1)^2. g est continue sur [2π,3π] (différence de fonctions continues, et x+1 ≠ 0). g(2π)= (1/2)cos(2π) - 1/(2π+1)^2 = 1/2 - 1/(2π+1)^2 > 0 (car (2π+1)^2 est grand). g(3π)= (1/2)cos(3π) - 1/(3π+1)^2 = -1/2 - 1/(3π+1)^2 < 0. Donc g(2π)×g(3π) < 0. Par le TVI, il existe c ∈ ]2π,3π[ tel que g(c)=0.</p>`}
  ];
  A.exercises = A.exercises.concat(ex);
})();
