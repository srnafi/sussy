/* Électronique numérique — Exercices du TD 4 : SDP, PDS et Karnaugh. */
(function () {
  var D = window.DIGITAL;
  var K = window.DIGHELP.kmap;
  D.exercises.push(
    {
      id: "d4-01", td: "TD4", tdTitle: "SDP, PDS et Karnaugh", chapter: "ch4", num: 1, pdfNum: 1,
      title: "Conversion en SDP",
      difficulty: 3, importance: 5,
      statement: `<p><strong>1.</strong> Convertir les expressions générales suivantes en SDP :</p><p>a) AB + B(CD + EF) &nbsp;;&nbsp; b) <span class="ov">(A·B) + (C·D̄)</span>.</p><p><strong>2.</strong> Convertir les expressions suivantes en une SDP standard :</p><p>a) <span class="ov">(A·B) + (C·D̄)</span> &nbsp;;&nbsp; b) A·B̄·C + Ā·B̄ + A·B·C̄·D &nbsp;;&nbsp; c) Ā·B̄ + A·B·C̄·D.</p>`,
      hint: `Une SDP est une somme de produits. Pour la rendre standard, multiplier chaque terme par (X + X̄) pour chaque variable manquante. Une barre globale se développe d’abord par De Morgan.`,
      solution: `<p><strong>1.</strong> a) AB + B(CD + EF) = <strong>AB + BCD + BEF</strong>.</p><p>b) <span class="ov">(A·B) + (C·D̄)</span> = (Ā + B̄)(C̄ + D) = <strong>ĀC̄ + ĀD + B̄C̄ + B̄D</strong>.</p><p><strong>2.</strong> a) La fonction vaut 1 pour les combinaisons 0000, 0001, 0011, 0100, 0101, 0111, 1000, 1001 et 1011. La SDP standard est donc :</p><p><strong>ĀB̄C̄D̄ + ĀB̄C̄D + ĀB̄CD + ĀBC̄D̄ + ĀBC̄D + ĀBCD + AB̄C̄D̄ + AB̄C̄D + AB̄CD</strong>.</p><p>b) A·B̄·C + Ā·B̄ + A·B·C̄·D vaut 1 pour 0000, 0001, 0010, 0011, 1010, 1011 et 1101. SDP standard :</p><p><strong>ĀB̄C̄D̄ + ĀB̄C̄D + ĀB̄CD̄ + ĀB̄CD + AB̄CD̄ + AB̄CD + ABC̄D</strong>.</p><p>c) Ā·B̄ + A·B·C̄·D vaut 1 pour 0000, 0001, 0010, 0011 et 1101. SDP standard :</p><p><strong>ĀB̄C̄D̄ + ĀB̄C̄D + ĀB̄CD̄ + ĀB̄CD + ABC̄D</strong>.</p>`
    },
    {
      id: "d4-02", td: "TD4", tdTitle: "SDP, PDS et Karnaugh", chapter: "ch4", num: 2, pdfNum: "2–3",
      title: "Conversion en PDS",
      difficulty: 3, importance: 5,
      statement: `<p><strong>1.</strong> Convertir les produits de sommes suivants en un PDS standard :</p><p>a) (A + B̄ + C)(B̄ + C + D̄)(A + B̄ + C̄ + D) &nbsp;;&nbsp; b) (A + B̄)(B + C).</p><p><strong>2.</strong> a) Convertir la SDP suivante en un PDS équivalent :</p><p>ĀB̄C̄ + ĀBC̄ + ĀBC + AB̄C + ABC.</p><p>b) Convertir le PDS suivant en une SDP équivalente :</p><p>(A + B + C̄)(Ā + B̄ + C̄)(A + B̄ + C).</p>`,
      hint: `Pour un PDS standard, ajouter à chaque somme les variables manquantes sous la forme XX̄, puis appliquer la règle 12 : (X + Y)(X + Z) = X + YZ. Pour passer d’une forme à l’autre, la table de vérité est le chemin le plus sûr.`,
      solution: `<p><strong>1.</strong> a) (A + B̄ + C)(B̄ + C + D̄)(A + B̄ + C̄ + D) : les combinaisons qui annulent la fonction sont 0100, 0101, 0110 et 1101. PDS standard :</p><p><strong>(A + B̄ + C + D)(A + B̄ + C + D̄)(A + B̄ + C̄ + D)(Ā + B̄ + C + D̄)</strong>.</p><p>b) (A + B̄)(B + C) : les combinaisons qui annulent la fonction sont 000, 010, 011 et 100. PDS standard :</p><p><strong>(A + B + C)(A + B̄ + C)(A + B̄ + C̄)(Ā + B + C)</strong>.</p><p><strong>2.</strong> a) La SDP vaut 1 pour 000, 010, 011, 101 et 111 ; elle vaut 0 pour 001, 100 et 110. Le PDS équivalent est :</p><p><strong>(A + B + C̄)(Ā + B + C)(Ā + B̄ + C)</strong>.</p><p>b) Le PDS vaut 0 pour 001, 010 et 111 ; il vaut 1 pour 000, 011, 100, 101 et 110. La SDP équivalente est :</p><p><strong>ĀB̄C̄ + ĀBC + AB̄C̄ + AB̄C + ABC̄</strong>.</p>`
    },
    {
      id: "d4-03", td: "TD4", tdTitle: "SDP, PDS et Karnaugh", chapter: "ch4", num: 3, pdfNum: 4,
      title: "Tables de vérité et conversions",
      difficulty: 4, importance: 5,
      statement: `<p><strong>a)</strong> Établir la table de vérité de la SDP standard : A·B̄·C̄ + Ā·B̄·C + A·B·C.</p><p><strong>b)</strong> Établir la table de vérité du PDS standard : (A + B̄)(Ā + B)(A + B).</p><p><strong>c)</strong> Conversion à l’aide de la table de vérité :</p><p><strong>i)</strong> Établir la table de vérité du PDS suivant, puis en déduire la SDP équivalente :</p><p>F = (Ā + B + C)(A + B̄ + C)(Ā + B̄ + C)(A + B̄ + C̄)(A + B + C).</p><p><strong>ii)</strong> Établir la table de vérité de la SDP suivante, puis en déduire le PDS équivalent :</p><p>G = ĀB̄C̄ + ĀBC̄ + ĀBC + AB̄C + ABC.</p>`,
      hint: `Une SDP standard vaut 1 exactement sur les lignes où l’un de ses produits vaut 1. Un PDS standard vaut 0 exactement sur les lignes où l’une de ses sommes vaut 0.`,
      solution: `<p><strong>a)</strong> A·B̄·C̄ vaut 1 en 100 ; Ā·B̄·C vaut 1 en 001 ; A·B·C vaut 1 en 111. Table : 000 → 0 ; 001 → 1 ; 010 → 0 ; 011 → 0 ; 100 → 1 ; 101 → 0 ; 110 → 0 ; 111 → 1.</p><p><strong>b)</strong> (A + B̄)(Ā + B)(A + B) vaut 0 dès qu’une somme vaut 0, c’est-à-dire pour 000, 001, 010, 011, 100 et 101. Elle vaut 1 pour 110 et 111 : F = <strong>A·B</strong>.</p><p><strong>c) i)</strong> F vaut 0 pour 000, 010, 011, 100 et 110 ; il vaut 1 pour 001, 101 et 111. La SDP équivalente est <strong>ĀB̄C + AB̄C + ABC</strong>.</p><p><strong>c) ii)</strong> G vaut 1 pour 000, 010, 011, 101 et 111 ; il vaut 0 pour 001, 100 et 110. Le PDS équivalent est <strong>(A + B + C̄)(Ā + B + C)(Ā + B̄ + C)</strong>.</p>`
    },
    {
      id: "d4-04", td: "TD4", tdTitle: "SDP, PDS et Karnaugh", chapter: "ch4", num: 4, pdfNum: 5,
      title: "Tableaux de Karnaugh F1–F12",
      difficulty: 4, importance: 5,
      statement: `<p>À partir des tableaux de Karnaugh ci-dessous, effectuer les regroupements et rechercher les équations logiques simplifiées.</p>` +
        K({ title: "F1", corner: "C\\BA", rows: ["0","1"], cols: ["00","01","11","10"], values: [["0","1","1","0"],["1","0","0","0"]] }) +
        K({ title: "F2", corner: "C\\BA", rows: ["0","1"], cols: ["00","01","11","10"], values: [["0","1","1","0"],["0","0","1","0"]] }) +
        K({ title: "F3", corner: "C\\BA", rows: ["0","1"], cols: ["00","01","11","10"], values: [["0","1","0","1"],["1","0","1","0"]] }) +
        K({ title: "F4", corner: "DC\\BA", rows: ["00","01","11","10"], cols: ["00","01","11","10"], values: [["0","0","0","0"],["0","1","1","0"],["0","1","1","0"],["0","0","0","0"]] }) +
        K({ title: "F5", corner: "DC\\BA", rows: ["00","01","11","10"], cols: ["00","01","11","10"], values: [["1","0","0","0"],["1","0","0","0"],["1","0","0","0"],["1","0","0","0"]] }) +
        K({ title: "F6", corner: "DC\\BA", rows: ["00","01","11","10"], cols: ["00","01","11","10"], values: [["1","0","0","1"],["0","0","0","0"],["0","0","0","0"],["1","0","0","1"]] }) +
        K({ title: "F7", corner: "DC\\BA", rows: ["00","01","11","10"], cols: ["00","01","11","10"], values: [["1","0","0","1"],["0","1","0","1"],["0","1","0","1"],["0","1","1","0"]] }) +
        K({ title: "F8", corner: "DC\\BA", rows: ["00","01","11","10"], cols: ["00","01","11","10"], values: [["0","1","1","0"],["0","1","0","0"],["0","1","1","1"],["1","1","0","0"]] }) +
        K({ title: "F9", corner: "DC\\BA", rows: ["00","01","11","10"], cols: ["00","01","11","10"], values: [["0","0","0","1"],["1","1","1","1"],["1","1","0","0"],["0","1","0","0"]] }) +
        K({ title: "F10", corner: "DC\\BA", rows: ["00","01","11","10"], cols: ["00","01","11","10"], values: [["1","1","0","1"],["1","1","1","0"],["0","0","0","0"],["1","0","0","1"]] }) +
        K({ title: "F11", corner: "DC\\BA", rows: ["00","01","11","10"], cols: ["00","01","11","10"], values: [["1","0","0","1"],["0","0","0","1"],["0","0","1","1"],["1","0","0","1"]] }) +
        K({ title: "F12", corner: "C\\BA", rows: ["0","1"], cols: ["00","01","11","10"], values: [["0","1","1","0"],["1","0","1","1"]] }),
      hint: `Regrouper les 1 en blocs de 1, 2, 4 ou 8 cases adjacentes, en utilisant les bords du tableau. Chaque bloc élimine les variables qui changent d’une case à l’autre.`,
      solution: `<p><strong>F1 = ĀB̄C + AC̄</strong> (bloc de 2 sur la colonne 01, puis bloc de 2 sur la colonne 10).</p><p><strong>F2 = AB + AC̄</strong>.</p><p><strong>F3 = ĀB̄C + ĀBC̄ + AB̄C̄ + ABC</strong> : quatre 1 isolés, pas de regroupement possible.</p><p><strong>F4 = AC</strong> (bloc de 4 au centre).</p><p><strong>F5 = ĀB̄</strong> (colonne 00 entière).</p><p><strong>F6 = ĀC̄</strong> (les quatre coins se regroupent).</p><p><strong>F7 = ĀBC + ĀC̄D̄ + AB̄C + AC̄D</strong>.</p><p><strong>F8 = AB̄ + AC̄D̄ + B̄C̄D + BCD</strong>.</p><p><strong>F9 = ĀBD̄ + AB̄D + B̄C + CD̄</strong>.</p><p><strong>F10 = ĀC̄ + ACD̄ + B̄D̄</strong>.</p><p><strong>F11 = ĀB + ĀC̄ + BCD</strong>.</p><p><strong>F12 = ĀC + AB + AC̄</strong>.</p>`
    },
    {
      id: "d4-05", td: "TD4", tdTitle: "SDP, PDS et Karnaugh", chapter: "ch4", num: 5, pdfNum: 6,
      title: "Des tables de vérité aux Karnaugh",
      difficulty: 5, importance: 5,
      statement: `<p>À partir des tables de vérité ci-dessous, établir les tableaux de Karnaugh correspondants, effectuer les regroupements et rechercher les équations simplifiées de X, Y et Z.</p><p><strong>X</strong> (entrées b, a) : 00 → 1 ; 01 → 1 ; 10 → 1 ; 11 → 0.</p><p><strong>Y</strong> (entrées c, b, a) : 000 → 1 ; 001 → 1 ; 010 → 0 ; 011 → 0 ; 100 → 0 ; 101 → 0 ; 110 → 1 ; 111 → 1.</p><p><strong>Z</strong> (entrées d, c, b, a) :</p><p>0000 → 0 ; 0001 → 1 ; 0010 → 1 ; 0011 → 1 ; 0100 → 0 ; 0101 → 1 ; 0110 → 1 ; 0111 → 1 ;<br>1000 → 1 ; 1001 → 0 ; 1010 → 0 ; 1011 → 1 ; 1100 → 1 ; 1101 → 1 ; 1110 → 1 ; 1111 → 0.</p>`,
      hint: `Placer les 1 dans un tableau de Karnaugh en respectant l’ordre 00, 01, 11, 10 des lignes et des colonnes. Les bords se touchent : les cases extrêmes sont adjacentes.`,
      solution: `<p><strong>X</strong> = <strong>ā + b̄</strong> (deux blocs de 2 : la ligne a = 0 et la colonne b = 0). C’est la fonction NON-ET.</p>` +
        K({ title: "X", corner: "a\\b", rows: ["0","1"], cols: ["0","1"], values: [["1","1"],["1","0"]] }) +
        `<p><strong>Y</strong> = <strong>b̄c̄ + bc</strong> : deux blocs de 2 aux coins, c’est XNOR(b, c).</p>` +
        K({ title: "Y", corner: "c\\ba", rows: ["0","1"], cols: ["00","01","11","10"], values: [["1","1","0","0"],["0","0","1","1"]] }) +
        `<p><strong>Z</strong> = <strong>ā·b̄·d + ā·b·c + a·b̄·c + a·b·c̄ + a·d̄ + b·d̄</strong>.</p>` +
        K({ title: "Z", corner: "DC\\BA", rows: ["00","01","11","10"], cols: ["00","01","11","10"], values: [["0","1","1","1"],["1","0","1","0"],["1","1","0","1"],["0","1","1","1"]] })
    }
  );
})();
