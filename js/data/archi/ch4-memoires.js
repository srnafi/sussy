/* Archi - Chapitre 4 : Mémoires et périphériques. */
(function () {
  var A = window.ARCHI; var H = window.ARCHIHELP;
  A.topics.push(
    { id:"ar14", chapter:"ch4", num:1, title:"La hiérarchie des mémoires", difficulty:2, importance:5,
      summary:"Plus une mémoire est rapide, plus elle est petite et chère. Registres > cache > RAM > disque.",
      blocks:[
        {t:"svg", cap:"Pyramide des mémoires : rapide/petit en haut, lent/grand en bas.", html:H.memoryPyramid()},
        {t:"p", html:"L'ordinateur utilise plusieurs types de mémoires pour équilibrer <strong>vitesse</strong>, <strong>taille</strong> et <strong>coût</strong>."},
        {t:"list", items:[
          "<strong>Registres</strong> : dans le CPU, ultra rapides, très petits.",
          "<strong>Cache (L1/L2/L3)</strong> : mémoire très rapide proche du CPU.",
          "<strong>RAM</strong> : mémoire de travail, rapide, volatile (se vide à l'extinction).",
          "<strong>Stockage (SSD/HDD)</strong> : grand, permanent, plus lent."
        ]},
        {t:"warn", html:"<strong>Volatile</strong> = perd son contenu sans électricité (RAM). <strong>Non volatile</strong> = garde le contenu (SSD, HDD, clé USB)."}
      ],
      exam:"Classer les mémoires du plus rapide au plus lent." },
    { id:"ar15", chapter:"ch4", num:2, title:"RAM et ROM", difficulty:2, importance:5,
      summary:"La RAM sert au travail en cours (volatile). La ROM contient des instructions de démarrage (non volatile).",
      blocks:[
        {t:"list", items:[
          "<strong>RAM (Random Access Memory)</strong> : mémoire vive. Lecture/écriture rapide. Volatile. Contient les programmes en cours d'exécution.",
          "<strong>ROM (Read Only Memory)</strong> : mémoire en lecture seule (ou presque). Non volatile. Contient le firmware/démarrage."
        ]},
        {t:"example", title:"Comparaison", statement:"Pourquoi la RAM ne suffit pas pour garder tes fichiers ?", solution:"Parce qu'elle s'efface quand on éteint l'ordinateur. Les fichiers doivent être sur un stockage permanent (SSD/HDD)."},
        {t:"warn", html:"Plus on a de RAM, plus on peut ouvrir de programmes en même temps sans ralentissement."}
      ],
      exam:"Différences RAM/ROM : volatilité, usage, lecture/écriture." },
    { id:"ar16", chapter:"ch4", num:3, title:"Périphériques d'entrée/sortie", difficulty:1, importance:4,
      summary:"Les périphériques permettent de communiquer avec l'ordinateur. Ils se connectent via des ports et des contrôleurs.",
      blocks:[
        {t:"p", html:"Un <strong>périphérique</strong> est un matériel branché à l'ordinateur pour entrer ou sortir de l'information."},
        {t:"list", items:[
          "<strong>Entrée</strong> : clavier, souris, scanner, micro.",
          "<strong>Sortie</strong> : écran, imprimante, casque.",
          "<strong>Stockage</strong> : clé USB, disque externe.",
          "<strong>Communication</strong> : carte réseau, Wi-Fi."
        ]},
        {t:"p", html:"Ils communiquent avec le CPU via des <strong>interfaces/contrôleurs</strong> et des bus. Le système d'exploitation utilise des <strong>pilotes</strong> (drivers) pour les contrôler."},
        {t:"example", title:"Pilote (driver)", statement:"Pourquoi une imprimante a besoin d'un driver ?", solution:"Le driver traduit les ordres du système en ordres que l'imprimante comprend."}
      ],
      exam:"Définir périphérique + donner des exemples + rôle du driver." },
    { id:"ar17", chapter:"ch4", num:4, title:"Stockage : HDD vs SSD", difficulty:2, importance:3,
      summary:"Le HDD est mécanique et moins cher. Le SSD est électronique, plus rapide et plus résistant aux chocs.",
      blocks:[
        {t:"list", items:[
          "<strong>HDD (disque dur)</strong> : plateaux magnétiques qui tournent. Grande capacité, moins cher, plus lent, sensible aux chocs.",
          "<strong>SSD</strong> : mémoire flash (électronique). Très rapide, silencieux, plus résistant, plus cher au Go."
        ]},
        {t:"example", title:"Impact concret", statement:"Un PC avec SSD démarre en 10-20 s, avec HDD souvent en 1-2 min.", solution:"Le SSD lit les données presque instantanément, sans pièce mécanique."},
        {t:"warn", html:"Les deux sont non volatils : ils gardent les données quand l'ordinateur est éteint."}
      ],
      exam: "Savoir calculer une taille mémoire à partir du nombre de bits d'adresse."
    },
    {
      id: "ar17b", chapter: "ch4", num: 5, title: "Exemples difficiles : calcul d'adressage", difficulty: 3, importance: 5,
      summary: "Les exercices d'examen sur la mémoire sont souvent des calculs : adresses, capacité, mots.",
      blocks: [
        { t: "p", html: "Formule clé : <strong>nombre de cases = 2^(nombre de bits d'adresse)</strong>." },
        { t: "example", title: "Adresse -> capacité", statement: "Un bus d'adresses a 16 fils. Chaque case contient 1 octet. Quelle capacité maximale ?", solution: "16 fils => 2^16 adresses = 65 536 cases.<br>1 case = 1 octet, donc capacité = 65 536 octets = 64 Ko." },
        { t: "example", title: "Capacité -> bits d'adresse", statement: "Une mémoire fait 1 Mo. Combien de bits d'adresse faut-il (adressage par octet) ?", solution: "1 Mo = 2^20 octets = 1 048 576 cases.<br>Il faut donc <strong>20 bits d'adresse</strong>." },
        { t: "example", title: "Mots mémoire", statement: "Mémoire de 256 Ko, mot de 16 bits. Combien de mots ?", solution: "256 Ko = 256 * 1024 = 262 144 octets.<br>Un mot de 16 bits = 2 octets.<br>Nombre de mots = 262 144 / 2 = <strong>131 072 mots</strong>." },
        { t: "warn", html: "Vérifie toujours l'unité : bit, octet, Ko, Mo. 1 octet = 8 bits." }
      ],
      exam:"Très classique : calculer capacité/adresses. Fais les conversions proprement."
    }
  );
})();