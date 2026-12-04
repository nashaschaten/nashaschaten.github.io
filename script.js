// ---------- DATA ----------
// Tiap kolom: id, label, lalu 5 baris [kana, romaji] (null = kosong)
const HIRAGANA = [
  { id: "a",  label: "a",  rows: [["あ","a"],["い","i"],["う","u"],["え","e"],["お","o"]] },
  { id: "ka", label: "ka", rows: [["か","ka"],["き","ki"],["く","ku"],["け","ke"],["こ","ko"]] },
  { id: "sa", label: "sa", rows: [["さ","sa"],["し","shi"],["す","su"],["せ","se"],["そ","so"]] },
  { id: "ta", label: "ta", rows: [["た","ta"],["ち","chi"],["つ","tsu"],["て","te"],["と","to"]] },
  { id: "na", label: "na", rows: [["な","na"],["に","ni"],["ぬ","nu"],["ね","ne"],["の","no"]] },
  { id: "ha", label: "ha", rows: [["は","ha"],["ひ","hi"],["ふ","fu"],["へ","he"],["ほ","ho"]] },
  { id: "ma", label: "ma", rows: [["ま","ma"],["み","mi"],["む","mu"],["め","me"],["も","mo"]] },
  { id: "ya", label: "ya", rows: [["や","ya"],null,["ゆ","yu"],null,["よ","yo"]] },
  { id: "ra", label: "ra", rows: [["ら","ra"],["り","ri"],["る","ru"],["れ","re"],["ろ","ro"]] },
  { id: "wa", label: "wa", rows: [["わ","wa"],null,null,null,["を","wo"]] },
  { id: "n",  label: "n",  rows: [null,null,null,null,["ん","n"]] },
  { id: "ga", label: "ga", rows: [["が","ga"],["ぎ","gi"],["ぐ","gu"],["げ","ge"],["ご","go"]] },
  { id: "za", label: "za", rows: [["ざ","za"],["じ","ji"],["ず","zu"],["ぜ","ze"],["ぞ","zo"]] },
  { id: "da", label: "da", rows: [["だ","da"],["ぢ","ji"],["づ","zu"],["で","de"],["ど","do"]] },
  { id: "ba", label: "ba", rows: [["ば","ba"],["び","bi"],["ぶ","bu"],["べ","be"],["ぼ","bo"]] },
  { id: "pa", label: "pa", rows: [["ぱ","pa"],["ぴ","pi"],["ぷ","pu"],["ぺ","pe"],["ぽ","po"]] },
];

// ---------- STATE ----------
// Kolom yang sedang dipilih (default: baris vokal saja)
const selected = new Set(["a"]);

// ---------- RENDER ----------
const table = document.getElementById("hiragana");

function render() {
  table.innerHTML = "";

  // Baris header: checkbox per kolom
  const head = table.insertRow();
  HIRAGANA.forEach(col => {
    const th = document.createElement("th");
    const label = document.createElement("label");
    const cb = document.createElement("input");
    cb.type = "checkbox";
    cb.checked = selected.has(col.id);
    cb.addEventListener("change", () => {
      cb.checked ? selected.add(col.id) : selected.delete(col.id);
      render();
    });
    label.append(cb, document.createElement("br"), col.label);
    th.appendChild(label);
    head.appendChild(th);
  });

  // 5 baris kana
  for (let r = 0; r < 5; r++) {
    const tr = table.insertRow();
    HIRAGANA.forEach(col => {
      const td = tr.insertCell();
      const item = col.rows[r];
      if (item) {
        td.textContent = item[0];
        td.title = item[1]; // romaji muncul saat hover
        if (!selected.has(col.id)) td.classList.add("off");
      }
    });
  }

  document.getElementById("count").textContent =
    getSelectedKana().length + " kana dipilih";
}

// ---------- DIPAKAI DI STEP 2 (kuis) ----------
function getSelectedKana() {
  const list = [];
  HIRAGANA.forEach(col => {
    if (!selected.has(col.id)) return;
    col.rows.forEach(item => { if (item) list.push(item); });
  });
  return list; // array of [kana, romaji]
}

// ---------- CENTANG / HAPUS SEMUA ----------
document.getElementById("check-all").addEventListener("click", e => {
  e.preventDefault();
  HIRAGANA.forEach(c => selected.add(c.id));
  render();
});
document.getElementById("uncheck-all").addEventListener("click", e => {
  e.preventDefault();
  selected.clear();
  render();
});

render();
