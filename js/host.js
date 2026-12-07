/* Game 3 – Describe & Find: host page (host.html)
 * Draws secret cards from the selected word set.
 */
(function () {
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

  function cardsFor(setKey) {
    return getWordSet("describe", setKey).map(function (item) {
      return { de: item.de, emoji: item.emoji, en: item.en };
    });
  }

  /* Shuffle a fresh deck; every card appears once before any repeats. */
  function newDeck() {
    deck = shuffle(cardsFor(source));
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
      deck = shuffle(cardsFor(source));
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
  }, "easyAnimals");
})();
