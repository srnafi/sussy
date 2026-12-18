/* Archi - Chapitre 2 : Codage des nombres et des caractères. */
(function () {
  var A = window.ARCHI; var H = window.ARCHIHELP;
  A.topics.push(
    { id:"ar05", chapter:"ch2", num:1, title:"Binaire, décimal, hexadécimal", difficulty:2, importance:5,
      summary:"Le binaire (base 2) utilise 0 et 1. L'hexadécimal (base 16) est un raccourci pratique du binaire.",
      blocks:[
        {t:"p", html:"Nous comptons en <strong>base 10</strong> (0 à 9). L'ordinateur compte en <strong>base 2</strong> (0 et 1). Les informaticiens utilisent aussi la <strong>base 16</strong> (hexadécimal) car elle est plus compacte."},
        {t:"h", html:"Les bases à connaître"},
        {t:"list", items:[
          "<strong>Décimal (base 10)</strong> : chiffres 0-9. Exemple : 13.",
          "<strong>Binaire (base 2)</strong> : chiffres 0-1. Exemple : 1101.",
          "<strong>Hexadécimal (base 16)</strong> : 0-9 puis A=10, B=11, C=12, D=13, E=14, F=15. Exemple : D."
        ]},
        {t:"svg", cap:"Chaque bit a un poids : une puissance de 2.", html:H.svgBits(['1','1','0','1'], '1101 en binaire = 8+4+0+1 = 13')},
        {t:"example", title:"Lire un binaire", statement:"Que vaut 10110 en décimal ?", solution:"Poids : 16 8 4 2 1. Bits : 1 0 1 1 0. Donc 16 + 4 + 2 = 22."},
        {t:"warn", html:"<strong>Astuce :</strong> pour l'hexadécimal, 1 chiffre hexa = 4 bits. Exemple : A = 1010, F = 1111."}
      ],
      exam:"Conversions entre bases : question quasi sûre." },
    { id:"ar06", chapter:"ch2", num:2, title:"Convertir décimal ↔ binaire", difficulty:2, importance:5,
      summary:"Décimal vers binaire : divisions par 2. Binaire vers décimal : additionner les poids des bits à 1.",
      blocks:[
        {t:"h", html:"Décimal → binaire (méthode des divisions)"},
        {t:"steps", items:[
          "Diviser le nombre par 2.",
          "Noter le reste (0 ou 1).",
          "Recommencer avec le quotient jusqu'à 0.",
          "Lire les restes de bas en haut."
        ]},
        {t:"example", title:"25 en binaire", statement:"Convertir 25 en binaire.", solution:"25/2=12 reste 1. 12/2=6 reste 0. 6/2=3 reste 0. 3/2=1 reste 1. 1/2=0 reste 1. On lit de bas en haut : 11001. Donc 25 = 11001."},
        {t:"h", html:"Binaire → décimal (méthode des poids)"},
        {t:"steps", items:[
          "Écrire les puissances de 2 sous chaque bit (1,2,4,8,16...).",
          "Additionner les poids là où il y a un 1."
        ]},
        {t:"example", title:"101101 en décimal", statement:"Convertir 101101 en décimal.", solution:"Poids : 32,16,8,4,2,1. Bits : 1,0,1,1,0,1. Somme : 32 + 8 + 4 + 1 = 45."}
      ],
      exam:"Savoir faire la conversion dans les deux sens, proprement." },
    { id:"ar07", chapter:"ch2", num:3, title:"Nombres signés : complément à deux", difficulty:3, importance:5,
      summary:"Pour représenter les nombres négatifs en binaire, on utilise le complément à deux.",
      blocks:[
        {t:"p", html:"Sur n bits, on peut représenter des nombres positifs et négatifs avec le <strong>complément à deux</strong>. Le bit le plus à gauche indique le signe (0 = positif, 1 = négatif)."},
        {t:"h", html:"Méthode pour obtenir -X (complément à deux)"},
        {t:"steps", items:[
          "Écrire X en binaire sur n bits.",
          "Inverser tous les bits (0 devient 1, 1 devient 0) : complément à un.",
          "Ajouter 1."
        ]},
        {t:"example", title:"Représenter -5 sur 8 bits", statement:"Coder -5 en complément à deux sur 8 bits.", solution:"+5 = 00000101. Inversion : 11111010. +1 : 11111011. Donc -5 = 11111011."},
        {t:"example", title:"Lire un nombre négatif", statement:"Que vaut 11101100 en complément à deux sur 8 bits ?", solution:"Le bit de gauche est 1, donc négatif. Inverse : 00010011. +1 : 00010100 = 20. Donc la valeur est -20."},
        {t:"warn", html:"<strong>À retenir :</strong> sur 8 bits en complément à deux, on peut représenter de -128 à +127."}
      ],
      exam:"Question fréquente : coder/décoder un nombre négatif sur 8 bits." },
    { id:"ar08", chapter:"ch2", num:4, title:"Nombres réels : virgule flottante (IEEE 754)", difficulty:4, importance:4,
      summary:"Les nombres à virgule sont stockés avec un signe, un exposant et une mantisse (format IEEE 754).",
      blocks:[
        {t:"p", html:"Pour stocker des nombres comme 3,14 ou -0,001, l'ordinateur utilise la <strong>virgule flottante</strong>. L'idée ressemble à la notation scientifique : 1,23 × 10^4."},
        {t:"svg", cap:"Format IEEE 754 simple précision : 1 bit de signe, 8 bits d'exposant, 23 bits de mantisse.", html:H.ieee32('1','10000010','01000000000000000000000')},
        {t:"list", items:[
          "<strong>Signe (1 bit)</strong> : 0 = positif, 1 = négatif.",
          "<strong>Exposant (8 bits)</strong> : puissance de 2, avec un biais de 127.",
          "<strong>Mantisse (23 bits)</strong> : les chiffres après la virgule en binaire (normalisé)."
        ]},
        {t:"example", title:"Idée", statement:"Pourquoi on ne stocke pas juste 13,25 en binaire directement ?", solution:"Parce que la position de la virgule peut varier. La virgule flottante permet de représenter des très grands et des très petits nombres avec le même format."},
        {t:"warn", html:"<strong>Limite :</strong> certains nombres décimaux (comme 0,1) ne s'écrivent pas exactement en binaire, d'où des petits arrondis."}
      ],
      exam:"Savoir expliquer les 3 champs (signe, exposant, mantisse) et le rôle du biais." },
    { id:"ar09", chapter:"ch2", num:5, title:"Codage des caractères (ASCII, UTF-8)", difficulty:2, importance:4,
      summary:"Chaque caractère est codé par un nombre. ASCII utilise 7/8 bits ; UTF-8 permet tous les alphabets.",
      blocks:[
        {t:"p", html:"Un texte est une suite de caractères. Chaque caractère est stocké comme un nombre."},
        {t:"list", items:[
          "<strong>ASCII</strong> : code sur 7 bits (128 caractères). 'A' = 65, 'a' = 97, '0' = 48, espace = 32.",
          "<strong>ASCII étendu</strong> : 8 bits (256 caractères).",
          "<strong>Unicode / UTF-8</strong> : peut représenter tous les alphabets (arabe, chinois, emojis...). UTF-8 est le plus utilisé sur le web."
        ]},
        {t:"example", title:"Lire un code ASCII", statement:"Le code 66 correspond à quelle lettre ?", solution:"A = 65, donc 66 = B."},
        {t:"example", title:"Mot en ASCII", statement:"Coder 'Hi' en ASCII (décimal).", solution:"H = 72, i = 105. Donc 72 105."},
        {t:"warn", html:"<strong>Piège :</strong> 'A' (65) et 'a' (97) sont différents. Le chiffre '0' a le code 48, pas 0."}
      ],
      exam: "Savoir poser une addition binaire proprement et repérer une retenue."
    },
    {
      id: "ar09b", chapter: "ch2", num: 6, title: "Exemples difficiles : IEEE 754 et overflow", difficulty: 4, importance: 4,
      summary: "Deux pièges classiques : débordement en complément à 2 et codage des réels en IEEE 754.",
      blocks: [
        { t: "p", html: "Ces exercices font peur, mais ils suivent toujours la même méthode." },
        { t: "example", title: "Overflow en complément à 2 (4 bits)", statement: "Sur 4 bits en C2 (plage -8 à +7), calculer 5 + 6.", solution: "5 = 0101, 6 = 0110. Somme : 1011. En C2 sur 4 bits, 1011 représente -5, pas 11. C'est un <strong>overflow</strong> : le vrai résultat (11) est hors plage. Signe inattendu (positif + positif donne négatif)." },
        { t: "example", title: "Nombre réel en binaire puis IEEE 754", statement: "Coder 6,5 en binaire puis en IEEE 754 simple précision.", solution: "6 = 110. 0,5 = 0,1. Donc 6,5 = 110,1.<br>Normalisation : 110,1 = 1,101 × 2^2.<br>Signe = 0. Exposant biaisé = 2 + 127 = 129 = 10000001. Mantisse = 10100000000000000000000.<br>Résultat : <strong>0 10000001 10100000000000000000000</strong>." },
        { t: "warn", html: "En C2, un overflow se voit quand deux nombres de même signe donnent un résultat de signe opposé." }
      ],
      exam:"Savoir expliquer un overflow et faire la méthode IEEE 754 étape par étape."
    }
  );
})();