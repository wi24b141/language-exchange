/* Game 3 – Describe & Find: player page (describe.html)
 * The "Word set" picker controls the word bank.
 * The host's secret cards live on host.html (js/host.js).
 */
(function () {
  /* ---------- Word bank (German + emoji only, never English) ---------- */
  const grid = document.getElementById("word-grid");
  const bankMeta = document.getElementById("bank-meta");
  const bankTitle = document.getElementById("bank-title");

  function renderBank(setKey) {
    const items = getWordSet("describe", setKey);
    grid.innerHTML = "";
    bankTitle.textContent = "Word bank: " + wordSetLabel(setKey);
    bankMeta.textContent = items.length + " words";
    if (!items.length) {
      grid.appendChild(el("p", { class: "empty-state", text: "No words in this set yet. Add some in data.js." }));
      return;
    }
    items
      .slice()
      .sort(function (a, b) { return a.de.localeCompare(b.de, "de"); })
      .forEach(function (item) {
        grid.appendChild(
          el("div", { class: "word-tile" }, [
            el("span", { class: "word-emoji", "aria-hidden": "true", text: item.emoji }),
            el("span", { class: "word-de", text: item.de })
          ])
        );
      });
  }

  /* ---------- Word set picker ---------- */
  const setTabs = document.getElementById("set-tabs");
  buildSetTabs(setTabs);
  setupTabs(setTabs, renderBank, "easyAnimals");
})();
