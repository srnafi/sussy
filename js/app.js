/* Router, views and the practice runner. */
(function () {
  var main = document.getElementById("main");
  var badge = document.getElementById("reviewBadge");
  var session = null;

  var TYPE_LABEL = { mcq: "Multiple choice", short: "Short answer", written: "Written answer", code: "Code" };
  var MODE_LABEL = { all: "all exercises", unseen: "unseen only", missed: "missed only", random: "10 random", exam: "mixed exam" };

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
    var out = '<span class="dots" aria-label="Level ' + level + ' of 3">';
    for (var i = 1; i <= 3; i++) out += '<i class="' + (i <= level ? "on" : "") + '"></i>';
    return out + "</span>";
  }

  function typePill(type) {
    return '<span class="pill ' + type + '">' + TYPE_LABEL[type] + "</span>";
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

  function go(hash) {
    if (location.hash === hash) route();
    else location.hash = hash;
  }

  function focusMain() {
    if (main) {
      main.focus({ preventScroll: true });
      window.scrollTo(0, 0);
    }
  }

  /* ------------------------------------------------------------ home */

  function renderHome() {
    setActiveNav("home");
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
              '<span>' + stats.total + ' exercises</span><span class="dot"></span>' +
              '<span>' + stats.seen + ' seen</span>' +
              bar(percent) +
            '</span>' +
          '</span>' +
        '</a>';
    }).join("");

    var resume = "";
    if (last && lastSection) {
      resume = '<p class="resume-line">Last session: <a href="#/section/' + lastSection.id + '">' + esc(lastSection.title) + '</a> · ' + esc(MODE_LABEL[last.mode] || last.mode) + '</p>';
    }

    var heroLede = trackId === "c"
      ? overall.total + ' C exercises: program structure, types, printf/scanf, conditions, loops and arrays. Two hints and a step-by-step solution on every question.'
      : overall.total + ' exercises across the whole course. Multiple choice, short answers, traces and written code — with two hints and a step-by-step solution on every question.';

    var heroActions = '<a class="btn primary" href="#/practice/mixed/exam">Start a 20-question ' + (trackId === "c" ? 'C' : 'mixed') + ' set</a>';
    if (trackId === "algo" && overall.missed) {
      heroActions += '<a class="btn" href="#/review">Review ' + overall.missed + ' missed</a>';
    }

    main.innerHTML = '' +
      '<section class="hero">' +
        '<div class="kicker">' + esc(meta.kicker) + '</div>' +
        '<h1>' + esc(meta.headline) + '</h1>' +
        '<p class="hero-lede">' + heroLede + '</p>' +
        '<div class="rule"></div>' +
        '<div class="hero-stats">' +
          '<div class="stat"><b>' + overall.total + '</b><span>exercises</span></div>' +
          '<div class="stat"><b>' + sections.length + '</b><span>sections</span></div>' +
          '<div class="stat"><b>' + overall.seen + '</b><span>seen</span></div>' +
          '<div class="stat"><b>' + pct(overall.seen, overall.total) + '%</b><span>covered</span></div>' +
        '</div>' +
        '<div class="actions" style="margin-top:26px">' + heroActions + '</div>' +
        resume +
      '</section>' +
      (trackId === "c" ? renderCStart() : '') +
      '<section class="key-ideas" aria-label="How it works">' +
        '<h2>How it works</h2>' +
        '<ul>' +
          '<li>Pick a section below, or start the mixed set. Every session is 10–20 questions and keeps its own score.</li>' +
          '<li>Use <strong>Hint</strong> before answering; nothing is penalised. On a miss, the full method is shown and the question goes to Review.</li>' +
          '<li>Written answers are self-marked against a short rubric — the model answer is always available.</li>' +
        '</ul>' +
      '</section>' +
      '<h2 class="grid-title">' + esc(meta.sectionsTitle) + '</h2>' +
      '<section class="section-grid" aria-label="' + esc(meta.sectionsTitle) + '">' + cards + '</section>';
  }

  function renderCStart() {
    var code = "#include <stdio.h>\n\nint main(void) {\n    int a, b, c;\n    int sum;\n    float average;\n\n    printf(\"Three integers: \");\n    scanf(\"%d %d %d\", &a, &b, &c);\n\n    sum = a + b + c;\n    average = (float)sum / 3;\n\n    printf(\"sum = %d\\n\", sum);\n    printf(\"average = %.2f\\n\", average);\n\n    return 0;\n}";
    return '' +
      '<section class="start-here" aria-label="Worked example">' +
        '<div class="start-copy">' +
          '<div class="kicker">Start here</div>' +
          '<h2>One worked example before the exercises.</h2>' +
          '<p>Read three integers, add them, print the sum and the average. Notice the <code>&amp;</code> in <code>scanf</code>, the cast to <code>float</code>, and <code>%.2f</code>.</p>' +
          '<div class="actions">' +
            '<a class="btn primary" href="c/c-basics.c" download>Download c-basics.c</a>' +
            '<a class="btn" href="#/section/c">Open C fundamentals</a>' +
          '</div>' +
        '</div>' +
        codeBlock(code, "c") +
      '</section>';
  }

  /* --------------------------------------------------------- section */

  function renderSection(sectionId) {
    var s = Engine.sectionById(sectionId);
    if (!s) { renderNotFound(); return; }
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
        '<div class="kicker">Section ' + sectionNum(s) + ' · ' + esc(s.short) + '</div>' +
        '<h1>' + esc(s.title) + '</h1>' +
        '<p class="lede">' + esc(s.desc) + '</p>' +
        '<div class="rule"></div>' +
      '</header>' +
      '<section class="key-ideas"><h2>Key ideas</h2><ul>' + ideas + '</ul></section>' +
      '<div class="mode-row">' +
        '<span class="mode-label">Practice</span>' +
        '<a class="btn primary" href="#/practice/' + s.id + '/all">All ' + list.length + '</a>' +
        '<a class="btn" href="#/practice/' + s.id + '/unseen"' + (unseen ? '' : ' aria-disabled="true"') + '>Unseen ' + unseen + '</a>' +
        '<a class="btn" href="#/practice/' + s.id + '/missed"' + (missed ? '' : ' aria-disabled="true"') + '>Missed ' + missed + '</a>' +
        '<a class="btn" href="#/practice/' + s.id + '/random">10 random</a>' +
      '</div>' +
      '<p class="topic-line"><strong>Topics:</strong> ' + topics.map(function (t) { return '<span class="tag">' + esc(t) + '</span>'; }).join(" ") + '</p>' +
      '<p class="topic-line"><strong>Mix:</strong> ' + counts.mcq + ' multiple choice · ' + counts.short + ' short answer · ' + (counts.written + counts.code) + ' written/code · ' + stats.seen + ' of ' + list.length + ' seen</p>';
  }

  /* -------------------------------------------------------- practice */

  function startPractice(sectionId, mode) {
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
      selfMarked: null
    };
    setActiveNav("home");
    renderPractice();
  }

  function renderEmptySession(sectionId, mode) {
    var s = Engine.sectionById(sectionId);
    var title = s ? s.title : "This set";
    var message = mode === "missed"
      ? "Nothing is in the missed queue for this section yet. Answer a few questions first — any miss lands here."
      : "There are no unseen questions left in this section. Try all questions, or review the ones you missed.";
    main.innerHTML = '' +
      '<div class="page-head"><div class="kicker">Practice</div><h1>' + esc(title) + '</h1></div>' +
      '<div class="empty"><h2>Nothing to practise here</h2><p>' + message + '</p>' +
      '<a class="btn primary" href="#/section/' + (s ? s.id : "foundations") + '">Back to section</a></div>';
  }

  function currentExercise() {
    return Engine.byId(session.ids[session.index]);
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
          '<span class="session-meta">Question ' + (session.index + 1) + ' of ' + total + '</span>' +
          bar(percent) +
          '<span class="session-meta">' + answeredCount + ' correct</span>' +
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
    var out = '<div class="options" role="group" aria-label="Answer options">';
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
      '<input class="text-input" id="shortInput" type="text" autocomplete="off" spellcheck="false" placeholder="Type your answer" value="' + value + '"' + (session.answered ? " disabled" : "") + ' aria-label="Your answer">' +
      (session.answered ? "" : '<button type="button" class="btn primary" data-action="check" id="checkBtn">Check answer</button>') +
      '</div>';
  }

  function renderWritten(ex) {
    var value = session.userAnswer ? esc(session.userAnswer) : "";
    return '<textarea class="textarea" id="writtenInput" placeholder="Write your algorithm or explanation here — then reveal the model answer and mark yourself." aria-label="Your answer"' + (session.revealed ? " disabled" : "") + '>' + value + '</textarea>';
  }

  function renderHints(ex) {
    var hints = ex.hints || [];
    var shown = hints.slice(0, session.hinted);
    if (!shown.length) return "";
    var html = '<div class="hint-box" role="note"><span class="label">Hint' + (shown.length > 1 ? "s" : "") + '</span>';
    shown.forEach(function (h) { html += "<p>" + h + "</p>"; });
    return html + "</div>";
  }

  function renderActions(ex, s) {
    var hints = ex.hints || [];
    var hintLabel = session.hinted === 0 ? "Hint 1 of " + hints.length : "Another hint";
    var hintBtn = hints.length && session.hinted < hints.length && !session.answered
      ? '<button type="button" class="btn" data-action="hint">' + hintLabel + '</button>' : "";

    var primary = "";
    if (ex.type === "mcq" && !session.answered) {
      primary = '<button type="button" class="btn primary" data-action="check"' + (session.selected === null ? " disabled" : "") + '>Check answer</button>';
    } else if ((ex.type === "written" || ex.type === "code") && !session.revealed) {
      primary = '<button type="button" class="btn primary" data-action="reveal">Reveal model answer</button>';
    } else if (session.answered) {
      primary = '<button type="button" class="btn primary" data-action="next">' + (session.index + 1 >= session.ids.length ? "See results" : "Next question") + '</button>';
    }

    var exit = '<a class="btn ghost small" href="#/section/' + (s ? s.id : "foundations") + '">Exit</a>';
    return '<div class="actions">' + hintBtn + primary + '<span class="spacer"></span>' + exit + '</div>';
  }

  function renderFeedback(ex) {
    if (!session.answered) return "";
    var correct = session.results[session.index] && session.results[session.index].correct;
    var cls = correct ? "ok" : "bad";
    var title = correct ? "Correct." : "Not quite.";
    var body = "";

    if (ex.type === "mcq" || ex.type === "short") {
      if (!correct) {
        var expected = Array.isArray(ex.accept) ? ex.accept[0] : ex.options[ex.answer];
        body += '<p>Expected answer: <span class="expected">' + esc(stripTags(expected)) + '</span></p>';
      } else if (ex.explanation) {
        body += "<p>" + ex.explanation + "</p>";
      }
    } else {
      body += '<p>' + (correct ? "Marked as understood." : "Marked as missed — read the model answer and the steps, then try it again later.") + "</p>";
    }

    if (!correct && ex.solution && ex.solution.length) {
      body += '<div class="solution"><h4>How to solve it</h4><ol>' +
        ex.solution.map(function (step) { return "<li>" + step + "</li>"; }).join("") + "</ol></div>";
    }

    if ((ex.type === "written" || ex.type === "code") && ex.modelAnswer) {
      body += '<div class="model-answer"><h4>Model answer</h4>' +
        codeBlock(ex.modelAnswer, ex.modelLang || "python") + "</div>";
      if (ex.rubric && ex.rubric.length) {
        body += '<ul class="rubric">' + ex.rubric.map(function (r) { return "<li>" + r + "</li>"; }).join("") + "</ul>";
      }
    }

    return '<div class="feedback ' + cls + '" role="status"><h3>' + title + '</h3>' + body + "</div>";
  }

  function renderReveal(ex) {
    var html = '<div class="feedback neutral" role="status"><h3>Model answer</h3>';
    if (ex.modelAnswer) {
      html += '<div class="model-answer">' + codeBlock(ex.modelAnswer, ex.modelLang || "python") + "</div>";
    }
    if (ex.rubric && ex.rubric.length) {
      html += '<ul class="rubric">' + ex.rubric.map(function (r) { return "<li>" + r + "</li>"; }).join("") + "</ul>";
    }
    html += '<div class="solution"><h4>How to solve it</h4><ol>' +
      (ex.solution || []).map(function (step) { return "<li>" + step + "</li>"; }).join("") + "</ol></div>";
    html += '<div class="self-mark">' +
      '<button type="button" class="btn primary" data-action="got-it">I got it</button>' +
      '<button type="button" class="btn" data-action="missed-it">I missed it</button>' +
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
    if (session.index + 1 >= session.ids.length) {
      renderSummary();
      return;
    }
    session.index += 1;
    session.answered = false;
    session.selected = null;
    session.hinted = 0;
    session.revealed = false;
    session.userAnswer = "";
    session.selfMarked = null;
    renderPractice();
  }

  function renderSummary() {
    var total = session.ids.length;
    var results = session.results.filter(Boolean);
    var correct = results.filter(function (r) { return r.correct; }).length;
    var missed = results.filter(function (r) { return !r.correct; }).map(function (r) { return Engine.byId(r.id); }).filter(Boolean);
    var accuracy = pct(correct, total);
    var s = Engine.sectionById(session.sectionId);
    var backHref = s ? "#/section/" + s.id : "#/";

    Progress.countSession();
    Progress.setLastSession(session.sectionId, session.mode);

    var missedHtml = missed.length
      ? '<h2 class="summary-h">Missed in this session</h2><ul class="missed-list">' + missed.map(function (ex) {
          return '<li><span class="idx">' + esc(ex.id) + '</span><span>' + esc(stripTags(ex.prompt)).slice(0, 110) + '</span><span class="tag">' + TYPE_LABEL[ex.type] + '</span></li>';
        }).join("") + "</ul>"
      : '<p class="summary-clean">Clean sheet. Every answer in this session was correct.</p>';

    main.innerHTML = '' +
      '<div class="practice">' +
        '<div class="summary">' +
          '<div class="kicker">Session complete</div>' +
          '<h1>' + (accuracy >= 80 ? "Strong session." : accuracy >= 50 ? "Solid work." : "Good — now fix the gaps.") + '</h1>' +
          '<p class="lede">' + correct + ' of ' + total + ' correct · ' + (s ? esc(s.title) : "Mixed set") + ' · ' + esc(MODE_LABEL[session.mode] || session.mode) + '</p>' +
          '<div class="summary-grid">' +
            '<div class="summary-stat"><b>' + accuracy + '%</b><span>accuracy</span></div>' +
            '<div class="summary-stat"><b>' + correct + '</b><span>correct</span></div>' +
            '<div class="summary-stat"><b>' + missed.length + '</b><span>to review</span></div>' +
          '</div>' +
          missedHtml +
          '<div class="actions">' +
            (missed.length ? '<a class="btn primary" href="#/practice/' + (s ? s.id : "mixed") + '/missed">Practice missed</a>' : '') +
            '<a class="btn" href="' + backHref + '">Back to section</a>' +
            '<a class="btn ghost" href="#/">Home</a>' +
          '</div>' +
        '</div>' +
      '</div>';
    session = null;
    updateBadge();
  }

  function stripTags(html) {
    var div = document.createElement("div");
    div.innerHTML = html;
    return (div.textContent || "").replace(/\s+/g, " ").trim();
  }

  /* ----------------------------------------------------------- review */

  function renderReview() {
    setActiveNav("review");
    var ids = Progress.missedIds();
    var items = ids.map(function (id) { return Engine.byId(id); }).filter(Boolean);

    if (!items.length) {
      main.innerHTML = '' +
        '<div class="page-head"><div class="kicker">Review</div><h1>Nothing to review.</h1><p class="lede">Every question you have answered is currently correct. Miss one and it will wait here.</p></div>' +
        '<div class="empty"><h2>Clean queue</h2><p>Start a new session, or revisit a section you have not touched yet.</p><a class="btn primary" href="#/">Choose a section</a></div>';
      return;
    }

    var rows = items.map(function (ex) {
      var s = Engine.sectionOf(ex);
      return '<li class="review-item">' +
        '<div><div class="ri-title">' + esc(stripTags(ex.prompt)).slice(0, 120) + '</div>' +
        '<div class="ri-meta">' + esc(s ? s.title : "Mixed") + ' · ' + TYPE_LABEL[ex.type] + (ex.source ? ' · ' + esc(ex.source) : '') + '</div></div>' +
        '<div class="ri-actions"><span class="tag">' + esc(ex.topic || "") + '</span></div>' +
        '</li>';
    }).join("");

    main.innerHTML = '' +
      '<div class="page-head"><div class="kicker">Review</div><h1>' + items.length + ' question' + (items.length === 1 ? "" : "s") + ' to revisit.</h1>' +
      '<p class="lede">A correct answer removes a question from this queue. The full solution is shown again in the session.</p>' +
      '<div class="actions"><a class="btn primary" href="#/practice/mixed/missed">Practice all missed</a><a class="btn" href="#/">Home</a></div></div>' +
      '<ul class="review-list">' + rows + '</ul>';
  }

  /* -------------------------------------------------------- reference */

  function renderReference() {
    setActiveNav("reference");
    if (activeTrack() === "c") { renderCReference(); return; }
    main.innerHTML = '' +
      '<div class="page-head"><div class="kicker">Reference</div><h1>The one-page shelf.</h1><p class="lede">Tables and rules used across the exercises. Nothing here is a substitute for a trace — it is the lookup you use while tracing.</p></div>' +
      '<div class="reference">' +
        refBlock("Pseudo-code → C → Python", "The same instruction in the three notations used by the course.", '' +
          '<table><thead><tr><th>Pseudo-code</th><th>C</th><th>Python</th></tr></thead><tbody>' +
          row("Variable a, b : integers", "int a, b;", "a = b = 0", [0, 1, 2]) +
          row("a ← 5", "a = 5;", "a = 5", [0, 1, 2]) +
          row("Read(a)", 'scanf("%d", &amp;a);', "a = int(input())", [0, 1, 2]) +
          row("Write(a)", 'printf("%d", a);', "print(a)", [0, 1, 2]) +
          row("If c Then … Else … EndIf", "if (c) { … } else { … }", "if c: … else: …", [0, 1, 2]) +
          row("Case x Is … EndCase", "switch (x) { case 1: … break; }", "match x: case 1: …", [0, 1, 2]) +
          row("For i ← 1 to n Do … EndFor", "for (i=1; i&lt;=n; i++) { … }", "for i in range(1, n+1): …", [0, 1, 2]) +
          row("While c Do … EndWhile", "while (c) { … }", "while c: …", [0, 1, 2]) +
          row("Do … While c", "do { … } while (c);", "while True: … if not c: break", [0, 1, 2]) +
          row("T[8] : integers", "int T[8];", "T = [0] * 8", [0, 1, 2]) +
          row("T[i] ← 0", "T[i] = 0;", "T[i] = 0", [0, 1, 2]) +
          '</tbody></table>') +
        refBlock("Operators and precedence", "Highest first. When in doubt, add parentheses.", '' +
          '<table><thead><tr><th>Level</th><th>Operators</th><th>Notes</th></tr></thead><tbody>' +
          row("1", "Parentheses ( )", "Always win", [1]) +
          row("2", "Functions: sqrt, abs, …", "Evaluate arguments first", [1]) +
          row("3", "* / DIV mod", "Left to right; DIV truncates", [1]) +
          row("4", "+ −", "Left to right", [1]) +
          row("5", "= ≠ &lt; &gt; ≤ ≥", "Return a boolean", [1]) +
          row("6", "NOT", "Unary", [1]) +
          row("7", "AND", "Both sides must be true", [1]) +
          row("8", "OR", "At least one side true", [1]) +
          '</tbody></table>') +
        refBlock("Choosing the right loop", "The only real question is how the loop knows when to stop.", '' +
          '<table><thead><tr><th>Loop</th><th>Use when</th><th>May run zero times?</th></tr></thead><tbody>' +
          row("For", "The number of iterations is known before the loop", "Yes, if start &gt; end with a positive step", [0]) +
          row("While", "The count is unknown; test before the body", "Yes", [0]) +
          row("Do-while", "The body must run at least once (read, then validate)", "No", [0]) +
          '</tbody></table>') +
        refBlock("Flowchart symbols", "Five symbols carry the whole diagram.", '' +
          '<table><thead><tr><th>Symbol</th><th>Meaning</th><th>Example</th></tr></thead><tbody>' +
          row("Oval", "Start / end", "Begin, End", [2]) +
          row("Parallelogram", "Input / output", "Read gross, Write discount", [2]) +
          row("Rectangle", "Process", "discount ← gross × 0.05", [2]) +
          row("Diamond", "Decision", "gross &gt; 1000?", [2]) +
          row("Arrow", "Flow of control", "Next step", [2]) +
          '</tbody></table>') +
        refBlock("2D arrays", "Row index first, column index second. Both start at 0.", '' +
          '<table><thead><tr><th>Operation</th><th>Pseudo-code</th><th>C</th></tr></thead><tbody>' +
          row("Declare 3 × 4", "T[3][4] : integers", "int T[3][4];", [1, 2]) +
          row("Read one cell", "Read(T[i][j])", 'scanf("%d", &amp;T[i][j]);', [1, 2]) +
          row("Write one cell", "T[i][j] ← value", "T[i][j] = value;", [1, 2]) +
          row("Visit every cell", "For i ← 0 to rows−1; For j ← 0 to cols−1", "for (i=0;i&lt;rows;i++) for (j=0;j&lt;cols;j++)", [1, 2]) +
          row("Main diagonal", "i = j", "if (i == j)", [1, 2]) +
          '</tbody></table>') +
        refBlock("Complexity at a glance", "Worst case unless stated otherwise. Constants and lower terms are dropped.", '' +
          '<table><thead><tr><th>Shape</th><th>Typical code</th><th>Example</th></tr></thead><tbody>' +
          row("O(1)", "No loop over the input", "sum of two numbers, max of three", [0]) +
          row("O(n)", "One pass", "sum, average, max/min, linear search", [0]) +
          row("O(n²)", "Loop inside a loop", "multiplication table, selection sort", [0]) +
          row("O(log n)", "Halving each step", "binary search (not in this course)", [0]) +
          '</tbody></table>') +
      '</div>';
  }

  function renderCReference() {
    main.innerHTML = '' +
      '<div class="page-head"><div class="kicker">Reference · C track</div><h1>The C shelf.</h1>' +
      '<p class="lede">Syntax, formats and templates used across the C exercises. Keep it open while you write a program.</p></div>' +
      '<div class="reference">' +
        refBlock("A C program, top to bottom", "The skeleton every exercise starts from.", '' +
          codeBlock("#include <stdio.h>\n\nint main(void) {\n    int n;\n\n    printf(\"n: \");\n    scanf(\"%d\", &n);\n    printf(\"n = %d\\n\", n);\n    return 0;\n}", "c")) +
        refBlock("printf and scanf", "The format code decides how a value is read or printed. <code>scanf</code> needs the address of the variable.", '' +
          '<table><thead><tr><th>Format</th><th>Reads / prints</th><th>Example</th></tr></thead><tbody>' +
          row("%d", "int", 'printf("%d", n);', [0, 2]) +
          row("%f", "float / double", 'scanf("%f", &amp;x);', [0, 2]) +
          row("%.2f", "float with two decimals", 'printf("%.2f", x);', [0, 2]) +
          row("%c", "one character", 'printf("%c", c);', [0, 2]) +
          row("%s", "string", 'printf("%s", name);', [0, 2]) +
          row("%ld", "long", 'printf("%ld", big);', [0, 2]) +
          row("%%", "a literal percent sign", 'printf("100%%");', [0, 2]) +
          '</tbody></table>') +
        refBlock("Types and typical ranges", "Sizes are platform-dependent. The first column is the course slide; the second is the usual 32-bit value.", '' +
          '<table><thead><tr><th>Type</th><th>Course range</th><th>Typical modern use</th></tr></thead><tbody>' +
          row("char", "0 … 255 (ASCII)", "one character, <code>%c</code>", [0]) +
          row("int", "−32768 … 32767", "whole numbers; a 32-bit int is about ±2.1 × 10⁹", [0]) +
          row("long", "−2147483648 … 2147483647", "larger whole numbers, <code>%ld</code>", [0]) +
          row("float", "≈ 2.9 × 10⁻³⁹ … 1.2 × 10³⁹", "real numbers, <code>%f</code>", [0]) +
          row("double", "≈ 1.7 × 10⁻³⁰⁸ … 1.7 × 10³⁰⁸", "more precision, <code>%lf</code> in scanf", [0]) +
          '</tbody></table>') +
        refBlock("Operators", "Highest precedence first. When in doubt, add parentheses.", '' +
          '<table><thead><tr><th>Level</th><th>Operators</th><th>Notes</th></tr></thead><tbody>' +
          row("1", "( )", "Parentheses win", [0]) +
          row("2", "! ++ --", "Unary: logical not, increment, decrement", [0]) +
          row("3", "* / %", "Left to right; % only on integers", [0]) +
          row("4", "+ −", "Left to right", [0]) +
          row("5", "&lt; &lt;= &gt; &gt;=", "Comparisons return 0 or 1", [0]) +
          row("6", "== !=", "Equality and inequality", [0]) +
          row("7", "&amp;&amp;", "Logical AND (short-circuits)", [0]) +
          row("8", "||", "Logical OR (short-circuits)", [0]) +
          row("9", "=", "Assignment, right to left", [0]) +
          '</tbody></table>') +
        refBlock("Conditions", "Simple test, alternative, and multiple choice.", '' +
          codeBlock("if (n % 2 == 0) {\n    printf(\"even\\n\");\n} else {\n    printf(\"odd\\n\");\n}\n\nswitch (day) {\ncase 1: printf(\"Monday\\n\"); break;\ncase 2: printf(\"Tuesday\\n\"); break;\ndefault: printf(\"invalid\\n\"); break;\n}", "c")) +
        refBlock("Loops", "Known count → for; test first → while; body at least once → do … while.", '' +
          codeBlock("for (i = 1; i <= n; i++) {\n    sum += i;\n}\n\nwhile (n > 0) {\n    n /= 10;\n}\n\ndo {\n    scanf(\"%d\", &n);\n} while (n < 0 || n > 20);", "c")) +
        refBlock("Arrays", "Size fixed at declaration, indices start at 0, no bounds checking.", '' +
          '<table><thead><tr><th>Operation</th><th>Code</th><th>Note</th></tr></thead><tbody>' +
          row("Declare 10 ints", "int T[10];", "indices 0 … 9", [1]) +
          row("Initialise", "int T[3] = {2, 4, 6};", "or fill with a loop", [1]) +
          row("Read one cell", 'scanf("%d", &amp;T[i]);', "address of the cell", [1]) +
          row("Write one cell", "T[i] = value;", "assignment to the cell", [1]) +
          row("Visit every cell", "for (i = 0; i &lt; 10; i++)", "one left-to-right pass", [1]) +
          row("2D declaration", "int M[3][4];", "3 rows × 4 columns", [1]) +
          row("2D traversal", "for (i…) for (j…)", "row first, column second", [1]) +
          row("Main diagonal", "M[i][i]", "row index equals column index", [1]) +
          '</tbody></table>') +
      '</div>';
  }

  function refBlock(title, sub, body) {
    if (body.indexOf("<table>") !== -1) {
      body = body.replace(/<table>/g, '<div class="table-wrap"><table>').replace(/<\/table>/g, "</table></div>");
    }
    return '<section class="ref-block"><h2>' + title + '</h2><p class="sub">' + sub + '</p>' + body + "</section>";
  }

  function row(a, b, c, codeCols) {
    var vals = [a, b, c];
    var cells = "";
    for (var i = 0; i < vals.length; i++) {
      cells += "<td>" + (codeCols && codeCols.indexOf(i) !== -1 ? "<code>" + vals[i] + "</code>" : vals[i]) + "</td>";
    }
    return "<tr>" + cells + "</tr>";
  }

  /* ------------------------------------------------------------ stats */

  function renderStats() {
    setActiveNav("stats");
    var trackId = activeTrack();
    var overall = Engine.overallStats(trackId);
    var s = Progress.summary();
    var sections = Engine.sectionsFor(trackId);

    var cards = sections.map(function (sec) {
      var st = Engine.sectionStats(sec.id);
      var accuracy = st.seen ? pct(st.correct, st.seen) : 0;
      return '<div class="stat-card"><h2>' + esc(sec.title) + '</h2>' +
        '<div class="stat-row"><span>Seen</span><b>' + st.seen + ' / ' + st.total + '</b></div>' +
        '<div class="stat-row"><span>Accuracy</span><b>' + (st.seen ? accuracy + '%' : '—') + '</b></div>' +
        bar(pct(st.seen, st.total)) +
        '</div>';
    }).join("");

    main.innerHTML = '' +
      '<div class="page-head"><div class="kicker">Progress · ' + (trackId === "c" ? "C track" : "Algo track") + '</div><h1>' + overall.seen + ' of ' + overall.total + ' exercises seen.</h1>' +
      '<p class="lede">Everything is stored in this browser only. A reset clears attempts, accuracy and the review queue.</p></div>' +
      '<div class="summary-grid">' +
        '<div class="summary-stat"><b>' + pct(overall.seen, overall.total) + '%</b><span>covered</span></div>' +
        '<div class="summary-stat"><b>' + (s.attempts ? pct(s.correct, s.attempts) : 0) + '%</b><span>accuracy</span></div>' +
        '<div class="summary-stat"><b>' + overall.missed + '</b><span>to review</span></div>' +
      '</div>' +
      '<div class="stats-grid">' + cards + '</div>' +
      '<div class="actions" style="padding-bottom:50px"><button type="button" class="btn" id="resetProgress">Reset all progress</button></div>';

    var reset = document.getElementById("resetProgress");
    if (reset) {
      reset.addEventListener("click", function () {
        if (window.confirm("Reset every attempt, score and missed question in this browser?")) {
          Progress.reset();
          updateBadge();
          renderStats();
        }
      });
    }
  }

  /* ----------------------------------------------------------- router */

  function renderNotFound() {
    main.innerHTML = '<div class="page-head"><h1>Not found.</h1><p class="lede">That route does not exist.</p><a class="btn primary" href="#/">Back home</a></div>';
  }

  function route() {
    var hash = (location.hash || "#/").replace(/^#/, "");
    var parts = hash.split("/").filter(Boolean);
    updateBadge();

    if (!(parts[0] === "practice" && parts[1])) session = null;

    if (parts.length === 0) { renderHome(); focusMain(); return; }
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

  window.addEventListener("hashchange", route);
  updateBadge();
  route();
})();
