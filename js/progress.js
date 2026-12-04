/* Browser-local progress: attempts, correct answers, hints, missed queue. */
(function () {
  var KEY = "algo-prog-practice-v1";

  function blank() {
    return { v: 1, items: {}, missed: {}, sessions: 0, lastSession: null };
  }

  var state = load();

  function load() {
    try {
      var raw = localStorage.getItem(KEY);
      if (!raw) return blank();
      var parsed = JSON.parse(raw);
      if (!parsed || parsed.v !== 1) return blank();
      parsed.items = parsed.items || {};
      parsed.missed = parsed.missed || {};
      return parsed;
    } catch (e) {
      return blank();
    }
  }

  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* private mode */ }
  }

  function get(id) {
    return state.items[id] || null;
  }

  function record(id, correct, hintCount) {
    var it = state.items[id] || { attempts: 0, correct: 0, last: null, hints: 0 };
    it.attempts += 1;
    if (correct) it.correct += 1;
    it.last = correct ? "correct" : "missed";
    it.hints = Math.max(it.hints || 0, hintCount || 0);
    state.items[id] = it;
    if (correct) delete state.missed[id];
    else state.missed[id] = true;
    save();
  }

  function markCorrect(id, hintCount) {
    record(id, true, hintCount);
  }

  function markMissed(id, hintCount) {
    record(id, false, hintCount);
  }

  function isMissed(id) {
    return !!state.missed[id];
  }

  function missedIds() {
    return Object.keys(state.missed);
  }

  function seenIds(ids) {
    return ids.filter(function (id) { return !!state.items[id]; });
  }

  function correctIds(ids) {
    return ids.filter(function (id) { return state.items[id] && state.items[id].last === "correct"; });
  }

  function setLastSession(sectionId, mode) {
    state.lastSession = { sectionId: sectionId, mode: mode, at: Date.now() };
    save();
  }

  function getLastSession() {
    return state.lastSession;
  }

  function countSession() {
    state.sessions += 1;
    save();
  }

  function reset() {
    state = blank();
    save();
  }

  function summary() {
    var items = Object.keys(state.items);
    var attempts = 0, correct = 0, hints = 0;
    items.forEach(function (id) {
      var it = state.items[id];
      attempts += it.attempts || 0;
      correct += it.correct || 0;
      hints += it.hints || 0;
    });
    return {
      exercisesSeen: items.length,
      attempts: attempts,
      correct: correct,
      hints: hints,
      missed: missedIds().length,
      sessions: state.sessions
    };
  }

  window.Progress = {
    get: get,
    record: record,
    markCorrect: markCorrect,
    markMissed: markMissed,
    isMissed: isMissed,
    missedIds: missedIds,
    seenIds: seenIds,
    correctIds: correctIds,
    setLastSession: setLastSession,
    getLastSession: getLastSession,
    countSession: countSession,
    reset: reset,
    summary: summary
  };
})();
