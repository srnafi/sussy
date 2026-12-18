/* Architecture des ordinateurs - structure du parcours. */
window.ARCHI = window.ARCHI || {
  chapters: [
    { id: "ch1", title: "Systèmes informatiques et information", short: "Systèmes", tone: "blue" },
    { id: "ch2", title: "Codage des nombres et des caractères", short: "Codage", tone: "teal" },
    { id: "ch3", title: "CPU, bus et exécution", short: "CPU", tone: "violet" },
    { id: "ch4", title: "Mémoires et périphériques", short: "Mémoires", tone: "amber" }
  ],
  topics: [],
  exercises: []
};

window.ARCHIHELP = (function () {
  function esc(s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function svgBits(bits, label) {
    var w = Math.max(420, bits.length * 44 + 80), h = 120;
    var out = '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' + esc(label || 'Bits') + '">';
    out += '<rect x="0" y="0" width="' + w + '" height="' + h + '" rx="10" fill="#fbfcfc"/>';
    out += '<text x="' + (w / 2) + '" y="22" text-anchor="middle" font-size="13" fill="#5b6b70" font-family="Georgia,serif">' + esc(label || '') + '</text>';
    var start = (w - bits.length * 44) / 2;
    for (var i = 0; i < bits.length; i++) {
      var x = start + i * 44, y = 40;
      out += '<rect x="' + x + '" y="' + y + '" width="36" height="42" rx="6" fill="#eef6f8" stroke="#bfd5da"/>';
      out += '<text x="' + (x + 18) + '" y="' + (y + 27) + '" text-anchor="middle" font-size="20" fill="#0b5563" font-family="monospace">' + esc(bits[i]) + '</text>';
      var power = bits.length - 1 - i;
      out += '<text x="' + (x + 18) + '" y="' + (y + 60) + '" text-anchor="middle" font-size="10" fill="#7a8a8e" font-family="Georgia,serif">2^' + power + '</text>';
    }
    out += '</svg>';
    return out;
  }
  function ieee32(sign, exponent, mantissa) {
    var w = 760, h = 150;
    function cell(x, y, cw, ch, text, fill, stroke, fs) { return '<rect x="' + x + '" y="' + y + '" width="' + cw + '" height="' + ch + '" rx="6" fill="' + fill + '" stroke="' + stroke + '"/><text x="' + (x + cw / 2) + '" y="' + (y + ch / 2 + 5) + '" text-anchor="middle" font-size="' + (fs || 14) + '" fill="#223" font-family="monospace">' + esc(text) + '</text>'; }
    var out = '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Format IEEE 754 simple précision">';
    out += '<rect x="0" y="0" width="' + w + '" height="' + h + '" rx="10" fill="#fbfcfc"/>';
    out += '<text x="380" y="24" text-anchor="middle" font-size="14" fill="#5b6b70" font-family="Georgia,serif">IEEE 754 - simple précision (32 bits)</text>';
    out += cell(30, 45, 70, 44, sign, '#fdeee9', '#e5c3b8', 20);
    out += cell(110, 45, 220, 44, exponent, '#eef5e6', '#c6dbb0', 13);
    out += cell(340, 45, 390, 44, mantissa, '#e8f1f8', '#c9dcef', 11);
    out += '<text x="65" y="108" text-anchor="middle" font-size="12" fill="#6b7b80">Signe</text><text x="65" y="124" text-anchor="middle" font-size="11" fill="#8a999d">1 bit</text>';
    out += '<text x="220" y="108" text-anchor="middle" font-size="12" fill="#6b7b80">Exposant biaisé</text><text x="220" y="124" text-anchor="middle" font-size="11" fill="#8a999d">8 bits</text>';
    out += '<text x="535" y="108" text-anchor="middle" font-size="12" fill="#6b7b80">Mantisse (partie fractionnaire)</text><text x="535" y="124" text-anchor="middle" font-size="11" fill="#8a999d">23 bits</text>';
    out += '</svg>';
    return out;
  }
  function cpuDiagram() {
    return '<svg viewBox="0 0 760 360" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Schéma CPU mémoire bus">'
      + '<rect x="0" y="0" width="760" height="360" rx="12" fill="#fbfcfc"/>'
      + '<text x="380" y="28" text-anchor="middle" font-size="15" fill="#42565a" font-family="Georgia,serif">Architecture simplifiée (idée de Von Neumann)</text>'
      + '<rect x="40" y="70" width="260" height="190" rx="12" fill="#eef6f8" stroke="#bfd5da"/>'
      + '<text x="170" y="98" text-anchor="middle" font-size="16" fill="#0b5563" font-family="Georgia,serif">CPU (processeur)</text>'
      + '<rect x="65" y="120" width="95" height="55" rx="8" fill="#fff" stroke="#bfd5da"/><text x="112" y="152" text-anchor="middle" font-size="13" fill="#223">UC</text>'
      + '<rect x="180" y="120" width="95" height="55" rx="8" fill="#fff" stroke="#bfd5da"/><text x="227" y="152" text-anchor="middle" font-size="13" fill="#223">UAL</text>'
      + '<rect x="100" y="190" width="140" height="50" rx="8" fill="#fff" stroke="#bfd5da"/><text x="170" y="220" text-anchor="middle" font-size="13" fill="#223">Registres</text>'
      + '<rect x="460" y="70" width="250" height="190" rx="12" fill="#fdf6e9" stroke="#ecd7b4"/>'
      + '<text x="585" y="98" text-anchor="middle" font-size="16" fill="#8a5a12" font-family="Georgia,serif">Mémoire centrale</text>'
      + '<rect x="500" y="130" width="170" height="42" rx="8" fill="#fff" stroke="#ecd7b4"/><text x="585" y="156" text-anchor="middle" font-size="13" fill="#223">Instructions</text>'
      + '<rect x="500" y="185" width="170" height="42" rx="8" fill="#fff" stroke="#ecd7b4"/><text x="585" y="211" text-anchor="middle" font-size="13" fill="#223">Données</text>'
      + '<line x1="300" y1="130" x2="460" y2="130" stroke="#7a8a8e" stroke-width="2"/><line x1="300" y1="165" x2="460" y2="165" stroke="#7a8a8e" stroke-width="2"/><line x1="300" y1="200" x2="460" y2="200" stroke="#7a8a8e" stroke-width="2"/>'
      + '<polygon points="460,130 450,125 450,135" fill="#7a8a8e"/><polygon points="300,165 310,160 310,170" fill="#7a8a8e"/><polygon points="460,200 450,195 450,205" fill="#7a8a8e"/>'
      + '<text x="380" y="122" text-anchor="middle" font-size="11" fill="#5b6b70">Bus d\'adresses</text>'
      + '<text x="380" y="158" text-anchor="middle" font-size="11" fill="#5b6b70">Bus de données</text>'
      + '<text x="380" y="193" text-anchor="middle" font-size="11" fill="#5b6b70">Bus de contrôle</text>'
      + '<rect x="250" y="292" width="260" height="44" rx="10" fill="#eef5e6" stroke="#c6dbb0"/>'
      + '<text x="380" y="319" text-anchor="middle" font-size="13" fill="#3f5a33">Entrées / Sorties (clavier, écran, disque...)</text>'
      + '<line x1="170" y1="260" x2="300" y2="292" stroke="#7a8a8e" stroke-width="1.5"/>'
      + '<line x1="585" y1="260" x2="460" y2="292" stroke="#7a8a8e" stroke-width="1.5"/>'
      + '</svg>';
  }
  function memoryPyramid() {
    return '<svg viewBox="0 0 760 320" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Hiérarchie mémoire">'
      + '<rect x="0" y="0" width="760" height="320" rx="12" fill="#fbfcfc"/>'
      + '<text x="380" y="28" text-anchor="middle" font-size="15" fill="#42565a" font-family="Georgia,serif">Hiérarchie des mémoires</text>'
      + '<polygon points="380,55 470,120 290,120" fill="#fdeee9" stroke="#e5c3b8"/>'
      + '<polygon points="290,125 470,125 520,185 240,185" fill="#fdf3e2" stroke="#ecd7b4"/>'
      + '<polygon points="240,190 520,190 585,255 175,255" fill="#eef6f8" stroke="#bfd5da"/>'
      + '<polygon points="175,260 585,260 640,300 120,300" fill="#eef5e6" stroke="#c6dbb0"/>'
      + '<text x="380" y="98" text-anchor="middle" font-size="13" fill="#7a2e1f">Registres</text>'
      + '<text x="380" y="162" text-anchor="middle" font-size="13" fill="#8a5a12">Cache (L1, L2, L3)</text>'
      + '<text x="380" y="228" text-anchor="middle" font-size="13" fill="#0b5563">Mémoire vive (RAM)</text>'
      + '<text x="380" y="286" text-anchor="middle" font-size="13" fill="#3f5a33">Stockage (SSD / HDD)</text>'
      + '<text x="640" y="95" font-size="12" fill="#6b7b80">Plus rapide</text>'
      + '<text x="640" y="110" font-size="12" fill="#6b7b80">Plus cher</text>'
      + '<text x="640" y="125" font-size="12" fill="#6b7b80">Plus petit</text>'
      + '<text x="640" y="270" font-size="12" fill="#6b7b80">Plus lent</text>'
      + '<text x="640" y="285" font-size="12" fill="#6b7b80">Moins cher</text>'
      + '<text x="640" y="300" font-size="12" fill="#6b7b80">Plus grand</text>'
      + '<line x1="620" y1="85" x2="620" y2="305" stroke="#b8c8cc" stroke-width="1.5"/>'
      + '<polygon points="620,85 615,95 625,95" fill="#b8c8cc"/>'
      + '<polygon points="620,305 615,295 625,295" fill="#b8c8cc"/>'
      + '</svg>';
  }
  return { esc: esc, svgBits: svgBits, ieee32: ieee32, cpuDiagram: cpuDiagram, memoryPyramid: memoryPyramid };
})();
