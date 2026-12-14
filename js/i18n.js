/* Language state, UI strings, static-DOM translation and the greeting notes. */
(function () {
  var KEY = "algo-prog-lang-v1";
  var NAME = "Suzzy";

  var STRINGS = {
    fr: {
      "meta.title": "Algo et Prog — Entraînement",
      "meta.description": "Entraînement interactif pour l'Algorithmique et Programmation et pour Python : 393 exercices sur les algorithmes, le C, les conditions, les organigrammes, les boucles, les tableaux, les listes, les dictionnaires et les fonctions, avec indices et corrigés pas à pas. Trois parcours : Algo, C et Python.",
      "skip": "Aller au contenu",
      "brand.home": "Algo et Prog Entraînement, accueil",
      "brand.sub": "Entraînement",
      "track.label": "Parcours",
      "lang.label": "Langue",
      "nav.home": "Entraînement",
      "nav.review": "Révision",
      "nav.reference": "Mémo",
      "nav.stats": "Progression",
      "footer.text": "Construit à partir des diaporamas <em>Algo et Prog</em> (S2–S16), d'<em>Algo et Prog I</em>, des diaporamas <em>Python 1–3</em>, du cours d'<em>Algèbre 1</em> (diaporamas et TD de CHAHED Abdelaziz) et du cours d'<em>Électronique numérique</em> (cours et TD de Yassir Maataoui, FPL Larache). Compagnon d'entraînement, sans affiliation avec les cours.",
      "footer.mark": "Lunyx",

      "type.mcq": "QCM",
      "type.short": "Réponse courte",
      "type.written": "Réponse rédigée",
      "type.code": "Code",

      "mode.all": "tous les exercices",
      "mode.unseen": "non vus seulement",
      "mode.missed": "ratés seulement",
      "mode.random": "10 au hasard",
      "mode.exam": "examen mixte",

      "track.algo.label": "Algo",
      "track.algo.kicker": "Algorithmique et Programmation · Entraînement",
      "track.algo.headline": "Répète jusqu'à ce que la trace s'écrive toute seule.",
      "track.algo.sectionsTitle": "Chapitres du cours",
      "track.algo.docTitle": "Algo et Prog — Entraînement",
      "track.c.label": "C",
      "track.c.kicker": "Parcours C · à partir du chapitre III de S16",
      "track.c.headline": "Apprends le C en le traçant.",
      "track.c.sectionsTitle": "Chapitres C",
      "track.c.docTitle": "C — Entraînement · Algo et Prog",
      "track.python.label": "Python",
      "track.python.kicker": "Programmation Python · S1 TC Informatique Appliquée",
      "track.python.headline": "Comprends la logique, écris le code.",
      "track.python.sectionsTitle": "Chapitres Python",
      "track.python.docTitle": "Python — Entraînement · Programmation Python",

      "home.lede.algo": "{total} exercices sur tout le cours. QCM, réponses courtes, traces et code rédigé — avec deux indices et un corrigé pas à pas sur chaque question.",
      "home.lede.c": "{total} exercices de C : structure d'un programme, types, printf/scanf, conditions, boucles et tableaux. Deux indices et un corrigé pas à pas sur chaque question.",
      "home.lede.python": "{total} exercices Python : variables et types, opérateurs et chaînes, conditions, boucles, listes, tuples, dictionnaires, ensembles et fonctions. Deux indices et un corrigé pas à pas sur chaque question.",
      "home.startSet.algo": "Lancer une série mixte de 20 questions",
      "home.startSet.c": "Lancer une série C de 20 questions",
      "home.startSet.python": "Lancer une série Python de 20 questions",
      "home.reviewMissed1": "Revoir la ratée",
      "home.reviewMissedN": "Revoir les {n} ratées",
      "home.lastSession": "Dernière session :",
      "home.stat.exercises": "exercices",
      "home.stat.sections": "chapitres",
      "home.stat.seen1": "vu",
      "home.stat.seenN": "vus",
      "home.stat.covered": "couvert",
      "home.how.title": "Comment ça marche",
      "home.how.1": "Choisis un chapitre ci-dessous, ou lance la série mixte. Chaque session compte 10 à 20 questions et garde son propre score.",
      "home.how.2": "Utilise <strong>Indice</strong> avant de répondre ; rien n'est pénalisé. En cas d'erreur, la méthode complète s'affiche et la question part en Révision.",
      "home.how.3": "Les réponses rédigées s'auto-évaluent avec une courte grille — le corrigé reste toujours accessible.",
      "home.card.exercises": "exercices",
      "home.card.seen1": "vu",
      "home.card.seenN": "vus",
      "home.card.homeAria": "Algo et Prog Entraînement, accueil",
      "home.howAria": "Fonctionnement",

      "cstart.kicker": "Commence ici",
      "cstart.title": "Un exemple travaillé avant les exercices.",
      "cstart.body": "Lis trois entiers, additionne-les, affiche la somme et la moyenne. Remarque le <code>&amp;</code> dans <code>scanf</code>, le transtypage en <code>float</code> et le <code>%.2f</code>.",
      "cstart.download": "Télécharger c-basics.c",
      "cstart.open": "Ouvrir les bases du C",
      "cstart.aria": "Exemple travaillé",

      "section.kicker": "Chapitre {num} · {short}",
      "section.keyIdeas": "Idées clés",
      "section.practice": "S'entraîner",
      "section.all": "Tous ({n})",
      "section.unseen": "Non vus ({n})",
      "section.missed": "Ratés ({n})",
      "section.random": "10 au hasard",
      "section.topics": "Thèmes :",
      "section.mix": "<strong>Répartition :</strong> {mcq} QCM · {shortLabel} · {writtenLabel} · {seen} sur {total} vus",
      "section.short1": "{n} réponse courte",
      "section.shortN": "{n} réponses courtes",
      "section.written1": "{n} rédigée/code",
      "section.writtenN": "{n} rédigées/code",

      "practice.question": "Question {i} sur {n}",
      "practice.correctCount1": "{n} juste",
      "practice.correctCountN": "{n} justes",
      "practice.typeAnswer": "Écris ta réponse",
      "practice.check": "Vérifier",
      "practice.writtenPlaceholder": "Écris ton algorithme ou ton explication ici — puis affiche le corrigé et évalue-toi.",
      "practice.answerAria": "Ta réponse",
      "practice.optionsAria": "Options de réponse",
      "practice.level": "Niveau {n} sur 3",
      "practice.hint": "Indice",
      "practice.hints": "Indices",
      "practice.hintOf": "Indice {i} sur {n}",
      "practice.anotherHint": "Autre indice",
      "practice.reveal": "Voir le corrigé",
      "practice.prev": "Question précédente",
      "practice.next": "Question suivante",
      "practice.seeResults": "Voir les résultats",
      "practice.exit": "Quitter",
      "practice.correct": "Juste.",
      "practice.notQuite": "Pas tout à fait.",
      "practice.expected": "Réponse attendue :",
      "practice.markedUnderstood": "Marqué comme compris.",
      "practice.markedMissed": "Marqué comme raté — lis le corrigé et les étapes, puis réessaie plus tard.",
      "practice.method": "Méthode",
      "practice.modelAnswer": "Corrigé",
      "practice.gotIt": "J'ai compris",
      "practice.missedIt": "J'ai raté",
      "practice.empty.kicker": "Entraînement",
      "practice.empty.title": "Rien à travailler ici",
      "practice.empty.missed": "La file des ratées est vide pour ce chapitre. Réponds à quelques questions d'abord — toute erreur y atterrit.",
      "practice.empty.unseen": "Il ne reste aucune question non vue dans ce chapitre. Essaie toutes les questions, ou révise celles que tu as ratées.",
      "practice.empty.back": "Retour au chapitre",
      "practice.thisSet": "Cette série",

      "summary.kicker": "Session terminée",
      "summary.strong": "Belle session.",
      "summary.solid": "Du bon travail.",
      "summary.fix": "Bien — maintenant comble les trous.",
      "summary.lede": "{correct} sur {total} justes · {section} · {mode}",
      "summary.accuracy": "précision",
      "summary.correct1": "juste",
      "summary.correctN": "justes",
      "summary.toReview": "à revoir",
      "summary.missedTitle": "Ratées dans cette session",
      "summary.clean": "Sans faute. Toutes les réponses de cette session sont justes.",
      "summary.practiceMissed": "Réviser les ratées",
      "summary.back": "Retour au chapitre",
      "summary.home": "Accueil",
      "summary.mixedSet": "Série mixte",

      "review.kicker": "Révision",
      "review.emptyTitle": "Rien à réviser.",
      "review.emptyLede": "Toutes les questions auxquelles tu as répondu sont justes pour l'instant. Rate-en une et elle t'attendra ici.",
      "review.cleanTitle": "File vide",
      "review.cleanBody": "Lance une nouvelle session, ou revisite un chapitre que tu n'as pas encore ouvert.",
      "review.choose": "Choisir un chapitre",
      "review.count1": "{n} question à revoir.",
      "review.countN": "{n} questions à revoir.",
      "review.lede": "Une bonne réponse retire la question de cette file. Le corrigé complet réapparaît dans la session.",
      "review.practiceAll": "Réviser toutes les ratées",
      "review.home": "Accueil",
      "review.mixed": "Mixte",

      "stats.kicker": "Progression · parcours {track}",
      "stats.heading1": "{seen} exercice vu sur {total}.",
      "stats.headingN": "{seen} exercices vus sur {total}.",
      "stats.lede": "Tout est stocké dans ce navigateur uniquement. Une réinitialisation efface les tentatives, la précision et la file de révision.",
      "stats.covered": "couvert",
      "stats.accuracy": "précision",
      "stats.toReview": "à revoir",
      "stats.seen": "Vus",
      "stats.accuracyRow": "Précision",
      "stats.reset": "Réinitialiser toute la progression",
      "stats.resetConfirm": "Effacer toutes les tentatives, tous les scores et toutes les questions ratées de ce navigateur ?",
      "stats.track.algo": "Algo",
      "stats.track.c": "C",
      "stats.track.python": "Python",

      "notfound.title": "Page introuvable.",
      "notfound.lede": "Cette adresse n'existe pas.",
      "notfound.back": "Retour à l'accueil",

      "note.label": "Pour {name}",
      "note.aria": "Un mot pour {name}",
      "motivation.label": "Mots doux"
    },
    en: {
      "meta.title": "Algo et Prog — Practice",
      "meta.description": "Interactive practice for the Algorithmics & Programming course and Python: 393 exercises across algorithms, C, conditionals, flowcharts, loops, arrays, lists, dictionaries and functions, with hints and step-by-step solutions. Three tracks: Algo, C and Python.",
      "skip": "Skip to content",
      "brand.home": "Algo et Prog Practice, home",
      "brand.sub": "Practice",
      "track.label": "Course track",
      "lang.label": "Language",
      "nav.home": "Practice",
      "nav.review": "Review",
      "nav.reference": "Reference",
      "nav.stats": "Progress",
      "footer.text": "Built from the <em>Algo et Prog</em> decks (S2–S16), <em>Algo et Prog I</em>, the <em>Python 1–3</em> decks, the <em>Algèbre 1</em> course (CHAHED Abdelaziz's decks and TD sheets), and the <em>Électronique numérique</em> course (Yassir Maataoui's lectures and TD sheets, FPL Larache). Practice companion, not affiliated with the courses.",
      "footer.mark": "Lunyx",

      "type.mcq": "Multiple choice",
      "type.short": "Short answer",
      "type.written": "Written answer",
      "type.code": "Code",

      "mode.all": "all exercises",
      "mode.unseen": "unseen only",
      "mode.missed": "missed only",
      "mode.random": "10 random",
      "mode.exam": "mixed exam",

      "track.algo.label": "Algo",
      "track.algo.kicker": "Algorithmics & Programming · Practice",
      "track.algo.headline": "Practice until the trace writes itself.",
      "track.algo.sectionsTitle": "Course sections",
      "track.algo.docTitle": "Algo et Prog — Practice",
      "track.c.label": "C",
      "track.c.kicker": "C track · S16 chapter III onward",
      "track.c.headline": "Learn C by tracing it.",
      "track.c.sectionsTitle": "C sections",
      "track.c.docTitle": "C — Practice · Algo et Prog",
      "track.python.label": "Python",
      "track.python.kicker": "Python Programming · S1 Applied Computer Science",
      "track.python.headline": "Understand the logic, write the code.",
      "track.python.sectionsTitle": "Python chapters",
      "track.python.docTitle": "Python — Practice · Python Programming",

      "home.lede.algo": "{total} exercises across the whole course. Multiple choice, short answers, traces and written code — with two hints and a step-by-step solution on every question.",
      "home.lede.c": "{total} C exercises: program structure, types, printf/scanf, conditions, loops and arrays. Two hints and a step-by-step solution on every question.",
      "home.lede.python": "{total} Python exercises: variables and types, operators and strings, conditions, loops, lists, tuples, dictionaries, sets and functions. Two hints and a step-by-step solution on every question.",
      "home.startSet.algo": "Start a 20-question mixed set",
      "home.startSet.c": "Start a 20-question C set",
      "home.startSet.python": "Start a 20-question Python set",
      "home.reviewMissed1": "Review {n} missed",
      "home.reviewMissedN": "Review {n} missed",
      "home.lastSession": "Last session:",
      "home.stat.exercises": "exercises",
      "home.stat.sections": "sections",
      "home.stat.seen1": "seen",
      "home.stat.seenN": "seen",
      "home.stat.covered": "covered",
      "home.how.title": "How it works",
      "home.how.1": "Pick a section below, or start the mixed set. Every session is 10–20 questions and keeps its own score.",
      "home.how.2": "Use <strong>Hint</strong> before answering; nothing is penalised. On a miss, the full method is shown and the question goes to Review.",
      "home.how.3": "Written answers are self-marked against a short rubric — the model answer is always available.",
      "home.card.exercises": "exercises",
      "home.card.seen1": "seen",
      "home.card.seenN": "seen",
      "home.card.homeAria": "Algo et Prog Practice, home",
      "home.howAria": "How it works",

      "cstart.kicker": "Start here",
      "cstart.title": "One worked example before the exercises.",
      "cstart.body": "Read three integers, add them, print the sum and the average. Notice the <code>&amp;</code> in <code>scanf</code>, the cast to <code>float</code>, and <code>%.2f</code>.",
      "cstart.download": "Download c-basics.c",
      "cstart.open": "Open C fundamentals",
      "cstart.aria": "Worked example",

      "section.kicker": "Section {num} · {short}",
      "section.keyIdeas": "Key ideas",
      "section.practice": "Practice",
      "section.all": "All {n}",
      "section.unseen": "Unseen {n}",
      "section.missed": "Missed {n}",
      "section.random": "10 random",
      "section.topics": "Topics:",
      "section.mix": "<strong>Mix:</strong> {mcq} multiple choice · {shortLabel} · {writtenLabel} · {seen} of {total} seen",
      "section.short1": "{n} short answer",
      "section.shortN": "{n} short answers",
      "section.written1": "{n} written/code",
      "section.writtenN": "{n} written/code",

      "practice.question": "Question {i} of {n}",
      "practice.correctCount1": "{n} correct",
      "practice.correctCountN": "{n} correct",
      "practice.typeAnswer": "Type your answer",
      "practice.check": "Check answer",
      "practice.writtenPlaceholder": "Write your algorithm or explanation here — then reveal the model answer and mark yourself.",
      "practice.answerAria": "Your answer",
      "practice.optionsAria": "Answer options",
      "practice.level": "Level {n} of 3",
      "practice.hint": "Hint",
      "practice.hints": "Hints",
      "practice.hintOf": "Hint {i} of {n}",
      "practice.anotherHint": "Another hint",
      "practice.reveal": "Reveal model answer",
      "practice.prev": "Previous question",
      "practice.next": "Next question",
      "practice.seeResults": "See results",
      "practice.exit": "Exit",
      "practice.correct": "Correct.",
      "practice.notQuite": "Not quite.",
      "practice.expected": "Expected answer:",
      "practice.markedUnderstood": "Marked as understood.",
      "practice.markedMissed": "Marked as missed — read the model answer and the steps, then try it again later.",
      "practice.method": "How to solve it",
      "practice.modelAnswer": "Model answer",
      "practice.gotIt": "I got it",
      "practice.missedIt": "I missed it",
      "practice.empty.kicker": "Practice",
      "practice.empty.title": "Nothing to practise here",
      "practice.empty.missed": "Nothing is in the missed queue for this section yet. Answer a few questions first — any miss lands here.",
      "practice.empty.unseen": "There are no unseen questions left in this section. Try all questions, or review the ones you missed.",
      "practice.empty.back": "Back to section",
      "practice.thisSet": "This set",

      "summary.kicker": "Session complete",
      "summary.strong": "Strong session.",
      "summary.solid": "Solid work.",
      "summary.fix": "Good — now fix the gaps.",
      "summary.lede": "{correct} of {total} correct · {section} · {mode}",
      "summary.accuracy": "accuracy",
      "summary.correct1": "correct",
      "summary.correctN": "correct",
      "summary.toReview": "to review",
      "summary.missedTitle": "Missed in this session",
      "summary.clean": "Clean sheet. Every answer in this session was correct.",
      "summary.practiceMissed": "Practice missed",
      "summary.back": "Back to section",
      "summary.home": "Home",
      "summary.mixedSet": "Mixed set",

      "review.kicker": "Review",
      "review.emptyTitle": "Nothing to review.",
      "review.emptyLede": "Every question you have answered is currently correct. Miss one and it will wait here.",
      "review.cleanTitle": "Clean queue",
      "review.cleanBody": "Start a new session, or revisit a section you have not touched yet.",
      "review.choose": "Choose a section",
      "review.count1": "{n} question to revisit.",
      "review.countN": "{n} questions to revisit.",
      "review.lede": "A correct answer removes a question from this queue. The full solution is shown again in the session.",
      "review.practiceAll": "Practice all missed",
      "review.home": "Home",
      "review.mixed": "Mixed",

      "stats.kicker": "Progress · {track} track",
      "stats.heading1": "{seen} of {total} exercises seen.",
      "stats.headingN": "{seen} of {total} exercises seen.",
      "stats.lede": "Everything is stored in this browser only. A reset clears attempts, accuracy and the review queue.",
      "stats.covered": "covered",
      "stats.accuracy": "accuracy",
      "stats.toReview": "to review",
      "stats.seen": "Seen",
      "stats.accuracyRow": "Accuracy",
      "stats.reset": "Reset all progress",
      "stats.resetConfirm": "Reset every attempt, score and missed question in this browser?",
      "stats.track.algo": "Algo",
      "stats.track.c": "C",
      "stats.track.python": "Python",

      "notfound.title": "Not found.",
      "notfound.lede": "That route does not exist.",
      "notfound.back": "Back home",

      "note.label": "For {name}",
      "note.aria": "A note for {name}",
      "motivation.label": "Sweet notes"
    }
  };

  /* Encouraging notes. Tags: morning, afternoon, evening, night, any. */
  var NOTES = {
    fr: [
      ["morning", "Bonjour {name}. Une page à la fois, et la journée est déjà bien commencée."],
      ["morning", "Salut {name}. Le café d'abord, les algorithmes ensuite — dans cet ordre."],
      ["morning", "Bonjour {name}. Tu n'as pas besoin d'être en forme pour commencer ; c'est commencer qui te mettra en forme."],
      ["morning", "{name}, la matinée est à toi. Prends une question, juste une, et vois."],
      ["morning", "Bonjour {name}. On avance doucement, mais on avance."],
      ["morning", "Bonjour {name}. Le cerveau du matin est un bon collègue : donne-lui une trace à faire."],
      ["morning", "Bonjour {name}. Avant les boucles, une grande respiration — après, tout paraît plus simple."],
      ["morning", "{name}, le matin, le cerveau est encore frais. Une seule trace, et tu verras la différence."],
      ["morning", "Bonjour {name}. Tu n'as pas à tout finir aujourd'hui. Commence, c'est déjà beaucoup."],
      ["morning", "Salut {name}. Aujourd'hui, essaie de comprendre une chose nouvelle. Une seule suffit."],
      ["morning", "Bonjour {name}. Les bonnes journées commencent souvent par une petite question bien posée."],
      ["morning", "{name}, si la journée s'annonce longue, garde dix minutes pour toi et ce cours. Dix minutes comptent."],
      ["morning", "Bonjour {name}. Le soleil se lève, les idées aussi. Profite de la lumière."],
      ["morning", "Salut {name}. Un exercice avant le petit-déj, ou après — mais un exercice."],
      ["afternoon", "Bon après-midi {name}. Une petite série maintenant, et la pause sera méritée."],
      ["afternoon", "{name}, tu es déjà à mi-journée. Un chapitre de plus et tu peux fermer l'ordinateur tranquille."],
      ["afternoon", "Coucou {name}. Les boucles finissent toujours par s'arrêter — toi aussi, quand tu veux."],
      ["afternoon", "Bon après-midi {name}. Si c'est difficile aujourd'hui, fais seulement les questions faciles. Elles comptent aussi."],
      ["afternoon", "{name}, une trace à la fois. C'est comme ça que tout devient clair."],
      ["afternoon", "Bon après-midi {name}. Tu n'es pas en retard : tu es exactement là où tu dois être."],
      ["afternoon", "Bon après-midi {name}. Tu as le droit de faire une pause. Le code ne s'envolera pas."],
      ["afternoon", "{name}, si tu bloques, change de question. Revenir plus tard, c'est une stratégie, pas un abandon."],
      ["afternoon", "Bon après-midi {name}. Les erreurs d'aujourd'hui sont les réflexes de demain."],
      ["afternoon", "{name}, une petite victoire cet après-midi ? Même un QCM juste compte."],
      ["afternoon", "Coucou {name}. Si ça devient flou, relis l'énoncé à voix haute. Ça marche plus souvent qu'on ne croit."],
      ["afternoon", "Bon après-midi {name}. Tu n'es pas obligée d'être rapide. Tu es obligée de comprendre — et encore, pas tout de suite."],
      ["afternoon", "{name}, le meilleur moment pour réviser, c'est celui où tu es là. C'est maintenant."],
      ["afternoon", "Bon après-midi {name}. Un tableau, une boucle, une somme : le cours avance par petites briques."],
      ["afternoon", "{name}, si tu as envie de tout arrêter, arrête juste cinq minutes. Puis reviens."],
      ["afternoon", "Coucou {name}. Les progrès ne se voient pas toujours. Ils sont quand même là."],
      ["evening", "Bonsoir {name}. La journée est finie ; ce que tu apprends ce soir, personne ne te le reprendra."],
      ["evening", "Bonsoir {name}. Une dernière série avant de fermer, ou juste un coup d'œil au mémo ?"],
      ["evening", "{name}, tu as bien travaillé aujourd'hui. Le site est là quand tu veux, sans pression."],
      ["evening", "Bonsoir {name}. Les idées claires viennent souvent le soir. Profites-en."],
      ["evening", "Bonne soirée {name}. Range tes notes, respire, et reviens demain."],
      ["evening", "{name}, si tu es là ce soir, c'est que ça compte pour toi. Et ça se voit."],
      ["evening", "Bonsoir {name}. Tu peux être fière de ce que tu as fait aujourd'hui, même si ce n'est pas parfait."],
      ["evening", "{name}, le soir, les idées se rangent toutes seules. Laisse-les faire."],
      ["evening", "Bonsoir {name}. Une dernière question, ou juste un coup d'œil aux idées clés ? Les deux sont bons."],
      ["evening", "{name}, si la journée a été dure, ce site n'est pas une obligation. C'est un endroit où revenir."],
      ["evening", "Bonsoir {name}. Demain est un autre jour, avec les mêmes boucles et une tête plus reposée."],
      ["evening", "{name}, tu as le droit de fermer l'ordinateur sans avoir tout fini. Vraiment."],
      ["evening", "Bonne soirée {name}. Ce que tu as appris aujourd'hui travaille encore pour toi."],
      ["evening", "Bonsoir {name}. Un petit tour par le mémo, puis tu fais ce que tu veux."],
      ["evening", "{name}, la régularité bat l'intensité. Une petite session vaut mieux qu'une longue crampe."],
      ["night", "Il se fait tard, {name}. Une question, puis tu décides de la suite."],
      ["night", "{name}, la nuit a un avantage : moins de bruit, plus d'idées."],
      ["night", "{name}, à cette heure-ci, le calme vaut mieux que la vitesse."],
      ["night", "{name}, tu as fait ta part aujourd'hui. Le reste attendra demain."],
      ["night", "{name}, une dernière question puis tu fermes. Promis, elle ne va pas s'envoler."],
      ["night", "Il se fait tard, {name}. Tu peux encore faire une question — ou juste regarder le mémo et souffler."],
      ["night", "{name}, à cette heure-ci, les idées sont parfois plus claires. Parfois. Pas toujours. Teste."],
      ["night", "Bonne nuit {name}. Demain, les boucles seront toujours là, et toi aussi."],
      ["night", "{name}, si tu es là, c'est que ça compte. Mais demain compte aussi."],
      ["night", "Il est tard, {name}. Une dernière trace, puis tu décides."],
      ["night", "{name}, la nuit porte conseil, dit-on. Elle porte aussi des traces. Fais-en bon usage."],
      ["night", "Bonne nuit {name}. Tu as le droit de t'arrêter sans avoir tout compris. Ça viendra."],
      ["night", "{name}, à cette heure-ci, la meilleure chose à faire est peut-être de noter ta question et de la reprendre demain."],
      ["any", "Bienvenue {name}. Rien à prouver ici : juste des questions, des indices, et le droit de se tromper."],
      ["any", "Content de te voir, {name}. Commence où tu veux, même par le plus facile."],
      ["any", "{name}, rappelle-toi : une erreur vue et comprise vaut dix exercices recopiés."],
      ["any", "Coucou {name}. Prends ton temps. Ce site ne chronomètre personne."],
      ["any", "{name}, tu n'as pas à tout comprendre d'un coup. Personne ne comprend d'un coup."],
      ["any", "Bienvenue {name}. Choisis un chapitre, ou laisse le hasard décider pour toi."],
      ["any", "{name}, chaque question que tu ouvres est une question de moins qui te fait peur."],
      ["any", "Salut {name}. Ton cerveau est meilleur que tu ne le crois ; donne-lui juste des exemples."],
      ["any", "{name}, si tu ne sais pas par où commencer : commence par le début, c'est un excellent endroit."],
      ["any", "Bienvenue {name}. Les traces, les boucles, les tableaux — tout finit par ressembler à une langue qu'on parle."],
      ["any", "{name}, tu peux fermer ce site à tout moment. Il t'attendra. C'est le but."],
      ["any", "{name}, tu n'as pas besoin d'être la meilleure. Tu as juste besoin de continuer."],
      ["any", "Coucou {name}. Une question juste aujourd'hui vaut mieux que dix pages lues sans rien retenir."],
      ["any", "{name}, ce n'est pas une course. C'est un cours. Nuance importante."],
      ["any", "{name}, tu n'as pas besoin d'être douée pour commencer. Tu deviens douée en commençant."],
      ["any", "Coucou {name}. Une question à la fois. Toujours une à la fois."],
      ["any", "{name}, si tu comprends une erreur, elle ne reviendra pas pareille."],
      ["any", "Bienvenue {name}. Ici, on peut se tromper sans conséquence. C'est fait pour ça."],
      ["any", "{name}, les algorithmes sont juste des recettes. Tu sais déjà suivre une recette."],
      ["any", "Coucou {name}. Ton rythme est le bon rythme."],
      ["any", "{name}, si tu es fatiguée, une question facile. Si tu es en forme, une difficile."],
      ["any", "Bienvenue {name}. Le but n'est pas de finir le site. Le but est de comprendre un peu plus qu'hier."],
      ["any", "{name}, tu as déjà fait le plus dur : ouvrir la page."],
      ["any", "Coucou {name}. Une trace ratée est une trace apprise."],
      ["any", "{name}, ne compare pas ta première fois à la troisième fois de quelqu'un d'autre."],
      ["any", "Bienvenue {name}. Les indices sont là pour être utilisés. Sans culpabilité."],
      ["any", "{name}, le cours ne te demande pas d'être parfaite. Il te demande de continuer."],
      ["any", "Coucou {name}. Si tu ris en lisant un énoncé, c'est bon signe. Ça veut dire que tu n'as plus peur."],
      ["any", "{name}, chaque session est une petite victoire, même celle où tu ne fais qu'une question."],
      ["spicy", "{name}, finis cette question et je te dis exactement ce que je vais te faire ce soir."],
      ["spicy", "Encore une bonne réponse, {name}, et tu gagnes ma bouche sur la tienne."],
      ["spicy", "{name}, tu travailles si bien. Viens là, que je te déshabille comme il faut."],
      ["spicy", "Chaque boucle terminée, {name}, te rapproche de mes mains sur tes hanches."],
      ["spicy", "{name}, je suis fier de toi. Assez fier pour prendre mon temps avec toi tout à l'heure."],
      ["spicy", "Continue, {name}. J'aime te savoir concentrée — et j'aime encore plus te savoir nue."],
      ["spicy", "{name}, tu es la plus intelligente que je connaisse, et j'ai quand même envie de te baiser jusqu'à ce que tu oublies ton prénom."],
      ["spicy", "Finis la série, {name}, et je t'attends sur le lit sans patience."],
      ["spicy", "{name}, chaque trace juste me donne envie de t'embrasser là où personne d'autre ne regarde."],
      ["spicy", "Tu es à moi, {name}. Travaille bien, et plus tard je te le rappellerai longtemps."],
      ["spicy", "{name}, je veux tes jambes qui tremblent pour autre chose qu'une longue session."],
      ["spicy", "Un chapitre de plus, {name}, et ensuite je te fais oublier tous les noms de variables."],
      ["spicy", "{name}, tu es belle quand tu te concentres. Tu es encore plus belle sous moi."],
      ["spicy", "Continue comme ça, {name}. J'ai des projets pour le reste de ton corps."],
      ["spicy", "{name}, j'aime à quel point tu essaies. Ça me donne envie d'être très doux — ou pas du tout."],
      ["spicy", "Quand tu as fini, {name}, viens t'asseoir sur mes genoux et raconte-moi ce que tu as appris. Puis oublie tout."],
      ["spicy", "{name}, tu assures. Tellement que je vais peut-être te récompenser deux fois."],
      ["spicy", "Chaque bonne réponse, {name}, est une raison de plus de te déshabiller lentement."],
      ["spicy", "{name}, reste concentrée. La récompense vaut le coup — et je ne partage pas."],
      ["spicy", "Je veux te faire crier mon nom, {name}. Juste après cette question."],
      ["love", "{name}, je t'aime même quand tu rates une trace. Surtout quand tu rates une trace, en fait."],
      ["love", "{name}, si tu savais comme tu me manques entre deux questions."],
      ["love", "Tu es ma personne préférée, {name}. Le cours est juste un prétexte pour te voir travailler."],
      ["love", "{name}, je suis fier de toi tous les jours, pas seulement les jours de bonne note."],
      ["love", "{name}, quand tu fermes les yeux ce soir, pense à moi. Je penserai à toi."],
      ["love", "Je t'aime, {name}. Maintenant finis ta question, que je puisse te le dire en vrai."]
    ],
    en: [
      ["morning", "Morning, {name}. One page at a time, and the day's already off to a good start."],
      ["morning", "Hey {name}. Coffee first, algorithms after — in that order."],
      ["morning", "Morning, {name}. You don't need to feel ready to start; starting is what gets you ready."],
      ["morning", "{name}, the morning's yours. Take one question, just one, and see."],
      ["morning", "Morning, {name}. Slow progress is still progress."],
      ["morning", "Morning, {name}. A fresh brain is a good colleague: give it a trace to run."],
      ["morning", "Morning, {name}. Before the loops, one deep breath — everything looks simpler after."],
      ["morning", "{name}, the morning brain is still fresh. One trace, and you'll see the difference."],
      ["morning", "Morning, {name}. You don't have to finish everything today. Starting is already a lot."],
      ["morning", "Hey {name}. Today, try to understand one new thing. One is enough."],
      ["morning", "Morning, {name}. Good days often start with one well-asked question."],
      ["morning", "{name}, if the day looks long, keep ten minutes for yourself and this course. Ten minutes count."],
      ["morning", "Morning, {name}. The sun comes up, and so do ideas. Use the light."],
      ["morning", "Hey {name}. One exercise before breakfast, or after — but one exercise."],
      ["afternoon", "Afternoon, {name}. One short set now, and you'll have earned the break."],
      ["afternoon", "{name}, you're halfway through the day. One more chapter and you can close the laptop in peace."],
      ["afternoon", "Hey {name}. Loops always end eventually — and so can you, whenever you want."],
      ["afternoon", "Afternoon, {name}. If today's hard, just do the easy questions. They count too."],
      ["afternoon", "{name}, one trace at a time. That's how all of it becomes clear."],
      ["afternoon", "Afternoon, {name}. You're not behind. You're exactly where you are."],
      ["afternoon", "Afternoon, {name}. You're allowed a break. The code won't fly away."],
      ["afternoon", "{name}, if you're stuck, switch questions. Coming back later is a strategy, not giving up."],
      ["afternoon", "Afternoon, {name}. Today's mistakes are tomorrow's reflexes."],
      ["afternoon", "{name}, one small win this afternoon? Even one right multiple choice counts."],
      ["afternoon", "Hey {name}. If it gets blurry, read the prompt out loud. It works more often than you'd think."],
      ["afternoon", "Afternoon, {name}. You don't have to be fast. You have to understand — and not even all at once."],
      ["afternoon", "{name}, the best time to study is whenever you're here. Which is now."],
      ["afternoon", "Afternoon, {name}. One array, one loop, one sum: the course moves in small bricks."],
      ["afternoon", "{name}, if you want to quit, quit for five minutes. Then come back."],
      ["afternoon", "Hey {name}. Progress isn't always visible. It's still there."],
      ["evening", "Evening, {name}. The day's done; what you learn tonight, nobody can take back."],
      ["evening", "Evening, {name}. One last set before you close it, or just a glance at the reference?"],
      ["evening", "{name}, you did good work today. The site's here whenever you want, no pressure."],
      ["evening", "Evening, {name}. Clear ideas often arrive at night. Make the most of it."],
      ["evening", "Good evening, {name}. Put the notes away, breathe, come back tomorrow."],
      ["evening", "{name}, if you're here tonight, it matters to you. And it shows."],
      ["evening", "Evening, {name}. You can be proud of what you did today, even if it isn't perfect."],
      ["evening", "{name}, in the evening, ideas put themselves away. Let them."],
      ["evening", "Evening, {name}. One last question, or just a glance at the key ideas? Both are good."],
      ["evening", "{name}, if today was hard, this site isn't an obligation. It's a place to come back to."],
      ["evening", "Evening, {name}. Tomorrow is another day, with the same loops and a more rested head."],
      ["evening", "{name}, you're allowed to close the laptop without finishing everything. Really."],
      ["evening", "Good evening, {name}. What you learned today is still working for you."],
      ["evening", "Evening, {name}. A quick look at the reference, then you do whatever you want."],
      ["evening", "{name}, consistency beats intensity. A small session beats a long cramp."],
      ["night", "It's late, {name}. One question, then you decide what comes next."],
      ["night", "{name}, the night has one advantage: less noise, more ideas."],
      ["night", "{name}, at this hour, calm beats speed."],
      ["night", "{name}, you did your part today. The rest can wait until tomorrow."],
      ["night", "{name}, one last question and then you close it. It won't fly away, promise."],
      ["night", "It's late, {name}. You can still do one question — or just look at the reference and breathe."],
      ["night", "{name}, at this hour ideas are sometimes clearer. Sometimes. Not always. Test it."],
      ["night", "Good night, {name}. Tomorrow the loops will still be here, and so will you."],
      ["night", "{name}, if you're here, it matters to you. But tomorrow matters too."],
      ["night", "It's late, {name}. One last trace, then you decide."],
      ["night", "{name}, night brings counsel, they say. It also brings traces. Use it well."],
      ["night", "Good night, {name}. You're allowed to stop without understanding everything. It'll come."],
      ["night", "{name}, at this hour the best move might be to note your question and pick it up tomorrow."],
      ["any", "Welcome, {name}. Nothing to prove here — just questions, hints, and permission to get it wrong."],
      ["any", "Good to see you, {name}. Start wherever you like, even with the easiest one."],
      ["any", "{name}, remember: one mistake understood is worth ten exercises copied."],
      ["any", "Hey {name}. Take your time. This site doesn't clock anyone."],
      ["any", "{name}, you don't have to understand it all at once. Nobody does."],
      ["any", "Welcome, {name}. Pick a chapter, or let chance decide."],
      ["any", "{name}, every question you open is one less question that scares you."],
      ["any", "Hey {name}. Your brain is better than you think; just give it examples."],
      ["any", "{name}, if you don't know where to start: start at the beginning. Excellent place."],
      ["any", "Welcome, {name}. Traces, loops, arrays — it all ends up feeling like a language you speak."],
      ["any", "{name}, you can close this site whenever you want. It'll wait. That's the point."],
      ["any", "{name}, you don't have to be the best. You just have to keep going."],
      ["any", "Hey {name}. One right answer today beats ten pages read without remembering a thing."],
      ["any", "{name}, this isn't a race. It's a course. Important difference."],
      ["any", "{name}, you don't need to be good to start. You get good by starting."],
      ["any", "Hey {name}. One question at a time. Always one at a time."],
      ["any", "{name}, if you understand a mistake, it won't come back the same way."],
      ["any", "Welcome, {name}. Here you can be wrong with no consequences. That's the point."],
      ["any", "{name}, algorithms are just recipes. You already know how to follow a recipe."],
      ["any", "Hey {name}. Your pace is the right pace."],
      ["any", "{name}, tired? Take an easy question. Energised? Take a hard one."],
      ["any", "Welcome, {name}. The goal isn't to finish the site. It's to understand a little more than yesterday."],
      ["any", "{name}, you've already done the hardest part: opening the page."],
      ["any", "Hey {name}. A missed trace is a learned trace."],
      ["any", "{name}, don't compare your first time to someone else's third time."],
      ["any", "Welcome, {name}. Hints are there to be used. No guilt."],
      ["any", "{name}, the course doesn't ask you to be perfect. It asks you to keep going."],
      ["any", "Hey {name}. If a prompt makes you smile, that's a good sign. It means you're not scared of it anymore."],
      ["any", "{name}, every session is a small win — even the one where you only do one question."],
      ["spicy", "{name}, finish this question and I'll tell you exactly what I'm going to do to you tonight."],
      ["spicy", "One more right answer, {name}, and you've earned my mouth on yours."],
      ["spicy", "{name}, you're working so well. Come here and let me undress you properly."],
      ["spicy", "Every loop you finish, {name}, brings my hands closer to your hips."],
      ["spicy", "{name}, I'm proud of you. Proud enough to take my time with you later."],
      ["spicy", "Keep going, {name}. I love you focused — and I love you even more with nothing on."],
      ["spicy", "{name}, you're the smartest girl I know, and I still want to fuck you until you forget your own name."],
      ["spicy", "Finish the set, {name}, and I'll be waiting on the bed with no patience left."],
      ["spicy", "{name}, every right trace makes me want to kiss you where nobody else gets to look."],
      ["spicy", "You're mine, {name}. Study well, and later I'll remind you for a long time."],
      ["spicy", "{name}, I want your legs shaking from something other than a long session."],
      ["spicy", "One more chapter, {name}, and then I'll make you forget every variable name."],
      ["spicy", "{name}, you're beautiful when you concentrate. You're even more beautiful under me."],
      ["spicy", "Keep it up, {name}. I have plans for the rest of your body."],
      ["spicy", "{name}, I love how hard you try. It makes me want to be very gentle — or not at all."],
      ["spicy", "When you're done, {name}, come sit on my lap and tell me what you learned. Then forget it."],
      ["spicy", "{name}, you're doing great. So great I might reward you twice."],
      ["spicy", "Every correct answer, {name}, is one more reason to undress you slowly."],
      ["spicy", "{name}, stay focused. The reward is worth it — and I don't share."],
      ["spicy", "I want to make you scream my name, {name}. Right after this question."],
      ["love", "{name}, I love you even when you get a trace wrong. Especially when you get a trace wrong, actually."],
      ["love", "{name}, you have no idea how much I miss you between two questions."],
      ["love", "You're my favourite person, {name}. The course is just an excuse to watch you work."],
      ["love", "{name}, I'm proud of you every day, not only on good-grade days."],
      ["love", "{name}, when you close your eyes tonight, think of me. I'll be thinking of you."],
      ["love", "I love you, {name}. Now finish your question so I can tell you in person."]
    ]
  };

  var current = "fr";
  try {
    var saved = localStorage.getItem(KEY);
    if (saved === "fr" || saved === "en") current = saved;
  } catch (e) { /* private mode */ }

  function interpolate(template, vars) {
    return String(template).replace(/\{(\w+)\}/g, function (m, key) {
      return vars && Object.prototype.hasOwnProperty.call(vars, key) ? String(vars[key]) : m;
    });
  }

  function t(key, vars) {
    var table = STRINGS[current] || STRINGS.fr;
    var value = table[key];
    if (value == null) value = (STRINGS.fr[key] != null ? STRINGS.fr[key] : key);
    return interpolate(value, vars);
  }

  function daypart(date) {
    var h = (date || new Date()).getHours();
    if (h >= 5 && h < 11) return "morning";
    if (h >= 11 && h < 18) return "afternoon";
    if (h >= 18 && h < 23) return "evening";
    return "night";
  }

  var bags = { fr: [], en: [] };
  var lastNote = { fr: null, en: null };

  function shuffled(list) {
    var a = list.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  /* Draw without replacement; the bag refills only once every note has been used. */
  function drawNote(preferredPart) {
    var lang = current;
    var bag = bags[lang];
    if (!bag || !bag.length) {
      bag = shuffled(NOTES[lang] || NOTES.fr);
      if (bag.length > 1 && lastNote[lang] && bag[bag.length - 1][1] === lastNote[lang]) {
        var swap = bag[bag.length - 1];
        bag[bag.length - 1] = bag[0];
        bag[0] = swap;
      }
      bags[lang] = bag;
    }
    var picked = null;
    if (preferredPart) {
      for (var i = bag.length - 1; i >= 0; i--) {
        if (bag[i][0] === preferredPart) {
          picked = bag.splice(i, 1)[0];
          break;
        }
      }
    }
    if (!picked) picked = bag.pop();
    lastNote[lang] = picked[1];
    return interpolate(picked[1], { name: NAME });
  }

  function greeting() {
    return drawNote(daypart());
  }

  function nextNote() {
    return drawNote(null);
  }

  function applyStatic() {
    document.documentElement.setAttribute("lang", current);
    document.documentElement.setAttribute("data-lang", current);

    var nodes = document.querySelectorAll("[data-i18n]");
    for (var i = 0; i < nodes.length; i++) {
      var key = nodes[i].getAttribute("data-i18n");
      if (nodes[i].hasAttribute("data-i18n-html")) nodes[i].innerHTML = t(key);
      else nodes[i].textContent = t(key);
    }

    var ariaNodes = document.querySelectorAll("[data-i18n-aria]");
    for (var j = 0; j < ariaNodes.length; j++) {
      ariaNodes[j].setAttribute("aria-label", t(ariaNodes[j].getAttribute("data-i18n-aria")));
    }

    var desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute("content", t("meta.description"));

    var buttons = document.querySelectorAll("[data-lang-btn]");
    for (var k = 0; k < buttons.length; k++) {
      var on = buttons[k].getAttribute("data-lang-btn") === current;
      buttons[k].classList.toggle("active", on);
      buttons[k].setAttribute("aria-pressed", on ? "true" : "false");
    }
  }

  function set(next) {
    if (next !== "fr" && next !== "en") return;
    if (next === current) return;
    current = next;
    try { localStorage.setItem(KEY, next); } catch (e) { /* private mode */ }
    applyStatic();
    document.dispatchEvent(new CustomEvent("langchange", { detail: { lang: next } }));
  }

  function bind() {
    var buttons = document.querySelectorAll("[data-lang-btn]");
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].addEventListener("click", function () {
        set(this.getAttribute("data-lang-btn"));
      });
    }
  }

  window.I18N = {
    NAME: NAME,
    get: function () { return current; },
    set: set,
    t: t,
    greeting: greeting,
    nextNote: nextNote,
    daypart: daypart,
    applyStatic: applyStatic
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () { applyStatic(); bind(); });
  } else {
    applyStatic();
    bind();
  }
})();
