/* MTU - Chapitre 2 : Styles d'apprentissage et organisation. */
(function () {
  var A = window.MTU;
  A.topics.push(
    { id:"mt04", chapter:"ch2", num:1, title:"Les styles d'apprentissage", difficulty:1, importance:4,
      summary:"Chacun apprend mieux d'une certaine façon : en voyant, en écoutant, en faisant, en lisant/écrivant. Le but est de s'adapter.",
      blocks:[
        {t:"p", html:"Il n'y a pas une seule bonne façon d'apprendre. Mais connaître ton style te aide à travailler plus efficacement."},
        {t:"list", items:[
          "<strong>Visuel</strong> : tu retiens mieux avec des schémas, couleurs, cartes mentales.",
          "<strong>Auditif</strong> : tu retiens mieux en écoutant, en expliquant à voix haute.",
          "<strong>Kinesthésique</strong> : tu retiens mieux en pratiquant, en faisant des exercices.",
          "<strong>Lecture/écriture</strong> : tu retiens mieux en lisant et en réécrivant."
        ]},
        {t:"example", title:"Adapter sa méthode", statement:"Tu n'arrives pas à retenir un cours en le lisant seulement.", solution:"Transforme-le : fais un schéma (visuel), explique-le à voix haute (auditif), ou fais des exercices (pratique)."},
        {t:"warn", html:"Le meilleur mélange : comprendre (cours) + pratiquer (exercices) + réviser (fiches)."}
      ],
      exam:"Reconnaître les styles et proposer une méthode adaptée." },
    { id:"mt05", chapter:"ch2", num:2, title:"Gérer son temps", difficulty:1, importance:5,
      summary:"Un planning simple vaut mieux qu'un planning parfait qu'on ne suit pas.",
      blocks:[
        {t:"h", html:"Méthode simple"},
        {t:"steps", items:[
          "Lister ce que tu dois faire (cours, TD, révisions, devoirs).",
          "Estimer le temps de chaque tâche.",
          "Placer les tâches dans la semaine (créneaux réalistes).",
          "Garder du temps pour dormir et souffler.",
          "Ajuster chaque semaine."
        ]},
        {t:"list", items:[
          "<strong>Priorité</strong> : urgent + important d'abord.",
          "<strong>Découper</strong> : une grosse tâche devient plusieurs petites.",
          "<strong>Éviter le multitâche</strong> : une chose à la fois."
        ]},
        {t:"example", title:"Planning réaliste", statement:"Tu as un contrôle d'analyse dans 5 jours.", solution:"Jour 1 : relire le cours. Jour 2 : refaire TD1. Jour 3 : refaire TD2. Jour 4 : exercices type examen. Jour 5 : révision légère."},
        {t:"warn", html:"Réviser la veille seulement, c'est risqué. Un peu chaque jour marche mieux."}
      ],
      exam:"Savoir proposer un planning simple et réaliste." },
    { id:"mt06", chapter:"ch2", num:3, title:"Prendre des notes utiles", difficulty:2, importance:4,
      summary:"Prendre des notes, ce n'est pas tout copier. C'est capturer l'essentiel pour pouvoir réviser.",
      blocks:[
        {t:"list", items:[
          "Écrire les idées importantes, pas chaque mot.",
          "Utiliser des titres, des listes, des flèches.",
          "Noter les exemples et les remarques du prof.",
          "Laisser de l'espace pour compléter après le cours.",
          "Relire et nettoyer ses notes le jour même (10 minutes)."
        ]},
        {t:"h", html:"Méthodes connues"},
        {t:"list", items:[
          "<strong>Cornell</strong> : notes à droite, mots-clés à gauche, résumé en bas.",
          "<strong>Carte mentale</strong> : idée centrale + branches.",
          "<strong>Plan</strong> : titres et sous-titres (simple et efficace)."
        ]},
        {t:"example", title:"Bonne note", statement:"Le prof dit : « le TVI ne marche que si la fonction est continue ».", solution:"Note : TVI => condition : f continue sur [a,b] + f(a) et f(b) signes opposés => il existe c avec f(c)=0."}
      ],
      exam:"L'idée clé : une note sert à réviser vite." }
  );
})();
