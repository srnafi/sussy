/* Électronique numérique — Contrôles finaux 2025-2026. */
(function () {
  var D = window.DIGITAL;
  D.exercises.push(
    {
      id: "ex-01", td: "EXAM", tdTitle: "Contrôle final — session normale", chapter: "ch5", num: 1, pdfNum: 1,
      title: "Session normale — afficheur 7 segments",
      difficulty: 5, importance: 5,
      statement: `<p>On souhaite afficher les lettres A, C, E, F, H, L, O, P, S, U sur un afficheur à 7 segments. Les segments sont notés a à g et la lettre est codée par X<sub>3</sub>X<sub>2</sub>X<sub>1</sub>X<sub>0</sub> (X<sub>3</sub> bit de poids fort).</p><figure class="dig-fig"><img src="assets/digital/td5-letters.png" alt="Afficheur à 7 segments"><figcaption>Figure 1 : afficheur à 7 segments.</figcaption></figure><p>Table : A 0000 (a,b,c,e,f,g) ; C 0001 (a,d,e,f) ; E 0010 (a,d,e,f,g) ; F 0011 (a,e,f,g) ; H 0100 (b,c,e,f,g) ; L 0101 (d,e,f) ; O 0110 (a,b,c,d,e,f) ; P 0111 (a,b,e,f,g) ; S 1000 (a,c,d,f,g) ; U 1001 (b,c,d,e,f). Les codes 1010 à 1111 sont indifférents.</p><p><strong>1.</strong> Recopier et compléter la table de vérité des sept segments.</p><p><strong>2.</strong> Remplir les tableaux de Karnaugh et donner les expressions simplifiées de chaque segment.</p><p><strong>3.</strong> Dessiner le circuit des segments a, b, c, d, e et g avec des portes à deux entrées.</p>`,
      hint: `Utiliser les cases indifférentes 1010–1111 pour agrandir les regroupements. Segment allumé = 1.`,
      solution: `<p><strong>1.</strong> Table (X<sub>3</sub>X<sub>2</sub>X<sub>1</sub>X<sub>0</sub> → a b c d e f g) :</p><p>0000 → 1 1 1 0 1 1 1 ; 0001 → 1 0 0 1 1 1 0 ; 0010 → 1 0 0 1 1 1 1 ; 0011 → 1 0 0 0 1 1 1 ; 0100 → 0 1 1 0 1 1 1 ; 0101 → 0 0 0 1 1 1 0 ; 0110 → 1 1 1 1 1 1 0 ; 0111 → 1 1 0 0 1 1 1 ; 1000 → 1 0 1 1 0 1 1 ; 1001 → 0 1 1 1 1 1 0 ; 1010–1111 → X X X X X X X.</p><p><strong>2.</strong> Expressions simplifiées :</p><p><strong>a = X̄<sub>3</sub>X̄<sub>2</sub> + X<sub>3</sub>X̄<sub>0</sub> + X<sub>1</sub></strong> ; <strong>b = X̄<sub>3</sub>X̄<sub>1</sub>X̄<sub>0</sub> + X<sub>3</sub>X<sub>0</sub> + X<sub>2</sub>X<sub>1</sub></strong> ; <strong>c = X<sub>3</sub> + X<sub>2</sub>X̄<sub>0</sub> + X̄<sub>1</sub>X̄<sub>0</sub></strong> ; <strong>d = X<sub>3</sub> + X̄<sub>1</sub>X<sub>0</sub> + X<sub>1</sub>X̄<sub>0</sub></strong> ; <strong>e = X̄<sub>3</sub> + X<sub>0</sub></strong> ; <strong>f = 1</strong> ; <strong>g = X̄<sub>2</sub>X<sub>1</sub> + X̄<sub>1</sub>X̄<sub>0</sub> + X<sub>1</sub>X<sub>0</sub></strong>.</p><p><strong>3.</strong> Même construction que dans le TD 5 : décomposer chaque somme de trois termes en deux portes OU et chaque produit de trois variables en deux portes ET. Le segment f est relié au niveau 1.</p>`
    },
    {
      id: "ex-02", td: "EXAM", tdTitle: "Contrôle final — session normale", chapter: "ch6", num: 2, pdfNum: 2,
      title: "Session normale — compteurs",
      difficulty: 4, importance: 5,
      statement: `<p><strong>1.</strong> Identifier la fonction réalisée par le montage de la figure 2.</p><figure class="dig-fig"><img src="assets/digital/exam-n-fig2.png" alt="Trois bascules JK en cascade avec J et K au niveau haut"><figcaption>Figure 2 : montage à trois bascules JK.</figcaption></figure><p><strong>2.</strong> On modifie le montage pour obtenir la figure 3. En expliquant le raisonnement, dire ce que réalise ce montage.</p><figure class="dig-fig"><img src="assets/digital/exam-n-fig3.png" alt="Trois bascules JK avec une porte NON-ET reliant Q0 et Q2 aux entrées de remise à zéro"><figcaption>Figure 3 : montage avec une porte NON-ET de remise à zéro.</figcaption></figure>`,
      hint: `J = K = 1 met chaque bascule en mode basculement. La sortie Q d’une bascule attaque l’horloge de la suivante : c’est un compteur asynchrone. La porte NON-ET décode un état pour la remise à zéro.`,
      solution: `<p><strong>1.</strong> Les trois bascules JK ont J = K = 1 : elles basculent à chaque front d’horloge. La première est cadencée par H, la deuxième par Q<sub>0</sub>, la troisième par Q<sub>1</sub> : c’est un <strong>compteur asynchrone à 3 bits</strong>. Il parcourt 000 à 111, soit un <strong>compteur modulo 8</strong> (division par 8).</p><p><strong>2.</strong> La porte NON-ET reçoit Q<sub>0</sub> et Q<sub>2</sub>. Elle vaut 0 lorsque Q<sub>2</sub> = Q<sub>0</sub> = 1, c’est-à-dire à l’état Q<sub>2</sub>Q<sub>1</sub>Q<sub>0</sub> = 101 (5). Sa sortie attaque les entrées R̄ des trois bascules : dès que l’état 5 apparaît, le compteur est remis à 000. Il compte donc 0, 1, 2, 3, 4 puis revient à 0 : c’est un <strong>compteur modulo 5</strong> (division par 5).</p>`
    },
    {
      id: "ex-03", td: "EXAM", tdTitle: "Contrôle final — session rattrapage", chapter: "ch1", num: 3, pdfNum: 1,
      title: "Rattrapage — opérations",
      difficulty: 3, importance: 4,
      statement: `<p>Établir les opérations présentées dans le tableau :</p><p><strong>En binaire :</strong> 1101100111 − 0001001011.</p><p><strong>En code BCD :</strong> 0001 1000 + 0000 0101.</p><p><strong>En binaire :</strong> 100111 + 100101 + 001101 + 110000 + 111111.</p><p><strong>En binaire :</strong> 101100111 ÷ 1100.</p><p><strong>En hexadécimal :</strong> 3DA + 4EC.</p>`,
      hint: `Repasser en décimal pour contrôler chaque résultat. En BCD, corriger par 6 si un paquet dépasse 9. Pour la division, poser comme en décimal.`,
      solution: `<p><strong>1.</strong> 1101100111<sub>2</sub> = 879 et 0001001011<sub>2</sub> = 75, donc la différence vaut 804 = <strong>1100100100<sub>2</sub></strong>.</p><p><strong>2.</strong> 0001 1000<sub>BCD</sub> = 18 et 0000 0101<sub>BCD</sub> = 5. La somme vaut 23, soit <strong>0010 0011<sub>BCD</sub></strong> (le paquet bas 1000 + 0101 = 1101 &gt; 9 : correction par 6 → 0011 et retenue).</p><p><strong>3.</strong> 39 + 37 + 13 + 48 + 63 = 200 = <strong>11001000<sub>2</sub></strong>.</p><p><strong>4.</strong> 101100111<sub>2</sub> = 359 et 1100<sub>2</sub> = 12. 359 = 12 × 29 + 11, donc quotient <strong>11101<sub>2</sub></strong> (29) et reste <strong>1011<sub>2</sub></strong> (11).</p><p><strong>5.</strong> 3DA<sub>16</sub> = 986 et 4EC<sub>16</sub> = 1260. La somme vaut 2246 = <strong>8C6<sub>16</sub></strong>.</p>`
    },
    {
      id: "ex-04", td: "EXAM", tdTitle: "Contrôle final — session rattrapage", chapter: "ch5", num: 4, pdfNum: 2,
      title: "Rattrapage — circuit carré",
      difficulty: 5, importance: 5,
      statement: `<p>On souhaite réaliser un circuit combinatoire qui calcule le carré de la valeur d’entrée. Il possède trois entrées e<sub>2</sub>, e<sub>1</sub>, e<sub>0</sub> (0 à 7) et des sorties S<sub>0</sub> à S<sub>7</sub>.</p><figure class="dig-fig"><img src="assets/digital/td5-square.png" alt="Circuit carré à trois entrées"><figcaption>Figure 1 : circuit carré.</figcaption></figure><p><strong>1.</strong> Établir la table de vérité.</p><p><strong>2.</strong> Exprimer les équations simplifiées des sorties.</p><p><strong>3.</strong> Dessiner le schéma interne.</p>`,
      hint: `7² = 49 tient sur 6 bits. Les sorties S6 et S7 sont inutiles.`,
      solution: `<p><strong>1.</strong> Table : 000 → 000000 ; 001 → 000001 ; 010 → 000100 ; 011 → 001001 ; 100 → 010000 ; 101 → 011001 ; 110 → 100100 ; 111 → 110001 (S<sub>5</sub>…S<sub>0</sub>).</p><p><strong>2.</strong> <strong>S<sub>0</sub> = e<sub>0</sub></strong> ; <strong>S<sub>1</sub> = 0</strong> ; <strong>S<sub>2</sub> = e<sub>1</sub>ē<sub>0</sub></strong> ; <strong>S<sub>3</sub> = ē<sub>2</sub>e<sub>1</sub>e<sub>0</sub> + e<sub>2</sub>ē<sub>1</sub>e<sub>0</sub></strong> ; <strong>S<sub>4</sub> = e<sub>2</sub>ē<sub>1</sub> + e<sub>2</sub>e<sub>0</sub></strong> ; <strong>S<sub>5</sub> = e<sub>2</sub>e<sub>1</sub></strong> ; S<sub>6</sub> = S<sub>7</sub> = 0.</p><p><strong>3.</strong> Un inverseur sur e<sub>0</sub>, deux ET à 3 entrées pour S<sub>3</sub> réunies par une OU, deux ET à 2 entrées pour S<sub>4</sub> réunies par une OU, une ET pour S<sub>5</sub>.</p>`
    },
    {
      id: "ex-05", td: "EXAM", tdTitle: "Contrôle final — session rattrapage", chapter: "ch6", num: 5, pdfNum: 3,
      title: "Rattrapage — compteur modulo 7",
      difficulty: 4, importance: 4,
      statement: `<p>Identifier la fonction réalisée par le montage ci-dessous.</p><figure class="dig-fig"><img src="assets/digital/exam-r-fig.png" alt="Quatre bascules JK en cascade avec une porte NON-ET à trois entrées"><figcaption>Figure : montage à quatre bascules JK.</figcaption></figure>`,
      hint: `Repérer le mode des bascules (J = K = 1), la cascade des horloges et l’état décodé par la porte NON-ET.`,
      solution: `<p>Les quatre bascules JK ont J = K = 1 : elles basculent à chaque front. La première est cadencée par H, puis Q<sub>0</sub>, Q<sub>1</sub>, Q<sub>2</sub> cadencen les suivantes : c’est un compteur asynchrone à 4 bits.</p><p>La porte NON-ET reçoit Q<sub>0</sub>, Q<sub>1</sub> et Q<sub>2</sub>. Elle vaut 0 lorsque Q<sub>2</sub>Q<sub>1</sub>Q<sub>0</sub> = 111, c’est-à-dire à l’état Q<sub>3</sub>Q<sub>2</sub>Q<sub>1</sub>Q<sub>0</sub> = 0111 (7). Sa sortie remet les quatre bascules à 0. Le compteur parcourt donc 0 à 6 puis revient à 0 : c’est un <strong>compteur modulo 7</strong> (division par 7).</p>`
    }
    ,
    {
      id: "dig-td6-01",
      chapter: "ch6",
      num: 6,
      td: "TD6",
      tdTitle: "TD 6 : Compteurs (séquentiel)",
      title: "Compteur asynchrone / synchrone (lecture de montage)",
      difficulty: 3,
      importance: 4,
      statement: `<p>TD 6 (Circuit logique séquentiel — Compteurs) :</p>
      <ol>
        <li>À partir d'un montage de compteur à bascules, remplir le chronogramme.</li>
        <li>Identifier ce que réalise le montage (compteur / décompteur, modulo).</li>
        <li>Expliquer l'effet d'une modification du câblage (remise à zéro, comptage différent).</li>
      </ol>
      <p><em>Remarque :</em> le TD est basé sur des figures/chronogrammes (montages à bascules). Utilise la méthode : regarder le front actif, suivre Q0 puis Q1 etc., puis déduire la séquence.</p>`,
      hint: `<p>Méthode : pour un compteur asynchrone, l'horloge de la bascule suivante vient de Q (ou Q&#772;) de la précédente. Chaque bascule divise la fréquence par 2. Pour lire le modulo, écris la séquence d'états jusqu'au retour à 000...</p>`,
      solution: `<p><strong>Méthode générale (à appliquer sur la figure du TD) :</strong></p>
      <ul>
        <li>Identifier le type de bascule (JK, D, T) et le front actif.</li>
        <li>Pour un compteur asynchrone : Q0 bascule à chaque front d'horloge, Q1 bascule quand Q0 fait le front actif, etc.</li>
        <li>Écrire la suite d'états (Q2 Q1 Q0) : 000,001,010,011,100,101,110,111... puis retour.</li>
        <li>Si une porte remet à zéro (clear) sur un état donné (ex. 1010), le compteur revient à 0000 : c'est un compteur modulo N.</li>
      </ul>
      <p>Pour les montages du TD 6 : repère la porte NAND/NOR de remise à zéro et l'état détecté. Le modulo = nombre d'états avant remise à zéro.</p>`
    }
  );
})();