/* Game 1 – Guess the Country (flags.html)
 * Shows the four flags. Tapping a flag pops it out big, with its names.
 * Flags are drawn as SVG at their real proportions.
 */
(function () {
  const COUNTRIES = [
    {
      en: "Indonesia",
      zh: "印尼",
      native: "Indonesia",
      nativeLang: "id",
      ratio: 3 / 2,
      svg:
        '<svg viewBox="0 0 3 2" preserveAspectRatio="none">' +
        '<rect width="3" height="2" fill="#fff"/>' +
        '<rect width="3" height="1" fill="#ff0000"/>' +
        "</svg>"
    },
    {
      en: "Switzerland",
      zh: "瑞士",
      native: "Schweiz",
      nativeLang: "de",
      ratio: 1,
      svg:
        '<svg viewBox="0 0 32 32" preserveAspectRatio="none">' +
        '<rect width="32" height="32" fill="#da291c"/>' +
        '<path d="M13 6h6v7h7v6h-7v7h-6v-7h-7v-6h7z" fill="#fff"/>' +
        "</svg>"
    },
    {
      en: "Germany",
      zh: "德國",
      native: "Deutschland",
      nativeLang: "de",
      ratio: 5 / 3,
      svg:
        '<svg viewBox="0 0 5 3" preserveAspectRatio="none">' +
        '<rect width="5" height="1" fill="#000"/>' +
        '<rect y="1" width="5" height="1" fill="#dd0000"/>' +
        '<rect y="2" width="5" height="1" fill="#ffce00"/>' +
        "</svg>"
    },
    {
      en: "Austria",
      zh: "奧地利",
      native: "Österreich",
      nativeLang: "de",
      ratio: 3 / 2,
      svg:
        '<svg viewBox="0 0 3 3" preserveAspectRatio="none">' +
        '<rect width="3" height="3" fill="#c8102e"/>' +
        '<rect y="1" width="3" height="1" fill="#fff"/>' +
        "</svg>"
    }
  ];

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  function flagEl(country) {
    const flag = document.createElement("span");
    flag.className = "flag";
    flag.style.aspectRatio = String(country.ratio);
    flag.style.setProperty("--r", String(country.ratio));
    flag.innerHTML = country.svg;
    flag.firstChild.setAttribute("aria-hidden", "true");
    flag.firstChild.setAttribute("focusable", "false");
    return flag;
  }

  /* ---------- Flag cards ---------- */
  const grid = document.getElementById("flag-grid");

  COUNTRIES.forEach(function (country, index) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "flag-card";
    btn.setAttribute("aria-label", country.en + ", " + country.zh + " – tap to enlarge");

    const frame = document.createElement("span");
    frame.className = "flag-frame";
    frame.appendChild(flagEl(country));

    const names = document.createElement("span");
    names.className = "flag-names";
    names.innerHTML =
      '<span class="flag-en"></span>' +
      '<span class="flag-zh" lang="zh-Hant-TW"></span>' +
      '<span class="flag-native"></span>';
    names.querySelector(".flag-en").textContent = country.en;
    names.querySelector(".flag-zh").textContent = country.zh;
    names.querySelector(".flag-native").lang = country.nativeLang;
    names.querySelector(".flag-native").textContent = country.native;

    btn.appendChild(frame);
    btn.appendChild(names);
    btn.addEventListener("click", function () { open(index, btn); });
    grid.appendChild(btn);
  });

  /* ---------- Pop-out ---------- */
  const pop = document.getElementById("flag-pop");
  const popStage = document.getElementById("flag-pop-stage");
  const popEn = document.getElementById("flag-pop-en");
  const popZh = document.getElementById("flag-pop-zh");
  const popNative = document.getElementById("flag-pop-native");
  const popClose = document.getElementById("flag-pop-close");
  /* Everything except the flag just fades; the flag flies out of its card. */
  const fading = [
    document.getElementById("flag-pop-backdrop"),
    document.getElementById("flag-pop-names"),
    popClose
  ];

  let source = null; /* the card button that was tapped */
  let running = [];  /* animations in progress */

  /* Transform that puts `to` exactly on top of `from` (transform-origin: top left). */
  function flipFrom(from, to) {
    const scale = from.width / to.width;
    return "translate(" + (from.left - to.left) + "px," + (from.top - to.top) + "px) scale(" + scale + ")";
  }

  function animateAll(big, flagFrames, flagOptions, fadeFrames, fadeOptions) {
    running = fading.map(function (node) { return node.animate(fadeFrames, fadeOptions); });
    running.push(big.animate(flagFrames, flagOptions));
    return Promise.all(running.map(function (a) { return a.finished; }));
  }

  function open(index, btn) {
    if (running.length || !pop.hidden) return;
    const country = COUNTRIES[index];
    source = btn;

    popStage.innerHTML = "";
    const big = flagEl(country);
    big.classList.add("flag-big");
    popStage.appendChild(big);
    popEn.textContent = country.en;
    popZh.textContent = country.zh;
    popNative.textContent = country.native;
    popNative.lang = country.nativeLang;

    pop.hidden = false;
    document.body.classList.add("modal-open");
    popClose.focus({ preventScroll: true });

    if (reduceMotion.matches || !big.animate) return;

    const small = btn.querySelector(".flag");
    const from = small.getBoundingClientRect();
    const to = big.getBoundingClientRect();
    small.style.visibility = "hidden";

    const done = function () { running = []; };
    animateAll(
      big,
      [{ transform: flipFrom(from, to) }, { transform: "none" }],
      { duration: 420, easing: "cubic-bezier(0.2, 1.35, 0.4, 1)" },
      [{ opacity: 0 }, { opacity: 1 }],
      { duration: 240, easing: "ease-out" }
    ).then(done, done);
  }

  function close() {
    if (running.length || pop.hidden) return;
    const big = popStage.querySelector(".flag");
    const small = source && source.querySelector(".flag");

    function finish() {
      running.forEach(function (a) { a.cancel(); });
      running = [];
      pop.hidden = true;
      document.body.classList.remove("modal-open");
      if (small) small.style.visibility = "";
      if (source) source.focus({ preventScroll: true });
      source = null;
    }

    if (reduceMotion.matches || !big || !big.animate || !small) {
      finish();
      return;
    }

    const from = small.getBoundingClientRect();
    const to = big.getBoundingClientRect();
    animateAll(
      big,
      [{ transform: "none" }, { transform: flipFrom(from, to) }],
      { duration: 280, easing: "cubic-bezier(0.4, 0, 0.6, 1)", fill: "forwards" },
      [{ opacity: 1 }, { opacity: 0 }],
      { duration: 240, easing: "ease-in", fill: "forwards" }
    ).then(finish, finish);
  }

  /* Tap anywhere on the pop-out (flag, names, backdrop or ×) to close it. */
  pop.addEventListener("click", close);

  document.addEventListener("keydown", function (event) {
    if (pop.hidden) return;
    if (event.key === "Escape") close();
    /* Only one focusable thing inside: keep focus there. */
    if (event.key === "Tab") {
      event.preventDefault();
      popClose.focus();
    }
  });
})();
