/* Game 2 – Describe & Find
 * One "Word set" picker controls both the host's deck and the word bank.
 */
(function () {
  /* ---------- Word bank (German + emoji only, never English) ---------- */
  const grid = document.getElementById("word-grid");
  const bankMeta = document.getElementById("bank-meta");
  const bankTitle = document.getElementById("bank-title");

  function wordsFor(setKey) {
    return getWordSet("describe", setKey).map(function (item) {
      return { de: item.de, emoji: item.emoji, en: item.en };
    });
  }

  function renderBank(setKey) {
    const items = wordsFor(setKey);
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

  /* ---------- Host deck ---------- */
  const modal = document.getElementById("card-modal");
  const drawBtn = document.getElementById("draw-btn");
  const nextBtn = document.getElementById("next-btn");
  const deckMeta = document.getElementById("deck-meta");
  const secretEmoji = document.getElementById("secret-emoji");
  const secretDe = document.getElementById("secret-de");
  const secretEn = document.getElementById("secret-en");
  const secretMeta = document.getElementById("secret-meta");

  let source = "easyAnimals";
  let deck = [];
  let position = 0;

  /* Shuffle a fresh deck; every card appears once before any repeats. */
  function newDeck() {
    deck = shuffle(wordsFor(source));
    position = 0;
    updateDeckMeta();
  }

  function updateDeckMeta() {
    deckMeta.textContent = deck.length ? (deck.length - position) + " cards left" : "";
    drawBtn.disabled = deck.length === 0;
  }

  function showNextCard() {
    if (!deck.length) return;
    if (position >= deck.length) {
      const last = deck[deck.length - 1];
      deck = shuffle(wordsFor(source));
      /* Avoid showing the same card twice in a row after reshuffling. */
      if (deck.length > 1 && deck[0].de === last.de) deck.push(deck.shift());
      position = 0;
    }
    const card = deck[position];
    position += 1;

    secretEmoji.textContent = card.emoji;
    secretDe.textContent = card.de;
    secretEn.textContent = card.en;
    secretMeta.textContent = "Card " + position + " of " + deck.length + " · " + wordSetLabel(source);
    updateDeckMeta();
  }

  drawBtn.addEventListener("click", function () {
    showNextCard();
    openModal(modal, nextBtn);
  });

  nextBtn.addEventListener("click", showNextCard);

  /* ---------- Word set picker ---------- */
  const setTabs = document.getElementById("set-tabs");
  buildSetTabs(setTabs);
  setupTabs(setTabs, function (key) {
    source = key;
    newDeck();
    renderBank(key);
  }, "easyAnimals");
})();
