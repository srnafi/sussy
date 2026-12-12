/* Track selection: Algo (the full course) or C (the C lab). */
(function () {
  var KEY = "algo-prog-track-v1";
  var META = { algo: true, c: true, python: true };

  function text(key) {
    return window.I18N ? I18N.t(key) : key;
  }

  function meta(id) {
    var key = id === "c" || id === "python" ? id : "algo";
    return {
      id: key,
      label: text("track." + key + ".label"),
      kicker: text("track." + key + ".kicker"),
      headline: text("track." + key + ".headline"),
      sectionsTitle: text("track." + key + ".sectionsTitle"),
      docTitle: text("track." + key + ".docTitle")
    };
  }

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
    meta: meta
  };

  apply();
  bind();
})();
