/* MTU - Chapitre 3 : Recherche d'information. */
(function () {
  var A = window.MTU;
  A.topics.push(
    { id:"mt07", chapter:"ch3", num:1, title:"Chercher une information efficacement", difficulty:1, importance:4,
      summary:"Une bonne recherche commence par une question claire et des mots-clés précis.",
      blocks:[
        {t:"steps", items:[
          "Définir ce que tu cherches (une phrase claire).",
          "Choisir des mots-clés (2 à 5 mots).",
          "Utiliser des opérateurs simples : guillemets \"...\" pour une expression exacte, -mot pour exclure.",
          "Vérifier la source avant d'utiliser l'info."
        ]},
        {t:"example", title:"Recherche meilleure", statement:"Tu tapes « algo » sur Google.", solution:"Trop vague. Mieux : \"algorithme tri bulle exemple langage C\" ou \"IEEE 754 simple précision explication\"."},
        {t:"warn", html:"Ne prends pas la première réponse sans vérifier. Compare 2 ou 3 sources."}
      ],
      exam:"Savoir formuler une requête avec des mots-clés pertinents." },
    { id:"mt08", chapter:"ch3", num:2, title:"Évaluer la fiabilité d'une source", difficulty:2, importance:5,
      summary:"Avant d'utiliser une source, vérifie : qui l'a écrite, quand, pourquoi, et si c'est vérifiable.",
      blocks:[
        {t:"h", html:"Les questions à se poser"},
        {t:"list", items:[
          "<strong>Auteur</strong> : qui a écrit ? est-ce un expert, une institution, un inconnu ?",
          "<strong>Date</strong> : est-ce récent ? (important en informatique)",
          "<strong>Source</strong> : site officiel, université, livre, blog anonyme ?",
          "<strong>Preuve</strong> : l'info est-elle expliquée, sourcée, vérifiable ?",
          "<strong>Objectif</strong> : informer, vendre, faire rire, manipuler ?"
        ]},
        {t:"example", title:"Comparer", statement:"Wikipedia vs un blog sans auteur vs un cours de l'université.", solution:"Le cours de l'université et Wikipedia (avec sources) sont plus fiables qu'un blog anonyme. Mais il faut quand même vérifier."},
        {t:"warn", html:"Une info partagée beaucoup sur les réseaux n'est pas forcément vraie."}
      ],
      exam:"Critères de fiabilité : auteur, date, source, preuve, objectif." },
    { id:"mt09", chapter:"ch3", num:3, title:"Citer ses sources et éviter le plagiat", difficulty:2, importance:5,
      summary:"Copier-coller sans dire d'où ça vient = plagiat. Il faut citer la source.",
      blocks:[
        {t:"p", html:"Le <strong>plagiat</strong>, c'est utiliser le travail ou les mots de quelqu'un d'autre comme si c'était le tien. Même sur internet, c'est interdit."},
        {t:"h", html:"Comment éviter le plagiat"},
        {t:"list", items:[
          "Reformuler avec tes propres mots (et citer quand même la source).",
          "Mettre les guillemets pour une citation exacte.",
          "Donner la référence (auteur, titre, site/livre, date, lien).",
          "Ne pas copier-coller un devoir entier."
        ]},
        {t:"example", title:"Bonne pratique", statement:"Tu utilises une définition trouvée sur un site.", solution:"Tu la reformules, puis tu ajoutes la source : nom du site, titre de la page, URL, date de consultation."}
      ],
      exam:"Savoir définir le plagiat et donner les bons réflexes." }
  );
})();
