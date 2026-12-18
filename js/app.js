/* Router, views and the practice runner. */
(function () {
  var main = document.getElementById("main");
  var badge = document.getElementById("reviewBadge");
  var session = null;
  var lastSummary = null;
  var note = { lang: null, text: "" };
  var MOTIVE_KEY = "algo-prog-motivation-v1";
  var motivationOn = true;
  try {
    if (localStorage.getItem(MOTIVE_KEY) === "off") motivationOn = false;
  } catch (e) { /* private mode */ }
  var noteTimer = null;
  var noteHideTimer = null;

  function T(key, vars) {
    return window.I18N ? I18N.t(key, vars) : key;
  }

  function typeLabel(type) {
    return T("type." + type);
  }

  function modeLabel(mode) {
    return T("mode." + mode);
  }

  function esc(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function pct(part, total) {
    return total ? Math.round((part / total) * 100) : 0;
  }

  function activeTrack() {
    return window.Track ? Track.get() : "algo";
  }

  function sectionNum(s) {
    var track = activeTrack();
    return (s.numByTrack && s.numByTrack[track]) || s.num;
  }

  function bar(percent, warm) {
    return '<span class="bar' + (warm ? " warm" : "") + '"><i style="width:' + Math.max(0, Math.min(100, percent)) + '%"></i></span>';
  }

  function dots(level) {
    var out = '<span class="dots" aria-label="' + esc(T("practice.level", { n: level })) + '">';
    for (var i = 1; i <= 3; i++) out += '<i class="' + (i <= level ? "on" : "") + '"></i>';
    return out + "</span>";
  }

  function typePill(type) {
    return '<span class="pill ' + type + '">' + typeLabel(type) + "</span>";
  }

  function codeBlock(code, lang) {
    if (!code) return "";
    return '<pre class="codeblock">' + window.highlightCode(code, lang || "python") + "</pre>";
  }

  function updateBadge() {
    var n = Progress.missedIds().length;
    if (!badge) return;
    badge.textContent = n;
    badge.hidden = n === 0;
  }

  function setActiveNav(name) {
    var links = document.querySelectorAll("[data-nav]");
    for (var i = 0; i < links.length; i++) {
      links[i].classList.toggle("active", links[i].getAttribute("data-nav") === name);
    }
  }

  function focusMain() {
    if (main) {
      main.focus({ preventScroll: true });
      window.scrollTo(0, 0);
    }
  }

  /* ------------------------------------------------------------ note */

  function noteText() {
    var lang = window.I18N ? I18N.get() : "fr";
    if (note.lang !== lang || !note.text) {
      note.lang = lang;
      note.text = window.I18N ? I18N.greeting() : "";
    }
    return note.text;
  }

  function renderNote() {
    if (!motivationOn) return "";
    var name = window.I18N ? I18N.NAME : "";
    return '<aside class="note" role="note" aria-label="' + esc(T("note.aria", { name: name })) + '">' +
      '<div class="note-label">' + esc(T("note.label", { name: name })) + '</div>' +
      '<p class="note-text">' + esc(noteText()) + '</p>' +
      '</aside>';
  }

  /* A note every 10–20 s while a practice session is open. */
  function stopNoteLoop() {
    if (noteTimer) { clearTimeout(noteTimer); noteTimer = null; }
    if (noteHideTimer) { clearTimeout(noteHideTimer); noteHideTimer = null; }
    var el = document.getElementById("noteToast");
    if (el) el.classList.remove("show");
  }

  function scheduleNoteLoop() {
    if (!session || !window.I18N || !motivationOn) return;
    if (noteTimer) clearTimeout(noteTimer);
    noteTimer = setTimeout(showNoteToast, 10000 + Math.random() * 10000);
  }

  function showNoteToast() {
    noteTimer = null;
    if (!session || !window.I18N || !motivationOn) return;
    var el = document.getElementById("noteToast");
    if (!el) return;
    if (document.visibilityState === "hidden") { scheduleNoteLoop(); return; }

    var name = I18N.NAME;
    el.querySelector(".note-toast-label").textContent = T("note.label", { name: name });
    el.querySelector(".note-toast-text").textContent = I18N.nextNote();
    el.classList.add("show");

    if (noteHideTimer) clearTimeout(noteHideTimer);
    noteHideTimer = setTimeout(function () { el.classList.remove("show"); }, 6000);
    scheduleNoteLoop();
  }

  function applyMotivationUI() {
    var toggle = document.getElementById("motivationToggle");
    if (toggle) toggle.checked = motivationOn;
  }

  function refreshNotePresence() {
    if (!main.querySelector(".hero")) return;
    var existing = main.querySelector(".note");
    if (motivationOn && !existing) {
      main.insertAdjacentHTML("afterbegin", renderNote());
    } else if (!motivationOn && existing) {
      existing.parentNode.removeChild(existing);
    }
  }

  function setMotivation(on) {
    motivationOn = !!on;
    try { localStorage.setItem(MOTIVE_KEY, motivationOn ? "on" : "off"); } catch (e) { /* private mode */ }
    applyMotivationUI();
    if (!motivationOn) stopNoteLoop();
    else if (session) scheduleNoteLoop();
    refreshNotePresence();
  }

  function bindMotivation() {
    var toggle = document.getElementById("motivationToggle");
    if (!toggle) return;
    applyMotivationUI();
    toggle.addEventListener("change", function () { setMotivation(this.checked); });
  }

  /* ------------------------------------------------------------ home */

  function renderHome() {
    setActiveNav("home");
    lastSummary = null;
    var trackId = activeTrack();
    var meta = Track.meta(trackId);
    var overall = Engine.overallStats(trackId);
    var sections = Engine.sectionsFor(trackId);
    var last = Progress.getLastSession();
    var lastSection = last ? Engine.sectionById(last.sectionId) : null;
    document.title = meta.docTitle;

    var cards = sections.map(function (s) {
      var stats = Engine.sectionStats(s.id);
      var percent = pct(stats.seen, stats.total);
      return '' +
        '<a class="section-card" href="#/section/' + s.id + '">' +
          '<span class="sc-num">' + sectionNum(s) + '</span>' +
          '<span class="sc-body">' +
            '<h2>' + esc(s.title) + '</h2>' +
            '<p class="sc-desc">' + esc(s.desc) + '</p>' +
            '<span class="sc-meta">' +
              '<span>' + stats.total + ' ' + T("home.card.exercises") + '</span><span class="dot"></span>' +
              '<span>' + stats.seen + ' ' + T(stats.seen === 1 ? "home.card.seen1" : "home.card.seenN") + '</span>' +
              bar(percent) +
            '</span>' +
          '</span>' +
        '</a>';
    }).join("");

    var resume = "";
    if (last && lastSection) {
      resume = '<p class="resume-line">' + T("home.lastSession") + ' <a href="#/section/' + lastSection.id + '">' + esc(lastSection.title) + '</a> · ' + esc(modeLabel(last.mode)) + '</p>';
    }

    var heroLede = T("home.lede." + trackId, { total: overall.total });

    var heroActions = '<a class="btn primary" href="#/practice/mixed/exam">' + esc(T("home.startSet." + trackId)) + '</a>';
    if (trackId === "algo" && overall.missed) {
      heroActions += '<a class="btn" href="#/review">' + esc(T(overall.missed === 1 ? "home.reviewMissed1" : "home.reviewMissedN", { n: overall.missed })) + '</a>';
    }

    main.innerHTML = '' +
      renderNote() +
      '<section class="hero">' +
        '<div class="kicker">' + esc(meta.kicker) + '</div>' +
        '<h1>' + esc(meta.headline) + '</h1>' +
        '<p class="hero-lede">' + esc(heroLede) + '</p>' +
        '<div class="rule"></div>' +
        '<div class="hero-stats">' +
          '<div class="stat"><b>' + overall.total + '</b><span>' + T("home.stat.exercises") + '</span></div>' +
          '<div class="stat"><b>' + sections.length + '</b><span>' + T("home.stat.sections") + '</span></div>' +
          '<div class="stat"><b>' + overall.seen + '</b><span>' + T(overall.seen === 1 ? "home.stat.seen1" : "home.stat.seenN") + '</span></div>' +
          '<div class="stat"><b>' + pct(overall.seen, overall.total) + '%</b><span>' + T("home.stat.covered") + '</span></div>' +
        '</div>' +
        '<div class="actions" style="margin-top:26px">' + heroActions + '</div>' +
        resume +
      '</section>' +
      (trackId === "c" ? renderCStart() : '') +
      '<section class="key-ideas" aria-label="' + esc(T("home.howAria")) + '">' +
        '<h2>' + T("home.how.title") + '</h2>' +
        '<ul>' +
          '<li>' + T("home.how.1") + '</li>' +
          '<li>' + T("home.how.2") + '</li>' +
          '<li>' + T("home.how.3") + '</li>' +
        '</ul>' +
      '</section>' +
      '<h2 class="grid-title">' + esc(meta.sectionsTitle) + '</h2>' +
      '<section class="section-grid" aria-label="' + esc(meta.sectionsTitle) + '">' + cards + '</section>';
  }

  function renderCStart() {
    var code = "#include <stdio.h>\n\nint main(void) {\n    int a, b, c;\n    int sum;\n    float average;\n\n    printf(\"Three integers: \");\n    scanf(\"%d %d %d\", &a, &b, &c);\n\n    sum = a + b + c;\n    average = (float)sum / 3;\n\n    printf(\"sum = %d\\n\", sum);\n    printf(\"average = %.2f\\n\", average);\n\n    return 0;\n}";
    return '' +
      '<section class="start-here" aria-label="' + esc(T("cstart.aria")) + '">' +
        '<div class="start-copy">' +
          '<div class="kicker">' + T("cstart.kicker") + '</div>' +
          '<h2>' + T("cstart.title") + '</h2>' +
          '<p>' + T("cstart.body") + '</p>' +
          '<div class="actions">' +
            '<a class="btn primary" href="c/c-basics.c" download>' + T("cstart.download") + '</a>' +
            '<a class="btn" href="#/section/c">' + T("cstart.open") + '</a>' +
          '</div>' +
        '</div>' +
        codeBlock(code, "c") +
      '</section>';
  }

  /* --------------------------------------------------------- section */

  function renderSection(sectionId) {
    var s = Engine.sectionById(sectionId);
    if (!s) { renderNotFound(); return; }
    lastSummary = null;
    var tracks = Engine.tracksOf(s);
    if (tracks.indexOf(activeTrack()) === -1 && window.Track) {
      Track.set(tracks[0], true);
    }
    setActiveNav("home");
    var list = Engine.exercises(sectionId);
    var stats = Engine.sectionStats(sectionId);
    var missed = list.filter(function (ex) { return Progress.isMissed(ex.id); }).length;
    var unseen = list.filter(function (ex) { return !Progress.get(ex.id); }).length;
    var topics = [];
    list.forEach(function (ex) { if (ex.topic && topics.indexOf(ex.topic) === -1) topics.push(ex.topic); });
    var counts = { mcq: 0, short: 0, written: 0, code: 0 };
    list.forEach(function (ex) { counts[ex.type] = (counts[ex.type] || 0) + 1; });

    var ideas = s.keyIdeas.map(function (idea) { return "<li>" + idea + "</li>"; }).join("");

    main.innerHTML = '' +
      '<header class="section-head">' +
        '<div class="kicker">' + esc(T("section.kicker", { num: sectionNum(s), short: s.short })) + '</div>' +
        '<h1>' + esc(s.title) + '</h1>' +
        '<p class="lede">' + esc(s.desc) + '</p>' +
        '<div class="rule"></div>' +
      '</header>' +
      '<section class="key-ideas"><h2>' + T("section.keyIdeas") + '</h2><ul>' + ideas + '</ul></section>' +
      '<div class="mode-row">' +
        '<span class="mode-label">' + T("section.practice") + '</span>' +
        '<a class="btn primary" href="#/practice/' + s.id + '/all">' + esc(T("section.all", { n: list.length })) + '</a>' +
        '<a class="btn" href="#/practice/' + s.id + '/unseen"' + (unseen ? '' : ' aria-disabled="true"') + '>' + esc(T("section.unseen", { n: unseen })) + '</a>' +
        '<a class="btn" href="#/practice/' + s.id + '/missed"' + (missed ? '' : ' aria-disabled="true"') + '>' + esc(T("section.missed", { n: missed })) + '</a>' +
        '<a class="btn" href="#/practice/' + s.id + '/random">' + T("section.random") + '</a>' +
      '</div>' +
      '<p class="topic-line"><strong>' + T("section.topics") + '</strong> ' + topics.map(function (t) { return '<span class="tag">' + esc(Engine.topicLabel(t)) + '</span>'; }).join(" ") + '</p>' +
      '<p class="topic-line">' + T("section.mix", {
        mcq: counts.mcq,
        shortLabel: T(counts.short === 1 ? "section.short1" : "section.shortN", { n: counts.short }),
        writtenLabel: T(counts.written + counts.code === 1 ? "section.written1" : "section.writtenN", { n: counts.written + counts.code }),
        seen: stats.seen, total: list.length
      }) + '</p>';
  }

  /* -------------------------------------------------------- practice */

  function startPractice(sectionId, mode) {
    lastSummary = null;
    stopNoteLoop();
    if (sectionId !== "mixed" && window.Track) {
      var target = Engine.sectionById(sectionId);
      if (target) {
        var targetTracks = Engine.tracksOf(target);
        if (targetTracks.indexOf(activeTrack()) === -1) Track.set(targetTracks[0], true);
      }
    }
    var queue = Engine.buildQueue(sectionId, mode, activeTrack());
    if (!queue.length) {
      renderEmptySession(sectionId, mode);
      return;
    }
    session = {
      sectionId: sectionId,
      mode: mode,
      ids: queue.map(function (ex) { return ex.id; }),
      index: 0,
      results: [],
      answered: false,
      selected: null,
      hinted: 0,
      revealed: false,
      userAnswer: "",
      selfMarked: null,
      states: []
    };
    setActiveNav("home");
    renderPractice();
    scheduleNoteLoop();
  }

  function renderEmptySession(sectionId, mode) {
    var s = Engine.sectionById(sectionId);
    var title = s ? s.title : T("practice.thisSet");
    var message = mode === "missed" ? T("practice.empty.missed") : T("practice.empty.unseen");
    main.innerHTML = '' +
      '<div class="page-head"><div class="kicker">' + T("practice.empty.kicker") + '</div><h1>' + esc(title) + '</h1></div>' +
      '<div class="empty"><h2>' + T("practice.empty.title") + '</h2><p>' + message + '</p>' +
      '<a class="btn primary" href="#/section/' + (s ? s.id : "foundations") + '">' + T("practice.empty.back") + '</a></div>';
  }

  function currentExercise() {
    return Engine.byId(session.ids[session.index]);
  }

  function captureQuestionState() {
    if (!session) return;
    session.states[session.index] = {
      answered: session.answered,
      selected: session.selected,
      hinted: session.hinted,
      revealed: session.revealed,
      userAnswer: session.userAnswer,
      selfMarked: session.selfMarked
    };
  }

  function restoreQuestionState(index) {
    var st = session.states[index] || {};
    session.answered = !!st.answered;
    session.selected = st.selected == null ? null : st.selected;
    session.hinted = st.hinted || 0;
    session.revealed = !!st.revealed;
    session.userAnswer = st.userAnswer || "";
    session.selfMarked = st.selfMarked == null ? null : st.selfMarked;
  }

  function goToQuestion(index) {
    if (!session || index < 0 || index >= session.ids.length) return;
    captureQuestionState();
    session.index = index;
    restoreQuestionState(index);
    renderPractice();
    focusMain();
  }

  function renderPractice() {
    var ex = currentExercise();
    if (!ex) { renderSummary(); return; }
    var s = Engine.sectionOf(ex);
    var total = session.ids.length;
    var answeredCount = session.results.filter(function (r) { return r && r.correct; }).length;
    var percent = pct(session.index, total);

    main.innerHTML = '' +
      '<div class="practice">' +
        '<div class="session-bar">' +
          '<button type="button" class="btn ghost small step-btn" data-action="prev"' + (session.index === 0 ? " disabled" : "") + ' aria-label="' + esc(T("practice.prev")) + '" title="' + esc(T("practice.prev")) + '">←</button>' +
          '<span class="session-meta">' + esc(T("practice.question", { i: session.index + 1, n: total })) + '</span>' +
          bar(percent) +
          '<span class="session-meta">' + esc(T(answeredCount === 1 ? "practice.correctCount1" : "practice.correctCountN", { n: answeredCount })) + '</span>' +
          '<button type="button" class="btn ghost small step-btn" data-action="next" aria-label="' + esc(T("practice.next")) + '" title="' + esc(T("practice.next")) + '">→</button>' +
        '</div>' +
        '<article class="exercise">' + renderExercise(ex, s) + '</article>' +
      '</div>';

    bindExercise(ex);
    var prompt = document.getElementById("prompt");
    if (prompt) prompt.focus({ preventScroll: true });
  }

  function renderExercise(ex, s) {
    var source = ex.source ? '<span class="source">' + esc(ex.source) + '</span>' : "";
    var body = '<div class="ex-top">' + typePill(ex.type) + dots(ex.level || 1) + source + '</div>' +
      '<div class="prompt" id="prompt" tabindex="-1">' + ex.prompt + '</div>' +
      codeBlock(ex.code, ex.lang);

    if (ex.type === "mcq") body += renderOptions(ex);
    else if (ex.type === "short") body += renderShort(ex);
    else body += renderWritten(ex);

    body += renderHints(ex);
    body += renderActions(ex, s);
    body += session.revealed && !session.answered ? renderReveal(ex) : renderFeedback(ex);
    return body;
  }

  function renderOptions(ex) {
    var out = '<div class="options" role="group" aria-label="' + esc(T("practice.optionsAria")) + '">';
    (ex.options || []).forEach(function (opt, i) {
      var cls = "option";
      if (session.selected === i && !session.answered) cls += " selected";
      if (session.answered) {
        if (i === ex.answer) cls += " correct";
        else if (session.selected === i) cls += " wrong";
      }
      var why = session.answered && i === ex.answer && ex.why && ex.why[i] ? '<span class="why">' + ex.why[i] + "</span>" : "";
      out += '<button type="button" class="' + cls + '" data-choice="' + i + '"' + (session.answered ? " disabled" : "") + '>' +
        '<span class="letter">' + "ABCD"[i] + '</span><span>' + opt + why + '</span></button>';
    });
    return out + "</div>";
  }

  function renderShort(ex) {
    var value = session.userAnswer ? esc(session.userAnswer) : "";
    return '<div class="answer-row">' +
      '<input class="text-input" id="shortInput" type="text" autocomplete="off" spellcheck="false" placeholder="' + esc(T("practice.typeAnswer")) + '" value="' + value + '"' + (session.answered ? " disabled" : "") + ' aria-label="' + esc(T("practice.answerAria")) + '">' +
      (session.answered ? "" : '<button type="button" class="btn primary" data-action="check" id="checkBtn">' + T("practice.check") + '</button>') +
      '</div>';
  }

  function renderWritten(ex) {
    var value = session.userAnswer ? esc(session.userAnswer) : "";
    return '<textarea class="textarea" id="writtenInput" placeholder="' + esc(T("practice.writtenPlaceholder")) + '" aria-label="' + esc(T("practice.answerAria")) + '"' + (session.revealed ? " disabled" : "") + '>' + value + '</textarea>';
  }

  function renderHints(ex) {
    var hints = ex.hints || [];
    var shown = hints.slice(0, session.hinted);
    if (!shown.length) return "";
    var html = '<div class="hint-box" role="note"><span class="label">' + (shown.length > 1 ? T("practice.hints") : T("practice.hint")) + '</span>';
    shown.forEach(function (h) { html += "<p>" + h + "</p>"; });
    return html + "</div>";
  }

  function renderActions(ex, s) {
    var hints = ex.hints || [];
    var hintLabel = session.hinted === 0
      ? T("practice.hintOf", { i: 1, n: hints.length })
      : T("practice.anotherHint");
    var hintBtn = hints.length && session.hinted < hints.length && !session.answered
      ? '<button type="button" class="btn" data-action="hint">' + esc(hintLabel) + '</button>' : "";

    var primary = "";
    if (ex.type === "mcq" && !session.answered) {
      primary = '<button type="button" class="btn primary" data-action="check"' + (session.selected === null ? " disabled" : "") + '>' + T("practice.check") + '</button>';
    } else if ((ex.type === "written" || ex.type === "code") && !session.revealed) {
      primary = '<button type="button" class="btn primary" data-action="reveal">' + T("practice.reveal") + '</button>';
    } else if (session.answered) {
      primary = '<button type="button" class="btn primary" data-action="next">' + (session.index + 1 >= session.ids.length ? T("practice.seeResults") : T("practice.next")) + '</button>';
    }

    var exit = '<a class="btn ghost small" href="#/section/' + (s ? s.id : "foundations") + '">' + T("practice.exit") + '</a>';
    return '<div class="actions">' + hintBtn + primary + '<span class="spacer"></span>' + exit + '</div>';
  }

  function renderFeedback(ex) {
    if (!session.answered) return "";
    var correct = session.results[session.index] && session.results[session.index].correct;
    var cls = correct ? "ok" : "bad";
    var title = correct ? T("practice.correct") : T("practice.notQuite");
    var body = "";

    if (ex.type === "mcq" || ex.type === "short") {
      if (!correct) {
        var expected = Array.isArray(ex.accept) ? ex.accept[0] : ex.options[ex.answer];
        body += '<p>' + T("practice.expected") + ' <span class="expected">' + esc(stripTags(expected)) + '</span></p>';
      } else if (ex.explanation) {
        body += "<p>" + ex.explanation + "</p>";
      }
    } else {
      body += '<p>' + (correct ? T("practice.markedUnderstood") : T("practice.markedMissed")) + "</p>";
    }

    if (!correct && ex.solution && ex.solution.length) {
      body += '<div class="solution"><h4>' + T("practice.method") + '</h4><ol>' +
        ex.solution.map(function (step) { return "<li>" + step + "</li>"; }).join("") + "</ol></div>";
    }

    if ((ex.type === "written" || ex.type === "code") && ex.modelAnswer) {
      body += '<div class="model-answer"><h4>' + T("practice.modelAnswer") + '</h4>' +
        codeBlock(ex.modelAnswer, ex.modelLang || "python") + "</div>";
      if (ex.rubric && ex.rubric.length) {
        body += '<ul class="rubric">' + ex.rubric.map(function (r) { return "<li>" + r + "</li>"; }).join("") + "</ul>";
      }
    }

    return '<div class="feedback ' + cls + '" role="status"><h3>' + title + '</h3>' + body + "</div>";
  }

  function renderReveal(ex) {
    var html = '<div class="feedback neutral" role="status"><h3>' + T("practice.modelAnswer") + '</h3>';
    if (ex.modelAnswer) {
      html += '<div class="model-answer">' + codeBlock(ex.modelAnswer, ex.modelLang || "python") + "</div>";
    }
    if (ex.rubric && ex.rubric.length) {
      html += '<ul class="rubric">' + ex.rubric.map(function (r) { return "<li>" + r + "</li>"; }).join("") + "</ul>";
    }
    html += '<div class="solution"><h4>' + T("practice.method") + '</h4><ol>' +
      (ex.solution || []).map(function (step) { return "<li>" + step + "</li>"; }).join("") + "</ol></div>";
    html += '<div class="self-mark">' +
      '<button type="button" class="btn primary" data-action="got-it">' + T("practice.gotIt") + '</button>' +
      '<button type="button" class="btn" data-action="missed-it">' + T("practice.missedIt") + '</button>' +
      "</div></div>";
    return html;
  }

  function bindExercise(ex) {
    var options = document.querySelectorAll(".option");
    for (var i = 0; i < options.length; i++) {
      options[i].addEventListener("click", function () {
        if (session.answered) return;
        session.selected = Number(this.getAttribute("data-choice"));
        var all = document.querySelectorAll(".option");
        for (var j = 0; j < all.length; j++) all[j].classList.remove("selected");
        this.classList.add("selected");
        var check = document.querySelector('[data-action="check"]');
        if (check) check.disabled = false;
      });
    }

    var shortInput = document.getElementById("shortInput");
    if (shortInput && !session.answered) {
      shortInput.focus();
      shortInput.addEventListener("input", function () { session.userAnswer = this.value; });
      shortInput.addEventListener("keydown", function (e) {
        if (e.key === "Enter") { e.preventDefault(); checkShort(); }
      });
    }

    var writtenInput = document.getElementById("writtenInput");
    if (writtenInput && !session.revealed) {
      writtenInput.addEventListener("input", function () { session.userAnswer = this.value; });
    }

    var actions = document.querySelectorAll("[data-action]");
    for (var k = 0; k < actions.length; k++) {
      actions[k].addEventListener("click", function () {
        var action = this.getAttribute("data-action");
        if (action === "hint") showHint();
        else if (action === "check") {
          if (ex.type === "mcq") checkMcq();
          else checkShort();
        } else if (action === "reveal") revealWritten();
        else if (action === "got-it") selfMark(true);
        else if (action === "missed-it") selfMark(false);
        else if (action === "next") nextQuestion();
        else if (action === "prev") prevQuestion();
      });
    }
  }

  function showHint() {
    var ex = currentExercise();
    if (!ex || session.answered) return;
    var max = (ex.hints || []).length;
    if (session.hinted >= max) return;
    session.hinted += 1;
    renderPractice();
  }

  function checkMcq() {
    if (session.selected === null) return;
    var ex = currentExercise();
    var result = Engine.checkMcq(ex, session.selected);
    finishAnswer(result.correct);
  }

  function checkShort() {
    var input = document.getElementById("shortInput");
    if (!input) return;
    session.userAnswer = input.value;
    if (!session.userAnswer.trim()) { input.focus(); return; }
    var ex = currentExercise();
    var result = Engine.checkShort(ex, session.userAnswer);
    finishAnswer(result.correct);
  }

  function revealWritten() {
    var input = document.getElementById("writtenInput");
    if (input) session.userAnswer = input.value;
    session.revealed = true;
    renderPractice();
    var panel = document.querySelector(".feedback.neutral");
    if (panel) panel.scrollIntoView({ block: "nearest" });
  }

  function selfMark(correct) {
    session.selfMarked = correct;
    finishAnswer(correct);
  }

  function finishAnswer(correct) {
    var ex = currentExercise();
    session.answered = true;
    session.results[session.index] = { id: ex.id, correct: correct };
    Progress.record(ex.id, correct, session.hinted);
    updateBadge();
    renderPractice();
    var panel = document.querySelector(".feedback");
    if (panel) panel.scrollIntoView({ block: "nearest" });
  }

  function nextQuestion() {
    if (!session) return;
    if (session.index + 1 >= session.ids.length) {
      captureQuestionState();
      renderSummary();
      return;
    }
    goToQuestion(session.index + 1);
  }

  function prevQuestion() {
    if (!session) return;
    goToQuestion(session.index - 1);
  }

  function renderSummary() {
    stopNoteLoop();
    var total = session.ids.length;
    var results = session.results.filter(Boolean);
    var correct = results.filter(function (r) { return r.correct; }).length;
    var data = {
      total: total,
      correct: correct,
      accuracy: pct(correct, total),
      missedIds: results.filter(function (r) { return !r.correct; }).map(function (r) { return r.id; }),
      sectionId: session.sectionId,
      mode: session.mode
    };

    Progress.countSession();
    Progress.setLastSession(session.sectionId, session.mode);
    session = null;
    lastSummary = data;
    drawSummary(data);
    updateBadge();
  }

  function drawSummary(data) {
    var s = Engine.sectionById(data.sectionId);
    var missed = data.missedIds.map(function (id) { return Engine.byId(id); }).filter(Boolean);
    var backHref = s ? "#/section/" + s.id : "#/";
    var headline = data.accuracy >= 80 ? T("summary.strong") : data.accuracy >= 50 ? T("summary.solid") : T("summary.fix");

    var missedHtml = missed.length
      ? '<h2 class="summary-h">' + T("summary.missedTitle") + '</h2><ul class="missed-list">' + missed.map(function (ex) {
          return '<li><span class="idx">' + esc(ex.id) + '</span><span>' + esc(stripTags(ex.prompt)).slice(0, 110) + '</span><span class="tag">' + typeLabel(ex.type) + '</span></li>';
        }).join("") + "</ul>"
      : '<p class="summary-clean">' + T("summary.clean") + '</p>';

    main.innerHTML = '' +
      '<div class="practice">' +
        '<div class="summary">' +
          '<div class="kicker">' + T("summary.kicker") + '</div>' +
          '<h1>' + esc(headline) + '</h1>' +
          '<p class="lede">' + esc(T("summary.lede", {
            correct: data.correct, total: data.total,
            section: s ? s.title : T("summary.mixedSet"),
            mode: modeLabel(data.mode)
          })) + '</p>' +
          '<div class="summary-grid">' +
            '<div class="summary-stat"><b>' + data.accuracy + '%</b><span>' + T("summary.accuracy") + '</span></div>' +
            '<div class="summary-stat"><b>' + data.correct + '</b><span>' + T(data.correct === 1 ? "summary.correct1" : "summary.correctN") + '</span></div>' +
            '<div class="summary-stat"><b>' + missed.length + '</b><span>' + T("summary.toReview") + '</span></div>' +
          '</div>' +
          missedHtml +
          '<div class="actions">' +
            (missed.length ? '<a class="btn primary" href="#/practice/' + (s ? s.id : "mixed") + '/missed">' + T("summary.practiceMissed") + '</a>' : '') +
            '<a class="btn" href="' + backHref + '">' + T("summary.back") + '</a>' +
            '<a class="btn ghost" href="#/">' + T("summary.home") + '</a>' +
          '</div>' +
        '</div>' +
      '</div>';
  }

  function stripTags(html) {
    var div = document.createElement("div");
    div.innerHTML = html;
    return (div.textContent || "").replace(/\s+/g, " ").trim();
  }

  /* ----------------------------------------------------------- review */

  function renderReview() {
    setActiveNav("review");
    lastSummary = null;
    var ids = Progress.missedIds();
    var items = ids.map(function (id) { return Engine.byId(id); }).filter(Boolean);

    if (!items.length) {
      main.innerHTML = '' +
        '<div class="page-head"><div class="kicker">' + T("review.kicker") + '</div><h1>' + T("review.emptyTitle") + '</h1><p class="lede">' + T("review.emptyLede") + '</p></div>' +
        '<div class="empty"><h2>' + T("review.cleanTitle") + '</h2><p>' + T("review.cleanBody") + '</p><a class="btn primary" href="#/">' + T("review.choose") + '</a></div>';
      return;
    }

    var rows = items.map(function (ex) {
      var s = Engine.sectionOf(ex);
      return '<li class="review-item">' +
        '<div><div class="ri-title">' + esc(stripTags(ex.prompt)).slice(0, 120) + '</div>' +
        '<div class="ri-meta">' + esc(s ? s.title : T("review.mixed")) + ' · ' + typeLabel(ex.type) + (ex.source ? ' · ' + esc(ex.source) : '') + '</div></div>' +
        '<div class="ri-actions"><span class="tag">' + esc(Engine.topicLabel(ex.topic || "")) + '</span></div>' +
        '</li>';
    }).join("");

    main.innerHTML = '' +
      '<div class="page-head"><div class="kicker">' + T("review.kicker") + '</div><h1>' +
      esc(T(items.length === 1 ? "review.count1" : "review.countN", { n: items.length })) + '</h1>' +
      '<p class="lede">' + T("review.lede") + '</p>' +
      '<div class="actions"><a class="btn primary" href="#/practice/mixed/missed">' + T("review.practiceAll") + '</a><a class="btn" href="#/">' + T("review.home") + '</a></div></div>' +
      '<ul class="review-list">' + rows + '</ul>';
  }

  /* -------------------------------------------------------- reference */

  function renderReference() {
    setActiveNav("reference");
    lastSummary = null;
    main.innerHTML = window.Reference
      ? window.Reference.html(activeTrack(), window.I18N ? I18N.get() : "fr")
      : "";
  }

  /* ------------------------------------------------------------ stats */

  function renderStats() {
    setActiveNav("stats");
    lastSummary = null;
    var trackId = activeTrack();
    var overall = Engine.overallStats(trackId);
    var s = Progress.summary();
    var sections = Engine.sectionsFor(trackId);

    var cards = sections.map(function (sec) {
      var st = Engine.sectionStats(sec.id);
      var accuracy = st.seen ? pct(st.correct, st.seen) : 0;
      return '<div class="stat-card"><h2>' + esc(sec.title) + '</h2>' +
        '<div class="stat-row"><span>' + T("stats.seen") + '</span><b>' + st.seen + ' / ' + st.total + '</b></div>' +
        '<div class="stat-row"><span>' + T("stats.accuracyRow") + '</span><b>' + (st.seen ? accuracy + '%' : '—') + '</b></div>' +
        bar(pct(st.seen, st.total)) +
        '</div>';
    }).join("");

    main.innerHTML = '' +
      '<div class="page-head"><div class="kicker">' + esc(T("stats.kicker", { track: T("stats.track." + trackId) })) + '</div><h1>' +
      esc(T(overall.seen === 1 ? "stats.heading1" : "stats.headingN", { seen: overall.seen, total: overall.total })) + '</h1>' +
      '<p class="lede">' + T("stats.lede") + '</p></div>' +
      '<div class="summary-grid">' +
        '<div class="summary-stat"><b>' + pct(overall.seen, overall.total) + '%</b><span>' + T("stats.covered") + '</span></div>' +
        '<div class="summary-stat"><b>' + (s.attempts ? pct(s.correct, s.attempts) : 0) + '%</b><span>' + T("stats.accuracy") + '</span></div>' +
        '<div class="summary-stat"><b>' + overall.missed + '</b><span>' + T("stats.toReview") + '</span></div>' +
      '</div>' +
      '<div class="stats-grid">' + cards + '</div>' +
      '<div class="actions" style="padding-bottom:50px"><button type="button" class="btn" id="resetProgress">' + T("stats.reset") + '</button></div>';

    var reset = document.getElementById("resetProgress");
    if (reset) {
      reset.addEventListener("click", function () {
        if (window.confirm(T("stats.resetConfirm"))) {
          Progress.reset();
          updateBadge();
          renderStats();
        }
      });
    }
  }

  /* ----------------------------------------------------------- router */

  function renderNotFound() {
    main.innerHTML = '<div class="page-head"><h1>' + T("notfound.title") + '</h1><p class="lede">' + T("notfound.lede") + '</p><a class="btn primary" href="#/">' + T("notfound.back") + '</a></div>';
  }

  function route() {
    var hash = (location.hash || "#/").replace(/^#/, "");
    var parts = hash.split("/").filter(Boolean);
    updateBadge();
    if (window.Track) document.title = Track.meta(activeTrack()).docTitle;

    if (!(parts[0] === "practice" && parts[1])) {
      stopNoteLoop();
      session = null;
      lastSummary = null;
    }

    if (parts.length === 0) { renderHome(); focusMain(); return; }
    if (parts[0] === "algebra") {
      setActiveNav("algebra");
      if (window.Algebra) window.Algebra.route(parts);
      else renderNotFound();
      focusMain();
      return;
    }
    if (parts[0] === "digital") {
      setActiveNav("digital");
      if (window.Digital) window.Digital.route(parts);
      else renderNotFound();
      focusMain();
      return;
    }
    if (parts[0] === "analysis") {
      setActiveNav("analysis");
      if (window.Analysis) window.Analysis.route(parts);
      else renderNotFound();
      focusMain();
      return;
    }
    if (parts[0] === "archi") {
      setActiveNav("archi");
      if (window.Archi) window.Archi.route(parts);
      else renderNotFound();
      focusMain();
      return;
    }
    if (parts[0] === "mtu") {
      setActiveNav("mtu");
      if (window.MTU) window.MTU.route(parts);
      else renderNotFound();
      focusMain();
      return;
    }
    if (parts[0] === "section" && parts[1]) { renderSection(parts[1]); focusMain(); return; }
    if (parts[0] === "practice" && parts[1]) {
      var mode = parts[2] || "all";
      startPractice(parts[1], mode);
      focusMain();
      return;
    }
    if (parts[0] === "review") { renderReview(); focusMain(); return; }
    if (parts[0] === "reference") { renderReference(); focusMain(); return; }
    if (parts[0] === "stats") { renderStats(); focusMain(); return; }
    renderNotFound();
  }

  /* --------------------------------------------------------- keyboard */

  document.addEventListener("keydown", function (e) {
    if (!session) return;
    var tag = (e.target && e.target.tagName) || "";
    var typing = tag === "INPUT" || tag === "TEXTAREA";

    if (e.key === "Enter") {
      if (typing) return;
      if (tag === "BUTTON") return;
      if (!session.answered) {
        var ex = currentExercise();
        if (!ex) return;
        if (ex.type === "mcq" && session.selected !== null) { e.preventDefault(); checkMcq(); }
        else if (ex.type === "short") { e.preventDefault(); checkShort(); }
      } else if (tag !== "BUTTON") {
        e.preventDefault();
        nextQuestion();
      }
      return;
    }

    if (typing) return;

    if (e.key === "ArrowLeft") { e.preventDefault(); prevQuestion(); return; }
    if (e.key === "ArrowRight") { e.preventDefault(); nextQuestion(); return; }

    if (e.key >= "1" && e.key <= "4") {
      var ex2 = currentExercise();
      if (ex2 && ex2.type === "mcq" && !session.answered) {
        var idx = Number(e.key) - 1;
        var opts = document.querySelectorAll(".option");
        if (opts[idx]) opts[idx].click();
      }
    } else if (e.key.toLowerCase() === "h") {
      showHint();
    } else if (e.key.toLowerCase() === "s") {
      var ex3 = currentExercise();
      if (ex3 && (ex3.type === "written" || ex3.type === "code") && !session.revealed && !session.answered) {
        revealWritten();
      }
    }
  });

  document.addEventListener("trackchange", function () {
    if (location.hash && location.hash !== "#/") {
      location.hash = "#/";
    } else {
      route();
    }
  });

  document.addEventListener("langchange", function () {
    note.lang = null;
    stopNoteLoop();
    if (session) { renderPractice(); scheduleNoteLoop(); return; }
    if (lastSummary) { drawSummary(lastSummary); return; }
    route();
  });

  document.addEventListener("visibilitychange", function () {
    if (!session) return;
    if (document.visibilityState === "visible") scheduleNoteLoop();
    else if (noteTimer) { clearTimeout(noteTimer); noteTimer = null; }
  });

  window.addEventListener("hashchange", route);
  bindMotivation();
  updateBadge();
  route();
})();
