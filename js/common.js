/* Small helpers shared by all game pages. */

/* localStorage, wrapped so private mode / blocked storage never breaks the page. */
const Store = {
  get(key, fallback) {
    try {
      const raw = window.localStorage.getItem(key);
      return raw === null ? fallback : JSON.parse(raw);
    } catch (e) {
      return fallback;
    }
  },
  set(key, value) {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
      /* storage unavailable — game still works, it just won't be remembered */
    }
  },
  remove(key) {
    try {
      window.localStorage.removeItem(key);
    } catch (e) {
      /* ignore */
    }
  }
};

/* Create an element: el("div", { class: "x", text: "hi" }, [children]) */
function el(tag, attrs, children) {
  const node = document.createElement(tag);
  if (attrs) {
    Object.keys(attrs).forEach(function (key) {
      const value = attrs[key];
      if (value === undefined || value === null || value === false) return;
      if (key === "class") node.className = value;
      else if (key === "text") node.textContent = value;
      else if (key === "html") node.innerHTML = value;
      else node.setAttribute(key, value === true ? "" : value);
    });
  }
  (children || []).forEach(function (child) {
    if (child === null || child === undefined) return;
    node.appendChild(typeof child === "string" ? document.createTextNode(child) : child);
  });
  return node;
}

/* Fisher–Yates shuffle, returns a new array. */
function shuffle(list) {
  const copy = list.slice();
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const tmp = copy[i];
    copy[i] = copy[j];
    copy[j] = tmp;
  }
  return copy;
}

/* Compound words: put an invisible "soft hyphen" between the parts, so a
 * long word like "Stachelschweine" can only wrap as "Stachel-/schweine"
 * and never in the middle of a part. Works for plural forms too.
 *   word:  "Stachelschweine"
 *   parts: [{ de: "Stachel" }, { de: "Schwein" }]
 */
function hyphenateCompound(word, parts) {
  if (!word || !parts || parts.length < 2) return word;
  const lower = word.toLowerCase();
  /* 1) Where does the last part start? ("Tintenfische" → "fisch") */
  const last = parts[parts.length - 1].de.toLowerCase();
  let at = lower.lastIndexOf(last);
  /* 2) Otherwise: how much of the first part is at the start? ("Fledermäuse" → "fleder") */
  if (at < 2) {
    const first = parts[0].de.toLowerCase();
    at = 0;
    while (at < first.length && at < lower.length && first[at] === lower[at]) at++;
  }
  if (at < 2 || at > word.length - 2) return word;
  return word.slice(0, at) + "­" + word.slice(at);
}

/* Icons: icon(name) and <span data-icon="..."> come from js/icons.js (Tabler). */

/* ---------- Modal ---------- */
let activeModal = null;
let lastFocus = null;

function openModal(modal, focusTarget) {
  if (activeModal && activeModal !== modal) closeModal(activeModal);
  lastFocus = document.activeElement;
  modal.hidden = false;
  activeModal = modal;
  document.body.classList.add("modal-open");
  const target = focusTarget || modal.querySelector("input, button");
  if (target) {
    /* Small delay so mobile keyboards open reliably after the modal is shown. */
    setTimeout(function () { target.focus(); }, 30);
  }
}

function closeModal(modal) {
  modal = modal || activeModal;
  if (!modal) return;
  modal.hidden = true;
  if (activeModal === modal) activeModal = null;
  document.body.classList.remove("modal-open");
  if (lastFocus && typeof lastFocus.focus === "function") lastFocus.focus();
}

document.addEventListener("keydown", function (event) {
  if (event.key === "Escape" && activeModal) closeModal(activeModal);
});

document.addEventListener("click", function (event) {
  /* Tap on the dark backdrop closes the modal. */
  if (activeModal && event.target === activeModal) closeModal(activeModal);
  /* Any element with data-close-modal closes the open modal. */
  if (event.target.closest && event.target.closest("[data-close-modal]")) closeModal();
});

/* ---------- Back links ----------
 * <a data-back href="index.html"> goes back to the previous page of this site
 * (e.g. the game you came from); without one it simply follows its href.
 */
document.addEventListener("click", function (event) {
  const link = event.target.closest && event.target.closest("a[data-back]");
  if (!link) return;
  let cameFromThisSite = false;
  try {
    cameFromThisSite = !!document.referrer && new URL(document.referrer).origin === window.location.origin;
  } catch (e) {
    cameFromThisSite = false;
  }
  if (cameFromThisSite && window.history.length > 1) {
    event.preventDefault();
    window.history.back();
  }
});

/* ---------- Word sets ----------
 * Every game offers the same four sets. The two easy sets come from
 * GAME_DATA.easy and are shared; the others come from each game's own lists.
 */
const WORD_SETS = [
  { key: "easyAnimals", label: "Easy animals", icon: "paw" },
  { key: "animals",     label: "Animals",      icon: "paw" },
  { key: "easyFood",    label: "Easy food",    icon: "tools-kitchen-2" },
  { key: "food",        label: "Food",         icon: "tools-kitchen-2" }
];

function isEasySet(setKey) {
  return setKey === "easyAnimals" || setKey === "easyFood";
}

function wordSetLabel(setKey) {
  const set = WORD_SETS.find(function (s) { return s.key === setKey; });
  return set ? set.label : setKey;
}

/* Raw items of one set for one game ("compounds" or "describe").
 * Bingo has no list of its own; it combines these (see js/bingo.js). */
function getWordSet(game, setKey) {
  const data = typeof GAME_DATA !== "undefined" ? GAME_DATA : {};
  if (setKey === "easyAnimals") return (data.easy && data.easy.animals) || [];
  if (setKey === "easyFood") return (data.easy && data.easy.food) || [];
  return (data[game] && data[game][setKey]) || [];
}

/* Fill a .tabs container with one tab per word set (2 × 2 grid). */
function buildSetTabs(container) {
  container.classList.add("tabs-grid");
  WORD_SETS.forEach(function (set) {
    container.appendChild(
      el("button", { type: "button", class: "tab", role: "tab", "data-tab": set.key }, [
        icon(set.icon, "tab-icon"),
        set.label
      ])
    );
  });
}

/* ---------- Tabs ----------
 * container: element holding .tab buttons with data-tab="key"
 * onChange(key) is called with the selected key (also once on setup).
 * Returns { select(key, silent) } to change the tab from code.
 */
function setupTabs(container, onChange, initialKey) {
  const tabs = Array.prototype.slice.call(container.querySelectorAll(".tab"));

  function select(key, silent) {
    tabs.forEach(function (tab) {
      const selected = tab.dataset.tab === key;
      tab.setAttribute("aria-selected", selected ? "true" : "false");
      tab.tabIndex = selected ? 0 : -1;
    });
    if (!silent) onChange(key);
  }

  tabs.forEach(function (tab, index) {
    tab.addEventListener("click", function () { select(tab.dataset.tab); });
    tab.addEventListener("keydown", function (event) {
      let next = null;
      if (event.key === "ArrowRight") next = tabs[(index + 1) % tabs.length];
      if (event.key === "ArrowLeft") next = tabs[(index - 1 + tabs.length) % tabs.length];
      if (next) {
        event.preventDefault();
        next.focus();
        select(next.dataset.tab);
      }
    });
  });

  select(initialKey || tabs[0].dataset.tab);
  return { select: select };
}
