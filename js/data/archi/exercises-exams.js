/* Archi - exercices d'examens. */
(function () {
  var A = window.ARCHI;
  var ex = [
    { id:"ar-ex-01", chapter:"ch2", num:1, td:"EXAM", tdTitle:"Contrôle / Examen", pdfNum:"CCF-1",
      difficulty:2, importance:5,
      statement:`<p>Convertir (A5)_16 en binaire puis en décimal.</p>`,
      hint:"A=10, 5=5. 1 chiffre hexa = 4 bits.",
      solution:`<p>A = 1010, 5 = 0101. Donc (A5)_16 = <strong>10100101</strong>.</p>
      <p>Décimal : 10×16 + 5 = <strong>165</strong>.</p>` },
    { id:"ar-ex-02", chapter:"ch2", num:2, td:"EXAM", tdTitle:"Contrôle / Examen", pdfNum:"CCF-2",
      difficulty:3, importance:5,
      statement:`<p>Donner la représentation en complément à deux sur 8 bits de -45. Vérifier en refaisant le chemin inverse.</p>`,
      hint:"Encode +45, inverse, ajoute 1. Puis inverse le résultat et ajoute 1 pour retrouver 45.",
      solution:`<p>+45 = 00101101.</p>
      <p>Inversion : 11010010. +1 : <strong>11010011</strong> = -45.</p>
      <p>Vérification : 11010011 → inversion 00101100 → +1 = 00101101 = 45. OK.</p>` },
    { id:"ar-ex-03", chapter:"ch1", num:3, td:"EXAM", tdTitle:"Contrôle / Examen", pdfNum:"CF-1",
      difficulty:1, importance:4,
      statement:`<p>Citer les 4 fonctions principales d'un système informatique et donner un exemple pour chacune.</p>`,
      hint:"Entrée, traitement, stockage, sortie.",
      solution:`<p><strong>Entrée</strong> : recevoir des données (clavier). <strong>Traitement</strong> : calculer/transformer (CPU). <strong>Stockage</strong> : conserver les données (SSD/RAM). <strong>Sortie</strong> : présenter le résultat (écran).</p>` },
    { id:"ar-ex-04", chapter:"ch3", num:4, td:"EXAM", tdTitle:"Contrôle / Examen", pdfNum:"CF-2",
      difficulty:2, importance:5,
      statement:`<p>Expliquer le rôle de l'UC, de l'UAL et des registres dans le CPU.</p>`,
      hint:"UC = chef, UAL = calculs, registres = petites cases rapides.",
      solution:`<p><strong>UC (Unité de Contrôle)</strong> : lit et décode les instructions, pilote les autres composants.</p>
      <p><strong>UAL (Unité Arithmétique et Logique)</strong> : effectue les opérations arithmétiques (+, -, ...) et logiques (ET, OU, comparaison).</p>
      <p><strong>Registres</strong> : mémoires très rapides à l'intérieur du CPU qui stockent temporairement les données et instructions en cours.</p>` },
    { id:"ar-ex-05", chapter:"ch4", num:5, td:"EXAM", tdTitle:"Contrôle / Examen", pdfNum:"CR-1",
      difficulty:2, importance:4,
      statement:`<p>Comparer RAM et disque dur (SSD/HDD) selon : vitesse, volatilité, rôle.</p>`,
      hint:"RAM = rapide/volatile/travail en cours. Disque = plus lent/permanent/stockage long terme.",
      solution:`<p><strong>RAM</strong> : très rapide, volatile (perd les données à l'extinction), sert de mémoire de travail pour les programmes en cours.</p>
      <p><strong>Disque (SSD/HDD)</strong> : plus lent que la RAM, non volatile (garde les données), sert au stockage permanent des fichiers et du système.</p>` },
    { id:"ar-ex-06", chapter:"ch2", num:6, td:"EXAM", tdTitle:"Contrôle / Examen", pdfNum:"CcR-1",
      difficulty:3, importance:4,
      statement:`<p>Un bus d'adresses possède 20 lignes. Quelle est la capacité mémoire maximale adressable ? Donner le résultat en Ko et en Mo.</p>`,
      hint:"2^20 adresses. 2^10 = 1024 = 1 Ko.",
      solution:`<p>2^20 = 1 048 576 adresses = 1 048 576 octets (si 1 octet par adresse).</p>
      <p>= 1024 Ko = <strong>1 Mo</strong>.</p>`}
  ];
  A.exercises = A.exercises.concat(ex);
})();
