/* MTU - Chapitre 4 : Traitement de l'information. */
(function () {
  var A = window.MTU;
  A.topics.push(
    { id:"mt10", chapter:"ch4", num:1, title:"Résoudre un problème : méthode simple", difficulty:2, importance:5,
      summary:"Avant de répondre, il faut bien comprendre le problème, faire un plan, exécuter, puis vérifier.",
      blocks:[
        {t:"steps", items:[
          "<strong>Comprendre</strong> : que demande-t-on ? quelles sont les données ?",
          "<strong>Planifier</strong> : quelle méthode utiliser ? par quelles étapes ?",
          "<strong>Faire</strong> : appliquer le plan calmement.",
          "<strong>Vérifier</strong> : le résultat est-il logique ? complet ?"
        ]},
        {t:"example", title:"Exercice de maths", statement:"On te demande de calculer une limite.", solution:"Comprendre : quelle forme ? (0/0, ∞/∞...). Plan : factoriser / conjugué / terme dominant. Faire le calcul. Vérifier : la réponse a du sens."},
        {t:"warn", html:"Beaucoup d'erreurs viennent d'une lecture trop rapide de l'énoncé."}
      ],
      exam:"Les 4 étapes : comprendre, planifier, faire, vérifier." },
    { id:"mt11", chapter:"ch4", num:2, title:"Organiser l'information", difficulty:1, importance:4,
      summary:"Tableaux, listes, schémas : organiser l'information aide à comprendre et à mémoriser.",
      blocks:[
        {t:"list", items:[
          "<strong>Tableau</strong> : comparer des éléments (avantages/inconvénients, différences).",
          "<strong>Liste</strong> : étapes ou éléments à retenir.",
          "<strong>Schéma / carte mentale</strong> : voir les liens entre idées.",
          "<strong>Résumé</strong> : garder l'essentiel en peu de lignes."
        ]},
        {t:"example", title:"Exemple", statement:"Tu dois réviser RAM vs ROM.", solution:"Fais un tableau : type / volatile ? / écriture ? / rôle. C'est plus clair qu'un paragraphe."}
      ],
      exam:"Choisir le bon outil pour organiser une info." },
    { id:"mt12", chapter:"ch4", num:3, title:"Présenter un travail (oral ou écrit)", difficulty:1, importance:3,
      summary:"Un bon travail est clair, structuré, et va à l'essentiel.",
      blocks:[
        {t:"h", html:"À l'écrit"},
        {t:"list", items:[
          "Un titre clair.",
          "Une introduction courte (de quoi on parle).",
          "Des parties bien séparées.",
          "Une conclusion (ce qu'il faut retenir).",
          "Les sources."
        ]},
        {t:"h", html:"À l'oral"},
        {t:"list", items:[
          "Parler simplement, pas trop vite.",
          "Regarder l'auditoire.",
          "S'appuyer sur un support lisible (peu de texte).",
          "Respecter le temps."
        ]},
        {t:"warn", html:"Un bon support ne contient pas tout ton texte. Il contient les points clés."}
      ],
      exam:"Structure de base d'un exposé ou d'un rapport." }
  );
})();
