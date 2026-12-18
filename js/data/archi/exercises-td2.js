/* Archi - exercices TD 2 (Opérations binaires). */
(function () {
  var A = window.ARCHI;
  var ex = [
    { id:"ar-td2-01", chapter:"ch2", num:1, td:"TD2", tdTitle:"Opérations binaires", pdfNum:"1",
      difficulty:2, importance:5,
      statement:`<p>Calculer en binaire :</p><ol><li>10110 + 01101</li><li>110101 - 001110</li><li>1011 + 1111</li></ol>`,
      hint:"Addition : 1+1=0 retenue 1. Soustraction : emprunte comme en décimal mais en base 2.",
      solution:`<p><strong>1.</strong> 10110 + 01101 = 100011 (22+13=35).</p>
      <p><strong>2.</strong> 110101 - 001110 = 100111 (53-14=39).</p>
      <p><strong>3.</strong> 1011 + 1111 = 11010 (11+15=26).</p>` },
    { id:"ar-td2-02", chapter:"ch2", num:2, td:"TD2", tdTitle:"Opérations binaires", pdfNum:"2",
      difficulty:2, importance:4,
      statement:`<p>Effectuer les opérations suivantes en binaire :</p><ol><li>1011 × 101</li><li>11010 ÷ 101</li></ol>`,
      hint:"Multiplication : multiplie par chaque bit puis additionne les décalages. Division : comme la division longue.",
      solution:`<p><strong>1.</strong> 1011 (11) × 101 (5) : 1011 + 0000 + 101100 = 110111 (55? vérifions) : 11×5=55 et 110111=32+16+4+2+1=55. <strong>110111</strong>.</p>
      <p><strong>2.</strong> 11010 (26) ÷ 101 (5) = 101 (5) reste 1. <strong>Quotient 101, reste 1</strong>.</p>` },
    { id:"ar-td2-03", chapter:"ch2", num:3, td:"TD2", tdTitle:"Opérations binaires", pdfNum:"3",
      difficulty:3, importance:5,
      statement:`<p>Sur 8 bits en complément à deux, calculer :</p><ol><li>(+20) + (+15)</li><li>(+20) + (-15)</li><li>(-20) + (-15)</li></ol><p>Préciser s'il y a dépassement (overflow).</p>`,
      hint:"Code chaque nombre en C2 sur 8 bits puis additionne. Overflow si deux nombres de même signe donnent un résultat de signe opposé.",
      solution:`<p>+20 = 00010100. +15 = 00001111. -15 = 11110001. -20 = 11101100.</p>
      <p><strong>1.</strong> 00010100 + 00001111 = 00100011 = 35. OK.</p>
      <p><strong>2.</strong> 00010100 + 11110001 = 00000101 (retenue ignorée sur 8 bits) = 5. OK.</p>
      <p><strong>3.</strong> 11101100 + 11110001 = 11011101 (retenue ignorée) = -35. OK (pas de dépassement : deux négatifs donnent un négatif).</p>` },
    { id:"ar-td2-04", chapter:"ch2", num:4, td:"TD2", tdTitle:"Opérations binaires", pdfNum:"4",
      difficulty:3, importance:4,
      statement:`<p>Sur 4 bits en complément à deux, effectuer 5 + 6. Y a-t-il un problème ? Expliquer.</p>`,
      hint:"Sur 4 bits en C2, la plage est -8 à +7.",
      solution:`<p>Sur 4 bits en C2, la plage va de -8 à +7.</p>
      <p>5 = 0101. 6 = 0110. Somme : 0101 + 0110 = 1011.</p>
      <p>1011 en C2 sur 4 bits représente -5, pas 11. C'est un <strong>débordement (overflow)</strong> : deux positifs donnent un résultat qui ressemble à un négatif, car 11 > 7 (hors plage).</p>` },
    { id:"ar-td2-05", chapter:"ch2", num:5, td:"TD2", tdTitle:"Opérations binaires", pdfNum:"5",
      difficulty:2, importance:4,
      statement:`<p>Convertir (3A7)_16 en binaire puis en décimal.</p>`,
      hint:"Chaque chiffre hexa = 4 bits. A=10.",
      solution:`<p>3 = 0011, A = 1010, 7 = 0111. Donc (3A7)_16 = <strong>0011 1010 0111</strong>.</p>
      <p>Décimal : 3×256 + 10×16 + 7 = 768 + 160 + 7 = <strong>935</strong>.</p>`}
  ];
  A.exercises = A.exercises.concat(ex);
})();
