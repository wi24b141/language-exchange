/* Game 4 – "Magst du…?" Bingo */
(function () {
  const STORAGE_KEY = "german-games.bingo.v3"; /* v3: words come only from Games 1 & 2 */
  const SIZE = 3;
  const CELLS = SIZE * SIZE;
  const DEFAULT_SET = "easyAnimals";

  /* Bingo has no words of its own: every set is built from Games 1 and 2.
   *   Easy sets       → the shared easy lists
   *   Animals / Food  → Game 2 (compounds) + Game 3 (describe) together
   * Each word is turned into its "Magst du ___?" form: { de, emoji, en }. */
  function toBingoWord(item) {
    const de = item.plural || item.de || item.word;
    return {
      de: de,
      /* Same word with a break point between compound parts (display only). */
      display: hyphenateCompound(de, item.parts),
      emoji: item.emoji || "",
      en: item.enPlural || item.en || ""
    };
  }

  function wordsFor(setKey) {
    const items = isEasySet(setKey)
      ? getWordSet("compounds", setKey) /* easy sets are shared, any game name works */
      : getWordSet("compounds", setKey).concat(getWordSet("describe", setKey));
    const seen = {};
    return items.map(toBingoWord).filter(function (word) {
      const key = word.de.toLowerCase();
      if (!word.de || seen[key]) return false;
      seen[key] = true;
      return true;
    });
  }

  /* All rows, columns and both diagonals as lists of cell indexes. */
  const LINES = (function () {
    const lines = [];
    for (let r = 0; r < SIZE; r++) {
      const row = [];
      const col = [];
      for (let c = 0; c < SIZE; c++) {
        row.push(r * SIZE + c);
        col.push(c * SIZE + r);
      }
      lines.push(row, col);
    }
    const diag = [];
    const anti = [];
    for (let i = 0; i < SIZE; i++) {
      diag.push(i * SIZE + i);
      anti.push(i * SIZE + (SIZE - 1 - i));
    }
    lines.push(diag, anti);
    return lines;
  })();

  const gridEl = document.getElementById("bingo-grid");
  const progressEl = document.getElementById("progress");
  const banner = document.getElementById("bingo-banner");
  const bannerText = document.getElementById("bingo-banner-text");

  const nameModal = document.getElementById("name-modal");
  const nameForm = document.getElementById("name-form");
  const nameTitle = document.getElementById("name-modal-title");
  const nameText = document.getElementById("name-modal-text");
  const nameInput = document.getElementById("name-input");
  const nameError = document.getElementById("name-error");
  const unmarkBtn = document.getElementById("unmark-btn");

  const confirmModal = document.getElementById("confirm-modal");
  const confirmTitle = document.getElementById("confirm-title");
  const confirmText = document.getElementById("confirm-text");
  const newCardBtn = document.getElementById("new-card-btn");
  const setTabsEl = document.getElementById("set-tabs");

  let state = null;
  let editingIndex = -1;
  let pendingSet = null;
  let setTabs = null;

  /* ---------- State ---------- */
  function newCard(setKey) {
    const words = wordsFor(setKey);
    return {
      set: setKey,
      cells: words.length >= CELLS ? shuffle(words).slice(0, CELLS) : [],
      marks: new Array(CELLS).fill(null)
    };
  }

  function isValid(saved) {
    return (
      saved &&
      WORD_SETS.some(function (s) { return s.key === saved.set; }) &&
      Array.isArray(saved.cells) &&
      Array.isArray(saved.marks) &&
      saved.cells.length === CELLS &&
      saved.marks.length === CELLS &&
      saved.cells.every(function (c) { return c && typeof c.de === "string"; })
    );
  }

  function save() {
    Store.set(STORAGE_KEY, state);
  }

  function normalize(name) {
    return name.trim().replace(/\s+/g, " ").toLocaleLowerCase();
  }

  function winningLines() {
    return LINES.filter(function (line) {
      return line.every(function (i) { return !!state.marks[i]; });
    });
  }

  /* ---------- Rendering ---------- */
  function render(initialRender) {
    if (state.cells.length < CELLS) {
      const count = wordsFor(state.set).length;
      gridEl.innerHTML = "";
      gridEl.style.display = "block";
      gridEl.appendChild(el("p", {
        class: "empty-state",
        text: "The set „" + wordSetLabel(state.set) + "“ needs at least " + CELLS +
          " words in data.js (it has " + count + "). Pick another set."
      }));
      progressEl.textContent = "";
      banner.hidden = true;
      newCardBtn.disabled = true;
      return;
    }
    gridEl.style.display = "";
    newCardBtn.disabled = false;

    const wins = winningLines();
    const winCells = {};
    wins.forEach(function (line) { line.forEach(function (i) { winCells[i] = true; }); });

    gridEl.innerHTML = "";
    state.cells.forEach(function (cell, index) {
      const name = state.marks[index];
      const label = name
        ? cell.de + ", marked by " + name + ". Tap to change."
        : cell.de + (cell.en ? " (" + cell.en + ")" : "") + ". Tap to mark.";

      const button = el("button", {
        type: "button",
        class: "bingo-cell" + (name ? " is-marked" : "") + (winCells[index] ? " is-win" : ""),
        "aria-label": label
      }, [
        name ? el("span", { class: "cell-check" }, [icon("check")]) : null,
        el("span", { class: "cell-emoji", "aria-hidden": "true", text: cell.emoji || "" }),
        el("span", {
          class: "cell-de" + (cell.de.length >= 12 ? " is-long" : ""),
          lang: "de",
          text: cell.display || cell.de
        }),
        el("span", { class: "cell-en", text: cell.en || "" }),
        name ? el("span", { class: "cell-name", text: name }) : null
      ]);
      button.addEventListener("click", function () { openSquare(index); });
      gridEl.appendChild(button);
    });

    const marked = state.marks.filter(Boolean).length;
    progressEl.textContent = marked + " / " + CELLS + " marked";

    const wasHidden = banner.hidden;
    banner.hidden = wins.length === 0;
    if (wins.length) {
      bannerText.textContent = wins.length === 1
        ? "Shout it out loud!"
        : wins.length + " lines! Shout it out loud!";
      if (wasHidden && !initialRender) banner.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  }

  /* ---------- Square modal ---------- */
  function openSquare(index) {
    editingIndex = index;
    const cell = state.cells[index];
    const current = state.marks[index];

    nameTitle.textContent = "Magst du " + cell.de + "?";
    nameText.textContent = "Who answered „Ja, ich mag " + cell.de + "!“?";
    nameInput.value = current || "";
    nameError.hidden = true;
    unmarkBtn.hidden = !current;
    openModal(nameModal, nameInput);
  }

  function showError(message) {
    nameError.textContent = message;
    nameError.hidden = false;
    nameInput.focus();
  }

  nameForm.addEventListener("submit", function (event) {
    event.preventDefault();
    const name = nameInput.value.trim().replace(/\s+/g, " ");
    if (!name) {
      showError("Please type the person's name.");
      return;
    }
    const key = normalize(name);
    const usedAt = state.marks.findIndex(function (other, i) {
      return i !== editingIndex && other && normalize(other) === key;
    });
    if (usedAt !== -1) {
      showError("You already used " + state.marks[usedAt] + " for „" + state.cells[usedAt].de + "“. Each name only once. Ask someone else!");
      return;
    }
    state.marks[editingIndex] = name;
    save();
    closeModal(nameModal);
    render();
  });

  nameInput.addEventListener("input", function () { nameError.hidden = true; });

  unmarkBtn.addEventListener("click", function () {
    state.marks[editingIndex] = null;
    save();
    closeModal(nameModal);
    render();
  });

  /* ---------- New card / switching word set ---------- */
  function startCard(setKey) {
    state = newCard(setKey);
    save();
    if (setTabs) setTabs.select(setKey, true);
    render();
  }

  function askForNewCard(setKey) {
    pendingSet = setKey;
    if (setKey === state.set) {
      confirmTitle.textContent = "Start a new card?";
      confirmText.textContent = "You'll get 9 new random words. All names on your current card will be deleted.";
    } else {
      confirmTitle.textContent = "Switch to „" + wordSetLabel(setKey) + "“?";
      confirmText.textContent = "You'll get a new card with words from „" + wordSetLabel(setKey) +
        "“. All names on your current card will be deleted.";
    }
    openModal(confirmModal);
  }

  newCardBtn.addEventListener("click", function () {
    askForNewCard(state.set);
  });

  document.getElementById("confirm-new-btn").addEventListener("click", function () {
    closeModal(confirmModal);
    startCard(pendingSet || state.set);
  });

  function onSetChosen(setKey) {
    if (!state || setKey === state.set) return;
    const hasNames = state.marks.some(Boolean);
    if (!hasNames) {
      startCard(setKey);
      return;
    }
    /* Keep showing the current set until the switch is confirmed. */
    setTabs.select(state.set, true);
    askForNewCard(setKey);
  }

  /* ---------- Start ---------- */
  const saved = Store.get(STORAGE_KEY, null);
  state = isValid(saved) ? saved : newCard(DEFAULT_SET);
  save();

  buildSetTabs(setTabsEl);
  setTabs = setupTabs(setTabsEl, onSetChosen, state.set);
  render(true);
})();
