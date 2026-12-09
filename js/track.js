/* Track selection: Algo (the full course) or C (the C lab). */
(function () {
  var KEY = "algo-prog-track-v1";
  var META = {
    algo: {
      id: "algo",
      label: "Algo",
      kicker: "Algorithmics & Programming · Practice",
      headline: "Practice until the trace writes itself.",
      sectionsTitle: "Course sections",
      docTitle: "Algo et Prog — Practice"
    },
    c: {
      id: "c",
      label: "C",
      kicker: "C track · S16 chapter III onward",
      headline: "Learn C by tracing it.",
      sectionsTitle: "C sections",
      docTitle: "C — Practice · Algo et Prog"
    }
  };

  var current = "algo";
  try {
    var saved = localStorage.getItem(KEY);
    if (saved && META[saved]) current = saved;
  } catch (e) { /* private mode */ }

  function apply() {
    document.documentElement.setAttribute("data-track", current);
    var buttons = document.querySelectorAll("[data-track-btn]");
    for (var i = 0; i < buttons.length; i++) {
      var on = buttons[i].getAttribute("data-track-btn") === current;
      buttons[i].classList.toggle("active", on);
      buttons[i].setAttribute("aria-pressed", on ? "true" : "false");
    }
  }

  function set(id, silent) {
    if (!META[id] || id === current) return;
    current = id;
    try { localStorage.setItem(KEY, id); } catch (e) { /* private mode */ }
    apply();
    if (!silent) {
      document.dispatchEvent(new CustomEvent("trackchange", { detail: { track: id } }));
    }
  }

  function bind() {
    var buttons = document.querySelectorAll("[data-track-btn]");
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].addEventListener("click", function () {
        set(this.getAttribute("data-track-btn"));
      });
    }
  }

  window.Track = {
    get: function () { return current; },
    set: set,
    apply: apply,
    meta: function (id) { return META[id] || META.algo; }
  };

  apply();
  bind();
})();
