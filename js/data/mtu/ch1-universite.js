/* MTU - Chapitre 1 : La vie à l'université. */
(function () {
  var A = window.MTU;
  A.topics.push(
    { id:"mt01", chapter:"ch1", num:1, title:"L'université : comment ça marche ?", difficulty:1, importance:5,
      summary:"L'université fonctionne avec des règles claires : filière, semestres, modules, crédits. Comprendre le système aide à bien s'organiser.",
      blocks:[
        {t:"p", html:"À l'université, tu es plus autonome qu'au lycée. Personne ne va te rappeler tout le temps quoi faire. C'est pour ça qu'il faut comprendre le système."},
        {t:"h", html:"Le vocabulaire de base"},
        {t:"list", items:[
          "<strong>Filière</strong> : le parcours que tu suis (ex : Informatique Appliquée).",
          "<strong>Semestre</strong> : une moitié d'année. Une année = 2 semestres.",
          "<strong>Module</strong> : une matière (ex : Analyse 1, Python).",
          "<strong>Crédit</strong> : la valeur d'un module. Il faut valider des crédits pour passer.",
          "<strong>Session</strong> : période d'examens (normale + rattrapage)."
        ]},
        {t:"example", title:"Exemple", statement:"Tu as un module de 6 crédits. Qu'est-ce que ça veut dire ?", solution:"C'est un module important dans le semestre. Si tu le valides, tu gagnes ces 6 crédits pour ton année."},
        {t:"warn", html:"<strong>Réflexe utile :</strong> dès le début du semestre, repère les modules, leurs coefficients/crédits et les dates d'examen."}
      ],
      exam:"Comprendre le vocabulaire (module, semestre, crédit) évite les mauvaises surprises." },
    { id:"mt02", chapter:"ch1", num:2, title:"Se repérer dans son établissement", difficulty:1, importance:3,
      summary:"Savoir où trouver les informations (site web, ENT, affichage, secrétariat) te fait gagner du temps.",
      blocks:[
        {t:"p", html:"Beaucoup de problèmes à l'université viennent juste d'une info manquée : salle changée, date d'examen, document à rendre..."},
        {t:"h", html:"Où chercher l'information ?"},
        {t:"list", items:[
          "<strong>Site web / ENT</strong> : annonces officielles, emploi du temps, notes, ressources.",
          "<strong>Secrétariat</strong> : inscriptions, attestations, problèmes administratifs.",
          "<strong>Enseignants</strong> : questions sur le cours, TD, examens.",
          "<strong>Affichage / groupes</strong> : changements de salle, rappels (à vérifier avec une source fiable)."
        ]},
        {t:"example", title:"Bon réflexe", statement:"Tu ne sais pas si le TD est maintenu.", solution:"Vérifie l'ENT ou contacte le responsable/secrétariat. Ne te fie pas seulement à un message de groupe."}
      ],
      exam:"Toujours vérifier une info importante avec une source officielle." },
    { id:"mt03", chapter:"ch1", num:3, title:"Travailler en groupe et communiquer", difficulty:1, importance:3,
      summary:"Le travail en groupe marche si les rôles sont clairs et si la communication est respectueuse.",
      blocks:[
        {t:"list", items:[
          "Fixer un objectif clair (que doit-on rendre ?).",
          "Partager les tâches (qui fait quoi, pour quand).",
          "Utiliser un canal simple (groupe, drive partagé).",
          "Respecter les délais et prévenir en cas de problème."
        ]},
        {t:"example", title:"Mauvaise organisation", statement:"4 étudiants font le même travail chacun de leur côté.", solution:"C'est une perte de temps. Mieux : répartir les parties, puis relire ensemble."},
        {t:"warn", html:"Un groupe efficace n'est pas un groupe où une seule personne fait tout."}
      ],
      exam:"Savoir les règles de base du travail collaboratif." }
  );
})();
