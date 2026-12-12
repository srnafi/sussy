/* Data access, answer checking and session queues. */
(function () {
  var index = null;

  function lang() {
    return window.I18N ? window.I18N.get() : "fr";
  }

  function merge(base, extra) {
    var out = {};
    var k;
    for (k in base) out[k] = base[k];
    for (k in extra) out[k] = extra[k];
    return out;
  }

  function sectionView(section) {
    if (!section) return section;
    if (lang() === "fr" && window.SECTIONS_FR && window.SECTIONS_FR[section.id]) {
      return merge(section, window.SECTIONS_FR[section.id]);
    }
    return section;
  }

  function exerciseView(ex) {
    if (!ex) return ex;
    if (lang() === "fr" && window.FR_EXERCISES && window.FR_EXERCISES[ex.id]) {
      return merge(ex, window.FR_EXERCISES[ex.id]);
    }
    return ex;
  }

  function topicLabel(topic) {
    if (lang() === "fr" && window.TOPIC_FR && window.TOPIC_FR[topic]) return window.TOPIC_FR[topic];
    return topic;
  }

  function allSections() {
    return window.SECTIONS || [];
  }

  function exercises(sectionId) {
    return (window.EXERCISES && window.EXERCISES[sectionId]) || [];
  }

  function tracksOf(section) {
    if (!section) return [];
    return Array.isArray(section.tracks) ? section.tracks : ["algo"];
  }

  function sectionsFor(trackId) {
    return allSections().filter(function (s) {
      return tracksOf(s).indexOf(trackId) !== -1;
    }).map(sectionView);
  }

  function allExercises(trackId) {
    var list = trackId ? sectionsFor(trackId) : allSections();
    var out = [];
    list.forEach(function (s) { out = out.concat(exercises(s.id)); });
    return out;
  }

  function buildIndex() {
    index = {};
    allExercises().forEach(function (ex) { index[ex.id] = ex; });
  }

  function byId(id) {
    if (!index) buildIndex();
    return exerciseView(index[id] || null);
  }

  function sectionOf(ex) {
    if (!ex) return null;
    for (var i = 0; i < allSections().length; i++) {
      if (allSections()[i].id === ex.section) return sectionView(allSections()[i]);
    }
    return null;
  }

  function sectionById(id) {
    var list = allSections();
    for (var i = 0; i < list.length; i++) if (list[i].id === id) return sectionView(list[i]);
    return null;
  }

  function normalize(value) {
    var s = String(value == null ? "" : value);
    s = s.replace(/[\u2018\u2019\u201B]/g, "'")
         .replace(/[\u201C\u201D]/g, '"')
         .replace(/[\u2013\u2014\u2212]/g, "-")
         .replace(/\u00A0/g, " ")
         .trim()
         .toLowerCase()
         .replace(/\s+/g, " ")
         .replace(/[.;]+$/, "");
    return s;
  }

  function compact(value) {
    return normalize(value).replace(/\s+/g, "");
  }

  function parseNumber(value) {
    var s = normalize(value).replace(/\s/g, "");
    if (!/^-?\d+(?:[.,]\d+)?$/.test(s)) return null;
    var n = Number(s.replace(",", "."));
    return isNaN(n) ? null : n;
  }

  /* Small integers typed as words, in both languages. */
  var NUMBER_WORDS = {
    "zero": 0, "zéro": 0,
    "un": 1, "une": 1, "one": 1,
    "deux": 2, "two": 2,
    "trois": 3, "three": 3,
    "quatre": 4, "four": 4,
    "cinq": 5, "five": 5,
    "six": 6,
    "sept": 7, "seven": 7,
    "huit": 8, "eight": 8,
    "neuf": 9, "nine": 9,
    "dix": 10, "ten": 10,
    "onze": 11, "eleven": 11,
    "douze": 12, "twelve": 12,
    "treize": 13, "thirteen": 13,
    "quatorze": 14, "fourteen": 14,
    "quinze": 15, "fifteen": 15,
    "seize": 16, "sixteen": 16,
    "dix-sept": 17, "seventeen": 17,
    "dix-huit": 18, "eighteen": 18,
    "dix-neuf": 19, "nineteen": 19,
    "vingt": 20, "twenty": 20
  };

  function parseQuantity(value) {
    var number = parseNumber(value);
    if (number !== null) return number;
    var key = normalize(value);
    return Object.prototype.hasOwnProperty.call(NUMBER_WORDS, key) ? NUMBER_WORDS[key] : null;
  }

  function numbersEqual(a, b) {
    var tolerance = Math.max(0.005, Math.abs(b) * 1e-6);
    return Math.abs(a - b) <= tolerance;
  }

  function checkShort(ex, input) {
    var accepted = ex.accept || [];
    var given = normalize(input);
    var givenCompact = compact(input);
    var givenNumber = parseQuantity(input);
    for (var i = 0; i < accepted.length; i++) {
      var candidate = accepted[i];
      var wantNumber = parseQuantity(candidate);
      if (givenNumber !== null && wantNumber !== null && numbersEqual(givenNumber, wantNumber)) {
        return { correct: true, expected: candidate };
      }
      if (given === normalize(candidate) || givenCompact === compact(candidate)) {
        return { correct: true, expected: candidate };
      }
    }
    return { correct: false, expected: accepted[0] || "" };
  }

  function checkMcq(ex, choice) {
    return { correct: choice === ex.answer, expected: ex.options ? ex.options[ex.answer] : "" };
  }

  function shuffle(list) {
    var a = list.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  function buildQueue(sectionId, mode, trackId) {
    var track = trackId || (window.Track ? window.Track.get() : "algo");
    var pool;
    if (sectionId === "mixed" && mode === "missed") {
      pool = allExercises();                 /* review is global */
    } else if (sectionId === "mixed" || mode === "exam") {
      pool = allExercises(track);
    } else {
      pool = exercises(sectionId);
    }
    if (mode === "unseen") {
      pool = pool.filter(function (ex) { return !Progress.get(ex.id); });
    } else if (mode === "missed") {
      pool = pool.filter(function (ex) { return Progress.isMissed(ex.id); });
    }
    if (mode === "random") pool = shuffle(pool).slice(0, 10);
    else if (mode === "exam") pool = shuffle(pool).slice(0, 20);
    else if (sectionId === "mixed") pool = shuffle(pool).slice(0, 20);
    return pool;
  }

  function sectionStats(sectionId) {
    var list = exercises(sectionId);
    var seen = Progress.seenIds(list.map(function (e) { return e.id; })).length;
    var correct = Progress.correctIds(list.map(function (e) { return e.id; })).length;
    return { total: list.length, seen: seen, correct: correct };
  }

  function overallStats(trackId) {
    var list = allExercises(trackId);
    var ids = list.map(function (e) { return e.id; });
    var seen = Progress.seenIds(ids).length;
    var correct = Progress.correctIds(ids).length;
    return { total: list.length, seen: seen, correct: correct, missed: Progress.missedIds().length };
  }

  window.Engine = {
    allSections: allSections,
    tracksOf: tracksOf,
    sectionsFor: sectionsFor,
    exercises: exercises,
    allExercises: allExercises,
    byId: byId,
    sectionOf: sectionOf,
    sectionById: sectionById,
    sectionView: sectionView,
    exerciseView: exerciseView,
    topicLabel: topicLabel,
    normalize: normalize,
    checkShort: checkShort,
    checkMcq: checkMcq,
    shuffle: shuffle,
    buildQueue: buildQueue,
    sectionStats: sectionStats,
    overallStats: overallStats
  };
})();
