/* Analyse 1 - exercices TD 5 (Monotonie, convexité) + examen. */
(function () {
  var A = window.ANALYSIS;
  var ex = [
    { id:"an-td5-01", chapter:"ch5", num:1, td:"TD5", tdTitle:"Monotonie et convexité", pdfNum:"1",
      difficulty:3, importance:4,
      statement:`<p>Soit f la fonction polynomiale définie par f(x) = 3x^4 - 11x^3 + 12x^2 - 4x + 2.</p>
      <p>Montrer que f' s'annule au moins une fois sur ]0,1[ (théorème de Rolle).</p>`,
      hint:"Vérifie les hypothèses de Rolle sur [0,1] : continuité, dérivabilité, et f(0)=f(1).",
      solution:`<p>f est un polynôme, donc continue sur [0,1] et dérivable sur ]0,1[.</p>
      <p>f(0) = 2.</p>
      <p>f(1) = 3 - 11 + 12 - 4 + 2 = 2.</p>
      <p>Donc f(0)=f(1). D'après le théorème de Rolle, il existe c ∈ ]0,1[ tel que <strong>f'(c)=0</strong>.</p>` },
    { id:"an-td5-02", chapter:"ch5", num:2, td:"TD5", tdTitle:"Monotonie et convexité", pdfNum:"2",
      difficulty:4, importance:4,
      statement:`<p>Soit f : R → R la fonction définie par f(x) = (sin x + cos x) / (1 + cos^2 x).</p>
      <p>Montrer que, pour tout a ∈ R, f' s'annule au moins une fois sur l'intervalle ]a, a+2π[ (théorème de Rolle).</p>`,
      hint:"Montre que f est 2π-périodique et que f(a)=f(a+2π), puis applique Rolle.",
      solution:`<p>Le dénominateur 1+cos^2(x) est toujours ≥ 1, donc f est définie, continue et dérivable sur R.</p>
      <p>Comme sin et cos sont 2π-périodiques, on a f(x+2π)=f(x) pour tout x. En particulier f(a)=f(a+2π).</p>
      <p>Sur [a,a+2π], f est continue, sur ]a,a+2π[ elle est dérivable, et f(a)=f(a+2π).</p>
      <p>Par le théorème de Rolle, il existe c ∈ ]a,a+2π[ tel que <strong>f'(c)=0</strong>.</p>` },
    { id:"an-td5-03", chapter:"ch4", num:3, td:"TD5", tdTitle:"Monotonie et convexité", pdfNum:"3",
      difficulty:3, importance:4,
      statement:`<p>Soit la fonction f définie sur R par f(x) = x^2 e^{-x}.</p>
      <ol>
        <li>Rappeler la formule de Leibniz.</li>
        <li>Calculer f^{(3)}(x).</li>
        <li>Montrer par récurrence que, pour tout entier n ≥ 0, f^{(n)}(x) = (-1)^n (n(n-1) - 2n x + x^2) e^{-x}.</li>
      </ol>`,
      hint:"Écris f(x)=u(x)v(x) avec u(x)=x^2 et v(x)=e^{-x}. Les dérivées de u s'annulent à partir de l'ordre 3.",
      solution:`<p><strong>1.</strong> Formule de Leibniz : (uv)^{(n)} = Σ_{k=0}^{n} C(n,k) u^{(k)} v^{(n-k)}.</p>
      <p><strong>2.</strong> u(x)=x^2, u'(x)=2x, u''(x)=2, u^{(3)}(x)=0. Et v^{(k)}(x)=(-1)^k e^{-x}.</p>
      <p>f^{(3)} = C(3,0)u v^{(3)} + C(3,1)u' v^{(2)} + C(3,2)u'' v^{(1)} + C(3,3)u^{(3)} v^{(0)} = 1·x^2·(-e^{-x}) + 3·2x·(e^{-x}) + 3·2·(-e^{-x}) + 0 = (-x^2 + 6x - 6) e^{-x}.</p>
      <p>On peut aussi écrire : (-1)^3 (3·2 - 6x + x^2) e^{-x} = - (6 - 6x + x^2) e^{-x}. OK.</p>
      <p><strong>3.</strong> <em>Initialisation n=0 :</em> (-1)^0 (0 - 0 + x^2) e^{-x} = x^2 e^{-x} = f(x). OK.</p>
      <p><em>Hérédité :</em> en dérivant f^{(n)}(x)=(-1)^n (n(n-1) - 2n x + x^2) e^{-x}, on obtient (calcul) :</p>
      <p>f^{(n+1)}(x)=(-1)^n [ (-2n + 2x) e^{-x} - (n(n-1) - 2n x + x^2) e^{-x} ] = (-1)^n e^{-x} [ -2n + 2x - n(n-1) + 2n x - x^2 ] = (-1)^{n+1} e^{-x} [ n(n-1) + 2n - 2x - 2n x + x^2 ] = (-1)^{n+1} e^{-x} [ n(n+1) - 2(n+1)x + x^2 ].</p>
      <p>C'est bien la formule au rang n+1. CQFD.</p>` },
    { id:"an-td5-04", chapter:"ch4", num:4, td:"TD5", tdTitle:"Monotonie et convexité", pdfNum:"4.1",
      difficulty:4, importance:4,
      statement:`<p>Étudier la dérivabilité de f(x)=|x^2 - 4| sur R (en particulier en 2 et -2).</p>`,
      hint:"Écris f sans valeur absolue par morceaux. Puis calcule les dérivées à gauche et à droite en 2 et -2.",
      solution:`<p>x^2-4 = (x-2)(x+2) est positif hors de ]-2,2[ et négatif dedans.</p>
      <p>Donc f(x)=x^2-4 si x ≤ -2 ou x ≥ 2, et f(x)=4-x^2 si -2 < x < 2.</p>
      <p>f est dérivable sur R \\ {-2,2} (polynômes).</p>
      <p><strong>En 2 :</strong> dérivée à gauche = lim_{x→2^-} (-2x) = -4. Dérivée à droite = lim_{x→2^+} (2x) = 4. Différentes → <strong>pas dérivable en 2</strong>.</p>
      <p><strong>En -2 :</strong> dérivée à gauche = lim_{x→-2^-} (2x) = -4. Dérivée à droite = lim_{x→-2^+} (-2x) = 4. Différentes → <strong>pas dérivable en -2</strong>.</p>` },
    { id:"an-td5-05", chapter:"ch4", num:5, td:"TD5", tdTitle:"Monotonie et convexité", pdfNum:"4.2",
      difficulty:4, importance:4,
      statement:`<p>Étudier la dérivabilité sur R (en particulier en 0) de :</p>
      <p>h(x) = x^2 sin(1/x) si x ≠ 0, et h(0)=0.</p>`,
      hint:"Utilise la définition : h(x)/x = x sin(1/x). Encadre sin(1/x) entre -1 et 1.",
      solution:`<p>Pour x ≠ 0, h est dérivable (produit/composée de fonctions dérivables).</p>
      <p>En 0 : (h(x)-h(0))/(x-0) = x sin(1/x). Or |x sin(1/x)| ≤ |x| → 0 quand x→0.</p>
      <p>Donc h est dérivable en 0 et <strong>h'(0)=0</strong>.</p>
      <p>Remarque (piège classique) : h' n'est pas continue en 0, car pour x ≠ 0, h'(x)=2x sin(1/x) - cos(1/x) n'a pas de limite en 0.</p>` },
    { id:"an-td5-06", chapter:"ch4", num:6, td:"TD5", tdTitle:"Monotonie et convexité", pdfNum:"5",
      difficulty:4, importance:5,
      statement:`<p>On considère f(x)=ln(1+x) (x>-1), g(x)=e^{2x} et h(x)=f(x)g(x).</p>
      <ol>
        <li>Calculer f', f'', f^{(3)}, f^{(4)} puis g', g'', g^{(3)}, g^{(4)}.</li>
        <li>Montrer par récurrence que f^{(n)}(x)=(-1)^{n-1}(n-1)!(1+x)^{-n} pour n≥1, et que g^{(n)}(x)=2^n e^{2x}.</li>
        <li>Rappeler la formule de Leibniz et en déduire h^{(3)}(x).</li>
        <li>Calculer lim_{x→0} h^{(3)}(x) / 3!.</li>
      </ol>`,
      hint:"Pour f, dérive étape par étape et repère le motif. Pour h^{(3)}, applique Leibniz avec n=3. La limite est juste une évaluation en 0 car h^{(3)} est continue.",
      solution:`<p><strong>1.</strong> f'(x)=(1+x)^{-1}, f''(x)=-(1+x)^{-2}, f^{(3)}(x)=2(1+x)^{-3}, f^{(4)}(x)=-6(1+x)^{-4}.</p>
      <p>g'(x)=2e^{2x}, g''(x)=4e^{2x}, g^{(3)}(x)=8e^{2x}, g^{(4)}(x)=16e^{2x}.</p>
      <p><strong>2.</strong> Récurrence sur f : vraie au rang 1. Si vraie au rang n, alors f^{(n+1)}(x)=(-1)^{n-1}(n-1)! (-n)(1+x)^{-n-1} = (-1)^n n! (1+x)^{-(n+1)}. OK. Pour g, immédiat : g^{(n)}(x)=2^n e^{2x}.</p>
      <p><strong>3.</strong> Leibniz : h^{(3)} = Σ_{k=0}^{3} C(3,k) f^{(k)} g^{(3-k)} = f·8e^{2x} + 3·(1+x)^{-1}·4e^{2x} + 3·(-(1+x)^{-2})·2e^{2x} + 1·2(1+x)^{-3}·e^{2x}.</p>
      <p>Donc h^{(3)}(x)=e^{2x} [8 ln(1+x) + 12/(1+x) - 6/(1+x)^2 + 2/(1+x)^3].</p>
      <p><strong>4.</strong> h^{(3)} est continue en 0, donc la limite vaut h^{(3)}(0)/6. h^{(3)}(0)=1·[0 + 12 - 6 + 2]=8. Donc la limite est <strong>8/6 = 4/3</strong>.</p>`}
  ];
  A.exercises = A.exercises.concat(ex);
})();
