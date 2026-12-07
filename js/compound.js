/* Game 2 – Guess the Compound Word
 * Easy sets: just the German word (it sounds like English).
 * Animals / Food: the compound word plus the literal meaning of its parts.
 */
(function () {
  const list = document.getElementById("compound-list");
  const tabs = document.getElementById("topic-tabs");

  /* Turn any set into cards: { word, parts } (parts empty for easy words). */
  function cardsFor(setKey) {
    const items = getWordSet("compounds", setKey);
    if (isEasySet(setKey)) {
      return items.map(function (item) { return { word: item.de, parts: [] }; });
    }
    return items;
  }

  function renderParts(parts) {
    const nodes = [];
    parts.forEach(function (part, i) {
      if (i > 0) nodes.push(el("li", { class: "part-plus", "aria-hidden": "true", text: "+" }));
      nodes.push(
        el("li", { class: "part" }, [
          el("span", { class: "part-de", lang: "de", text: part.de }),
          el("span", { class: "part-eq", text: "=" }),
          el("span", { class: "part-en", text: part.en })
        ])
      );
    });
    return el("ul", { class: "parts" }, nodes);
  }

  function renderCard(item, index) {
    const hasParts = item.parts && item.parts.length > 0;
    return el("article", { class: "card compound-card" }, [
      el("span", { class: "compound-number", text: String(index + 1), "aria-label": "Card " + (index + 1) }),
      el("h3", { class: "compound-word", lang: "de", text: hyphenateCompound(item.word, item.parts) }),
      hasParts
        ? renderParts(item.parts)
        : el("div", { class: "easy-hint" }, [
            icon("volume"),
            el("span", { text: "Say it out loud. It sounds a lot like English!" })
          ]),
      el("div", { class: "compound-question" }, [
        el("span", { class: "q-mark", "aria-hidden": "true", text: "?" }),
        el("span", { text: "What is it in English?" })
      ])
    ]);
  }

  function render(setKey) {
    const items = cardsFor(setKey);
    list.innerHTML = "";
    if (!items.length) {
      list.appendChild(el("p", { class: "empty-state", text: "No words in this set yet. Add some in data.js." }));
      return;
    }
    items.forEach(function (item, index) {
      list.appendChild(renderCard(item, index));
    });
  }

  buildSetTabs(tabs);
  setupTabs(tabs, render, "easyAnimals");
})();
