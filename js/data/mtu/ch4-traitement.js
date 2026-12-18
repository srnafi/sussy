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
      exam: "Structure de base d'un exposé ou d'un rapport."
    },
    {
      id: "mt12b", chapter: "ch4", num: 4, title: "Exemple difficile : résoudre un problème de maths", difficulty: 2, importance: 5,
      summary: "Un exemple complet, pas juste la recette.",
      blocks: [
        { t: "p", html: "Beaucoup d'étudiants sautent directement au calcul. La méthode évite ça." },
        { t: "example", title: "Problème : valeur absolue", statement: "Résoudre |2x - 3| < 5.", solution: "<strong>Comprendre :</strong> une valeur absolue < 5 veut dire 'distance à 0 plus petite que 5'.<br><strong>Plan :</strong> transformer en double inégalité.<br><strong>Faire :</strong> |2x-3| < 5 ⇔ -5 < 2x-3 < 5 ⇔ -2 < 2x < 8 ⇔ -1 < x < 4.<br><strong>Vérifier :</strong> x=0 donne | -3 |=3 < 5 OK. x=5 donne 7 < 5 non. Donc S = ]-1,4[." },
        { t: "example", title: "Problème : organiser une réponse", statement: "On te demande 'Montrer que f est bijective'. Que doit contenir ta réponse ?", solution: "Pas juste une phrase. Il faut : définir f et son domaine, justifier continuité, calculer le signe de f' (monotonie stricte), donner les limites/image, puis conclure : 'donc f est une bijection de ... sur ...'." },
        { t: "warn", html: "Une bonne réponse montre le raisonnement. Le résultat seul ne suffit souvent pas." }
      ],
      exam:"Savoir appliquer les 4 étapes sur un exercice concret."
    }
  );
})();