/* Architecture des ordinateurs - vues Étudier / S'exercer. */

(function () {

  var D = window.ARCHI;

  var main = document.getElementById("main");



  var K_SEEN = "archi-seen-v1";

  var K_EX = "archi-ex-v1";

  var K_STUDY_SORT = "archi-study-sort-v1";

  var K_STUDY_CH = "archi-study-ch-v1";

  var K_EX_SORT = "archi-ex-sort-v1";

  var K_EX_CH = "archi-ex-ch-v1";

  var K_EX_TD = "archi-ex-td-v1";



  var TD_ORDER = { TD1: 1, TD2: 2, TD3: 3, EXAM: 4 };

  var TD_LABEL = { TD1: "TD 1 - Codage des nombres", TD2: "TD 2 - Opérations binaires", TD3: "TD 3 - Mémoires", EXAM: "Examens" };

  var TD_SHORT = { TD1: "1", TD2: "2", TD3: "3", EXAM: "EX" };



  function read(key, fallback) { try { var v = localStorage.getItem(key); return v == null ? fallback : v; } catch (e) { return fallback; } }

  function write(key, value) { try { localStorage.setItem(key, value); } catch (e) {} }

  function readJSON(key, fallback) { try { var v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback; } catch (e) { return fallback; } }

  function writeJSON(key, value) { try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) {} }



  var study = { sort: read(K_STUDY_SORT, "path"), chapter: read(K_STUDY_CH, "all") };

  var ex = { sort: read(K_EX_SORT, "imp-desc"), chapter: read(K_EX_CH, "all"), td: read(K_EX_TD, "all") };



  function esc(s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }

  function chapterOf(id) { for (var i = 0; i < D.chapters.length; i++) if (D.chapters[i].id === id) return D.chapters[i]; return { id: id, title: id, short: id, tone: "" }; }

  function chapterIndex(id) { for (var i = 0; i < D.chapters.length; i++) if (D.chapters[i].id === id) return i; return 99; }

  function chapterTag(id) { var c = chapterOf(id); return '<span class="alg-chap alg-chap-' + esc(c.tone) + '">' + esc(c.short) + '</span>'; }

  function seen() { return readJSON(K_SEEN, {}); }

  function isSeen(id) { return !!seen()[id]; }

  function setSeen(id, on) { var s = seen(); if (on) s[id] = 1; else delete s[id]; writeJSON(K_SEEN, s); }

  function exStatus() { return readJSON(K_EX, {}); }

  function statusOf(id) { return exStatus()[id] || ""; }

  function setStatus(id, st) { var s = exStatus(); if (st) s[id] = st; else delete s[id]; writeJSON(K_EX, s); }

  function diffLabel(n) { return ["", "Très facile", "Facile", "Moyen", "Difficile", "Très difficile"][n] || ""; }

  function impLabel(n) { return ["", "Peu fréquent", "Utile", "Important", "Très important", "Incontournable"][n] || ""; }

  function bars(n) { var out = ""; for (var i = 1; i <= 5; i++) out += '<i class="' + (i <= n ? "on" : "") + '"></i>'; return out; }

  function stars(n) { var out = ""; for (var i = 1; i <= 5; i++) out += '<span class="' + (i <= n ? "on" : "") + '">★</span>'; return out; }

  function diffBadge(n, compact) { return '<span class="alg-diff alg-diff-d' + n + '" title="Difficulté : ' + diffLabel(n) + '"><span class="alg-diff-bars">' + bars(n) + '</span>' + (compact ? '' : '<span class="alg-diff-label">' + diffLabel(n) + '</span>') + '</span>'; }

  function impBadge(n, compact) { return '<span class="alg-imp" title="Importance examen : ' + impLabel(n) + '"><span class="alg-stars">' + stars(n) + '</span>' + (compact ? '' : '<span class="alg-imp-label">' + impLabel(n) + '</span>') + '</span>'; }

  function statusBadge(id) { var s = statusOf(id); if (s === "done") return '<span class="alg-status done">Compris</span>'; if (s === "review") return '<span class="alg-status review">À revoir</span>'; return ""; }

  function tdLabel(td) { return TD_LABEL[td] || td; }

  function tdRank(td) { return TD_ORDER[td] || 99; }

  function sortTopics(list) { var arr = list.slice(); function base(a,b){ return chapterIndex(a.chapter)-chapterIndex(b.chapter)||a.num-b.num; } if (study.sort==="diff-asc") arr.sort(function(a,b){return a.difficulty-b.difficulty||b.importance-a.importance||base(a,b);}); else if (study.sort==="diff-desc") arr.sort(function(a,b){return b.difficulty-a.difficulty||b.importance-a.importance||base(a,b);}); else if (study.sort==="imp-desc") arr.sort(function(a,b){return b.importance-a.importance||a.difficulty-b.difficulty||base(a,b);}); else if (study.sort==="imp-asc") arr.sort(function(a,b){return a.importance-b.importance||a.difficulty-b.difficulty||base(a,b);}); else arr.sort(function(a,b){return a.difficulty-b.difficulty||b.importance-a.importance||base(a,b);}); return arr; }

  function sortExercises(list) { var arr = list.slice(); function base(a,b){ return tdRank(a.td)-tdRank(b.td)||a.num-b.num; } if (ex.sort==="diff-asc") arr.sort(function(a,b){return a.difficulty-b.difficulty||b.importance-a.importance||base(a,b);}); else if (ex.sort==="diff-desc") arr.sort(function(a,b){return b.difficulty-a.difficulty||b.importance-a.importance||base(a,b);}); else if (ex.sort==="imp-asc") arr.sort(function(a,b){return a.importance-b.importance||a.difficulty-b.difficulty||base(a,b);}); else if (ex.sort==="td") arr.sort(base); else arr.sort(function(a,b){return b.importance-a.importance||a.difficulty-b.difficulty||base(a,b);}); return arr; }

  function filteredTopics() { return sortTopics(D.topics.filter(function (t) { return study.chapter === "all" || t.chapter === study.chapter; })); }

  function filteredExercises() { return sortExercises(D.exercises.filter(function (e) { if (ex.chapter !== "all" && e.chapter !== ex.chapter) return false; if (ex.td !== "all" && e.td !== ex.td) return false; return true; })); }

  function mathify(html) { return String(html == null ? "" : html).replace(/\^\{([^}]*)\}/g, "<sup>$1</sup>").replace(/_\{([^}]*)\}/g, "<sub>$1</sub>"); }

  function renderBlocks(blocks) { return blocks.map(function (b) { if (b.t === "h") return '<h2 class="alg-h">' + mathify(b.html) + '</h2>'; if (b.t === "p") return '<p>' + mathify(b.html) + '</p>'; if (b.t === "formula") return '<div class="alg-formula">' + mathify(b.html) + '</div>'; if (b.t === "warn") return '<div class="alg-warn">' + mathify(b.html) + '</div>'; if (b.t === "list") return '<ul class="alg-list">' + b.items.map(function (x) { return "<li>" + mathify(x) + "</li>"; }).join("") + '</ul>'; if (b.t === "steps") return '<ol class="alg-steps">' + b.items.map(function (x) { return "<li>" + mathify(x) + "</li>"; }).join("") + '</ol>'; if (b.t === "fig") return '<figure class="dig-fig"><img src="' + esc(b.src) + '" alt="' + esc(b.alt) + '" loading="lazy">' + (b.cap ? '<figcaption>' + esc(b.cap) + '</figcaption>' : "") + '</figure>'; if (b.t === "svg") return '<figure class="dig-fig dig-fig-svg">' + b.html + (b.cap ? '<figcaption>' + esc(b.cap) + '</figcaption>' : "") + '</figure>'; if (b.t === "example") return '<div class="alg-example"><div class="alg-example-head"><span>Exemple</span>' + esc(b.title) + '</div><div class="alg-example-stmt">' + mathify(b.statement) + '</div><div class="alg-example-sol"><span class="alg-sol-label">Correction</span>' + mathify(b.solution) + '</div></div>'; return ""; }).join(""); }

  function pageHead(kicker, title, lede) { return '<div class="page-head alg-page-head"><p class="kicker">' + esc(kicker) + '</p><h1>' + esc(title) + '</h1>' + (lede ? '<p class="lede">' + lede + '</p>' : "") + '</div>'; }



  function renderLanding() {

    document.title = "Architecture des ordinateurs - Étudier et s'exercer";

    var s = seen(), st = exStatus();

    var seenCount = D.topics.filter(function (t) { return !!s[t.id]; }).length;

    var doneCount = D.exercises.filter(function (e) { return st[e.id] === "done"; }).length;

    var reviewCount = D.exercises.filter(function (e) { return st[e.id] === "review"; }).length;

    var chapters = D.chapters.map(function (c) {

      var topics = D.topics.filter(function (t) { return t.chapter === c.id; });

      var exs = D.exercises.filter(function (e) { return e.chapter === c.id; });

      var ts = topics.filter(function (t) { return !!s[t.id]; }).length;

      var d = exs.filter(function (e) { return st[e.id] === "done"; }).length;

      return '<a class="alg-chapter-card" href="#/archi/study?ch=' + c.id + '"><span class="alg-chap alg-chap-' + esc(c.tone) + '">' + esc(c.short) + '</span><h3>' + esc(c.title) + '</h3><p>' + topics.length + ' fiches · ' + exs.length + ' exercices</p><span class="alg-progress"><i style="width:' + (topics.length ? Math.round(ts / topics.length * 100) : 0) + '%"></i></span><span class="alg-progress-label">' + ts + '/' + topics.length + ' fiches vues · ' + d + '/' + exs.length + ' exercices compris</span></a>';

    }).join("");

    main.innerHTML = '<div class="alg-landing"><div class="alg-hero"><p class="kicker">Architecture des ordinateurs · Semestre 1</p><h1>Architecture des ordinateurs</h1><p class="alg-hero-lede">Comprends comment un ordinateur est fait, comment il stocke les nombres et comment il exécute les instructions. Fiches simples + exercices des TD et examens.</p><div class="alg-hero-stats"><span><strong>' + D.topics.length + '</strong> fiches</span><span><strong>' + D.exercises.length + '</strong> exercices</span><span><strong>' + D.chapters.length + '</strong> chapitres</span></div></div>' +

      '<div class="alg-choice-grid"><a class="alg-choice" href="#/archi/study"><span class="alg-choice-kicker">Mode étude</span><h2>Étudier</h2><p>Les notions du cours expliquées simplement : binaire, CPU, mémoire, bus, périphériques, avec schémas et exemples.</p><span class="alg-choice-meta">' + D.topics.length + ' fiches · ' + seenCount + ' vues</span><span class="alg-choice-cta">Ouvrir les fiches →</span></a>' +

      '<a class="alg-choice" href="#/archi/exercises"><span class="alg-choice-kicker">Mode entraînement</span><h2>S\'exercer</h2><p>Exercices des TD et des examens, avec indices et corrections détaillées. Idéal pour t\'entraîner aux conversions et aux questions de cours.</p><span class="alg-choice-meta">' + D.exercises.length + ' exercices · ' + doneCount + ' compris' + (reviewCount ? ' · ' + reviewCount + ' à revoir' : '') + '</span><span class="alg-choice-cta">Ouvrir les exercices →</span></a></div>' +

      '<div class="alg-section-title"><h2>Les chapitres</h2><p>Chaque chapitre a ses fiches et ses exercices.</p></div><div class="alg-chapter-grid">' + chapters + '</div></div>';

  }



  function sortSelect(which) { var cur = which === "study" ? study.sort : ex.sort; var opts = which === "study" ? [["path","Parcours conseillé (facile → difficile)"],["diff-asc","Difficulté croissante"],["diff-desc","Difficulté décroissante"],["imp-desc","Importance examen décroissante"],["imp-asc","Importance examen croissante"]] : [["imp-desc","Importance examen décroissante"],["diff-asc","Difficulté croissante"],["diff-desc","Difficulté décroissante"],["imp-asc","Importance examen croissante"],["td","Ordre des TD"]]; return '<label class="alg-sort">Trier par <select data-ar-sort="' + which + '">' + opts.map(function (o) { return '<option value="' + o[0] + '"' + (cur === o[0] ? " selected" : "") + '>' + esc(o[1]) + '</option>'; }).join("") + '</select></label>'; }

  function chapterChips(which) { var cur = which === "study" ? study.chapter : ex.chapter; var out = '<button type="button" class="alg-chip' + (cur === "all" ? " active" : "") + '" data-ar-chapter="all">Tous</button>'; D.chapters.forEach(function (c) { out += '<button type="button" class="alg-chip' + (cur === c.id ? " active" : "") + '" data-ar-chapter="' + c.id + '">' + esc(c.short) + '</button>'; }); return out; }

  function tdChips() { var seenTd = {}; var tds = []; D.exercises.forEach(function (e) { if (!seenTd[e.td]) { seenTd[e.td] = 1; tds.push(e.td); } }); tds.sort(function (a,b){return tdRank(a)-tdRank(b);}); var out = '<button type="button" class="alg-chip' + (ex.td === "all" ? " active" : "") + '" data-ar-td="all">Tous</button>'; tds.forEach(function (td) { out += '<button type="button" class="alg-chip' + (ex.td === td ? " active" : "") + '" data-ar-td="' + td + '">' + esc(tdLabel(td)) + '</button>'; }); return out; }



  function renderStudyList() {

    document.title = "Architecture des ordinateurs - Fiches";

    var list = filteredTopics();

    var rows = list.map(function (t, i) { return '<a class="alg-row' + (isSeen(t.id) ? " seen" : "") + '" href="#/archi/study/' + t.id + '"><span class="alg-row-num">' + String(i + 1).padStart(2, "0") + '</span><span class="alg-row-main"><span class="alg-row-top">' + chapterTag(t.chapter) + '<span class="alg-row-title">' + esc(t.title) + '</span>' + (isSeen(t.id) ? '<span class="alg-check">✓ vu</span>' : "") + '</span><span class="alg-row-summary">' + esc(t.summary) + '</span></span><span class="alg-row-meta">' + diffBadge(t.difficulty, true) + impBadge(t.importance, true) + '</span></a>'; }).join("");

    main.innerHTML = pageHead("Architecture des ordinateurs · Étudier", "Fiches de cours", "Une fiche = une notion. Lis l'explication, regarde les exemples, puis passe à la suivante.") + '<div class="alg-toolbar"><div class="alg-chips" role="group" aria-label="Filtrer par chapitre">' + chapterChips("study") + '</div>' + sortSelect("study") + '</div><div class="alg-legend"><span>Difficulté</span> ' + diffBadge(3, true) + '<span>Importance examen</span> ' + impBadge(3, true) + '</div><div class="alg-list">' + (rows || '<div class="empty"><p>Aucune fiche pour ce filtre.</p></div>') + '</div><div class="alg-list-footer"><a class="btn" href="#/archi/exercises">Passer aux exercices →</a></div>';

    wireToolbar("study");

  }



  function renderTopic(id) {

    var t = D.topics.find(function (x) { return x.id === id; });

    if (!t) { renderNotFound(); return; }

    document.title = t.title + " - Architecture des ordinateurs";

    var list = filteredTopics(); var idx = -1; for (var i = 0; i < list.length; i++) if (list[i].id === id) idx = i;

    var prev = idx > 0 ? list[idx - 1] : null; var next = idx >= 0 && idx < list.length - 1 ? list[idx + 1] : null;

    var c = chapterOf(t.chapter); var seenNow = isSeen(t.id);

    var pager = '<nav class="alg-pager" aria-label="Navigation entre les fiches">' + (prev ? '<a class="btn" href="#/archi/study/' + prev.id + '">← ' + esc(prev.title) + '</a>' : '<span class="btn" aria-disabled="true">← Début</span>') + (next ? '<a class="btn primary" href="#/archi/study/' + next.id + '">' + esc(next.title) + ' →</a>' : '<span class="btn" aria-disabled="true">Fin →</span>') + '</nav>';

    main.innerHTML = '<article class="alg-detail"><a class="alg-back" href="#/archi/study">← Toutes les fiches</a><header class="alg-detail-head"><p class="kicker">' + esc(c.title) + ' · Fiche ' + String(t.num).padStart(2, "0") + '</p><h1>' + esc(t.title) + '</h1><p class="lede">' + esc(t.summary) + '</p><div class="alg-meta-row">' + diffBadge(t.difficulty) + impBadge(t.importance) + '<button type="button" class="btn small alg-seen-btn' + (seenNow ? " is-seen" : "") + '" data-ar-seen="' + t.id + '">' + (seenNow ? "✓ Fiche vue" : "Marquer comme vue") + '</button></div></header><div class="alg-content">' + renderBlocks(t.blocks) + (t.exam ? '<div class="alg-exam"><span>À l\'examen</span>' + esc(t.exam) + '</div>' : "") + '</div>' + pager + '</article>';

    var btn = main.querySelector("[data-ar-seen]"); if (btn) btn.addEventListener("click", function () { var on = !isSeen(t.id); setSeen(t.id, on); btn.classList.toggle("is-seen", on); btn.textContent = on ? "✓ Fiche vue" : "Marquer comme vue"; });

  }



  function renderExerciseList() {

    document.title = "Architecture des ordinateurs - Exercices";

    var list = filteredExercises();

    var rows = list.map(function (e) { var st = statusOf(e.id); return '<a class="alg-row alg-ex-row' + (st === "done" ? " done" : "") + '" href="#/archi/exercises/' + e.id + '"><span class="alg-row-num">' + esc(TD_SHORT[e.td] || e.td) + '.' + String(e.num).padStart(2, "0") + '</span><span class="alg-row-main"><span class="alg-row-top">' + chapterTag(e.chapter) + '<span class="alg-row-title">' + esc(e.title) + '</span>' + statusBadge(e.id) + '</span><span class="alg-row-summary">' + esc(tdLabel(e.td)) + ' · ' + esc(e.tdTitle) + (e.pdfNum ? ' · n° ' + esc(e.pdfNum) : "") + '</span></span><span class="alg-row-meta">' + diffBadge(e.difficulty, true) + impBadge(e.importance, true) + '</span></a>'; }).join("");

    main.innerHTML = pageHead("Architecture des ordinateurs · S'exercer", "Exercices", "Exercices avec indice et correction détaillée. Filtre par TD, chapitre, difficulté ou importance.") + '<div class="alg-toolbar alg-toolbar-wrap"><div class="alg-chips" role="group" aria-label="Filtrer par TD">' + tdChips() + '</div><div class="alg-chips" role="group" aria-label="Filtrer par chapitre">' + chapterChips("ex") + '</div>' + sortSelect("ex") + '</div><div class="alg-list">' + (rows || '<div class="empty"><p>Aucun exercice pour ce filtre.</p></div>') + '</div><div class="alg-list-footer"><a class="btn" href="#/archi/study">← Revenir aux fiches</a></div>';

    wireToolbar("ex");

  }



  function renderExercise(id) {

    var e = D.exercises.find(function (x) { return x.id === id; });

    if (!e) { renderNotFound(); return; }

    document.title = e.title + " - Architecture des ordinateurs";

    var list = filteredExercises(); var idx = -1; for (var i = 0; i < list.length; i++) if (list[i].id === id) idx = i;

    var prev = idx > 0 ? list[idx - 1] : null; var next = idx >= 0 && idx < list.length - 1 ? list[idx + 1] : null; var st = statusOf(e.id);

    var pager = '<nav class="alg-pager" aria-label="Navigation entre les exercices">' + (prev ? '<a class="btn" href="#/archi/exercises/' + prev.id + '">← ' + esc(prev.title) + '</a>' : '<span class="btn" aria-disabled="true">← Début</span>') + (next ? '<a class="btn primary" href="#/archi/exercises/' + next.id + '">' + esc(next.title) + ' →</a>' : '<span class="btn" aria-disabled="true">Fin →</span>') + '</nav>';

    main.innerHTML = '<article class="alg-detail alg-ex-detail"><a class="alg-back" href="#/archi/exercises">← Tous les exercices</a><header class="alg-detail-head"><p class="kicker">' + esc(tdLabel(e.td)) + ' · ' + esc(chapterOf(e.chapter).title) + ' · Exercice ' + e.num + (e.pdfNum ? ' (n° ' + esc(e.pdfNum) + ')' : "") + '</p><h1>' + esc(e.title) + '</h1><div class="alg-meta-row">' + diffBadge(e.difficulty) + impBadge(e.importance) + statusBadge(e.id) + '</div></header><div class="alg-statement"><span class="alg-block-label">Énoncé</span>' + mathify(e.statement) + '</div><div class="alg-actions"><button type="button" class="btn" data-ar-toggle="hint">Voir un indice</button><button type="button" class="btn primary" data-ar-toggle="solution">Voir la correction</button></div><div class="alg-hint" data-ar-panel="hint" hidden><span class="alg-block-label">Indice</span>' + mathify(e.hint) + '</div><div class="alg-solution" data-ar-panel="solution" hidden><span class="alg-block-label">Correction</span>' + mathify(e.solution) + '</div><div class="alg-selfmark"><span>Où en es-tu ?</span><button type="button" class="btn small' + (st === "done" ? " primary" : "") + '" data-ar-mark="done">Compris</button><button type="button" class="btn small' + (st === "review" ? " warm" : "") + '" data-ar-mark="review">À revoir</button></div>' + pager + '</article>';

    main.querySelectorAll("[data-ar-toggle]").forEach(function (btn) { btn.addEventListener("click", function () { var name = btn.getAttribute("data-ar-toggle"); var panel = main.querySelector('[data-ar-panel="' + name + '"]'); if (!panel) return; var open = panel.hasAttribute("hidden"); if (open) panel.removeAttribute("hidden"); else panel.setAttribute("hidden", ""); btn.textContent = open ? (name === "hint" ? "Masquer l'indice" : "Masquer la correction") : (name === "hint" ? "Voir un indice" : "Voir la correction"); }); });

    main.querySelectorAll("[data-ar-mark]").forEach(function (btn) { btn.addEventListener("click", function () { var mark = btn.getAttribute("data-ar-mark"); var cur = statusOf(e.id); setStatus(e.id, cur === mark ? "" : mark); main.querySelectorAll("[data-ar-mark]").forEach(function (b) { var m = b.getAttribute("data-ar-mark"); b.classList.toggle("primary", statusOf(e.id) === "done" && m === "done"); b.classList.toggle("warm", statusOf(e.id) === "review" && m === "review"); }); }); });

  }



  function renderNotFound() { main.innerHTML = pageHead("Architecture des ordinateurs", "Page introuvable", "Cette fiche ou cet exercice n'existe pas.") + '<div class="actions"><a class="btn primary" href="#/archi">Retour à Architecture des ordinateurs</a></div>'; }



  function wireToolbar(which) {

    var sel = main.querySelector("[data-ar-sort]"); if (sel) sel.addEventListener("change", function () { if (which === "study") { study.sort = sel.value; write(K_STUDY_SORT, sel.value); renderStudyList(); } else { ex.sort = sel.value; write(K_EX_SORT, sel.value); renderExerciseList(); } });

    main.querySelectorAll("[data-ar-chapter]").forEach(function (btn) { btn.addEventListener("click", function () { var v = btn.getAttribute("data-ar-chapter"); if (which === "study") { study.chapter = v; write(K_STUDY_CH, v); renderStudyList(); } else { ex.chapter = v; write(K_EX_CH, v); renderExerciseList(); } }); });

    main.querySelectorAll("[data-ar-td]").forEach(function (btn) { btn.addEventListener("click", function () { ex.td = btn.getAttribute("data-ar-td"); write(K_EX_TD, ex.td); renderExerciseList(); }); });

  }



  function route(parts) {

    var raw = parts[1] || ""; var sub = raw.split("?")[0];

    if (!sub) { renderLanding(); return; }

    if (sub === "study") { if (parts[2]) renderTopic(parts[2]); else { var q = (location.hash.split("?")[1] || ""); if (q.indexOf("ch=") === 0) { var ch = q.slice(3); if (chapterOf(ch).id === ch) { study.chapter = ch; write(K_STUDY_CH, ch); } } renderStudyList(); } return; }

    if (sub === "exercises") { if (parts[2]) renderExercise(parts[2]); else renderExerciseList(); return; }

    renderLanding();

  }

  window.Archi = { route: route };

})();

