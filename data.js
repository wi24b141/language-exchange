/*
 * ============================================================
 *  ALL GAME CONTENT LIVES IN THIS FILE.
 *  Edit the lists below to change words — no other file needed.
 *
 *  Every game has the same FOUR word sets (tabs):
 *    1. Easy animals  → "easy.animals"  (shared by all games)
 *    2. Animals       → Game 2: "compounds.animals"
 *                       Game 3: "describe.animals"
 *                       Game 4: BOTH lists above together
 *    3. Easy food     → "easy.food"     (shared by all games)
 *    4. Food          → Game 2: "compounds.food"
 *                       Game 3: "describe.food"
 *                       Game 4: BOTH lists above together
 *
 *  Bingo (Game 4) has no words of its own: it only uses words
 *  from Games 1 and 2, so nobody has to learn extra words.
 *  That's why every word below also has a "plural" and
 *  "enPlural" — the forms used in "Magst du ___?".
 *
 *  Tips:
 *   - Keep the structure: { key: "value", ... } and a comma
 *     after every item except (optionally) the last one.
 *   - Text goes inside "double quotes".
 *   - Save the file, reload the page, done.
 * ============================================================
 */

const GAME_DATA = {

  /* ----------------------------------------------------------
   * EASY SETS – used by ALL THREE games
   * Words that sound like English, are easy to say and that
   * everybody knows. No compound words needed here.
   *
   * de:       German word (singular)
   * plural:   German word as used in bingo: "Magst du ___?"
   *           (things you can't count stay the same: "Pizza")
   * emoji:    picture
   * en:       English meaning (singular)
   * enPlural: English meaning as shown on the bingo square
   *
   * Game 2 shows only "de" (players guess the meaning).
   * Game 3 shows "de" + "emoji" (English only on the host's card).
   * Game 4 shows "plural" + "emoji" + small "enPlural".
   * ---------------------------------------------------------- */
  easy: {
    animals: [
      { de: "Tiger",    plural: "Tiger",     emoji: "🐯", en: "tiger",    enPlural: "tigers" },
      { de: "Elefant",  plural: "Elefanten", emoji: "🐘", en: "elephant", enPlural: "elephants" },
      { de: "Giraffe",  plural: "Giraffen",  emoji: "🦒", en: "giraffe",  enPlural: "giraffes" },
      { de: "Zebra",    plural: "Zebras",    emoji: "🦓", en: "zebra",    enPlural: "zebras" },
      { de: "Panda",    plural: "Pandas",    emoji: "🐼", en: "panda",    enPlural: "pandas" },
      { de: "Koala",    plural: "Koalas",    emoji: "🐨", en: "koala",    enPlural: "koalas" },
      { de: "Känguru",  plural: "Kängurus",  emoji: "🦘", en: "kangaroo", enPlural: "kangaroos" },
      { de: "Kamel",    plural: "Kamele",    emoji: "🐪", en: "camel",    enPlural: "camels" },
      { de: "Lama",     plural: "Lamas",     emoji: "🦙", en: "llama",    enPlural: "llamas" },
      { de: "Gorilla",  plural: "Gorillas",  emoji: "🦍", en: "gorilla",  enPlural: "gorillas" },
      { de: "Pinguin",  plural: "Pinguine",  emoji: "🐧", en: "penguin",  enPlural: "penguins" },
      { de: "Delfin",   plural: "Delfine",   emoji: "🐬", en: "dolphin",  enPlural: "dolphins" },
      { de: "Hamster",  plural: "Hamster",   emoji: "🐹", en: "hamster",  enPlural: "hamsters" },
      { de: "Flamingo", plural: "Flamingos", emoji: "🦩", en: "flamingo", enPlural: "flamingos" },
      { de: "Krokodil", plural: "Krokodile", emoji: "🐊", en: "crocodile", enPlural: "crocodiles" },
      { de: "Katze",    plural: "Katzen",    emoji: "🐱", en: "cat",      enPlural: "cats" },
      { de: "Maus",     plural: "Mäuse",     emoji: "🐭", en: "mouse",    enPlural: "mice" },
      { de: "Ratte",    plural: "Ratten",    emoji: "🐀", en: "rat",      enPlural: "rats" },
      { de: "Fisch",    plural: "Fische",    emoji: "🐟", en: "fish",     enPlural: "fish" },
      { de: "Bär",      plural: "Bären",     emoji: "🐻", en: "bear",     enPlural: "bears" }
    ],
    food: [
      { de: "Pizza",      plural: "Pizza",      emoji: "🍕", en: "pizza",      enPlural: "pizza" },
      { de: "Pasta",      plural: "Pasta",      emoji: "🍝", en: "pasta",      enPlural: "pasta" },
      { de: "Burger",     plural: "Burger",     emoji: "🍔", en: "burger",     enPlural: "burgers" },
      { de: "Sushi",      plural: "Sushi",      emoji: "🍣", en: "sushi",      enPlural: "sushi" },
      { de: "Bubble Tea", plural: "Bubble Tea", emoji: "🧋", en: "bubble tea", enPlural: "bubble tea" },
      { de: "Nudeln",     plural: "Nudeln",     emoji: "🍜", en: "noodles",    enPlural: "noodles" },
      { de: "Suppe",      plural: "Suppe",      emoji: "🍲", en: "soup",       enPlural: "soup" },
      { de: "Salat",      plural: "Salat",      emoji: "🥗", en: "salad",      enPlural: "salad" },
      { de: "Banane",     plural: "Bananen",    emoji: "🍌", en: "banana",     enPlural: "bananas" },
      { de: "Tomate",     plural: "Tomaten",    emoji: "🍅", en: "tomato",     enPlural: "tomatoes" },
      { de: "Mango",      plural: "Mangos",     emoji: "🥭", en: "mango",      enPlural: "mangos" },
      { de: "Kiwi",       plural: "Kiwis",      emoji: "🥝", en: "kiwi",       enPlural: "kiwis" },
      { de: "Melone",     plural: "Melonen",    emoji: "🍈", en: "melon",      enPlural: "melons" },
      { de: "Karotte",    plural: "Karotten",   emoji: "🥕", en: "carrot",     enPlural: "carrots" },
      { de: "Schokolade", plural: "Schokolade", emoji: "🍫", en: "chocolate",  enPlural: "chocolate" },
      { de: "Kaffee",     plural: "Kaffee",     emoji: "☕", en: "coffee",     enPlural: "coffee" },
      { de: "Tee",        plural: "Tee",        emoji: "🍵", en: "tea",        enPlural: "tea" },
      { de: "Brezel",     plural: "Brezeln",    emoji: "🥨", en: "pretzel",    enPlural: "pretzels" },
      { de: "Müsli",      plural: "Müsli",      emoji: "🥣", en: "muesli",     enPlural: "muesli" },
      { de: "Fondue",     plural: "Fondue",     emoji: "🫕", en: "fondue",     enPlural: "fondue" },
      { de: "Butter",     plural: "Butter",     emoji: "🧈", en: "butter",     enPlural: "butter" },
      { de: "Honig",      plural: "Honig",      emoji: "🍯", en: "honey",      enPlural: "honey" },
      { de: "Waffel",     plural: "Waffeln",    emoji: "🧇", en: "waffle",     enPlural: "waffles" },
      { de: "Popcorn",    plural: "Popcorn",    emoji: "🍿", en: "popcorn",    enPlural: "popcorn" }
    ]
  },

  /* ----------------------------------------------------------
   * GAME 1 – Guess the Compound Word  (sets "Animals" and "Food")
   * word:  the German compound word shown on the card
   * parts: its pieces with a LITERAL English translation
   *
   * Only "word" and "parts" are shown in Game 2. The other fields
   * are used by bingo (Game 4) — they contain the ANSWERS, so the
   * host can also look them up here:
   * en:       real English meaning (the answer)
   * plural:   German word as used in "Magst du ___?"
   * enPlural: English meaning shown small on the bingo square
   * emoji:    picture on the bingo square
   * ---------------------------------------------------------- */
  compounds: {
    animals: [
      { word: "Faultier",        parts: [{ de: "faul", en: "lazy" },          { de: "Tier", en: "animal" }],
        en: "sloth",          plural: "Faultiere",       enPlural: "sloths",          emoji: "🦥" },
      { word: "Stinktier",       parts: [{ de: "stinken", en: "to stink" },   { de: "Tier", en: "animal" }],
        en: "skunk",          plural: "Stinktiere",      enPlural: "skunks",          emoji: "🦨" },
      { word: "Nilpferd",        parts: [{ de: "Nil", en: "the river Nile" }, { de: "Pferd", en: "horse" }],
        en: "hippo",          plural: "Nilpferde",       enPlural: "hippos",          emoji: "🦛" },
      { word: "Waschbär",        parts: [{ de: "waschen", en: "to wash" },    { de: "Bär", en: "bear" }],
        en: "raccoon",        plural: "Waschbären",      enPlural: "raccoons",        emoji: "🦝" },
      { word: "Stachelschwein",  parts: [{ de: "Stachel", en: "spike" },      { de: "Schwein", en: "pig" }],
        en: "porcupine",      plural: "Stachelschweine", enPlural: "porcupines",      emoji: "🦔" },
      { word: "Meerschweinchen", parts: [{ de: "Meer", en: "sea" },           { de: "Schweinchen", en: "little pig" }],
        en: "guinea pig",     plural: "Meerschweinchen", enPlural: "guinea pigs",     emoji: "🐹" },
      { word: "Seepferdchen",    parts: [{ de: "See", en: "sea" },            { de: "Pferdchen", en: "little horse" }],
        en: "seahorse",       plural: "Seepferdchen",    enPlural: "seahorses",       emoji: "🐠" },
      { word: "Tintenfisch",     parts: [{ de: "Tinte", en: "ink" },          { de: "Fisch", en: "fish" }],
        en: "squid",          plural: "Tintenfische",    enPlural: "squids",          emoji: "🦑" },
      { word: "Schildkröte",     parts: [{ de: "Schild", en: "shield" },      { de: "Kröte", en: "toad" }],
        en: "turtle",         plural: "Schildkröten",    enPlural: "turtles",         emoji: "🐢" },
      { word: "Eichhörnchen",    parts: [{ de: "Eiche", en: "oak tree" },     { de: "Hörnchen", en: "little horn" }],
        en: "squirrel",       plural: "Eichhörnchen",    enPlural: "squirrels",       emoji: "🐿️" },
      { word: "Seehund",         parts: [{ de: "See", en: "sea" },            { de: "Hund", en: "dog" }],
        en: "seal",           plural: "Seehunde",        enPlural: "seals",           emoji: "🦭" },
      { word: "Walross",         parts: [{ de: "Wal", en: "whale" },          { de: "Ross", en: "horse" }],
        en: "walrus",         plural: "Walrosse",        enPlural: "walruses",        emoji: "🦭" },
      { word: "Glühwürmchen",    parts: [{ de: "glühen", en: "to glow" },     { de: "Würmchen", en: "little worm" }],
        en: "firefly",        plural: "Glühwürmchen",    enPlural: "fireflies",       emoji: "✨" },
      { word: "Marienkäfer",     parts: [{ de: "Maria", en: "(Saint) Mary" }, { de: "Käfer", en: "beetle" }],
        en: "ladybug",        plural: "Marienkäfer",     enPlural: "ladybugs",        emoji: "🐞" },
      { word: "Kugelfisch",      parts: [{ de: "Kugel", en: "ball" },         { de: "Fisch", en: "fish" }],
        en: "pufferfish",     plural: "Kugelfische",     enPlural: "pufferfish",      emoji: "🐡" },
      { word: "Fledermaus",      parts: [{ de: "fledern", en: "to flutter (old word)" }, { de: "Maus", en: "mouse" }],
        en: "bat",            plural: "Fledermäuse",     enPlural: "bats",            emoji: "🦇" }
    ],
    food: [
      { word: "Erdbeere",        parts: [{ de: "Erde", en: "earth" },         { de: "Beere", en: "berry" }],
        en: "strawberry",     plural: "Erdbeeren",       enPlural: "strawberries",    emoji: "🍓" },
      { word: "Erdnuss",         parts: [{ de: "Erde", en: "earth" },         { de: "Nuss", en: "nut" }],
        en: "peanut",         plural: "Erdnüsse",        enPlural: "peanuts",         emoji: "🥜" },
      { word: "Spiegelei",       parts: [{ de: "Spiegel", en: "mirror" },     { de: "Ei", en: "egg" }],
        en: "fried egg",      plural: "Spiegeleier",     enPlural: "fried eggs",      emoji: "🍳" },
      { word: "Zuckerwatte",     parts: [{ de: "Zucker", en: "sugar" },       { de: "Watte", en: "cotton wool" }],
        en: "cotton candy",   plural: "Zuckerwatte",     enPlural: "cotton candy",    emoji: "🍭" },
      { word: "Gummibärchen",    parts: [{ de: "Gummi", en: "rubber" },       { de: "Bärchen", en: "little bear" }],
        en: "gummy bear",     plural: "Gummibärchen",    enPlural: "gummy bears",     emoji: "🍬" },
      { word: "Blumenkohl",      parts: [{ de: "Blumen", en: "flowers" },     { de: "Kohl", en: "cabbage" }],
        en: "cauliflower",    plural: "Blumenkohl",      enPlural: "cauliflower",     emoji: "🥦" },
      { word: "Rosenkohl",       parts: [{ de: "Rosen", en: "roses" },        { de: "Kohl", en: "cabbage" }],
        en: "Brussels sprouts", plural: "Rosenkohl",     enPlural: "Brussels sprouts", emoji: "🥬" },
      { word: "Kopfsalat",       parts: [{ de: "Kopf", en: "head" },          { de: "Salat", en: "salad" }],
        en: "lettuce",        plural: "Kopfsalat",       enPlural: "lettuce",         emoji: "🥬" },
      { word: "Pfannkuchen",     parts: [{ de: "Pfanne", en: "pan" },         { de: "Kuchen", en: "cake" }],
        en: "pancake",        plural: "Pfannkuchen",     enPlural: "pancakes",        emoji: "🥞" },
      { word: "Schlagsahne",     parts: [{ de: "schlagen", en: "to hit" },    { de: "Sahne", en: "cream" }],
        en: "whipped cream",  plural: "Schlagsahne",     enPlural: "whipped cream",   emoji: "🍨" },
      { word: "Frühstück",       parts: [{ de: "früh", en: "early" },         { de: "Stück", en: "piece" }],
        en: "breakfast",      plural: "Frühstück",       enPlural: "breakfast",       emoji: "🥐" },
      { word: "Nachtisch",       parts: [{ de: "nach", en: "after" },         { de: "Tisch", en: "table" }],
        en: "dessert",        plural: "Nachtisch",       enPlural: "dessert",         emoji: "🍮" },
      { word: "Glühwein",        parts: [{ de: "glühen", en: "to glow" },     { de: "Wein", en: "wine" }],
        en: "mulled wine",    plural: "Glühwein",        enPlural: "mulled wine",     emoji: "🍷" },
      { word: "Hackfleisch",     parts: [{ de: "hacken", en: "to chop" },     { de: "Fleisch", en: "meat" }],
        en: "minced meat",    plural: "Hackfleisch",     enPlural: "minced meat",     emoji: "🍖" },
      { word: "Stachelbeere",    parts: [{ de: "Stachel", en: "spike" },      { de: "Beere", en: "berry" }],
        en: "gooseberry",     plural: "Stachelbeeren",   enPlural: "gooseberries",    emoji: "🍇" },
      { word: "Kartoffelpuffer", parts: [{ de: "Kartoffel", en: "potato" },   { de: "Puffer", en: "buffer" }],
        en: "potato pancake", plural: "Kartoffelpuffer", enPlural: "potato pancakes", emoji: "🥔" }
    ]
  },

  /* ----------------------------------------------------------
   * GAME 2 – Describe & Find  (sets "Animals" and "Food")
   * de:       German word (shown in the word bank and on the host card)
   * emoji:    picture (shown in the word bank and on the host card)
   * en:       English meaning — ONLY shown on the host's secret card,
   *           never in the word bank
   * plural:   German word as used in bingo: "Magst du ___?"
   * enPlural: English meaning shown small on the bingo square
   * ---------------------------------------------------------- */
  describe: {
    animals: [
      { de: "Hund",      plural: "Hunde",      emoji: "🐶", en: "dog",       enPlural: "dogs" },
      { de: "Katze",     plural: "Katzen",     emoji: "🐱", en: "cat",       enPlural: "cats" },
      { de: "Maus",      plural: "Mäuse",      emoji: "🐭", en: "mouse",     enPlural: "mice" },
      { de: "Hase",      plural: "Hasen",      emoji: "🐰", en: "rabbit",    enPlural: "rabbits" },
      { de: "Pferd",     plural: "Pferde",     emoji: "🐴", en: "horse",     enPlural: "horses" },
      { de: "Kuh",       plural: "Kühe",       emoji: "🐮", en: "cow",       enPlural: "cows" },
      { de: "Schwein",   plural: "Schweine",   emoji: "🐷", en: "pig",       enPlural: "pigs" },
      { de: "Schaf",     plural: "Schafe",     emoji: "🐑", en: "sheep",     enPlural: "sheep" },
      { de: "Huhn",      plural: "Hühner",     emoji: "🐔", en: "chicken",   enPlural: "chickens" },
      { de: "Ente",      plural: "Enten",      emoji: "🦆", en: "duck",      enPlural: "ducks" },
      { de: "Vogel",     plural: "Vögel",      emoji: "🐦", en: "bird",      enPlural: "birds" },
      { de: "Fisch",     plural: "Fische",     emoji: "🐟", en: "fish",      enPlural: "fish" },
      { de: "Bär",       plural: "Bären",      emoji: "🐻", en: "bear",      enPlural: "bears" },
      { de: "Löwe",      plural: "Löwen",      emoji: "🦁", en: "lion",      enPlural: "lions" },
      { de: "Tiger",     plural: "Tiger",      emoji: "🐯", en: "tiger",     enPlural: "tigers" },
      { de: "Elefant",   plural: "Elefanten",  emoji: "🐘", en: "elephant",  enPlural: "elephants" },
      { de: "Affe",      plural: "Affen",      emoji: "🐒", en: "monkey",    enPlural: "monkeys" },
      { de: "Giraffe",   plural: "Giraffen",   emoji: "🦒", en: "giraffe",   enPlural: "giraffes" },
      { de: "Schlange",  plural: "Schlangen",  emoji: "🐍", en: "snake",     enPlural: "snakes" },
      { de: "Frosch",    plural: "Frösche",    emoji: "🐸", en: "frog",      enPlural: "frogs" },
      { de: "Pinguin",   plural: "Pinguine",   emoji: "🐧", en: "penguin",   enPlural: "penguins" },
      { de: "Biene",     plural: "Bienen",     emoji: "🐝", en: "bee",       enPlural: "bees" },
      { de: "Spinne",    plural: "Spinnen",    emoji: "🕷️", en: "spider",    enPlural: "spiders" },
      { de: "Krokodil",  plural: "Krokodile",  emoji: "🐊", en: "crocodile", enPlural: "crocodiles" }
    ],
    food: [
      { de: "Apfel",      plural: "Äpfel",      emoji: "🍎", en: "apple",           enPlural: "apples" },
      { de: "Banane",     plural: "Bananen",    emoji: "🍌", en: "banana",          enPlural: "bananas" },
      { de: "Kirsche",    plural: "Kirschen",   emoji: "🍒", en: "cherry",          enPlural: "cherries" },
      { de: "Tomate",     plural: "Tomaten",    emoji: "🍅", en: "tomato",          enPlural: "tomatoes" },
      { de: "Karotte",    plural: "Karotten",   emoji: "🥕", en: "carrot",          enPlural: "carrots" },
      { de: "Kartoffel",  plural: "Kartoffeln", emoji: "🥔", en: "potato",          enPlural: "potatoes" },
      { de: "Zwiebel",    plural: "Zwiebeln",   emoji: "🧅", en: "onion",           enPlural: "onions" },
      { de: "Brot",       plural: "Brot",       emoji: "🍞", en: "bread",           enPlural: "bread" },
      { de: "Brezel",     plural: "Brezeln",    emoji: "🥨", en: "pretzel",         enPlural: "pretzels" },
      { de: "Käse",       plural: "Käse",       emoji: "🧀", en: "cheese",          enPlural: "cheese" },
      { de: "Ei",         plural: "Eier",       emoji: "🥚", en: "egg",             enPlural: "eggs" },
      { de: "Milch",      plural: "Milch",      emoji: "🥛", en: "milk",            enPlural: "milk" },
      { de: "Reis",       plural: "Reis",       emoji: "🍚", en: "rice",            enPlural: "rice" },
      { de: "Nudeln",     plural: "Nudeln",     emoji: "🍝", en: "noodles / pasta", enPlural: "noodles" },
      { de: "Suppe",      plural: "Suppe",      emoji: "🍲", en: "soup",            enPlural: "soup" },
      { de: "Wurst",      plural: "Wurst",      emoji: "🌭", en: "sausage",         enPlural: "sausage" },
      { de: "Hähnchen",   plural: "Hähnchen",   emoji: "🍗", en: "chicken (food)",  enPlural: "chicken" },
      { de: "Pizza",      plural: "Pizza",      emoji: "🍕", en: "pizza",           enPlural: "pizza" },
      { de: "Kuchen",     plural: "Kuchen",     emoji: "🍰", en: "cake",            enPlural: "cake" },
      { de: "Eis",        plural: "Eis",        emoji: "🍦", en: "ice cream",       enPlural: "ice cream" },
      { de: "Schokolade", plural: "Schokolade", emoji: "🍫", en: "chocolate",       enPlural: "chocolate" },
      { de: "Kaffee",     plural: "Kaffee",     emoji: "☕", en: "coffee",          enPlural: "coffee" },
      { de: "Tee",        plural: "Tee",        emoji: "🍵", en: "tea",             enPlural: "tea" },
      { de: "Bier",       plural: "Bier",       emoji: "🍺", en: "beer",            enPlural: "beer" }
    ]
  }

  /* GAME 3 – "Magst du…?" Bingo has no list of its own:
   * it uses the words above (see the overview at the top). */
};
