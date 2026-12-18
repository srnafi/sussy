/* Archi - Chapitre 1 : Systèmes informatiques et information. */
(function () {
  var A = window.ARCHI;
  A.topics.push(
    { id:"ar01", chapter:"ch1", num:1, title:"C'est quoi un système informatique ?", difficulty:1, importance:5,
      summary:"Un système informatique = du matériel (hardware) + des logiciels (software) + des utilisateurs, qui travaillent ensemble pour traiter de l'information.",
      blocks:[
        {t:"p", html:"Un <strong>système informatique</strong> est un ensemble organisé qui sert à <strong>recevoir</strong>, <strong>stocker</strong>, <strong>traiter</strong> et <strong>donner</strong> de l'information."},
        {t:"list", items:[
          "<strong>Matériel (hardware)</strong> : les parties physiques (écran, clavier, processeur, disque...).",
          "<strong>Logiciel (software)</strong> : les programmes (système d'exploitation, applications...).",
          "<strong>Utilisateurs</strong> : les personnes qui utilisent la machine."
        ]},
        {t:"h", html:"Les 4 fonctions de base"},
        {t:"steps", items:[
          "<strong>Entrée</strong> : recevoir des données (clavier, souris, micro).",
          "<strong>Traitement</strong> : calculer, transformer (CPU).",
          "<strong>Stockage</strong> : garder les données (RAM, disque).",
          "<strong>Sortie</strong> : afficher le résultat (écran, imprimante)."
        ]},
        {t:"example", title:"Exemple concret", statement:"Tu tapes 2 + 3 sur une calculatrice.", solution:"Entrée : les touches 2, +, 3. Traitement : le calcul. Stockage : les nombres en mémoire. Sortie : l'écran affiche 5."},
        {t:"warn", html:"<strong>À retenir :</strong> sans logiciel, le matériel ne sait rien faire. Sans matériel, le logiciel ne peut pas s'exécuter."}
      ],
      exam:"Question classique : citer les composants d'un système informatique et ses 4 fonctions." },
    { id:"ar02", chapter:"ch1", num:2, title:"Matériel : les grandes familles", difficulty:1, importance:4,
      summary:"On classe le matériel en unités d'entrée, de sortie, de traitement et de stockage.",
      blocks:[
        {t:"h", html:"Les familles"},
        {t:"list", items:[
          "<strong>Entrée</strong> : clavier, souris, scanner, micro, webcam.",
          "<strong>Sortie</strong> : écran, imprimante, haut-parleurs.",
          "<strong>Entrée/Sortie</strong> : écran tactile, clé USB, carte réseau.",
          "<strong>Traitement</strong> : le processeur (CPU).",
          "<strong>Stockage</strong> : disque dur/SSD, mémoire vive (RAM), clé USB."
        ]},
        {t:"example", title:"Classer un périphérique", statement:"Un écran tactile est entrée ou sortie ?", solution:"Les deux : entrée (tu touches) et sortie (il affiche)."},
        {t:"warn", html:"<strong>Piège :</strong> la RAM est une mémoire de stockage, mais elle est temporaire (elle se vide quand on éteint)."}
      ],
      exam:"Savoir donner 2 exemples par catégorie." },
    { id:"ar03", chapter:"ch1", num:3, title:"Logiciel système vs logiciel applicatif", difficulty:1, importance:4,
      summary:"Le système d'exploitation fait tourner la machine ; les applications servent à l'utilisateur.",
      blocks:[
        {t:"p", html:"Il y a deux grandes familles de logiciels :"},
        {t:"list", items:[
          "<strong>Logiciel système</strong> : le système d'exploitation (Windows, Linux, macOS, Android). Il gère le matériel, les fichiers, les programmes.",
          "<strong>Logiciels applicatifs</strong> : les programmes pour l'utilisateur (navigateur, Word, jeux, éditeur de code...)."
        ]},
        {t:"example", title:"Qui fait quoi ?", statement:"Tu ouvres Chrome pour faire une recherche. Quel logiciel système et quel applicatif ?", solution:"Système : Windows/Linux/macOS (lance Chrome, gère le réseau). Applicatif : Chrome (affiche la page web)."},
        {t:"warn", html:"Le système d'exploitation est le chef d'orchestre : sans lui, les applications ne peuvent pas utiliser le matériel."}
      ],
      exam:"Différence système/applicatif + exemples." },
    { id:"ar04", chapter:"ch1", num:4, title:"L'information numérique : bit, octet, unités", difficulty:2, importance:5,
      summary:"Tout est stocké en bits (0 ou 1). 8 bits = 1 octet. On utilise Ko, Mo, Go, To pour les tailles.",
      blocks:[
        {t:"p", html:"Un ordinateur ne comprend que deux états : <strong>0</strong> et <strong>1</strong>. Un chiffre binaire s'appelle un <strong>bit</strong>."},
        {t:"formula", html:"8 bits = 1 octet (byte)"},
        {t:"h", html:"Unités de taille"},
        {t:"list", items:[
          "1 Ko (kilo-octet) = 1024 octets (≈ mille)",
          "1 Mo (méga-octet) = 1024 Ko (≈ un million)",
          "1 Go (giga-octet) = 1024 Mo (≈ un milliard)",
          "1 To (téra-octet) = 1024 Go"
        ]},
        {t:"example", title:"Conversion", statement:"Combien d'octets dans 4 Ko ?", solution:"4 Ko = 4 × 1024 = 4096 octets."},
        {t:"example", title:"Combien de bits ?", statement:"Combien de bits dans 2 octets ?", solution:"2 × 8 = 16 bits."},
        {t:"warn", html:"<strong>Piège :</strong> en informatique on utilise souvent 1024 (2^10), pas 1000. Et attention à ne pas confondre bit (b) et octet/byte (B)."}
      ],
      exam:"Conversions bit/octet/Ko/Mo/Go : très fréquent." }
  );
})();
