/* Électronique numérique — structure du parcours. */
window.DIGITAL = window.DIGITAL || {
  chapters: [
    { id: "ch1", title: "Numération et codage", short: "Numération", tone: "teal" },
    { id: "ch2", title: "Portes logiques", short: "Portes", tone: "blue" },
    { id: "ch3", title: "Algèbre de Boole", short: "Boole", tone: "violet" },
    { id: "ch4", title: "SDP, PDS et Karnaugh", short: "Karnaugh", tone: "amber" },
    { id: "ch5", title: "Fonctions combinatoires", short: "Combinatoire", tone: "rose" },
    { id: "ch6", title: "Logique séquentielle", short: "Séquentiel", tone: "green" }
  ],
  topics: [],
  exercises: []
};

/* Petits utilitaires de rendu utilisés par les fichiers de données. */
window.DIGHELP = (function () {
  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  /* Tableau de Karnaugh.
     kmap({ title:"F1", corner:"C\\BA", rows:["0","1"], cols:["00","01","11","10"],
            values:[["0","1","1","0"],["1","0","0","0"]] }) */
  function kmap(o) {
    var head = '<tr><th class="dig-kmap-corner">' + esc(o.corner || "") + '</th>' +
      o.cols.map(function (c) { return "<th>" + esc(c) + "</th>"; }).join("") + "</tr>";
    var body = o.rows.map(function (r, i) {
      return "<tr><th>" + esc(r) + "</th>" + o.values[i].map(function (v) {
        var val = String(v);
        var cls = val === "1" ? "one" : (val === "X" || val === "x" ? "dc" : "zero");
        return '<td class="' + cls + '">' + esc(val) + "</td>";
      }).join("") + "</tr>";
    }).join("");
    return '<figure class="dig-kmap-fig">' +
      (o.title ? '<figcaption>' + esc(o.title) + "</figcaption>" : "") +
      '<table class="dig-kmap"><thead>' + head + "</thead><tbody>" + body + "</tbody></table>" +
      "</figure>";
  }

  /* Table de vérité compacte : tt({ vars:["A","B","C"], rows:[[0,0,0,0], ...], head:["A","B","C","X"] }) */
  function tt(o) {
    var head = "<tr>" + o.head.map(function (h) { return "<th>" + esc(h) + "</th>"; }).join("") + "</tr>";
    var body = o.rows.map(function (r) {
      return "<tr>" + r.map(function (v) {
        var val = String(v);
        var cls = val === "1" ? ' class="one"' : (val === "X" || val === "x" ? ' class="dc"' : "");
        return "<td" + cls + ">" + esc(val) + "</td>";
      }).join("") + "</tr>";
    }).join("");
    return '<figure class="dig-tt-fig"><table class="dig-tt"><thead>' + head + "</thead><tbody>" + body + "</tbody></table></figure>";
  }

  return { esc: esc, kmap: kmap, tt: tt };
})();
