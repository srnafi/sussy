/* Analyse 1 - exercices TD 1 (Suites et limites). */
(function () {
  var A = window.ANALYSIS;
  var ex = [
    {
      id: "an-td1-01", chapter: "ch1", num: 1, td: "TD1", tdTitle: "Suites réelles", pdfNum: "1",
      difficulty: 3, importance: 5,
      statement:`<p>On considère la suite (u_n) définie par :</p>
      <p>u_0 = 2, u_1 = 1, et 3u_{n+2} = 2u_{n+1} + u_n pour tout n ∈ N.</p>
      <ol>
        <li>Soit v_n = u_{n+1} - u_n. Montrer que (v_n) est géométrique et exprimer v_n en fonction de n.</li>
        <li>On pose S_{n+1} = Σ_{k=0}^{n} v_k.
          <ol type="a">
            <li>Exprimer S_{n+1} en fonction de n, puis en fonction de u_0 et u_{n+1}.</li>
            <li>Calculer la limite de S_{n+1} quand n → +∞, puis en déduire la limite de u_n.</li>
          </ol>
        </li>
      </ol>`,
      hint: "Pour 1, calcule v_{n+1} = u_{n+2}-u_{n+1} en remplaçant u_{n+2} grâce à la relation. Pour 2a, la somme est télescopique : les termes s'annulent deux à deux.",
      solution:`<p><strong>1.</strong> On a v_{n+1} = u_{n+2} - u_{n+1}. Or 3u_{n+2} = 2u_{n+1} + u_n, donc u_{n+2} = (2u_{n+1}+u_n)/3.</p>
      <p>v_{n+1} = (2u_{n+1}+u_n)/3 - u_{n+1} = (2u_{n+1}+u_n - 3u_{n+1})/3 = (u_n - u_{n+1})/3 = -1/3 (u_{n+1}-u_n) = -1/3 v_n.</p>
      <p>Donc (v_n) est géométrique de raison q = -1/3. Son premier terme est v_0 = u_1 - u_0 = 1 - 2 = -1.</p>
      <p><strong>Conclusion :</strong> v_n = v_0 × q^n = - (-1/3)^n = - ( -1/3 )^n. (On peut aussi écrire v_n = -(-1/3)^n.)</p>
      <p><strong>2.a.</strong> Comme (v_n) est géométrique de raison q = -1/3 ≠ 1 :</p>
      <p>S_{n+1} = Σ_{k=0}^{n} v_k = v_0 × (1 - q^{n+1})/(1 - q) = (-1) × (1 - (-1/3)^{n+1})/(1 + 1/3) = (-1) × (1 - (-1/3)^{n+1})/(4/3) = -3/4 (1 - (-1/3)^{n+1}).</p>
      <p>En même temps, la somme est télescopique :</p>
      <p>S_{n+1} = (u_1-u_0) + (u_2-u_1) + ... + (u_{n+1}-u_n) = u_{n+1} - u_0.</p>
      <p><strong>2.b.</strong> Comme | -1/3 | < 1, on a (-1/3)^{n+1} → 0. Donc S_{n+1} → -3/4.</p>
      <p>Or u_{n+1} = u_0 + S_{n+1} = 2 + S_{n+1}. Donc lim u_{n+1} = 2 - 3/4 = 5/4.</p>
      <p><strong>Réponse finale :</strong> la suite (u_n) converge vers 5/4.</p>`
    },
    {
      id: "an-td1-02", chapter: "ch1", num: 2, td: "TD1", tdTitle: "Suites réelles", pdfNum: "2",
      difficulty: 3, importance: 4,
      statement:`<p>On considère les deux suites définies pour n ∈ N* :</p>
      <p>u_n = 1 + 1/2^3 + 1/3^3 + ... + 1/n^3 &nbsp;&nbsp; et &nbsp;&nbsp; v_n = u_n + 1/n.</p>
      <p>Montrer que (u_n) et (v_n) convergent vers une même limite (qu'on ne demande pas de calculer).</p>`,
      hint: "Montre que les deux suites sont adjacentes : l'une croît, l'autre décroît, et v_n - u_n tend vers 0.",
      solution:`<p>On utilise les suites adjacentes.</p>
      <p><strong>1) (u_n) est croissante.</strong> u_{n+1} - u_n = 1/(n+1)^3 > 0.</p>
      <p><strong>2) (v_n) est décroissante.</strong> v_{n+1} - v_n = (u_{n+1} + 1/(n+1)) - (u_n + 1/n) = 1/(n+1)^3 + 1/(n+1) - 1/n = 1/(n+1)^3 - 1/(n(n+1)) = (n - (n+1)^2) / (n (n+1)^3) = (n - (n^2 + 2n + 1)) / (n (n+1)^3) = (-n^2 - n - 1) / (n (n+1)^3) < 0.</p>
      <p><strong>3) La différence tend vers 0.</strong> v_n - u_n = 1/n → 0.</p>
      <p>Les suites (u_n) et (v_n) sont adjacentes, donc elles convergent et ont la même limite.</p>`
    },
    {
      id: "an-td1-03", chapter: "ch1", num: 3, td: "TD1", tdTitle: "Suites réelles", pdfNum: "3",
      difficulty: 3, importance: 5,
      statement:`<p>On considère la suite réelle (u_n) définie par :</p>
      <p>u_0 = 1, &nbsp;&nbsp; u_{n+1} = √(u_n + 1), n ∈ N.</p>
      <ol>
        <li>Montrer que la suite (u_n) est strictement croissante. <em>Indication : utiliser la récurrence.</em></li>
        <li>Montrer que u_n ≤ 2.</li>
        <li>En déduire que (u_n) est convergente et calculer sa limite.</li>
      </ol>`,
      hint: "Pour la croissance, montre par récurrence P(n) : u_{n+1} > u_n. Pour la borne, montre par récurrence u_n ≤ 2. Pour la limite l, passe à la limite dans l = √(l+1).",
      solution:`<p><strong>1. Croissance (par récurrence).</strong></p>
      <p><em>Initialisation :</em> u_0 = 1, u_1 = √2 ≈ 1,414, donc u_1 > u_0.</p>
      <p><em>Hérédité :</em> supposons u_{n+1} > u_n. Comme la fonction racine est croissante sur les positifs, on obtient √(u_{n+1}+1) > √(u_n+1), c'est-à-dire u_{n+2} > u_{n+1}.</p>
      <p>Donc (u_n) est strictement croissante.</p>
      <p><strong>2. Majorée par 2 (par récurrence).</strong></p>
      <p><em>Initialisation :</em> u_0 = 1 ≤ 2.</p>
      <p><em>Hérédité :</em> si u_n ≤ 2, alors u_{n+1} = √(u_n+1) ≤ √(2+1) = √3 ≤ 2. (Et même √3 ≈ 1,732 ≤ 2.)</p>
      <p>Donc u_n ≤ 2 pour tout n.</p>
      <p><strong>3. Convergence et limite.</strong></p>
      <p>(u_n) est croissante et majorée par 2, donc elle converge vers un réel l.</p>
      <p>En passant à la limite dans u_{n+1} = √(u_n+1) (et par continuité de la racine) : l = √(l+1).</p>
      <p>Donc l ≥ 0 et l^2 = l + 1, soit l^2 - l - 1 = 0.</p>
      <p>Les solutions sont (1 ± √5)/2. La seule positive est l = (1 + √5)/2 ≈ 1,618 (le nombre d'or).</p>`
    },
    {
      id: "an-td1-04", chapter: "ch1", num: 4, td: "TD1", tdTitle: "Suites réelles", pdfNum: "4",
      difficulty: 3, importance: 5,
      statement:`<p>Soit la suite (u_n) définie par :</p>
      <p>u_0 = 1/2, &nbsp;&nbsp; u_{n+1} = 2u_n/(u_n + 1), n ∈ N.</p>
      <ol>
        <li>Montrer par récurrence que u_n > 0 pour tout n ∈ N. En déduire que la suite (u_n) est bien définie.</li>
        <li>Montrer par récurrence que, pour tout n ∈ N, 1/2 ≤ u_n ≤ 1.</li>
        <li>Montrer que (u_n) est monotone.</li>
        <li>En déduire que (u_n) est convergente et calculer sa limite.</li>
      </ol>`,
      hint: "Pour la monotonie, calcule u_{n+1} - u_n = (2u_n - u_n(u_n+1))/(u_n+1) = u_n(1-u_n)/(u_n+1). Utilise l'encadrement de la question 2.",
      solution:`<p><strong>1.</strong> <em>Initialisation :</em> u_0 = 1/2 > 0. <em>Hérédité :</em> si u_n > 0, alors 2u_n > 0 et u_n+1 > 1 > 0, donc u_{n+1} > 0. Ainsi u_n > 0 pour tout n, et le dénominateur u_n+1 ne s'annule jamais : la suite est bien définie.</p>
      <p><strong>2.</strong> <em>Initialisation :</em> u_0 = 1/2, ok. <em>Hérédité :</em> si 1/2 ≤ u_n ≤ 1, alors u_{n+1} - 1/2 = (2u_n - (u_n+1)/2)/(u_n+1) = (3u_n - 1)/(2(u_n+1)) ≥ (3/2 - 1)/(2(u_n+1)) > 0, donc u_{n+1} ≥ 1/2. Et u_{n+1} - 1 = (2u_n - (u_n+1))/(u_n+1) = (u_n - 1)/(u_n+1) ≤ 0, donc u_{n+1} ≤ 1.</p>
      <p><strong>3.</strong> u_{n+1} - u_n = (2u_n - u_n(u_n+1))/(u_n+1) = (u_n - u_n^2)/(u_n+1) = u_n(1-u_n)/(u_n+1). Comme 0 < u_n ≤ 1, on a u_n(1-u_n) ≥ 0 et u_n+1 > 0. Donc u_{n+1} - u_n ≥ 0 : la suite est croissante.</p>
      <p><strong>4.</strong> (u_n) est croissante et majorée par 1, donc elle converge vers l. Par passage à la limite : l = 2l/(l+1), donc l(l+1)=2l => l^2 + l - 2l = 0 => l^2 - l = 0 => l(l-1)=0. Les candidats sont 0 et 1. Comme u_n ≥ 1/2, la limite est l = 1.</p>`
    },
    {
      id: "an-td1-05", chapter: "ch1", num: 5, td: "TD1", tdTitle: "Suites réelles", pdfNum: "5",
      difficulty: 4, importance: 5,
      statement:`<p>Soit (u_n) la suite définie par :</p>
      <p>u_0 = 7, &nbsp;&nbsp; u_{n+1} = (u_n + 8√(2+u_n)) / 9, n ∈ N.</p>
      <ol>
        <li>Montrer que (u_n) est décroissante et que, pour tout n ∈ N, on a u_n ≥ 2.</li>
        <li>En déduire que (u_n) est convergente et déterminer sa limite.</li>
        <li>Soit w_n = √(2 + u_n) - 2.
          <ol type="a">
            <li>Montrer que (w_n) est géométrique et exprimer w_n en fonction de n.</li>
            <li>En déduire u_n en fonction de n.</li>
          </ol>
        </li>
      </ol>`,
      hint: "Pose f(x)=(x+8√(2+x))/9 sur [-2,+∞). Étudie f(x)-x : factorise en utilisant √(2+x). Pour 3a, calcule √(2+u_{n+1}) en fonction de √(2+u_n) (fais apparaître un carré).",
      solution:`<p><strong>1.</strong> On montre par récurrence que u_n ≥ 2. C'est vrai pour u_0=7. Si u_n ≥ 2, posons t = √(2+u_n) ≥ 2. Alors u_{n+1} = (u_n + 8t)/9. On veut u_{n+1} ≥ 2 ⇔ u_n + 8t ≥ 18 ⇔ (t^2 - 2) + 8t ≥ 18 ⇔ t^2 + 8t - 20 ≥ 0. Or t ≥ 2 donc t^2+8t-20 ≥ 4+16-20 = 0. OK.</p>
      <p>De plus u_{n+1} - u_n = (u_n + 8t - 9u_n)/9 = (8t - 8u_n)/9 = 8(t - u_n)/9. On a u_n = t^2 - 2, donc t - u_n = t - t^2 + 2 = -(t^2 - t - 2) = -(t-2)(t+1). Comme t ≥ 2, on a (t-2) ≥ 0 et (t+1)>0, donc t-u_n ≤ 0, donc u_{n+1} ≤ u_n. La suite est décroissante.</p>
      <p><strong>2.</strong> (u_n) est décroissante et minorée par 2, donc elle converge vers l ≥ 2. Passage à la limite : l = (l + 8√(2+l))/9 => 9l = l + 8√(2+l) => 8l = 8√(2+l) => l = √(2+l) => l^2 = 2+l => l^2-l-2=0 => (l-2)(l+1)=0. Avec l ≥ 2, on obtient l = 2.</p>
      <p><strong>3.a.</strong> Posons encore t = √(2+u_n). Calculons 2+u_{n+1} = 2 + (t^2-2 + 8t)/9 = (18 + t^2 - 2 + 8t)/9 = (t^2 + 8t + 16)/9 = (t+4)^2/9.</p>
      <p>Donc √(2+u_{n+1}) = (t+4)/3 = (√(2+u_n) + 4)/3.</p>
      <p>Alors w_{n+1} = √(2+u_{n+1}) - 2 = (t+4)/3 - 2 = (t+4 - 6)/3 = (t-2)/3 = w_n/3.</p>
      <p>(w_n) est géométrique de raison 1/3. w_0 = √(2+u_0) - 2 = √9 - 2 = 1. Donc w_n = (1/3)^n.</p>
      <p><strong>3.b.</strong> w_n = √(2+u_n) - 2 => √(2+u_n) = 2 + (1/3)^n => 2+u_n = (2 + (1/3)^n)^2.</p>
      <p>Donc u_n = (2 + (1/3)^n)^2 - 2.</p>
      <p><em>Vérification rapide :</em> u_0 = (2+1)^2 - 2 = 7. OK. Et quand n → +∞, u_n → 4-2 = 2. OK.</p>`
    }
  ];
  A.exercises = A.exercises.concat(ex);
})();
