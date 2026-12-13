/* Électronique numérique — Chapitre 1 : numération et codage. */
(function () {
  var D = window.DIGITAL;
  D.topics.push(
    {
      id: "n01",
      chapter: "ch1",
      num: 1,
      title: "Analogique et numérique",
      difficulty: 1,
      importance: 4,
      summary: "Une grandeur analogique varie en continu ; une grandeur numérique prend des valeurs discrètes. Le passage de l’une à l’autre se fait en trois étapes.",
      blocks: [
        { t: "p", html: `L’électronique se divise en deux grandes familles de circuits. Les circuits <strong>analogiques</strong> traitent des quantités à valeurs continues : la température de l’air, la pression, une tension, un son. Les circuits <strong>numériques</strong> traitent une série de valeurs discrètes, codées par des chiffres binaires.` },
        { t: "h", html: "La conversion analogique → numérique" },
        { t: "p", html: `Pour entrer dans le monde numérique, une grandeur analogique subit trois opérations successives :` },
        { t: "steps", items: [
          `<strong>L’échantillonnage temporel</strong> : on prélève la valeur du signal à intervalles réguliers (la période d’échantillonnage).`,
          `<strong>La quantification</strong> : chaque valeur prélevée est arrondie au niveau le plus proche d’une échelle finie.`,
          `<strong>Le codage</strong> : chaque niveau est traduit par un nombre binaire.`
        ]},
        { t: "fig", src: "assets/digital/ch1-conversion.png", alt: "Chaîne d’acquisition : capteur, amplificateur, échantillonneur bloqueur, convertisseur analogique-numérique", cap: "De la grandeur physique au nombre binaire : échantillonnage, quantification, codage." },
        { t: "h", html: "Pourquoi le numérique" },
        { t: "list", items: [
          `<strong>Traitement et transmission</strong> : meilleure efficacité et grande fiabilité des données.`,
          `<strong>Stockage plus compact</strong> : un volume réduit pour la même quantité d’information.`,
          `<strong>Reproduction plus précise</strong> : la restitution reste fidèle, comme pour la musique enregistrée.`,
          `<strong>Immunité au bruit</strong> : les fluctuations de tension parasites affectent peu un signal numérique, alors qu’elles déforment un signal analogique.`
        ]},
        { t: "p", html: `Un système réel est souvent <strong>mixte</strong> : un lecteur de disque compact lit des données numériques, puis les convertit en signal analogique pour le haut-parleur.` },
        { t: "warn", html: `Le numérique n’est pas « plus exact » par nature : il est <strong>discrétisé</strong>. La précision dépend du nombre de bits et de la fréquence d’échantillonnage choisis.` }
      ],
      exam: "Savoir définir les deux familles, citer les trois étapes de la conversion et les avantages du numérique. Question de cours classique."
    },
    {
      id: "n02",
      chapter: "ch1",
      num: 2,
      title: "Niveaux logiques et logique positive",
      difficulty: 1,
      importance: 4,
      summary: "Un circuit numérique ne distingue que deux états : HAUT et BAS. En logique positive, HAUT vaut 1 et BAS vaut 0. En TTL, les tensions intermédiaires sont interdites.",
      blocks: [
        { t: "p", html: `L’électronique numérique utilise des circuits où il n’existe que <strong>deux états</strong> ou niveaux de tension : HAUT et BAS. On les représente par un interrupteur ouvert ou fermé, une lampe éteinte ou allumée.` },
        { t: "h", html: "Bit et logique" },
        { t: "list", items: [
          `Le <strong>binaire</strong> est le système de numération à deux chiffres : 0 et 1.`,
          `Un <strong>bit</strong> (BInary digiT) est un chiffre binaire, la plus petite unité d’information.`,
          `<strong>Logique positive</strong> : HAUT = 1 et BAS = 0. C’est la convention courante.`,
          `<strong>Logique négative</strong> : HAUT = 0 et BAS = 1. Peu utilisée.`
        ]},
        { t: "h", html: "Les niveaux du circuit TTL" },
        { t: "p", html: `Les <strong>niveaux logiques</strong> sont les tensions employées pour désigner le 1 et le 0. Sur une famille TTL alimentée en 5 V :` },
        { t: "list", items: [
          `<strong>HAUT</strong> : de 2 V à 5 V.`,
          `<strong>BAS</strong> : de 0 V à 0,8 V.`,
          `<strong>Zone interdite</strong> : entre 0,8 V et 2 V. Une tension dans cette plage n’est ni un 0 ni un 1 fiable.`
        ]},
        { t: "fig", src: "assets/digital/ch1-ttl.png", alt: "Niveaux logiques d’un circuit TTL : HAUT de 2 à 5 V, BAS de 0 à 0,8 V, zone interdite entre 0,8 et 2 V", cap: "Niveaux logiques TTL : une tension de 3,5 V est lue HAUT, une tension de 0,5 V est lue BAS." },
        { t: "example", title: "Lecture d’une tension", statement: "Une tension de 3,5 V arrive sur une entrée TTL. Que vaut le bit lu ? Et pour 0,5 V ?", solution: "3,5 V tombe dans la plage 2–5 V : le circuit lit <strong>1</strong>. 0,5 V tombe dans la plage 0–0,8 V : le circuit lit <strong>0</strong>." },
        { t: "warn", html: `Une tension de 1,2 V n’a pas de valeur logique garantie : le comportement du circuit est indéterminé. Il faut toujours sortir des plages valides, jamais rester dans la zone interdite.` }
      ],
      exam: "Distinguer logique positive et négative, et connaître les seuils TTL. On demande souvent de classer des tensions en 0, 1 ou « non permis »."
    },
    {
      id: "n03",
      chapter: "ch1",
      num: 3,
      title: "Le binaire : convertir dans les deux sens",
      difficulty: 2,
      importance: 5,
      summary: "En binaire, chaque rang pèse une puissance de 2. Pour passer du décimal au binaire, on divise par 2 successivement et on lit les restes à l’envers.",
      blocks: [
        { t: "p", html: `Un nombre binaire s’écrit avec des rangs qui pèsent 1, 2, 4, 8, 16, 32… Le rang le plus à droite est le <strong>LSB</strong> (poids faible), le plus à gauche le <strong>MSB</strong> (poids fort).` },
        { t: "formula", html: `1 0 1 1 0 1₂ = 32 + 8 + 4 + 1 = 45₁₀` },
        { t: "h", html: "Décimal → binaire : divisions par 2" },
        { t: "p", html: `On divise le nombre par 2, on note le reste, et on recommence avec le quotient jusqu’à obtenir 0. Les restes lus <strong>du bas vers le haut</strong> donnent le nombre binaire.` },
        { t: "example", title: "Exemple du TD 1", statement: "Convertir 21, 28, 73 et 43 en binaire par divisions successives.", solution: "21 → 10101₂ (restes 1,0,1,0,1). 28 → 11100₂. 73 → 1001001₂. 43 → 101011₂." },
        { t: "fig", src: "assets/digital/ch1-division.png", alt: "Méthode des divisions successives par 2", cap: "Divisions successives par 2 : les restes se lisent de bas en haut." },
        { t: "h", html: "Binaire → décimal" },
        { t: "p", html: `On additionne les poids des rangs où se trouve un 1.` },
        { t: "example", title: "Exemple du TD 1", statement: "Convertir 1110, 11100, 10000 et 11111 en décimal.", solution: "1110₂ = 8 + 4 + 2 = <strong>14</strong>. 11100₂ = 16 + 8 + 4 = <strong>28</strong>. 10000₂ = <strong>16</strong>. 11111₂ = 16 + 8 + 4 + 2 + 1 = <strong>31</strong>." },
        { t: "h", html: "Partie fractionnaire" },
        { t: "p", html: `Pour la partie après la virgule, on <strong>multiplie par 2</strong> et on garde la partie entière de chaque produit, de gauche à droite.` },
        { t: "example", title: "Exemple du TD 1", statement: "Convertir 228,375 ; 93,75 et 138,145 en binaire.", solution: "228 = 11100100 et 0,375 = 0,011 (exact) : <strong>11100100,011₂</strong>. 93 = 1011101 et 0,75 = 0,11 : <strong>1011101,11₂</strong>. 138 = 10001010 et 0,145 n’a pas d’écriture binaire finie : on garde une approximation, 0,145 ≈ 0,00100101, soit <strong>10001010,00100101₂</strong>." },
        { t: "fig", src: "assets/digital/ch1-binary.png", alt: "Poids des bits et conversion décimal-binaire", cap: "Les poids des rangs binaires et la conversion." },
        { t: "warn", html: `Ne pas confondre le nombre de bits et le nombre de valeurs : avec n bits on code <strong>2ⁿ</strong> valeurs, de 0 à 2ⁿ − 1.` }
      ],
      exam: "Conversion décimal ↔ binaire : la base de tout le reste. Les divisions par 2 doivent être écrites proprement, restes compris."
    },
    {
      id: "n04",
      chapter: "ch1",
      num: 4,
      title: "Hexadécimal et octal",
      difficulty: 2,
      importance: 5,
      summary: "L’hexadécimal regroupe 4 bits, l’octal 3 bits. Ces bases sont des écritures compactes du binaire, pas des systèmes différents.",
      blocks: [
        { t: "p", html: `Écrire de longues chaînes binaires est peu lisible. On les regroupe donc en paquets de <strong>4 bits</strong> (hexadécimal) ou de <strong>3 bits</strong> (octal).` },
        { t: "h", html: "Hexadécimal" },
        { t: "p", html: `Les seize chiffres hexadécimaux sont 0–9 puis A = 10, B = 11, C = 12, D = 13, E = 14, F = 15. Chaque chiffre hexadécimal vaut exactement un paquet de 4 bits.` },
        { t: "example", title: "Exemple du TD 1 (hexadécimal → binaire)", statement: "Convertir 38₁₆, A14₁₆ et FB17₁₆ en binaire.", solution: "3 → 0011 et 8 → 1000 : <strong>0011 1000</strong>. A14 → 1010 0001 0100. FB17 → 1111 1011 0001 0111." },
        { t: "example", title: "Exemple du TD 1 (binaire → hexadécimal)", statement: "Convertir 1110₂, 10111₂ et 10100110₂ en hexadécimal.", solution: "On complète à gauche par des zéros pour former des paquets de 4 : 1110 → <strong>E₁₆</strong>. 1 0111 → <strong>17₁₆</strong>. 1010 0110 → <strong>A6₁₆</strong>." },
        { t: "example", title: "Exemple du TD 1 (hexadécimal ↔ décimal)", statement: "Convertir 92₁₆, EB₁₆, 5C2₁₆ en décimal, puis 33, 284, 2890 et 4019 en hexadécimal.", solution: "92₁₆ = 9 × 16 + 2 = <strong>146</strong>. EB₁₆ = 14 × 16 + 11 = <strong>235</strong>. 5C2₁₆ = 5 × 256 + 12 × 16 + 2 = <strong>1474</strong>. Dans l’autre sens : 33 = <strong>21₁₆</strong>, 284 = <strong>11C₁₆</strong>, 2890 = <strong>B4A₁₆</strong>, 4019 = <strong>FB3₁₆</strong>." },
        { t: "h", html: "Octal" },
        { t: "p", html: `Chaque chiffre octal vaut un paquet de <strong>3 bits</strong>. On convertit par paquets de trois, dans les deux sens.` },
        { t: "example", title: "Exemple du TD 1", statement: "Convertir 64₈, 103₈ et 1024₈ en décimal ; 46, 142 et 219 en octal.", solution: "64₈ = 6 × 8 + 4 = <strong>52</strong>. 103₈ = 64 + 3 = <strong>67</strong>. 1024₈ = 512 + 16 + 4 = <strong>532</strong>. Dans l’autre sens : 46 = <strong>56₈</strong>, 142 = <strong>216₈</strong>, 219 = <strong>333₈</strong>." },
        { t: "example", title: "Exemple du TD 1 (octal ↔ binaire)", statement: "Convertir 57₈, 540₈, 4653₈, 61₈ et 345,125₈ en binaire ; puis 111₂, 1100₂ et 1011110₂ en octal.", solution: "57 → 101 111. 540 → 101 100 000. 4653 → 100 110 101 011. 61 → 110 001. 345,125 → 011 100 101,001 010. Dans l’autre sens : 111 → <strong>7₈</strong>, 1100 → 001 100 = <strong>14₈</strong>, 1011110 → 001 011 110 = <strong>136₈</strong>." },
        { t: "fig", src: "assets/digital/ch1-hex.png", alt: "Table de correspondance entre binaire, hexadécimal et décimal", cap: "La correspondance binaire ↔ hexadécimal : un chiffre hexadécimal par paquet de 4 bits." },
        { t: "fig", src: "assets/digital/ch1-octal.png", alt: "Conversion octal-binaire par paquets de 3 bits", cap: "Octal : un chiffre par paquet de 3 bits." },
        { t: "warn", html: `Toujours compléter par des zéros à gauche, jamais à droite : 111₂ = 0111₂ = 7₁₆, mais 1110₂ = E₁₆.` }
      ],
      exam: "Les conversions croisées binaire ↔ hexadécimal ↔ octal tombent presque à chaque contrôle. La méthode par paquets est la plus rapide."
    },
    {
      id: "n05",
      chapter: "ch1",
      num: 5,
      title: "Arithmétique binaire",
      difficulty: 2,
      importance: 5,
      summary: "Addition, soustraction, multiplication et division se font comme en décimal, avec seulement deux chiffres et des retenues de 1.",
      blocks: [
        { t: "p", html: `Les quatre opérations s’effectuent <strong>colonne par colonne</strong>, exactement comme en décimal, mais avec les règles binaires.` },
        { t: "h", html: "Addition" },
        { t: "formula", html: `0 + 0 = 0 &nbsp;;&nbsp; 0 + 1 = 1 &nbsp;;&nbsp; 1 + 0 = 1 &nbsp;;&nbsp; 1 + 1 = 10 (0 et retenue 1)` },
        { t: "p", html: `La retenue se propage vers la gauche. Exemple : 110101 + 0110 = <strong>111011</strong> (53 + 6 = 59).` },
        { t: "h", html: "Soustraction" },
        { t: "p", html: `On emprunte 2 à la colonne de gauche quand le chiffre du haut est plus petit que celui du bas : 1 − 0 = 1, 0 − 0 = 0, 1 − 1 = 0, 0 − 1 = 1 avec un emprunt.` },
        { t: "example", title: "Exemple du TD 1", statement: "Calculer 1101 − 1001 ; 10001 − 1011 ; 1100 − 1011 ; 1101100111 − 0001001011.", solution: "1101 − 1001 = <strong>0100</strong> (13 − 9 = 4). 10001 − 1011 = <strong>110</strong> (17 − 11 = 6). 1100 − 1011 = <strong>1</strong>. 1101100111 − 0001001011 = <strong>1100100100</strong> (879 − 75 = 804)." },
        { t: "h", html: "Multiplication et division" },
        { t: "p", html: `La multiplication est une suite de produits partiels décalés et d’additions. La division se fait par soustractions successives, comme en décimal.` },
        { t: "example", title: "Exemple du TD 1", statement: "Calculer 1101 × 110, puis 1000 ÷ 101 et 1111010 ÷ 1011.", solution: "1101 × 110 = <strong>1001110</strong> (13 × 6 = 78). 1000 ÷ 101 donne un quotient <strong>1</strong> et un reste <strong>11</strong> (8 = 5 × 1 + 3). 1111010 ÷ 1011 donne un quotient <strong>1011</strong> et un reste <strong>1</strong> (122 = 11 × 11 + 1)." },
        { t: "h", html: "En hexadécimal" },
        { t: "example", title: "Exemple du TD 1", statement: "Calculer DF₁₆ + AC₁₆ ; 23₁₆ + 16₁₆ ; 48₁₆ + 2A₁₆ ; 4C₁₆ + 3A₁₆ ; 7FE₁₆ − 3AB₁₆.", solution: "DF + AC = <strong>18B₁₆</strong> (223 + 172 = 395). 23 + 16 = <strong>39₁₆</strong> (35 + 22 = 57). 48 + 2A = <strong>72₁₆</strong> (72 + 42 = 114). 4C + 3A = <strong>86₁₆</strong> (76 + 58 = 134). 7FE − 3AB = <strong>453₁₆</strong> (2046 − 939 = 1107)." },
        { t: "fig", src: "assets/digital/ch1-add.png", alt: "Exemple d’addition binaire avec retenues", cap: "Addition binaire : la retenue se propage vers la gauche." },
        { t: "warn", html: `En binaire, 1 + 1 = 10 : le résultat s’écrit sur deux colonnes. C’est l’erreur la plus fréquente dans les additions posées.` }
      ],
      exam: "Les opérations posées en binaire et en hexadécimal reviennent chaque année. Vérifier le résultat en repassant en décimal est le meilleur contrôle."
    },
    {
      id: "n06",
      chapter: "ch1",
      num: 6,
      title: "Code DCB et son addition",
      difficulty: 3,
      importance: 5,
      summary: "En DCB, chaque chiffre décimal est codé sur 4 bits. L’addition DCB demande une correction par 6 dès qu’un chiffre dépasse 9.",
      blocks: [
        { t: "p", html: `Le <strong>DCB</strong> (décimal codé binaire, ou BCD) code chaque chiffre décimal séparément sur 4 bits. Contrairement au binaire pur, les combinaisons 1010 à 1111 ne sont pas utilisées.` },
        { t: "formula", html: `19₁₀ = 0001 1001 &nbsp;;&nbsp; 170₁₀ = 0001 0111 0000` },
        { t: "example", title: "Exemple du TD 1", statement: "Convertir 19, 35, 170 et 280 en DCB ; puis 0011 0101 0001 et 0101 0111 0101 en décimal.", solution: "19 → <strong>0001 1001</strong>. 35 → <strong>0011 0101</strong>. 170 → <strong>0001 0111 0000</strong>. 280 → <strong>0010 1000 0000</strong>. Dans l’autre sens : 0011 0101 0001 → <strong>351</strong>. 0101 0111 0101 → <strong>575</strong>." },
        { t: "h", html: "Addition DCB" },
        { t: "p", html: `On additionne chaque paquet de 4 bits comme du binaire. Si la somme d’un paquet <strong>dépasse 9</strong> ou produit une retenue, on ajoute <strong>6</strong> (0110) à ce paquet pour le ramener dans la plage 0–9 et propager la retenue.` },
        { t: "example", title: "Exemple du TD 1", statement: "Additionner 0011 + 0100 ; 10000110 + 00010011 ; 1001 + 0100 ; 1001 + 1001 ; 01001000 + 00110100 (en DCB).", solution: "0011 + 0100 = <strong>0111</strong> (7). 10000110 + 00010011 = <strong>1001 1001</strong> (86 + 13 = 99). 1001 + 0100 : 1001 + 0100 = 1101 > 9, on ajoute 0110 → 1 0011, soit <strong>0001 0011</strong> (13). 1001 + 1001 = 10010 → correction du paquet bas → <strong>0001 1000</strong> (18). 01001000 + 00110100 : paquet bas 1000 + 0100 = 1100 > 9, correction → 0010 avec retenue ; paquet haut 0100 + 0011 + 1 = 1000, soit <strong>1000 0010</strong> (82)." },
        { t: "fig", src: "assets/digital/ch1-bcd.png", alt: "Table de correspondance décimal / DCB", cap: "En DCB, seules les combinaisons 0000 à 1001 sont valides." },
        { t: "fig", src: "assets/digital/ch1-bcd-add.png", alt: "Addition de deux nombres DCB", cap: "Addition DCB : additionner les paquets, puis corriger si nécessaire." },
        { t: "fig", src: "assets/digital/ch1-bcd-corr.png", alt: "Correction par 6 d’un paquet DCB invalide", cap: "La correction par 6 ramène le paquet dans la plage 0–9 et propage la retenue." },
        { t: "warn", html: `DCB n’est pas du binaire : 19 ne s’écrit pas 10011₂ mais 0001 1001. Ne jamais additionner deux nombres DCB comme des binaires purs sans corriger.` }
      ],
      exam: "Conversion décimal ↔ DCB et addition avec correction par 6 : exercice quasi certain, souvent combiné aux opérations binaires."
    }
  );
})();
