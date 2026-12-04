/* Tiny Python/C syntax highlighter — no dependencies, safe on authored code. */
(function () {
  var PY_KEYWORDS = "and as assert break class continue def del elif else except False finally for from global if import in is lambda None nonlocal not or pass raise return True try while with yield".split(" ");
  var C_KEYWORDS = "auto break case char const continue default do double else enum extern float for goto if inline int long register restrict return short signed sizeof static struct switch typedef union unsigned void volatile while include define".split(" ");

  function esc(s) {
    return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  function highlight(code, lang) {
    if (!code) return "";
    var keywords = lang === "c" ? C_KEYWORDS : PY_KEYWORDS;
    var re;
    if (lang === "c") {
      re = /(\/\/[^\n]*|\/\*[\s\S]*?\*\/)|("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*')|(\b\d+(?:\.\d+)?\b)|([A-Za-z_]\w*)/g;
    } else {
      re = /(#[^\n]*)|("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*')|(\b\d+(?:\.\d+)?\b)|([A-Za-z_]\w*)/g;
    }
    var out = "", last = 0, m;
    while ((m = re.exec(code)) !== null) {
      out += esc(code.slice(last, m.index));
      if (m[1]) {
        out += '<span class="c">' + esc(m[1]) + "</span>";
      } else if (m[2]) {
        out += '<span class="s">' + esc(m[2]) + "</span>";
      } else if (m[3]) {
        out += '<span class="n">' + esc(m[3]) + "</span>";
      } else if (m[4]) {
        var word = m[4];
        if (keywords.indexOf(word) !== -1) {
          out += '<span class="k">' + esc(word) + "</span>";
        } else {
          var rest = code.slice(re.lastIndex);
          if (/^\s*\(/.test(rest)) {
            out += '<span class="f">' + esc(word) + "</span>";
          } else {
            out += esc(word);
          }
        }
      }
      last = re.lastIndex;
    }
    out += esc(code.slice(last));
    return out;
  }

  window.highlightCode = highlight;
})();
