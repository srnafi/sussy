/* Archi - exercices TD 1 (Codage des nombres). */
(function () {
  var A = window.ARCHI;
  var ex = [
    { id:"ar-td1-01", chapter:"ch2", num:1, td:"TD1", tdTitle:"Codage des nombres", pdfNum:"1",
      difficulty:1, importance:5,
      statement:`<p>Convertir les nombres suivants du décimal vers le binaire :</p><p>13, 25, 64, 100</p>`,
      hint:"Divise par 2 à répétition et lis les restes de bas en haut.",
      solution:`<p>13 : 13/2=6 r1, 6/2=3 r0, 3/2=1 r1, 1/2=0 r1 → <strong>1101</strong>.</p>
      <p>25 : 25→12 r1, 12→6 r0, 6→3 r0, 3→1 r1, 1→0 r1 → <strong>11001</strong>.</p>
      <p>64 : puissance de 2 → <strong>1000000</strong>.</p>
      <p>100 : 100→50 r0, 50→25 r0, 25→12 r1, 12→6 r0, 6→3 r0, 3→1 r1, 1→0 r1 → <strong>1100100</strong>.</p>` },
    { id:"ar-td1-02", chapter:"ch2", num:2, td:"TD1", tdTitle:"Codage des nombres", pdfNum:"2",
      difficulty:1, importance:5,
      statement:`<p>Convertir les nombres suivants du binaire vers le décimal :</p><p>1011, 11001, 101101, 11111111</p>`,
      hint:"Additionne les poids (puissances de 2) des bits égaux à 1.",
      solution:`<p>1011 = 8+2+1 = <strong>11</strong>.</p>
      <p>11001 = 16+8+1 = <strong>25</strong>.</p>
      <p>101101 = 32+8+4+1 = <strong>45</strong>.</p>
      <p>11111111 = 128+64+32+16+8+4+2+1 = <strong>255</strong>.</p>` },
    { id:"ar-td1-03", chapter:"ch2", num:3, td:"TD1", tdTitle:"Codage des nombres", pdfNum:"3",
      difficulty:2, importance:5,
      statement:`<p>Convertir :</p>
      <ol>
        <li>(101011)_2 en décimal</li>
        <li>(156)_10 en binaire</li>
        <li>(2F)_16 en décimal et en binaire</li>
        <li>(10110110)_2 en hexadécimal</li>
      </ol>`,
      hint:"Pour hexa : 1 chiffre hexa = 4 bits. F=15, A=10...",
      solution:`<p><strong>1.</strong> 101011 = 32+8+2+1 = <strong>43</strong>.</p>
      <p><strong>2.</strong> 156 = 128+16+8+4 = <strong>10011100</strong>.</p>
      <p><strong>3.</strong> 2F = 2×16 + 15 = <strong>47</strong>. En binaire : 2=0010, F=1111 → <strong>00101111</strong>.</p>
      <p><strong>4.</strong> 1011 0110 → B 6 → <strong>B6</strong>.</p>` },
    { id:"ar-td1-04", chapter:"ch2", num:4, td:"TD1", tdTitle:"Codage des nombres", pdfNum:"4",
      difficulty:3, importance:5,
      statement:`<p>Représenter les nombres suivants en complément à deux sur 8 bits :</p><p>+18, -18, -1, -128</p>`,
      hint:"Pour un nombre négatif : écrire le positif en binaire, inverser les bits, ajouter 1.",
      solution:`<p>+18 = 00010010.</p>
      <p>-18 : 00010010 → inversion 11101101 → +1 = <strong>11101110</strong>.</p>
      <p>-1 : 00000001 → 11111110 → +1 = <strong>11111111</strong>.</p>
      <p>-128 : 128=10000000. Inversion 01111111. +1 = <strong>10000000</strong> (cas particulier sur 8 bits).</p>` },
    { id:"ar-td1-05", chapter:"ch2", num:5, td:"TD1", tdTitle:"Codage des nombres", pdfNum:"5",
      difficulty:2, importance:4,
      statement:`<p>Donner la valeur décimale des nombres suivants (complément à deux sur 8 bits) :</p><p>01101001, 11101001, 10000001</p>`,
      hint:"Si le bit de gauche est 0, c'est positif. S'il est 1, inverse les bits et ajoute 1 pour trouver la valeur absolue.",
      solution:`<p>01101001 : bit de signe 0, positif. 64+32+8+1 = <strong>105</strong>.</p>
      <p>11101001 : négatif. Inverse : 00010110. +1 : 00010111 = 23. Donc <strong>-23</strong>.</p>
      <p>10000001 : négatif. Inverse : 01111110. +1 : 01111111 = 127. Donc <strong>-127</strong>.</p>` },
    { id:"ar-td1-06", chapter:"ch2", num:6, td:"TD1", tdTitle:"Codage des nombres", pdfNum:"6",
      difficulty:3, importance:4,
      statement:`<p>Effectuer les opérations binaires suivantes (sur 8 bits) :</p>
      <ol><li>01100101 + 00011010</li><li>1001 × 1011</li></ol>`,
      hint:"Addition : comme en décimal mais 1+1=10 (je retiens 1). Multiplication : décalages et additions.",
      solution:`<p><strong>1.</strong> 01100101 (101) + 00011010 (26) = 01111111 (127).</p>
      <p><strong>2.</strong> 1001 (9) × 1011 (11) : 1001×1=1001, 1001×1 (décalé)=10010, 1001×0=00000, 1001×1 (décalé 3)=1001000. Somme = 1001+10010+1001000 = 1100011 = 99. Correct : 9×11=<strong>99 (1100011)</strong>.</p>` },
    { id:"ar-td1-07", chapter:"ch2", num:7, td:"TD1", tdTitle:"Codage des nombres", pdfNum:"7",
      difficulty:3, importance:3,
      statement:`<p>Coder le nombre réel 13,25 en binaire, puis expliquer comment il serait représenté en IEEE 754 simple précision (signe, exposant, mantisse).</p>`,
      hint:"Partie entière : 13 = 1101. Partie fractionnaire : 0,25 = 0,01. Normalise en 1,xxxxx × 2^n.",
      solution:`<p>13 = 1101. 0,25 = 0,01 (car 0,25×2=0,5→0 ; 0,5×2=1,0→1). Donc 13,25 = <strong>1101,01</strong> en binaire.</p>
      <p>Normalisation : 1101,01 = 1,10101 × 2^3.</p>
      <p><strong>Signe</strong> : 0 (positif). <strong>Exposant</strong> : 3 + 127 (biais) = 130 = 10000010. <strong>Mantisse</strong> : 10101000000000000000000 (les bits après la virgule, complétés par des zéros).</p>`}
  ];
  A.exercises = A.exercises.concat(ex);
})();
