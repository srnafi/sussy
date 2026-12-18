/* Archi - Chapitre 3 : CPU, bus et exécution. */
(function () {
  var A = window.ARCHI; var H = window.ARCHIHELP;
  A.topics.push(
    { id:"ar10", chapter:"ch3", num:1, title:"Le CPU : le cerveau de l'ordinateur", difficulty:2, importance:5,
      summary:"Le processeur (CPU) exécute les instructions. Il contient l'unité de contrôle, l'UAL et des registres.",
      blocks:[
        {t:"svg", cap:"Vue simplifiée d'un ordinateur : CPU, mémoire, bus.", html:H.cpuDiagram()},
        {t:"h", html:"Les composants du CPU"},
        {t:"list", items:[
          "<strong>UC (Unité de Contrôle)</strong> : chef d'orchestre. Elle lit les instructions et donne les ordres.",
          "<strong>UAL (Unité Arithmétique et Logique)</strong> : fait les calculs (+, -, ×, comparaisons, ET, OU...).",
          "<strong>Registres</strong> : petites mémoires très rapides à l'intérieur du CPU pour stocker les valeurs en cours."
        ]},
        {t:"example", title:"Exemple", statement:"Pour calculer 3+5, qui fait quoi ?", solution:"L'UC demande de lire 3 et 5, l'UAL fait l'addition, le résultat est rangé dans un registre."},
        {t:"warn", html:"Le CPU ne comprend que des instructions simples (addition, copie, comparaison, saut...). Les programmes compliqués sont des millions de petites instructions."}
      ],
      exam:"Citer les 3 parties du CPU et leur rôle." },
    { id:"ar11", chapter:"ch3", num:2, title:"Les bus : les routes de l'information", difficulty:2, importance:4,
      summary:"Les bus relient le CPU, la mémoire et les périphériques. Il y a le bus de données, d'adresses et de contrôle.",
      blocks:[
        {t:"p", html:"Un <strong>bus</strong> est un ensemble de fils qui transportent l'information entre les composants."},
        {t:"list", items:[
          "<strong>Bus de données</strong> : transporte les valeurs (les données).",
          "<strong>Bus d'adresses</strong> : indique où lire/écrire en mémoire (l'adresse).",
          "<strong>Bus de contrôle</strong> : transporte les ordres (lecture/écriture, interruption...)."
        ]},
        {t:"example", title:"Image simple", statement:"Imagine une bibliothèque.", solution:"Bus d'adresses = le numéro de l'étagère. Bus de données = le livre qu'on transporte. Bus de contrôle = l'ordre « emprunter » ou « ranger »."},
        {t:"warn", html:"Plus le bus de données est large (32 bits, 64 bits), plus on peut transporter d'information en une fois."}
      ],
      exam:"Distinguer les 3 bus, c'est une question de cours classique." },
    { id:"ar12", chapter:"ch3", num:3, title:"Cycle d'exécution d'une instruction", difficulty:3, importance:5,
      summary:"Le CPU répète en boucle : chercher l'instruction, la décoder, l'exécuter.",
      blocks:[
        {t:"p", html:"Le CPU fonctionne en boucle avec un cycle simple : <strong>Fetch - Decode - Execute</strong>."},
        {t:"steps", items:[
          "<strong>Fetch (chercher)</strong> : aller chercher la prochaine instruction en mémoire.",
          "<strong>Decode (décoder)</strong> : comprendre ce que l'instruction demande.",
          "<strong>Execute (exécuter)</strong> : faire l'action (calcul, lecture mémoire, saut...)."
        ]},
        {t:"example", title:"Exemple", statement:"Instruction : ADD R1, R2 (additionner R1 et R2).", solution:"Fetch : lire l'instruction ADD. Decode : l'UC comprend « addition ». Execute : l'UAL additionne R1 et R2, le résultat est stocké."},
        {t:"p", html:"Ce cycle se répète des milliards de fois par seconde. La vitesse est mesurée en <strong>GHz</strong> (milliards de cycles par seconde)."},
        {t:"warn", html:"<strong>Mot clé :</strong> le compteur ordinal (PC) contient l'adresse de la prochaine instruction."}
      ],
      exam:"Décrire le cycle fetch/decode/execute dans l'ordre." },
    { id:"ar13", chapter:"ch3", num:4, title:"Les performances d'un ordinateur", difficulty:2, importance:3,
      summary:"La vitesse dépend du CPU, de la mémoire, du bus, et aussi du logiciel.",
      blocks:[
        {t:"list", items:[
          "<strong>Fréquence CPU</strong> : plus de GHz = plus de cycles par seconde.",
          "<strong>Nombre de cœurs</strong> : plusieurs cœurs peuvent travailler en parallèle.",
          "<strong>Taille de la RAM</strong> : plus de RAM = moins besoin d'utiliser le disque (lent).",
          "<strong>SSD vs HDD</strong> : un SSD est beaucoup plus rapide qu'un disque dur mécanique.",
          "<strong>Largeur du bus</strong> : plus large = plus de données transportées."
        ]},
        {t:"example", title:"Choisir un ordinateur", statement:"Pour programmer, qu'est-ce qui aide le plus ?", solution:"Un SSD (démarrage rapide), 8 Go+ de RAM (plusieurs programmes ouverts), et un CPU correct. La carte graphique est moins importante pour la programmation."},
        {t:"warn", html:"Une machine n'est pas rapide que grâce au CPU : un CPU rapide avec un disque dur lent reste lent au démarrage."}
      ],
      exam:"Citer des facteurs qui influencent les performances." }
  );
})();
