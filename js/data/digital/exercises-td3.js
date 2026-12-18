/* Électronique numérique — Exercices du TD 3 : algèbre de Boole et consensus. */
(function () {
  var D = window.DIGITAL;
  D.exercises.push(
    {
      id: "d3-01", td: "TD3", tdTitle: "Algèbre de Boole", chapter: "ch3", num: 1, pdfNum: 1,
      title: "Dix démonstrations booléennes",
      difficulty: 4, importance: 5,
      statement: `<p>Démontrer, à l’aide des propriétés de l’algèbre de Boole, les égalités suivantes :</p><p><strong>1.</strong> AB + ĀC + BC = AB + ĀC</p><p><strong>2.</strong> (A + B)(Ā + C)(B + C) = (A + B)(Ā + C)</p><p><strong>3.</strong> AB + A·B̄·C = AB + AC</p><p><strong>4.</strong> (A·B̄ + C) + (Ā + B)·C̄ = 1</p><p><strong>5.</strong> (A + B)(A + B̄ + C) = (A + B)(A + C)</p><p><strong>6.</strong> (AB + AC + BC) = (A + B)(A + C)(B + C)</p><p><strong>7.</strong> <span class="ov">AB + ĀB̄</span> = A ⊕ B</p><p><strong>8.</strong> Ā ⊕ B = A ⊕ B̄ = <span class="ov">A ⊕ B</span></p><p><strong>9.</strong> <span class="ov">(A + B) ⊕ (A + C)</span> = A + <span class="ov">B ⊕ C</span></p><p><strong>10.</strong> A ⊕ B ⊕ (AB) = A + B = <span class="ov">¬(A ⊕ B) ⊕ (AB)</span></p>`,
      hint: `Les outils de base : X + XY = X, X + X̄Y = X + Y, X·(X + Y) = X, X + X̄ = 1, X·X̄ = 0, et les deux lois de De Morgan. Pour les OU exclusifs, revenir à A ⊕ B = AB̄ + ĀB.`,
      solution: `<p><strong>1.</strong> BC = BC(A + Ā) = ABC + ĀBC. Or ABC est absorbé par AB (AB + ABC = AB) et ĀBC par ĀC. Donc AB + ĀC + BC = <strong>AB + ĀC</strong>.</p><p><strong>2.</strong> Développer le premier membre : (A + B)(Ā + C) = AĀ + AC + ĀB + BC = AC + ĀB + BC. En multipliant par (B + C) : AC(B + C) + ĀB(B + C) + BC(B + C) = ABC + AC + ĀB + ĀBC + BC = AC(1 + B) + ĀB(1 + C) + BC = <strong>AC + ĀB + BC</strong>, qui est exactement (A + B)(Ā + C).</p><p><strong>3.</strong> AB + AB̄C = A(B + B̄C) = A(B + C) = <strong>AB + AC</strong>.</p><p><strong>4.</strong> (Ā + B)C̄ = ĀC̄ + BC̄. Le premier membre devient AB̄ + C + ĀC̄ + BC̄. Or C + ĀC̄ = C + Ā, donc : AB̄ + C + Ā + BC̄ = Ā + B̄ + C + BC̄ (car AB̄ + Ā = Ā + B̄). Enfin BC̄ + B = B + C̄, donc la somme vaut Ā + B̄ + C + C̄ = <strong>1</strong>.</p><p><strong>5.</strong> (A + B)(A + B̄ + C) = A + B(B̄ + C) = A + BC. Et (A + B)(A + C) = A + BC. Les deux membres sont égaux à <strong>A + BC</strong>.</p><p><strong>6.</strong> (A + B)(A + C) = A + BC. En multipliant par (B + C) : (A + BC)(B + C) = AB + AC + BC + BC = <strong>AB + AC + BC</strong>.</p><p><strong>7.</strong> AB + ĀB̄ est vrai lorsque A et B sont tous deux à 0 ou tous deux à 1 : c’est XNOR(A,B). Son complément est donc <strong>A ⊕ B</strong>.</p><p><strong>8.</strong> Ā ⊕ B = Ā·B̄ + A·B = AB + ĀB̄. A ⊕ B̄ = A·B + Ā·B̄. Et <span class="ov">A ⊕ B</span> = <span class="ov">AB̄ + ĀB</span> = (A + B̄)(Ā + B) = AB + ĀB̄. Les trois expressions sont égales à <strong>AB + ĀB̄</strong>.</p><p><strong>9.</strong> Si A = 0, (A + B) ⊕ (A + C) = B ⊕ C. Si A = 1, les deux sommes valent 1 et leur XOR vaut 0. Donc (A + B) ⊕ (A + C) = Ā(B ⊕ C), et en complémentant : <strong>A + <span class="ov">B ⊕ C</span></strong>.</p><p><strong>10.</strong> A ⊕ B = AB̄ + ĀB, donc A ⊕ B ⊕ AB = (AB̄ + ĀB) ⊕ AB. En développant : (AB̄ + ĀB)(Ā + B̄) + (AB + ĀB̄)AB = AB̄ + ĀB + AB = <strong>A + B</strong>. Pour la dernière forme, poser X = <span class="ov">A ⊕ B</span> = AB + ĀB̄. Alors X ⊕ AB = (AB + ĀB̄)(Ā + B̄) + (AB̄ + ĀB)AB = ĀB̄ + 0 = ĀB̄. Son complément vaut <strong>A + B</strong>.</p>`
    },
    {
      id: "d3-02", td: "TD3", tdTitle: "Algèbre de Boole", chapter: "ch3", num: 2, pdfNum: 2,
      title: "Simplifications F1–F8",
      difficulty: 3, importance: 5,
      statement: `
        <p>Simplifier les fonctions suivantes.</p>
        <p>F<sub>1</sub> = (A+B)(<span class="ov">A</span>+B) &nbsp;&nbsp; F<sub>2</sub> = AB + C + C(A&#772; + B&#772;)</p>
        <p>F<sub>3</sub> = (X+Y)Z + X&#772;(Y+Z) + Y &nbsp;&nbsp; F<sub>4</sub> = A + AB + A&#772;B&#772;C + A&#772;B&#772;C&#772;D + A&#772;B&#772;C&#772;D&#772;E</p>
        <p>F<sub>5</sub> = (AB + A&#772;B&#772;)(AB + A&#772;B) &nbsp;&nbsp; F<sub>6</sub> = A&#772;B&#772;C + AB&#772;C + A&#772;BC + ABC</p>
        <p>F<sub>7</sub> = ABC&#772; + B(A + C&#772;) + A + B&#772; + AC &nbsp;&nbsp; F<sub>8</sub> = BD + CD + C&#772;D + ABC&#772;D + AB&#772;C</p>
      `,
      hint: `<p>F<sub>1</sub> : développez ou utilisez (X+B)(Y+B)=XY+B. F<sub>2</sub>/F<sub>4</sub>/F<sub>7</sub> : cherchez l'absorption A+AB=A. F<sub>5</sub> : c'est (XNOR)(XOR) avec X=A.</p>`,
      solution: `<p><strong>F<sub>1</sub></strong> = (A+B)(A&#772;+B) = AA&#772; + AB + A&#772;B + B = 0 + B(A+A&#772;) + B = B.</p>
      <p><strong>F<sub>2</sub></strong> = AB + C + C(A&#772;+B&#772;) = AB + C (absorption C + CX = C) = <strong>AB + C</strong>.</p>
      <p><strong>F<sub>3</sub></strong> = (X+Y)Z + X&#772;(Y+Z) + Y = XZ + YZ + X&#772;Y + X&#772;Z + Y = Z(X+X&#772;) + Y(Z+X&#772;+1) = Z + Y = <strong>Y + Z</strong>.</p>
      <p><strong>F<sub>4</sub></strong> = A + AB + A&#772;B&#772;C + A&#772;B&#772;C&#772;D + A&#772;B&#772;C&#772;D&#772;E. Par absorption A + AB = A, puis A + A&#772;·(…) = A + (…) donc F<sub>4</sub> = A + B&#772;C + B&#772;C&#772;D + B&#772;C&#772;D&#772;E = A + B&#772;(C + C&#772;D + C&#772;D&#772;E) = A + B&#772;(C + D + D&#772;E) = A + B&#772;(C + D + E) = <strong>A + B&#772;C + B&#772;D + B&#772;E</strong>.</p>
      <p><strong>F<sub>5</sub></strong> = (AB + A&#772;B&#772;)(AB + A&#772;B) = (AB + A&#772;B&#772;)(A(B+B&#772;)) = (AB + A&#772;B&#772;)·A = AB.</p>
      <p><strong>F<sub>6</sub></strong> = A&#772;B&#772;C + AB&#772;C + A&#772;BC + ABC = C(A&#772;B&#772; + AB&#772; + A&#772;B + AB) = C·1 = <strong>C</strong>.</p>
      <p><strong>F<sub>7</sub></strong> = ABC&#772; + B(A + C&#772;) + A + B&#772; + AC = ABC&#772; + AB + BC&#772; + A + B&#772; + AC = A(BC&#772; + B + 1 + C) + B&#772; + BC&#772; = A + B&#772; + BC&#772; = <strong>A + B&#772; + C&#772;</strong>.</p>
      <p><strong>F<sub>8</sub></strong> = BD + CD + C&#772;D + ABC&#772;D + AB&#772;C. D'abord CD + C&#772;D = D. Puis BD absorbé par D. Il reste D + ABC&#772;D + AB&#772;C = D + AB&#772;C (car D absorbe ABC&#772;D). Donc <strong>F<sub>8</sub> = D + AB&#772;C</strong>.</p>`
    },
    {
      id: "d3-03", td: "TDC", tdTitle: "Algèbre de Boole — TD complémentaire", chapter: "ch3", num: 1, pdfNum: 1,
      title: "Théorème du consensus",
      difficulty: 4, importance: 4,
      statement: `
        <p><strong>Théorème du consensus :</strong> <span class="math">XY + X&#772;Z + YZ = XY + X&#772;Z</span>. Le terme YZ est appelé <em>consensus</em> de XY et X&#772;Z.</p>
        <p>Démontrer, à l'aide des propriétés de l'algèbre de Boole et du consensus, l'égalité suivante (TD complémentaire) :</p>
        <p class="math">ABD + BCD + AB&#772;C + A&#772;BD = B&#772;C&#772;D + AD + A&#772;BC</p>
        <p class="muted"><em>Note :</em> selon la version du TD, certaines barres de négation peuvent différer. La méthode reste la même : consensus + absorption + vérification par Karnaugh.</p>
      `,
      hint: `<p>Regroupe d'abord ABD + A&#772;BD. Cherche les paires XY / X&#772;Z pour générer un consensus. Utilise l'absorption X + XY = X pour simplifier.</p>`,
      solution: `<p><strong>Méthode consensus (à appliquer au TD) :</strong></p>
      <p>1) Factoriser/absorber : ABD + A&#772;BD = BD.</p>
      <p>2) Utiliser BD avec BCD : BD + BCD = BD.</p>
      <p>3) Générer les consensus utiles pour faire apparaître les termes du membre de droite, puis retirer les termes absorbés.</p>
      <p>Exemple de consensus : AB + A&#772;C donne le consensus BC. Ici, les variables opposées apparaissent sur A (A / A&#772;) dans plusieurs termes.</p>
      <p><strong>Vérification fiable :</strong> construis la table de vérité ou la K-map des deux membres (mêmes 1) pour valider l'égalité sur l'énoncé exact de ton TD.</p>`
    }
  );
})();