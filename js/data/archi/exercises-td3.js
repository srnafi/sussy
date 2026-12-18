/* Archi - exercices TD 3 (Mémoires). */
(function () {
  var A = window.ARCHI;
  var ex = [
    { id:"ar-td3-01", chapter:"ch4", num:1, td:"TD3", tdTitle:"Mémoires", pdfNum:"1",
      difficulty:2, importance:5,
      statement:`<p>Une mémoire a une capacité de 4 Ko. Chaque case mémoire contient 1 octet.</p>
      <ol><li>Quelle est la capacité en octets ?</li><li>Combien de bits faut-il pour adresser chaque case ?</li></ol>`,
      hint:"1 Ko = 1024 octets. Le nombre d'adresses possibles est 2^n.",
      solution:`<p><strong>1.</strong> 4 Ko = 4 × 1024 = <strong>4096 octets</strong>.</p>
      <p><strong>2.</strong> Il faut pouvoir numéroter 4096 cases. 2^12 = 4096, donc il faut <strong>12 bits</strong> d'adresse.</p>` },
    { id:"ar-td3-02", chapter:"ch4", num:2, td:"TD3", tdTitle:"Mémoires", pdfNum:"2",
      difficulty:2, importance:4,
      statement:`<p>Un bus d'adresses a 16 lignes. Quelle est la taille maximale de mémoire adressable (en octets, puis en Ko) ?</p>`,
      hint:"N lignes d'adresse => 2^N adresses différentes.",
      solution:`<p>16 lignes => 2^16 = 65536 adresses.</p>
      <p>Si 1 adresse = 1 octet, la taille max est 65536 octets = <strong>64 Ko</strong>.</p>` },
    { id:"ar-td3-03", chapter:"ch4", num:3, td:"TD3", tdTitle:"Mémoires", pdfNum:"3",
      difficulty:2, importance:5,
      statement:`<p>Classer ces mémoires du plus rapide au plus lent : disque dur, RAM, registres, cache L1.</p>`,
      hint:"Pense à la pyramide : plus c'est proche du CPU, plus c'est rapide.",
      solution:`<p>Du plus rapide au plus lent :</p>
      <p><strong>Registres</strong> → <strong>Cache L1</strong> → <strong>RAM</strong> → <strong>Disque dur</strong>.</p>` },
    { id:"ar-td3-04", chapter:"ch4", num:4, td:"TD3", tdTitle:"Mémoires", pdfNum:"4",
      difficulty:2, importance:4,
      statement:`<p>Donner deux différences entre RAM et ROM.</p>`,
      hint:"Pense à : écriture, volatilité, usage.",
      solution:`<p><strong>RAM</strong> : volatile (perd les données sans courant), lecture/écriture, utilisée pour les programmes en cours.</p>
      <p><strong>ROM</strong> : non volatile (garde les données), lecture seule (en général), contient le firmware/démarrage.</p>` },
    { id:"ar-td3-05", chapter:"ch4", num:5, td:"TD3", tdTitle:"Mémoires", pdfNum:"5",
      difficulty:3, importance:4,
      statement:`<p>On a une mémoire de 1 Mo. On veut des mots de 4 octets.</p>
      <ol><li>Combien de mots peut-on stocker ?</li><li>Combien de bits d'adresse sont nécessaires pour adresser chaque mot ?</li></ol>`,
      hint:"1 Mo = 1024 × 1024 octets. Nombre de mots = taille totale / taille d'un mot.",
      solution:`<p><strong>1.</strong> 1 Mo = 1 048 576 octets. Nombre de mots = 1 048 576 / 4 = <strong>262 144 mots</strong>.</p>
      <p><strong>2.</strong> 262 144 = 2^18, donc il faut <strong>18 bits</strong> d'adresse.</p>`}
  ];
  A.exercises = A.exercises.concat(ex);
})();
