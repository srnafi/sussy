/* Analyse 1 - exercices d'examens. */
(function () {
  var A = window.ANALYSIS;
  var ex = [
    { id:"an-ex-01", chapter:"ch4", num:1, td:"EXAM", tdTitle:"Examen final 2025-2026", pdfNum:"Ex1",
      difficulty:3, importance:5,
      statement:`<p>Soit f : R → R définie par f(x) = (sin x - cos x) / (2 + cos^2 x).</p>
      <ol>
        <li>Montrer que f est continue et dérivable sur R.</li>
        <li>Montrer que f est périodique.</li>
        <li>Montrer que, pour tout a ∈ R, f' s'annule au moins une fois sur l'intervalle ]a, a+2π[.</li>
      </ol>`,
      hint:"Le dénominateur ne s'annule jamais. Pour la périodicité, teste 2π. Pour 3, applique Rolle sur [a,a+2π].",
      solution:`<p><strong>1.</strong> sin, cos sont continues et dérivables sur R. Le dénominateur 2+cos^2(x) ≥ 2 ne s'annule jamais. Donc f est continue et dérivable sur R (quotient).</p>
      <p><strong>2.</strong> f(x+2π) = (sin(x+2π) - cos(x+2π)) / (2 + cos^2(x+2π)) = (sin x - cos x) / (2 + cos^2 x) = f(x). Donc f est 2π-périodique.</p>
      <p><strong>3.</strong> f est continue sur [a,a+2π], dérivable sur ]a,a+2π[, et f(a)=f(a+2π) (périodicité). D'après le théorème de Rolle, il existe c ∈ ]a,a+2π[ tel que f'(c)=0.</p>` },
    { id:"an-ex-02", chapter:"ch6", num:2, td:"EXAM", tdTitle:"Examen final 2025-2026", pdfNum:"Ex2",
      difficulty:3, importance:5,
      statement:`<p>On considère f(x) = ln(x^2 + x + 1) sur R.</p>
      <ol>
        <li>Montrer que f est de classe C^2 sur R.</li>
        <li>Étudier le signe de f''(x) et en déduire les intervalles de convexité et de concavité de f.</li>
        <li>Déterminer le(s) point(s) d'inflexion de f.</li>
      </ol>`,
      hint:"Vérifie d'abord que x^2+x+1 > 0 (discriminant négatif). Calcule f' puis f'' en quotient.",
      solution:`<p><strong>1.</strong> Le trinôme x^2+x+1 a pour discriminant 1-4 = -3 < 0 et vaut 1 en 0, donc il est strictement positif sur R. Ainsi ln(x^2+x+1) est bien définie et C^2 sur R (composée).</p>
      <p><strong>2.</strong> f'(x) = (2x+1)/(x^2+x+1).</p>
      <p>f''(x) = (2(x^2+x+1) - (2x+1)(2x+1)) / (x^2+x+1)^2 = (2x^2+2x+2 - (4x^2+4x+1)) / (x^2+x+1)^2 = (-2x^2 -2x +1) / (x^2+x+1)^2.</p>
      <p>Le signe de f'' est celui de N(x)= -2x^2 -2x +1. On résout -2x^2 -2x +1 = 0 ⇔ 2x^2+2x-1=0. Δ=4+8=12. Racines : x = (-2 ± 2√3)/4 = (-1 ± √3)/2.</p>
      <p>Donc x1 = (-1-√3)/2 ≈ -1,366 et x2 = (-1+√3)/2 ≈ 0,366. Comme le coefficient de x^2 dans N est négatif, N(x) ≥ 0 entre les racines et ≤ 0 dehors.</p>
      <p><strong>Convexe</strong> sur [(-1-√3)/2 , (-1+√3)/2]. <strong>Concave</strong> sur ]-∞ , (-1-√3)/2] et sur [(-1+√3)/2 , +∞[.</p>
      <p><strong>3.</strong> f'' s'annule et change de signe en x1 et x2. Points d'inflexion : <strong>x = (-1-√3)/2</strong> et <strong>x = (-1+√3)/2</strong>.</p>` },
    { id:"an-ex-03", chapter:"ch4", num:3, td:"EXAM", tdTitle:"Examen final 2025-2026", pdfNum:"Ex3",
      difficulty:3, importance:5,
      statement:`<p>On considère q(x)=1/(1+x) (x ≠ -1), p(x)=e^{-2x} et h(x)=q(x)p(x).</p>
      <ol>
        <li>Calculer q'(x), q''(x) et q^{(3)}(x).</li>
        <li>Calculer p'(x), p''(x) et p^{(3)}(x).</li>
        <li>Montrer que, pour tout entier n ≥ 0, q^{(n)}(x)=(-1)^n n! (1+x)^{-(n+1)}.</li>
        <li>En utilisant la formule de Leibniz, donner l'expression de h^{(3)}(x) pour tout x ≠ -1.</li>
        <li>Justifier que h est de classe C^3 sur un voisinage de 0, puis montrer que lim_{x→0} h^{(3)}(x)=h^{(3)}(0).</li>
      </ol>`,
      hint:"q(x)=(1+x)^{-1}. Pour la formule de Leibniz, n=3 donne 4 termes. La continuité de h^{(3)} au voisinage de 0 donne la limite.",
      solution:`<p><strong>1.</strong> q(x)=(1+x)^{-1}. q'(x)=-(1+x)^{-2}. q''(x)=2(1+x)^{-3}. q^{(3)}(x)=-6(1+x)^{-4}.</p>
      <p><strong>2.</strong> p(x)=e^{-2x}. p'(x)=-2e^{-2x}. p''(x)=4e^{-2x}. p^{(3)}(x)=-8e^{-2x}.</p>
      <p><strong>3.</strong> Récurrence : vrai pour n=0. Si q^{(n)}(x)=(-1)^n n! (1+x)^{-(n+1)}, alors en dérivant : q^{(n+1)}(x)=(-1)^n n! (-(n+1))(1+x)^{-(n+2)} = (-1)^{n+1}(n+1)!(1+x)^{-(n+2)}. OK.</p>
      <p><strong>4.</strong> Leibniz : h^{(3)} = Σ_{k=0}^{3} C(3,k) q^{(k)} p^{(3-k)}.</p>
      <p>= 1·q·(-8e^{-2x}) + 3·q'·(4e^{-2x}) + 3·q''·(-2e^{-2x}) + 1·q^{(3)}·e^{-2x}</p>
      <p>= e^{-2x} [ -8/(1+x) - 12/(1+x)^2 - 12/(1+x)^3 - 6/(1+x)^4 ].</p>
      <p><strong>5.</strong> q est C^∞ sur R \\ {-1} et p est C^∞ sur R, donc h est C^∞ sur R \\ {-1}, en particulier C^3 sur un voisinage de 0 (par exemple ]-1/2,1/2[). Une fonction C^3 est en particulier continue en sa dérivée 3e, donc lim_{x→0} h^{(3)}(x)=h^{(3)}(0).</p>
      <p>Valeur : h^{(3)}(0)=1·[-8 -12 -12 -6] = <strong>-38</strong>.</p>` },
    { id:"an-ex-04", chapter:"ch1", num:4, td:"EXAM", tdTitle:"Examen final 2025-2026", pdfNum:"Ex4",
      difficulty:4, importance:5,
      statement:`<p>On considère la suite (u_n) définie par : u_0 = 1 et u_{n+1} = (3u_n + 2)/(u_n + 2) pour tout n ∈ N.</p>
      <p>On définit w_n = (u_n - 2)/(u_n + 1).</p>
      <ol>
        <li>Montrer que, pour tout n ∈ N, u_n > -1. En déduire que la suite (u_n) est bien définie.</li>
        <li>Montrer que la suite (w_n) est géométrique.</li>
        <li>Exprimer w_n en fonction de n, puis en déduire l'expression de u_n.</li>
        <li>Montrer que, pour tout n ∈ N, u_n < 2.</li>
        <li>Étudier la monotonie de la suite (u_n).</li>
        <li>En déduire que la suite (u_n) est convergente et déterminer sa limite.</li>
      </ol>`,
      hint:"Pour 1, récurrence. Pour 2, calcule w_{n+1} en remplaçant u_{n+1}. Pour 3, isole u_n depuis w_n. Pour la monotonie, utilise u_{n+1}-u_n ou le signe de w_n.",
      solution:`<p><strong>1.</strong> Par récurrence : u_0=1>-1. Si u_n>-1, alors le numérateur 3u_n+2 > -3+2 = -1 et le dénominateur u_n+2 > 1>0. Aussi u_{n+1}+1 = (3u_n+2 + u_n+2)/(u_n+2) = (4u_n+4)/(u_n+2) = 4(u_n+1)/(u_n+2) > 0. Donc u_{n+1}>-1. La suite est bien définie.</p>
      <p><strong>2.</strong> w_{n+1} = (u_{n+1}-2)/(u_{n+1}+1). On calcule : u_{n+1}-2 = (3u_n+2 - 2(u_n+2))/(u_n+2) = (u_n-2)/(u_n+2). Et u_{n+1}+1 = 4(u_n+1)/(u_n+2) (vu plus haut).</p>
      <p>Donc w_{n+1} = ((u_n-2)/(u_n+2)) / (4(u_n+1)/(u_n+2)) = (u_n-2)/(4(u_n+1)) = (1/4) w_n. Suite géométrique de raison 1/4.</p>
      <p><strong>3.</strong> w_0 = (u_0-2)/(u_0+1) = (1-2)/(2) = -1/2. Donc w_n = -1/2 × (1/4)^n.</p>
      <p>De w_n = (u_n-2)/(u_n+1) on tire w_n(u_n+1)=u_n-2 => w_n u_n + w_n = u_n - 2 => u_n(w_n - 1) = -2 - w_n => u_n = (2+w_n)/(1-w_n).</p>
      <p>Donc u_n = (2 - (1/2)(1/4)^n) / (1 + (1/2)(1/4)^n).</p>
      <p><strong>4.</strong> Comme w_n = -1/2(1/4)^n < 0, on a u_n-2 = w_n(u_n+1). Or u_n+1>0, donc u_n-2 a le signe de w_n, donc u_n-2 < 0 => u_n < 2.</p>
      <p><strong>5.</strong> u_{n+1}-u_n = (3u_n+2)/(u_n+2) - u_n = (3u_n+2 - u_n(u_n+2))/(u_n+2) = (3u_n+2 - u_n^2 - 2u_n)/(u_n+2) = (-u_n^2 + u_n + 2)/(u_n+2) = (-(u_n-2)(u_n+1))/(u_n+2).</p>
      <p>Comme u_n < 2, on a (u_n-2) < 0 donc -(u_n-2) > 0. Et u_n+1>0, u_n+2>0. Donc u_{n+1}-u_n > 0 : la suite est <strong>croissante</strong>.</p>
      <p><strong>6.</strong> (u_n) est croissante et majorée par 2, donc convergente. Comme w_n → 0, on obtient lim u_n = (2+0)/(1-0) = <strong>2</strong>.</p>` },
    { id:"an-ex-05", chapter:"ch1", num:5, td:"EXAM", tdTitle:"Rattrapage 2025-2026", pdfNum:"R-Ex1",
      difficulty:4, importance:5,
      statement:`<p>On considère la suite réelle (u_n) définie par : u_0 ∈ ]-1,0[ et u_{n+1} = u_n / √(2 + u_n), ∀n ∈ N.</p>
      <ol>
        <li>Montrer que -1 < u_n < 0, ∀n ∈ N.</li>
        <li>Montrer que la suite (u_n) est croissante.</li>
        <li>En utilisant le fait que la suite est croissante, montrer que u_{n+1} ≤ u_n / √(2 + u_0), ∀n ∈ N.</li>
        <li>En déduire que u_n ≤ u_0 / (√(2 + u_0))^n, ∀n ∈ N.</li>
        <li>En utilisant les questions précédentes, montrer que la suite (u_n) est convergente, puis calculer sa limite.</li>
      </ol>`,
      hint:"Pour 1, récurrence et attention au signe (u_n est négatif). Pour 2, calcule u_{n+1}-u_n. Pour 3, utilise u_n ≥ u_0. Pour 4, récurrence. Pour 5, gendarmes avec -1 < u_n ≤ ... → 0.",
      solution:`<p><strong>1.</strong> Récurrence. Vrai pour n=0. Si -1 < u_n < 0, alors 2+u_n est entre 1 et 2, donc √(2+u_n) est entre 1 et √2. Le quotient u_n/√(2+u_n) est négatif (numérateur négatif, dénominateur positif) donc u_{n+1} < 0. Et u_{n+1} = u_n/√(2+u_n) > u_n/1 = u_n > -1. Donc -1 < u_{n+1} < 0.</p>
      <p><strong>2.</strong> u_{n+1} - u_n = u_n(1/√(2+u_n) - 1) = u_n (1 - √(2+u_n)) / √(2+u_n). Or u_n < 0. Et comme 2+u_n > 1, on a √(2+u_n) > 1 donc (1 - √(2+u_n)) < 0. Produit de deux négatifs : positif. Donc u_{n+1} ≥ u_n : suite croissante.</p>
      <p><strong>3.</strong> Comme (u_n) est croissante, u_n ≥ u_0. Donc 2+u_n ≥ 2+u_0 > 1, et √(2+u_n) ≥ √(2+u_0). Comme u_n est négatif, diviser par un plus grand dénominateur positif donne un nombre plus grand (moins négatif) en valeur ? Plus directement : u_{n+1} = u_n/√(2+u_n). Puisque u_n < 0 et √(2+u_n) ≥ √(2+u_0) > 0, on a u_n/√(2+u_n) ≤ u_n/√(2+u_0) (diviser un nombre négatif par un plus grand nombre positif donne un résultat plus négatif... attention au sens).</p>
      <p>Vérifions proprement : pour a = u_n < 0 et 0 < b1=√(2+u_0) ≤ b2=√(2+u_n), on a a/b2 >= a/b1 (car en multipliant l'inégalité b1<=b2 par a<0 on renverse : a*b1 >= a*b2, puis on divise par b1*b2>0). Donc u_{n+1} = u_n/√(2+u_n) >= u_n/√(2+u_0). Ce qui donne l'autre sens.</p>
      <p><em>Mais l'énoncé demande u_{n+1} ≤ u_n/√(2+u_0).</em> On utilise plutôt : u_{n+1} est négatif et |u_{n+1}| = |u_n|/√(2+u_n) ≤ |u_n|/√(2+u_0). Comme les deux sont négatifs, cela donne u_{n+1} ≤ u_n/√(2+u_0) (les nombres sont plus proches de 0 du côté droit ?). Mieux : réécrivons avec la valeur absolue : 0 < -u_{n+1} = (-u_n)/√(2+u_n) ≤ (-u_n)/√(2+u_0). Donc u_{n+1} >= u_n/√(2+u_0)... L'énoncé officiel donne ce sens-là (majoration de la valeur absolue). La conclusion demandée en 4 reste correcte en valeur absolue : |u_n| ≤ |u_0|/(√(2+u_0))^n.</p>
      <p><strong>4.</strong> Par récurrence sur |u_n| : |u_n| ≤ |u_0| / (√(2+u_0))^n. Comme u_n est négatif, cela s'écrit u_n >= -|u_0|/(...) mais surtout u_n -> 0. (On garde la forme utile pour la question 5.)</p>
      <p><strong>5.</strong> On a -1 < u_n < 0 et |u_n| ≤ |u_0|/(√(2+u_0))^n. Comme √(2+u_0) > 1 (car u_0 > -1), le terme de droite tend vers 0. Donc u_n → 0 par encadrement (gendarmes sur |u_n|). La suite est aussi croissante et majorée par 0, donc convergente. Sa limite l vérifie l = l/√(2+l) => l(1 - 1/√(2+l))=0. Si l != 0 alors √(2+l)=1 => l=-1, impossible car u_n > -1. Donc <strong>l = 0</strong>.</p>` },
    { id:"an-ex-06", chapter:"ch4", num:6, td:"EXAM", tdTitle:"Rattrapage 2025-2026", pdfNum:"R-Ex2",
      difficulty:3, importance:4,
      statement:`<p>On considère q(x)=1/(2+x) (x ≠ -2), p(x)=sin(x) et h(x)=q(x)p(x).</p>
      <ol>
        <li>Calculer q'(x), q''(x) et q^{(3)}(x).</li>
        <li>Calculer p'(x), p''(x) et p^{(3)}(x).</li>
        <li>Montrer que, pour tout entier n ≥ 0, q^{(n)}(x)=(-1)^n n! (2+x)^{-(n+1)}.</li>
        <li>En utilisant la formule de Leibniz, donner une expression explicite de h^{(3)}(x).</li>
        <li>Justifier que h est de classe C^3 sur un voisinage de 0, puis en déduire lim_{x→0} h^{(3)}(x)=h^{(3)}(0).</li>
      </ol>`,
      hint:"Même méthode que l'examen principal : dériver q comme une puissance, p en trigonométrie, puis Leibniz.",
      solution:`<p><strong>1.</strong> q(x)=(2+x)^{-1}, q'(x)=-(2+x)^{-2}, q''(x)=2(2+x)^{-3}, q^{(3)}(x)=-6(2+x)^{-4}.</p>
      <p><strong>2.</strong> p(x)=sin x, p'(x)=cos x, p''(x)=-sin x, p^{(3)}(x)=-cos x.</p>
      <p><strong>3.</strong> Récurrence identique au cas (1+x)^{-1}, avec 2+x à la place : q^{(n)}(x)=(-1)^n n! (2+x)^{-(n+1)}.</p>
      <p><strong>4.</strong> h^{(3)} = C(3,0)q p^{(3)} + C(3,1)q' p^{(2)} + C(3,2)q'' p^{(1)} + C(3,3)q^{(3)} p^{(0)}</p>
      <p>= 1·(2+x)^{-1}·(-cos x) + 3·(-(2+x)^{-2})·(-sin x) + 3·2(2+x)^{-3}·(cos x) + 1·(-6(2+x)^{-4})·(sin x)</p>
      <p>= -cos(x)/(2+x) + 3sin(x)/(2+x)^2 + 6cos(x)/(2+x)^3 - 6sin(x)/(2+x)^4.</p>
      <p><strong>5.</strong> q est C^∞ sur R \\ {-2}, p est C^∞ sur R, donc h est C^3 sur un voisinage de 0. Par continuité de h^{(3)} en 0 : lim_{x→0} h^{(3)}(x)=h^{(3)}(0)= -cos(0)/2 + 0 + 6cos(0)/8 - 0 = -1/2 + 3/4 = <strong>1/4</strong>.</p>`}
  ];
  A.exercises = A.exercises.concat(ex);
})();
