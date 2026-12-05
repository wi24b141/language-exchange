# German Game Night 🇩🇪

Three phone-friendly party games for a German language exchange:

1. **Guess the Compound Word.** Guess what a German compound word means from the literal meaning of its parts.
2. **Describe & Find.** One player describes a secret card, the others find the German word in the word bank.
3. **„Magst du…?“ Bingo.** Ask people what they like and collect names on a random 3×3 card.

It's plain HTML, CSS and JavaScript. There is no build step and no server.

## Files

```
index.html       menu
compound.html    Game 1
describe.html    Game 2
bingo.html       Game 3
how-to-*.html    detailed rules for each game (linked from the game pages)
grammar.html     German basics: key words, the game sentences, grammar, pronunciation
data.js          ALL words and translations (edit this one)
css/style.css    styling
js/icons.js      UI icons (Tabler Icons, MIT licence; only the icons the app uses)
js/              game logic
```

## Deploy on GitHub Pages

1. Create a new repository on GitHub (it can be public).
2. Upload all files and folders above to the repository root. Use **Add file → Upload files**, or run:
   ```bash
   git init
   git add .
   git commit -m "German game night"
   git branch -M main
   git remote add origin https://github.com/<username>/<repo-name>.git
   git push -u origin main
   ```
3. In the repository, open **Settings → Pages**.
4. Under **Build and deployment**, set **Source** to **Deploy from a branch**. Set **Branch** to `main` and the folder to `/ (root)`, then click **Save**.
5. Wait about a minute. The site is then live at `https://<username>.github.io/<repo-name>/`.
6. Optional: turn that URL into a QR code and show it at the event so everyone can open it on their phone.

All links are relative, so the site works inside the `/<repo-name>/` sub-path.

To test locally, just open `index.html` in a browser.

## Editing the words (`data.js`)

All content is in `data.js`. You can edit it directly on GitHub: open the file, click the ✏️ pencil, edit, then **Commit changes**. The live site updates within about a minute. If the old version still shows, reload the page.

Each section has a comment that explains it. Keep the format exactly: text in `"double quotes"` and a comma between items.

Every game has the same **four word sets** (tabs): **Easy animals**, **Animals**, **Easy food** and **Food**.

- **Easy animals / Easy food** come from the `easy` section. Each list is written once and used by all three games.
- **Animals / Food** come from Game 1's `compounds` section and Game 2's `describe` section.
- **Bingo has no words of its own.** Its Animals set is Game 1's animals plus Game 2's animals together, and the same goes for Food. Nobody has to learn extra words. Any word you add to Game 1 or 2 automatically shows up in bingo too.

Every word has two extra fields for bingo, the forms used in *„Magst du ___?“*:
- `plural`: German, plural for countable things (`"Katzen"`). For things you can't count, write the same word again (`"Pizza"`).
- `enPlural`: the small English hint on the bingo square (`"cats"`).

**Easy sets, `easy`** (`animals` and `food`, shared by all games):
```js
{ de: "Elefant", plural: "Elefanten", emoji: "🐘", en: "elephant", enPlural: "elephants" },
```
- Game 1 shows only `de`, because the word sounds like English and players guess it.
- Game 2 shows `de` + `emoji`, with `en` only on the host's card.

**Game 1, `compounds`** (`animals` and `food`):
```js
{ word: "Faultier", parts: [{ de: "faul", en: "lazy" }, { de: "Tier", en: "animal" }],
  en: "sloth", plural: "Faultiere", enPlural: "sloths", emoji: "🦥" },
```
Game 1 shows only `word` and `parts`. `en` is the answer, which the host can look up here. It also appears on bingo squares, together with `emoji`, so play Game 1 before bingo.

**Game 2, `describe`** (`animals` and `food`):
```js
{ de: "Hund", plural: "Hunde", emoji: "🐶", en: "dog", enPlural: "dogs" },
```
`en` appears only on the host's secret card, never in the word bank.

Bingo needs at least 9 words in every set.

If a page shows nothing after an edit, there is probably a missing comma or quote in `data.js`.

## Notes

- Bingo cards are saved in the phone's browser (localStorage). Reloading the page keeps the card, its word set and its names. **New card**, or switching to another word set, clears it after asking.
- No data leaves the phone. There is no tracking and no backend.
