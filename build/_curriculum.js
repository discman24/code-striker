// Code Striker — 60-stage Python curriculum
// Inlined into the PWA. No module exports.

const COACHES = [
  { div: 1, name: "Coach Striker", emoji: "⚽", color: "#cd7f32", tagline: "First touch — make it count." },
  { div: 2, name: "Math Mage Vex", emoji: "🧙", color: "#94a3b8", tagline: "Numbers are mana. Spend wisely." },
  { div: 3, name: "Wordsmith Lyra", emoji: "📜", color: "#f59e0b", tagline: "Words are weapons. Sharpen them." },
  { div: 4, name: "Tactician Rook", emoji: "♟️", color: "#06b6d4", tagline: "One choice changes the match." },
  { div: 5, name: "Captain Forge", emoji: "🛡️", color: "#3b82f6", tagline: "Move as a squad. Run the play." },
  { div: 6, name: "Legend Apex", emoji: "👑", color: "#a855f7", tagline: "You write the playbook now." }
];

const DIVISIONS = [
  { id: 1, name: "Bronze",   subtitle: "Boot Camp",       color: "#cd7f32", crest: "🥉", coachIdx: 0 },
  { id: 2, name: "Silver",   subtitle: "Math Mid-lane",   color: "#94a3b8", crest: "🥈", coachIdx: 1 },
  { id: 3, name: "Gold",     subtitle: "String Tactics",  color: "#f59e0b", crest: "🥇", coachIdx: 2 },
  { id: 4, name: "Platinum", subtitle: "Decision Making", color: "#06b6d4", crest: "💎", coachIdx: 3 },
  { id: 5, name: "Diamond",  subtitle: "Squad & Loops",   color: "#3b82f6", crest: "💠", coachIdx: 4 },
  { id: 6, name: "Mythic",   subtitle: "Power Plays",     color: "#a855f7", crest: "👑", coachIdx: 5 }
];

const STAGES = [
  // ============ DIVISION 1 — BRONZE: Boot Camp ============
  {
    id: 1, div: 1, emoji: "🥅", title: "Print Speaks",
    intro: "Coach Striker says: kick it! Make Python say hi.",
    steps: [
      { type: 'concept', title: 'Print is your first shot', body: '<code>print()</code> shows things on the screen. Put text inside quotes between the brackets.' },
      { type: 'code', code: 'print("Hello")\nprint("Code Striker!")' }
    ],
    quiz: [
      { q: 'Which line prints the word HI?', opts: ['print(HI)', 'print("HI")', 'say("HI")', 'show HI'], a: 1 },
      { q: 'What appears on screen?\nprint("Goal")', opts: ['Goal', '"Goal"', 'print Goal', 'nothing'], a: 0 },
      { q: 'What goes inside the brackets of print()?', opts: ['nothing ever', 'the thing you want shown', 'a number only', 'a name only'], a: 1 }
    ]
  },
  {
    id: 2, div: 1, emoji: "⚽", title: "Pass the Ball",
    intro: "One print, many passes — print accepts more than one thing.",
    steps: [
      { type: 'concept', title: 'Commas pass extra things', body: 'Put commas between items inside <code>print()</code>. Python adds a space between each.' },
      { type: 'code', code: 'print("Score:", 3, "to", 1)\nprint("Striker", "shoots!")' }
    ],
    quiz: [
      { q: 'What prints?\nprint("Hi", "Ken")', opts: ['HiKen', 'Hi Ken', '"Hi Ken"', 'Hi, Ken'], a: 1 },
      { q: 'What separates items inside print()?', opts: ['a dot', 'a comma', 'a plus', 'a slash'], a: 1 },
      { q: 'Between each comma item, Python adds a…', opts: ['comma', 'newline', 'space', 'tab'], a: 2 }
    ]
  },
  {
    id: 3, div: 1, emoji: "📝", title: "Notes on the Pitch",
    intro: "Comments are private notes. Python ignores them.",
    steps: [
      { type: 'concept', title: 'A line starting with # is a comment', body: 'Use <code>#</code> to leave a note for yourself. Python skips the rest of that line.' },
      { type: 'code', code: '# this line is a note\nprint("This runs")\n# print("This does not")' }
    ],
    quiz: [
      { q: 'What does Python do with a # line?', opts: ['runs it', 'errors', 'ignores it', 'prints it'], a: 2 },
      { q: 'What shows?\n# print("A")\nprint("B")', opts: ['A', 'B', 'A B', 'nothing'], a: 1 },
      { q: 'Which symbol starts a comment?', opts: ['/', '//', '#', '--'], a: 2 }
    ]
  },
  {
    id: 4, div: 1, emoji: "💬", title: "String Kits",
    intro: "Strings = text. Wear quotes — single or double.",
    steps: [
      { type: 'concept', title: 'Strings are text in quotes', body: 'You can use <code>"double"</code> or <code>\'single\'</code> quotes. Just match start and end.' },
      { type: 'code', code: 'print("hello")\nprint(\'world\')' }
    ],
    quiz: [
      { q: 'Which is a valid string?', opts: ['hello', '"hello"', 'hello"', '#hello'], a: 1 },
      { q: 'Which pair is a legal string?', opts: ["'cat\"", '"cat\'', "'cat'", '"cat'], a: 2 },
      { q: 'A "string" in Python means…', opts: ['a number', 'a piece of text', 'True/False', 'a list'], a: 1 }
    ]
  },
  {
    id: 5, div: 1, emoji: "🔢", title: "Numbers Suit Up",
    intro: "Whole numbers are int. Decimals are float.",
    steps: [
      { type: 'concept', title: 'Two number kits', body: '<b>int</b> = whole numbers like 7 or -3. <b>float</b> = decimals like 1.5 or 0.25.' },
      { type: 'code', code: 'print(7)\nprint(1.5)\nprint(-3)' }
    ],
    quiz: [
      { q: 'Which value is a float?', opts: ['7', '"7"', '3.14', 'True'], a: 2 },
      { q: 'Which value is an int?', opts: ['1.0', '12', '"12"', 'False'], a: 1 },
      { q: 'How is the number negative-three written?', opts: ['neg 3', '-3', '~3', '3-'], a: 1 }
    ]
  },
  {
    id: 6, div: 1, emoji: "✅", title: "Yes or No",
    intro: "True or False — the cleanest call in Python.",
    steps: [
      { type: 'concept', title: 'Booleans hold one of two values', body: 'A <b>bool</b> is either <code>True</code> or <code>False</code>. Capital T and F. No quotes.' },
      { type: 'code', code: 'print(True)\nprint(False)' }
    ],
    quiz: [
      { q: 'Which is a real Python boolean?', opts: ['true', '"True"', 'True', 'YES'], a: 2 },
      { q: 'How many values can a bool have?', opts: ['1', '2', '3', 'many'], a: 1 },
      { q: 'Which is NOT a valid bool?', opts: ['True', 'False', 'maybe', 'all of the above are valid'], a: 2 }
    ]
  },
  {
    id: 7, div: 1, emoji: "📦", title: "Variable Lockers",
    intro: "Save things in lockers. Use them later.",
    steps: [
      { type: 'concept', title: 'Use = to assign', body: 'Name on the LEFT, value on the RIGHT. <code>=</code> puts the value into the locker.' },
      { type: 'code', code: 'score = 7\nname = "Ken"\nprint(name, score)' }
    ],
    quiz: [
      { q: 'How do you save 5 into a variable called goals?', opts: ['5 = goals', 'goals == 5', 'goals = 5', 'save goals 5'], a: 2 },
      { q: 'After: x = 10  →  print(x) shows…', opts: ['x', '10', '"10"', 'error'], a: 1 },
      { q: 'In x = 3, which side is the value?', opts: ['left', 'right', 'both', 'neither'], a: 1 }
    ]
  },
  {
    id: 8, div: 1, emoji: "🏷️", title: "Naming Rules",
    intro: "Good names = clean code. Follow the rules.",
    steps: [
      { type: 'concept', title: 'The rules', body: 'Names use letters, digits, underscores. They CANNOT start with a digit. Use <code>snake_case</code>. Avoid keywords like <code>if</code> or <code>print</code>.' },
      { type: 'code', code: 'top_score = 99\nplayer_1 = "Ken"\n# 1player = "no"  ← would error' }
    ],
    quiz: [
      { q: 'Which name is allowed?', opts: ['1score', 'top score', 'top_score', 'top-score'], a: 2 },
      { q: 'Why is 2fast a bad name?', opts: ['too short', 'starts with a digit', 'has a vowel', 'it is fine'], a: 1 },
      { q: 'Which style is recommended in Python?', opts: ['CamelCase', 'snake_case', 'kebab-case', 'SHOUT_CASE'], a: 1 }
    ]
  },
  {
    id: 9, div: 1, emoji: "🔍", title: "Type — Strings",
    intro: "type() tells you what kit a value wears.",
    steps: [
      { type: 'concept', title: 'Check with type()', body: 'Pass a value to <code>type()</code> and Python tells you its kind. Strings show as <code>&lt;class \'str\'&gt;</code>.' },
      { type: 'code', code: 'print(type("hello"))   # str\nprint(type("123"))     # str (still text!)' }
    ],
    quiz: [
      { q: 'What type is "42"?', opts: ['int', 'float', 'str', 'bool'], a: 2 },
      { q: 'type("hi") shows class…', opts: ['int', 'str', 'bool', 'name'], a: 1 },
      { q: 'Quotes around a value mean it is a…', opts: ['number', 'string', 'boolean', 'list'], a: 1 }
    ]
  },
  {
    id: 10, div: 1, emoji: "🥉", title: "Bronze Final",
    intro: "Coach Striker checkpoint — show all the bronze moves.",
    steps: [
      { type: 'concept', title: 'Quick recap', body: '<b>print</b> shows. <b># </b>= comment. <b>str/int/float/bool</b> are types. <code>=</code> assigns. <code>type()</code> checks.' },
      { type: 'code', code: 'name = "Ken"\nage = 11\nis_ready = True\nprint(type(age))\nprint(type(is_ready))' }
    ],
    quiz: [
      { q: 'What type is 3.14?', opts: ['int', 'float', 'str', 'bool'], a: 1 },
      { q: 'What type is True?', opts: ['str', 'int', 'bool', 'float'], a: 2 },
      { q: 'Which name is allowed?', opts: ['if', '3score', 'my_score', 'my score'], a: 2 }
    ]
  },

  // ============ DIVISION 2 — SILVER: Math Mid-lane ============
  {
    id: 11, div: 2, emoji: "➕", title: "Add and Subtract",
    intro: "Math Mage Vex: numbers are mana. Cast +, -.",
    steps: [
      { type: 'concept', title: 'Plus and minus', body: 'Use <code>+</code> to add, <code>-</code> to subtract. Spaces optional.' },
      { type: 'code', code: 'print(3 + 4)   # 7\nprint(10 - 6)  # 4' }
    ],
    quiz: [
      { q: 'What does 8 + 5 give?', opts: ['12', '13', '14', '3'], a: 1 },
      { q: 'What does 20 - 7 give?', opts: ['12', '13', '14', '27'], a: 1 },
      { q: 'What prints?\nprint(2 + 3 - 1)', opts: ['4', '5', '6', '0'], a: 0 }
    ]
  },
  {
    id: 12, div: 2, emoji: "✖️", title: "Times and Divide",
    intro: "Spell up: * multiplies, / divides.",
    steps: [
      { type: 'concept', title: 'Star and slash', body: '<code>*</code> multiplies. <code>/</code> divides — even whole numbers come out as float.' },
      { type: 'code', code: 'print(6 * 7)   # 42\nprint(10 / 2)  # 5.0' }
    ],
    quiz: [
      { q: 'What does 4 * 5 give?', opts: ['9', '20', '25', '4'], a: 1 },
      { q: 'What does 9 / 3 give?', opts: ['3', '3.0', '"3"', '0'], a: 1 },
      { q: 'Which symbol multiplies?', opts: ['x', '*', '.', '#'], a: 1 }
    ]
  },
  {
    id: 13, div: 2, emoji: "📐", title: "Whole Divide",
    intro: "// chops off the decimal — keeps it tidy.",
    steps: [
      { type: 'concept', title: 'Floor division //', body: '<code>//</code> divides and drops the remainder. Result is a whole number.' },
      { type: 'code', code: 'print(15 / 4)   # 3.75\nprint(15 // 4)  # 3' }
    ],
    quiz: [
      { q: 'What does 10 // 3 give?', opts: ['3', '3.33', '4', '3.0'], a: 0 },
      { q: 'What does 7 // 2 give?', opts: ['3', '3.5', '4', '2'], a: 0 },
      { q: '/ vs // — which keeps the decimal?', opts: ['/', '//', 'both', 'neither'], a: 0 }
    ]
  },
  {
    id: 14, div: 2, emoji: "🔄", title: "The Remainder",
    intro: "% — what is left over after dividing.",
    steps: [
      { type: 'concept', title: 'Modulo %', body: '<code>%</code> gives the leftover. Great for "is it even?" — even numbers % 2 == 0.' },
      { type: 'code', code: 'print(10 % 3)   # 1\nprint(8 % 2)    # 0' }
    ],
    quiz: [
      { q: 'What does 13 % 5 give?', opts: ['2', '3', '5', '8'], a: 1 },
      { q: 'What does 9 % 3 give?', opts: ['0', '1', '3', '9'], a: 0 },
      { q: 'If x % 2 == 0, then x is…', opts: ['odd', 'even', 'negative', 'a string'], a: 1 }
    ]
  },
  {
    id: 15, div: 2, emoji: "💥", title: "Power Up",
    intro: "** raises to a power. Big numbers fast.",
    steps: [
      { type: 'concept', title: 'Exponent **', body: '<code>a ** b</code> means a to the power of b. <code>2 ** 3</code> = 2*2*2 = 8.' },
      { type: 'code', code: 'print(2 ** 3)   # 8\nprint(5 ** 2)   # 25' }
    ],
    quiz: [
      { q: 'What does 3 ** 2 give?', opts: ['5', '6', '9', '32'], a: 2 },
      { q: 'What does 2 ** 4 give?', opts: ['8', '16', '6', '24'], a: 1 },
      { q: 'a ** b means…', opts: ['a times b', 'a divided by b', 'a to the power of b', 'a plus b'], a: 2 }
    ]
  },
  {
    id: 16, div: 2, emoji: "🧮", title: "Order of Spells",
    intro: "BODMAS rules. Brackets first, like school.",
    steps: [
      { type: 'concept', title: 'Order of operations', body: 'Order: ( ), then **, then * / // %, then + -. Use <code>( )</code> to force the order you want.' },
      { type: 'code', code: 'print(2 + 3 * 4)     # 14\nprint((2 + 3) * 4)   # 20' }
    ],
    quiz: [
      { q: 'What does 2 + 3 * 4 give?', opts: ['14', '20', '24', '9'], a: 0 },
      { q: 'What does (2 + 3) * 4 give?', opts: ['14', '20', '11', '24'], a: 1 },
      { q: 'Which runs first in 4 + 2 ** 3?', opts: ['+', '**', 'left to right always', '4'], a: 1 }
    ]
  },
  {
    id: 17, div: 2, emoji: "🎯", title: "Quick Combos",
    intro: "+= and friends — change a variable in one shot.",
    steps: [
      { type: 'concept', title: 'Compound assignment', body: '<code>x += 3</code> means <code>x = x + 3</code>. Same idea for <code>-=, *=, /=</code>.' },
      { type: 'code', code: 'score = 10\nscore += 5      # 15\nscore *= 2      # 30\nprint(score)' }
    ],
    quiz: [
      { q: 'After x = 4; x += 2 → x is…', opts: ['2', '4', '6', '8'], a: 2 },
      { q: 'x -= 3 means…', opts: ['x = x - 3', 'x = x + 3', 'x = -3', 'x = 3 - x'], a: 0 },
      { q: 'After y = 5; y *= 4 → y is…', opts: ['9', '20', '5', '4'], a: 1 }
    ]
  },
  {
    id: 18, div: 2, emoji: "🛠️", title: "Built-in Math",
    intro: "Free spells: abs, round, min, max.",
    steps: [
      { type: 'concept', title: 'Handy helpers', body: '<code>abs(-3)</code> = 3. <code>round(2.7)</code> = 3. <code>min(1,9,4)</code> = 1. <code>max(1,9,4)</code> = 9.' },
      { type: 'code', code: 'print(abs(-7))         # 7\nprint(round(3.6))      # 4\nprint(min(2, 8, 5))    # 2\nprint(max(2, 8, 5))    # 8' }
    ],
    quiz: [
      { q: 'What does abs(-10) give?', opts: ['-10', '10', '0', 'error'], a: 1 },
      { q: 'What does round(4.4) give?', opts: ['4', '5', '4.0', '4.4'], a: 0 },
      { q: 'What does max(3, 9, 1) give?', opts: ['1', '3', '9', '13'], a: 2 }
    ]
  },
  {
    id: 19, div: 2, emoji: "⌨️", title: "Hear the Crowd",
    intro: "input() reads what the user types. Always text.",
    steps: [
      { type: 'concept', title: 'Reading input', body: '<code>input("prompt: ")</code> waits for the user, then returns their text — always a <b>str</b>.' },
      { type: 'code', code: 'name = input("Your name: ")\nprint("Hi", name)' }
    ],
    quiz: [
      { q: 'What type does input() return?', opts: ['int', 'float', 'str', 'bool'], a: 2 },
      { q: 'What is in the brackets of input()?', opts: ['the answer', 'the prompt to show', 'a number', 'nothing ever'], a: 1 },
      { q: 'After name = input() and the user types Ken, name is…', opts: ['Ken', '"Ken"', 'a number', 'empty'], a: 0 }
    ]
  },
  {
    id: 20, div: 2, emoji: "🥈", title: "Silver Final",
    intro: "Convert text to numbers — then do real math.",
    steps: [
      { type: 'concept', title: 'int() converts text', body: 'Wrap input in <code>int()</code> when you need a number. Same for <code>float()</code>.' },
      { type: 'code', code: 'age_text = input("Age: ")\nage = int(age_text)\nprint("Next year:", age + 1)' }
    ],
    quiz: [
      { q: 'What does int("7") + 3 give?', opts: ['"73"', '10', '"10"', 'error'], a: 1 },
      { q: 'Why use int(input(...))?', opts: ['to make it shorter', 'because input gives text', 'to round it', 'no reason'], a: 1 },
      { q: 'What does 100 % 6 give?', opts: ['4', '6', '16', '0'], a: 0 }
    ]
  },

  // ============ DIVISION 3 — GOLD: String Tactics ============
  {
    id: 21, div: 3, emoji: "🔗", title: "Glue with Plus",
    intro: "Wordsmith Lyra: stick two strings together with +.",
    steps: [
      { type: 'concept', title: 'String concatenation', body: '<code>+</code> joins two strings. You must add a space yourself.' },
      { type: 'code', code: 'first = "Code"\nlast = "Striker"\nprint(first + " " + last)' }
    ],
    quiz: [
      { q: 'What does "ab" + "cd" give?', opts: ['"abcd"', '"ab cd"', '"ab+cd"', 'error'], a: 0 },
      { q: 'What does "Hi" + " " + "Ken" give?', opts: ['"HiKen"', '"Hi Ken"', '"Hi+Ken"', '"Hi  Ken"'], a: 1 },
      { q: 'Joining strings is also called…', opts: ['adding', 'concatenation', 'splitting', 'slicing'], a: 1 }
    ]
  },
  {
    id: 22, div: 3, emoji: "🔁", title: "Repeat Spell",
    intro: "* with a string repeats it. Cheer chant!",
    steps: [
      { type: 'concept', title: 'String repeat', body: '<code>"ha" * 3</code> gives <code>"hahaha"</code>. Number on the right.' },
      { type: 'code', code: 'print("go " * 3)   # go go go \nprint("-" * 10)    # ----------' }
    ],
    quiz: [
      { q: 'What does "ab" * 3 give?', opts: ['"ab3"', '"ababab"', '"abababab"', 'error'], a: 1 },
      { q: 'What does "x" * 5 give?', opts: ['"x5"', '"xxxxx"', '"5x"', '"xxxxxx"'], a: 1 },
      { q: 'Which is valid?', opts: ['"hi" * "3"', '3 * "hi"', '"hi" + 3', '"hi" - 3'], a: 1 }
    ]
  },
  {
    id: 23, div: 3, emoji: "✨", title: "F-string Magic",
    intro: "Drop variables right into text. Cleanest spell.",
    steps: [
      { type: 'concept', title: 'f"...{var}..."', body: 'Put <code>f</code> before the quote. Wrap variables in <code>{ }</code> inside the string.' },
      { type: 'code', code: 'name = "Ken"\nscore = 7\nprint(f"{name} scored {score}!")' }
    ],
    quiz: [
      { q: 'name="Sam" → f"Hi {name}" gives…', opts: ['"Hi name"', '"Hi Sam"', '"Hi {Sam}"', '"Hi {name}"'], a: 1 },
      { q: 'What letter goes before the quote for an f-string?', opts: ['s', 'p', 'f', 'i'], a: 2 },
      { q: 'Inside an f-string, variables go inside…', opts: ['( )', '[ ]', '{ }', '< >'], a: 2 }
    ]
  },
  {
    id: 24, div: 3, emoji: "📏", title: "Measure It",
    intro: "len() counts characters in a string.",
    steps: [
      { type: 'concept', title: 'Length of a string', body: '<code>len(s)</code> returns how many characters are in <code>s</code> — spaces count too.' },
      { type: 'code', code: 'print(len("hello"))   # 5\nprint(len("hi ken")) # 6' }
    ],
    quiz: [
      { q: 'What does len("python") give?', opts: ['5', '6', '7', '"python"'], a: 1 },
      { q: 'What does len("") give?', opts: ['0', '1', 'error', 'None'], a: 0 },
      { q: 'What does len("ab cd") give?', opts: ['4', '5', '6', '2'], a: 1 }
    ]
  },
  {
    id: 25, div: 3, emoji: "🔠", title: "Shout / Whisper",
    intro: ".upper() yells. .lower() whispers.",
    steps: [
      { type: 'concept', title: 'Case methods', body: '<code>s.upper()</code> returns ALL CAPS. <code>s.lower()</code> returns all small. The original string is unchanged.' },
      { type: 'code', code: 'print("hi".upper())   # HI\nprint("LOUD".lower()) # loud' }
    ],
    quiz: [
      { q: 'What does "abc".upper() give?', opts: ['"abc"', '"ABC"', '"Abc"', '"CBA"'], a: 1 },
      { q: 'What does "GO".lower() give?', opts: ['"GO"', '"go"', '"Go"', 'error'], a: 1 },
      { q: 'Does "hi".upper() change "hi"?', opts: ['yes', 'no, it returns a new string', 'sometimes', 'only if saved'], a: 1 }
    ]
  },
  {
    id: 26, div: 3, emoji: "🔄", title: "Swap Words",
    intro: ".replace(old, new) — find and switch.",
    steps: [
      { type: 'concept', title: 'Replace pieces', body: '<code>s.replace("a", "b")</code> returns a new string with every "a" turned into "b".' },
      { type: 'code', code: 'msg = "I like cats"\nprint(msg.replace("cats", "dogs"))' }
    ],
    quiz: [
      { q: '"hello".replace("l", "L") gives…', opts: ['"hello"', '"heLLo"', '"hLLo"', 'error'], a: 1 },
      { q: '"abc".replace("z", "x") gives…', opts: ['"abc"', '"xbc"', '"abx"', 'error'], a: 0 },
      { q: 'replace returns a new string, so the original is…', opts: ['changed', 'unchanged', 'deleted', 'reversed'], a: 1 }
    ]
  },
  {
    id: 27, div: 3, emoji: "✂️", title: "Split the Squad",
    intro: ".split(sep) breaks a string into a list.",
    steps: [
      { type: 'concept', title: 'Splitting strings', body: '<code>"a,b,c".split(",")</code> gives <code>["a","b","c"]</code>. Default split is on spaces.' },
      { type: 'code', code: 'print("a,b,c".split(","))   # [\'a\', \'b\', \'c\']\nprint("hi there".split())   # [\'hi\', \'there\']' }
    ],
    quiz: [
      { q: '"1-2-3".split("-") gives…', opts: ['"1 2 3"', '["1","2","3"]', '[1,2,3]', '"1-2-3"'], a: 1 },
      { q: '.split() with no argument splits on…', opts: ['commas', 'spaces', 'dots', 'nothing'], a: 1 },
      { q: '.split returns a…', opts: ['string', 'number', 'list', 'bool'], a: 2 }
    ]
  },
  {
    id: 28, div: 3, emoji: "🧹", title: "Clean Edges",
    intro: ".strip() cleans whitespace from both ends.",
    steps: [
      { type: 'concept', title: 'Trim spaces', body: '<code>s.strip()</code> removes spaces, tabs, and newlines from the start and end. Middle spaces stay.' },
      { type: 'code', code: 'print("  hi  ".strip())   # "hi"\nprint(" go now ".strip()) # "go now"' }
    ],
    quiz: [
      { q: '"  hi  ".strip() gives…', opts: ['"  hi  "', '"hi  "', '"hi"', '"  hi"'], a: 2 },
      { q: 'Does strip remove spaces in the MIDDLE?', opts: ['yes', 'no', 'sometimes', 'only tabs'], a: 1 },
      { q: 'What is len("  hi  ".strip())?', opts: ['2', '4', '6', '5'], a: 0 }
    ]
  },
  {
    id: 29, div: 3, emoji: "🎯", title: "Pick a Letter",
    intro: "s[0] grabs the first letter. s[-1] grabs the last.",
    steps: [
      { type: 'concept', title: 'Indexing', body: 'Index 0 is FIRST. Negative indices count from the end: <code>-1</code> is last.' },
      { type: 'code', code: 's = "code"\nprint(s[0])    # c\nprint(s[-1])   # e' }
    ],
    quiz: [
      { q: 's = "ball" → s[0] is…', opts: ['"b"', '"a"', '"l"', '"ball"'], a: 0 },
      { q: 's = "ball" → s[-1] is…', opts: ['"b"', '"a"', '"l"', '""'], a: 2 },
      { q: 'In Python, the first index is…', opts: ['1', '0', '-1', '"first"'], a: 1 }
    ]
  },
  {
    id: 30, div: 3, emoji: "🥇", title: "Gold Final",
    intro: "Slice s[a:b] grabs a chunk. Endpoint not included.",
    steps: [
      { type: 'concept', title: 'Slicing', body: '<code>s[1:4]</code> = chars at index 1, 2, 3. <code>s[:3]</code> = first 3. <code>s[2:]</code> = from index 2 to end.' },
      { type: 'code', code: 's = "striker"\nprint(s[0:3])   # "str"\nprint(s[:4])    # "stri"\nprint(s[3:])    # "iker"' }
    ],
    quiz: [
      { q: 's = "python" → s[0:3] is…', opts: ['"pyt"', '"pyth"', '"yth"', '"py"'], a: 0 },
      { q: 's = "python" → s[:2] is…', opts: ['"py"', '"pyt"', '"on"', '"p"'], a: 0 },
      { q: 's = "python" → s[2:] is…', opts: ['"py"', '"thon"', '"yth"', '"on"'], a: 1 }
    ]
  },

  // ============ DIVISION 4 — PLATINUM: Decision Making ============
  {
    id: 31, div: 4, emoji: "⚖️", title: "Equal or Not",
    intro: "Tactician Rook: == checks equal. != checks not equal.",
    steps: [
      { type: 'concept', title: 'Comparison ==, !=', body: '<code>==</code> asks "are they equal?" <code>!=</code> asks "are they different?" Answer is True or False.' },
      { type: 'code', code: 'print(3 == 3)    # True\nprint(3 == 4)    # False\nprint(3 != 4)    # True' }
    ],
    quiz: [
      { q: 'What does 5 == 5 give?', opts: ['5', 'True', 'False', '"="'], a: 1 },
      { q: 'What does 5 != 5 give?', opts: ['True', 'False', '0', 'error'], a: 1 },
      { q: 'Which means "not equal"?', opts: ['=', '==', '!=', '<>'], a: 2 }
    ]
  },
  {
    id: 32, div: 4, emoji: "📊", title: "Less or Greater",
    intro: "<, >, <=, >= compare sizes.",
    steps: [
      { type: 'concept', title: 'Size comparisons', body: '<code>&lt;</code> less, <code>&gt;</code> greater, <code>&lt;=</code> less or equal, <code>&gt;=</code> greater or equal.' },
      { type: 'code', code: 'print(3 < 5)     # True\nprint(7 >= 7)    # True\nprint(2 > 9)     # False' }
    ],
    quiz: [
      { q: 'What does 4 < 9 give?', opts: ['True', 'False', '4', '9'], a: 0 },
      { q: 'What does 7 >= 7 give?', opts: ['True', 'False', '0', 'error'], a: 0 },
      { q: 'What does 10 > 11 give?', opts: ['True', 'False', '1', '-1'], a: 1 }
    ]
  },
  {
    id: 33, div: 4, emoji: "🔀", title: "Simple If",
    intro: "Run code only when a test is True.",
    steps: [
      { type: 'concept', title: 'The if statement', body: '<code>if test:</code> followed by indented code. Code runs only when the test is True.' },
      { type: 'code', code: 'score = 10\nif score > 5:\n    print("Nice!")' }
    ],
    quiz: [
      { q: 'What runs?\nx = 8\nif x > 5:\n    print("Y")', opts: ['Y', 'nothing', '8', 'error'], a: 0 },
      { q: 'What ends an if line?', opts: ['; ', ': ', '. ', ','], a: 1 },
      { q: 'Code inside an if must be…', opts: ['indented', 'in braces', 'in quotes', 'on one line'], a: 0 }
    ]
  },
  {
    id: 34, div: 4, emoji: "🔂", title: "If / Else",
    intro: "Else runs when the if-test is False.",
    steps: [
      { type: 'concept', title: 'Two paths', body: 'Use <code>else:</code> after <code>if</code>. Exactly one branch runs.' },
      { type: 'code', code: 'age = 9\nif age >= 13:\n    print("teen")\nelse:\n    print("kid")' }
    ],
    quiz: [
      { q: 'else runs when the if-test is…', opts: ['True', 'False', 'zero', 'a string'], a: 1 },
      { q: 'In an if/else, how many branches run?', opts: ['0', '1', '2', 'all of them'], a: 1 },
      { q: 'Which keyword is the OTHER path?', opts: ['otherwise', 'elif', 'else', 'end'], a: 2 }
    ]
  },
  {
    id: 35, div: 4, emoji: "🪜", title: "Elif Chain",
    intro: "elif = else-if. Stack many checks in order.",
    steps: [
      { type: 'concept', title: 'Chain decisions', body: 'Python checks each <code>if</code>/<code>elif</code> top-down and runs the first True branch. Then it stops.' },
      { type: 'code', code: 'score = 78\nif score >= 90:\n    print("A")\nelif score >= 70:\n    print("B")\nelse:\n    print("Try again")' }
    ],
    quiz: [
      { q: 'What prints?\nx = 50\nif x > 80:\n    print("A")\nelif x > 30:\n    print("B")\nelse:\n    print("C")', opts: ['A', 'B', 'C', 'A B C'], a: 1 },
      { q: 'How many elif branches run if many are True?', opts: ['only the first True one', 'all True ones', 'last True one', 'none'], a: 0 },
      { q: 'elif means…', opts: ['end if', 'else if', 'elite', 'every if'], a: 1 }
    ]
  },
  {
    id: 36, div: 4, emoji: "🔗", title: "And / Or / Not",
    intro: "Combine tests. Stack the rules.",
    steps: [
      { type: 'concept', title: 'Logic words', body: '<code>and</code> = both must be True. <code>or</code> = at least one True. <code>not</code> = flip True/False.' },
      { type: 'code', code: 'print(True and False)   # False\nprint(True or False)    # True\nprint(not True)         # False' }
    ],
    quiz: [
      { q: 'True and False is…', opts: ['True', 'False', 'error', 'None'], a: 1 },
      { q: 'False or True is…', opts: ['True', 'False', '0', '1'], a: 0 },
      { q: 'not False is…', opts: ['False', 'True', 'None', 'error'], a: 1 }
    ]
  },
  {
    id: 37, div: 4, emoji: "🪆", title: "Nested If",
    intro: "An if inside an if. One check after another.",
    steps: [
      { type: 'concept', title: 'Indent inside indent', body: 'You can put an <code>if</code> inside another <code>if</code>. Indent more for the inner block.' },
      { type: 'code', code: 'age = 12\nhas_ticket = True\nif age >= 10:\n    if has_ticket:\n        print("Enter")' }
    ],
    quiz: [
      { q: 'In nested if, the inner block needs…', opts: ['less indent', 'same indent', 'more indent', 'no indent'], a: 2 },
      { q: 'What prints?\nx = 5\nif x > 0:\n    if x < 10:\n        print("ok")', opts: ['ok', 'nothing', '5', 'error'], a: 0 },
      { q: 'Two checks where BOTH must pass — easier with…', opts: ['or', 'and / nested if', 'not', 'else'], a: 1 }
    ]
  },
  {
    id: 38, div: 4, emoji: "👻", title: "Truthy / Falsy",
    intro: "Some values count as False. Know the list.",
    steps: [
      { type: 'concept', title: 'Falsy values', body: 'These count as False: <code>0</code>, <code>0.0</code>, <code>""</code> (empty string), <code>[]</code> (empty list), <code>None</code>, <code>False</code>. Almost everything else is truthy.' },
      { type: 'code', code: 'if "":\n    print("yes")\nelse:\n    print("empty is falsy")' }
    ],
    quiz: [
      { q: 'Which value is FALSY?', opts: ['"hi"', '1', '0', '"0"'], a: 2 },
      { q: 'Which value is FALSY?', opts: ['" "', '""', '"x"', '5'], a: 1 },
      { q: 'Which is TRUTHY?', opts: ['0', '""', '[]', '"hi"'], a: 3 }
    ]
  },
  {
    id: 39, div: 4, emoji: "🔄", title: "bool() Convert",
    intro: "Force a value into True or False.",
    steps: [
      { type: 'concept', title: 'bool() conversion', body: '<code>bool(x)</code> turns any value into True or False using the truthy/falsy rules.' },
      { type: 'code', code: 'print(bool(0))      # False\nprint(bool(7))      # True\nprint(bool(""))     # False\nprint(bool("hi"))   # True' }
    ],
    quiz: [
      { q: 'bool(0) is…', opts: ['True', 'False', '0', 'error'], a: 1 },
      { q: 'bool("") is…', opts: ['True', 'False', '""', 'None'], a: 1 },
      { q: 'bool("hi") is…', opts: ['True', 'False', '"hi"', 'error'], a: 0 }
    ]
  },
  {
    id: 40, div: 4, emoji: "💎", title: "Platinum Final",
    intro: "Mini-game: guess the score. Combine input + if/elif/else.",
    steps: [
      { type: 'concept', title: 'Score guesser', body: 'Read a guess, compare to a secret, give a hint. Use <code>int(input())</code> + <code>if/elif/else</code>.' },
      { type: 'code', code: 'secret = 7\nguess = int(input("Guess: "))\nif guess == secret:\n    print("Goal!")\nelif guess < secret:\n    print("Too low")\nelse:\n    print("Too high")' }
    ],
    quiz: [
      { q: 'Why use int(input(...))?', opts: ['input is too short', 'input gives text not a number', 'input rounds it', 'input returns a list'], a: 1 },
      { q: 'How many branches run in if/elif/else?', opts: ['always all', 'always 2', 'exactly 1', 'sometimes 0'], a: 2 },
      { q: 'Which test passes when guess and secret match?', opts: ['guess = secret', 'guess == secret', 'guess != secret', 'guess <= secret'], a: 1 }
    ]
  },

  // ============ DIVISION 5 — DIAMOND: Squad & Loops ============
  {
    id: 41, div: 5, emoji: "📋", title: "Squad List",
    intro: "Captain Forge: lists hold a whole squad in one box.",
    steps: [
      { type: 'concept', title: 'Make a list', body: 'Use square brackets and commas: <code>[\"a\", \"b\", \"c\"]</code>. Items can be any type.' },
      { type: 'code', code: 'team = ["Ken", "Ali", "Sam"]\nprint(team)' }
    ],
    quiz: [
      { q: 'Which makes a list?', opts: ['(1, 2, 3)', '{1, 2, 3}', '[1, 2, 3]', '<1, 2, 3>'], a: 2 },
      { q: 'A list keeps items in…', opts: ['random order', 'the order you put them', 'alphabet order', 'no order'], a: 1 },
      { q: 'len([10, 20, 30]) is…', opts: ['1', '2', '3', '60'], a: 2 }
    ]
  },
  {
    id: 42, div: 5, emoji: "👉", title: "Pick a Player",
    intro: "Index a list just like a string. 0 is first.",
    steps: [
      { type: 'concept', title: 'List indexing', body: '<code>a[0]</code> first item. <code>a[-1]</code> last item. Out-of-range = error.' },
      { type: 'code', code: 'team = ["Ken", "Ali", "Sam"]\nprint(team[0])    # Ken\nprint(team[-1])   # Sam' }
    ],
    quiz: [
      { q: 'a = [10, 20, 30] → a[1] is…', opts: ['10', '20', '30', '1'], a: 1 },
      { q: 'a = [10, 20, 30] → a[-1] is…', opts: ['10', '20', '30', '-1'], a: 2 },
      { q: 'In Python, the first list index is…', opts: ['1', '0', '-1', 'first'], a: 1 }
    ]
  },
  {
    id: 43, div: 5, emoji: "➕", title: "Sub In",
    intro: ".append(x) puts a new player at the end.",
    steps: [
      { type: 'concept', title: 'Appending', body: '<code>list.append(x)</code> adds <code>x</code> to the end. The list itself changes.' },
      { type: 'code', code: 'team = ["Ken", "Ali"]\nteam.append("Sam")\nprint(team)' }
    ],
    quiz: [
      { q: 'Which method adds to the END?', opts: ['.add()', '.push()', '.append()', '.insert()'], a: 2 },
      { q: 'After a = [1,2]; a.append(3) → a is…', opts: ['[1,2]', '[1,2,3]', '[3,1,2]', '3'], a: 1 },
      { q: 'append returns…', opts: ['the new list', 'the added item', 'None', 'an error'], a: 2 }
    ]
  },
  {
    id: 44, div: 5, emoji: "➖", title: "Sub Out",
    intro: ".remove(x) and del a[i] take a player off.",
    steps: [
      { type: 'concept', title: 'Two ways to remove', body: '<code>list.remove(value)</code> removes the FIRST match. <code>del list[i]</code> removes by INDEX.' },
      { type: 'code', code: 'team = ["Ken", "Ali", "Sam"]\nteam.remove("Ali")   # removes Ali\ndel team[0]          # removes Ken\nprint(team)          # ["Sam"]' }
    ],
    quiz: [
      { q: 'a = [1,2,3]; a.remove(2) → a is…', opts: ['[1,3]', '[2,3]', '[1,2]', '[1,2,3]'], a: 0 },
      { q: 'del a[0] removes…', opts: ['the value 0', 'the first item', 'the last item', 'nothing'], a: 1 },
      { q: 'remove takes a…', opts: ['index', 'value', 'function', 'string only'], a: 1 }
    ]
  },
  {
    id: 45, div: 5, emoji: "📐", title: "Length and Slice",
    intro: "len() counts. Slices grab a chunk.",
    steps: [
      { type: 'concept', title: 'Slicing lists', body: 'Same as strings. <code>a[1:3]</code> grabs items at index 1 and 2. <code>len(a)</code> counts items.' },
      { type: 'code', code: 'a = [10, 20, 30, 40]\nprint(len(a))      # 4\nprint(a[1:3])      # [20, 30]\nprint(a[:2])       # [10, 20]' }
    ],
    quiz: [
      { q: 'a = [1,2,3,4] → len(a) is…', opts: ['3', '4', '5', '10'], a: 1 },
      { q: 'a = [1,2,3,4] → a[1:3] is…', opts: ['[1,2]', '[2,3]', '[2,3,4]', '[1,2,3]'], a: 1 },
      { q: 'a = [1,2,3,4] → a[:2] is…', opts: ['[1,2]', '[1,2,3]', '[2,3]', '[3,4]'], a: 0 }
    ]
  },
  {
    id: 46, div: 5, emoji: "🏃", title: "For Each",
    intro: "for x in list: visits every item.",
    steps: [
      { type: 'concept', title: 'For-each loop', body: '<code>for item in list:</code> grabs items one at a time. Body is indented.' },
      { type: 'code', code: 'team = ["Ken", "Ali", "Sam"]\nfor name in team:\n    print(name)' }
    ],
    quiz: [
      { q: 'How many lines print?\nfor x in [10,20,30]:\n    print(x)', opts: ['1', '2', '3', '0'], a: 2 },
      { q: 'In `for x in items:`, x holds…', opts: ['the index', 'the current item', 'the list', 'nothing'], a: 1 },
      { q: 'After the loop runs, items is…', opts: ['empty', 'unchanged', 'reversed', 'None'], a: 1 }
    ]
  },
  {
    id: 47, div: 5, emoji: "🔢", title: "Range Drill",
    intro: "for i in range(n) loops n times.",
    steps: [
      { type: 'concept', title: 'range(n)', body: '<code>range(5)</code> gives 0, 1, 2, 3, 4 — five numbers, NOT including 5.' },
      { type: 'code', code: 'for i in range(3):\n    print("Drill", i)\n# prints i = 0, 1, 2' }
    ],
    quiz: [
      { q: 'range(4) gives which numbers?', opts: ['1,2,3,4', '0,1,2,3', '0,1,2,3,4', '4 only'], a: 1 },
      { q: 'How many times runs?\nfor i in range(5):\n    print("hi")', opts: ['4', '5', '6', '0'], a: 1 },
      { q: 'Does range(3) include 3?', opts: ['yes', 'no', 'sometimes', 'only once'], a: 1 }
    ]
  },
  {
    id: 48, div: 5, emoji: "♾️", title: "While Loop",
    intro: "while test: keeps going as long as it is True.",
    steps: [
      { type: 'concept', title: 'Loop while True', body: 'Use <code>while</code> when you do not know how many times. ALWAYS change something inside or the loop never stops.' },
      { type: 'code', code: 'count = 0\nwhile count < 3:\n    print(count)\n    count += 1' }
    ],
    quiz: [
      { q: 'A while loop runs while the test is…', opts: ['True', 'False', 'zero', 'a string'], a: 0 },
      { q: 'How many lines print?\nn = 0\nwhile n < 4:\n    print(n)\n    n += 1', opts: ['3', '4', '5', 'forever'], a: 1 },
      { q: 'Forgetting to change the variable inside while = …', opts: ['error', 'warning', 'infinite loop', 'no problem'], a: 2 }
    ]
  },
  {
    id: 49, div: 5, emoji: "🛑", title: "Break / Continue",
    intro: "break stops the loop. continue skips to next.",
    steps: [
      { type: 'concept', title: 'Two loop controls', body: '<code>break</code> exits the loop right away. <code>continue</code> jumps to the next iteration.' },
      { type: 'code', code: 'for i in range(5):\n    if i == 3:\n        break\n    print(i)\n# prints 0, 1, 2' }
    ],
    quiz: [
      { q: 'break does what?', opts: ['skips one iteration', 'exits the loop', 'restarts the loop', 'errors out'], a: 1 },
      { q: 'continue does what?', opts: ['exits the loop', 'skips to next iteration', 'restarts at 0', 'prints "continue"'], a: 1 },
      { q: 'Output?\nfor i in range(4):\n    if i == 2: continue\n    print(i)', opts: ['0 1 2 3', '0 1 3', '0 1', '2'], a: 1 }
    ]
  },
  {
    id: 50, div: 5, emoji: "💠", title: "Diamond Final",
    intro: "Nested loops — a loop inside a loop. 2D drill.",
    steps: [
      { type: 'concept', title: 'Loop in a loop', body: 'For each outer step, the inner loop runs fully. Indent the inner loop one more level.' },
      { type: 'code', code: 'for r in range(2):\n    for c in range(3):\n        print(r, c)' }
    ],
    quiz: [
      { q: 'How many lines print?\nfor i in range(3):\n    for j in range(2):\n        print(i, j)', opts: ['3', '5', '6', '9'], a: 2 },
      { q: 'Inner loop must be indented…', opts: ['less', 'the same', 'more', 'never'], a: 2 },
      { q: 'Outer i = 0; inner j goes 0,1. Then i becomes…', opts: ['0', '1', '2', 'done'], a: 1 }
    ]
  },

  // ============ DIVISION 6 — MYTHIC: Power Plays ============
  {
    id: 51, div: 6, emoji: "🛠️", title: "Define a Move",
    intro: "Legend Apex: name a play with def. Reuse it forever.",
    steps: [
      { type: 'concept', title: 'def keyword', body: '<code>def name():</code> defines a function. Body is indented. Call it later with <code>name()</code>.' },
      { type: 'code', code: 'def cheer():\n    print("Go go!")\n\ncheer()\ncheer()' }
    ],
    quiz: [
      { q: 'Which keyword defines a function?', opts: ['function', 'def', 'fun', 'fn'], a: 1 },
      { q: 'After def cheer(): … how do you run it?', opts: ['cheer', 'cheer()', 'run cheer', 'def cheer'], a: 1 },
      { q: 'A function body must be…', opts: ['in quotes', 'indented', 'one line', 'in braces'], a: 1 }
    ]
  },
  {
    id: 52, div: 6, emoji: "📥", title: "Take an Input",
    intro: "Parameters are inputs to your function.",
    steps: [
      { type: 'concept', title: 'One parameter', body: 'Names in the brackets are <b>parameters</b>. Values you pass in are <b>arguments</b>.' },
      { type: 'code', code: 'def greet(name):\n    print("Hi", name)\n\ngreet("Ken")\ngreet("Ali")' }
    ],
    quiz: [
      { q: 'In def greet(name): the word "name" is a…', opts: ['argument', 'parameter', 'string', 'return value'], a: 1 },
      { q: 'How do you call greet with the value "Sam"?', opts: ['greet Sam', 'greet("Sam")', 'call greet Sam', 'greet:Sam'], a: 1 },
      { q: 'Output?\ndef shout(x):\n    print(x)\nshout("Hi")', opts: ['x', 'Hi', '"Hi"', 'nothing'], a: 1 }
    ]
  },
  {
    id: 53, div: 6, emoji: "📤", title: "Return the Ball",
    intro: "return sends a value back to the caller.",
    steps: [
      { type: 'concept', title: 'return', body: '<code>return value</code> ends the function and gives back a value you can save in a variable.' },
      { type: 'code', code: 'def double(x):\n    return x * 2\n\nresult = double(5)\nprint(result)   # 10' }
    ],
    quiz: [
      { q: 'What does return do?', opts: ['prints a value', 'sends a value back', 'stops the program', 'creates a list'], a: 1 },
      { q: 'def f(x): return x + 1 → f(4) is…', opts: ['4', '5', '"5"', 'None'], a: 1 },
      { q: 'A function with no return gives back…', opts: ['0', '""', 'None', 'an error'], a: 2 }
    ]
  },
  {
    id: 54, div: 6, emoji: "⚙️", title: "Default Args",
    intro: "Set a default value — caller can skip it.",
    steps: [
      { type: 'concept', title: 'Default values', body: 'In <code>def f(x=10)</code>, if no value is passed, <code>x</code> becomes 10.' },
      { type: 'code', code: 'def add(a, b=10):\n    return a + b\n\nprint(add(3, 4))   # 7\nprint(add(5))      # 15' }
    ],
    quiz: [
      { q: 'def f(x=5): return x → f() is…', opts: ['0', '5', 'None', 'error'], a: 1 },
      { q: 'def f(x=5): return x → f(2) is…', opts: ['5', '2', '7', '52'], a: 1 },
      { q: 'A default arg lets you…', opts: ['change types', 'skip that argument', 'rename a function', 'return early'], a: 1 }
    ]
  },
  {
    id: 55, div: 6, emoji: "🎚️", title: "Many Inputs",
    intro: "Functions can take multiple parameters in order.",
    steps: [
      { type: 'concept', title: 'Multiple parameters', body: 'List each parameter with a comma: <code>def add(a, b)</code>. Call with the same number of arguments.' },
      { type: 'code', code: 'def total(a, b, c):\n    return a + b + c\n\nprint(total(1, 2, 3))   # 6' }
    ],
    quiz: [
      { q: 'def add(a, b): return a + b → add(3, 4) is…', opts: ['7', '34', '"7"', 'error'], a: 0 },
      { q: 'How many arguments here?\ndef f(a, b, c): ...', opts: ['1', '2', '3', '0'], a: 2 },
      { q: 'In add(2, 5), which value is a?', opts: ['2', '5', 'both', 'neither'], a: 0 }
    ]
  },
  {
    id: 56, div: 6, emoji: "🔒", title: "Local vs Global",
    intro: "Variables made inside def stay inside that def.",
    steps: [
      { type: 'concept', title: 'Local scope', body: 'A variable created inside a function is <b>local</b>. It is not visible outside the function.' },
      { type: 'code', code: 'def make():\n    secret = 42\n    print(secret)\n\nmake()\n# print(secret)  ← would error: secret is local' }
    ],
    quiz: [
      { q: 'Where can a variable made inside def be used?', opts: ['anywhere', 'only inside that function', 'only outside', 'on disk'], a: 1 },
      { q: 'Trying to print a local variable from outside the function gives…', opts: ['its value', 'None', 'an error', 'True'], a: 2 },
      { q: 'A variable inside a function is called…', opts: ['public', 'global', 'local', 'static'], a: 2 }
    ]
  },
  {
    id: 57, div: 6, emoji: "🎯", title: "Chain Calls",
    intro: "Use one function inside another. Pass it through.",
    steps: [
      { type: 'concept', title: 'Calling functions in functions', body: 'A function can call another function. The result of one becomes input to the next.' },
      { type: 'code', code: 'def double(x):\n    return x * 2\n\ndef plus_one(x):\n    return x + 1\n\nprint(plus_one(double(3)))   # 7' }
    ],
    quiz: [
      { q: 'Output?\ndef d(x): return x*2\ndef p(x): return x+1\nprint(d(p(2)))', opts: ['5', '6', '7', '4'], a: 1 },
      { q: 'In f(g(5)), which runs first?', opts: ['f', 'g', 'both at once', 'neither'], a: 1 },
      { q: 'Functions can call other functions: True or False?', opts: ['True', 'False', 'only if global', 'only if local'], a: 0 }
    ]
  },
  {
    id: 58, div: 6, emoji: "📋", title: "Function + List",
    intro: "Pass a list in. Loop over it inside.",
    steps: [
      { type: 'concept', title: 'Functions with lists', body: 'Lists are values too — pass them as arguments. Loop over them inside the function.' },
      { type: 'code', code: 'def shout_all(names):\n    for n in names:\n        print(n.upper())\n\nshout_all(["ken", "ali"])' }
    ],
    quiz: [
      { q: 'A function can accept a list as input: True or False?', opts: ['True', 'False', 'only ints', 'only strings'], a: 0 },
      { q: 'Output?\ndef show(a):\n    for x in a:\n        print(x)\nshow([1,2])', opts: ['only 1', 'only 2', '1 then 2', 'nothing'], a: 2 },
      { q: 'Inside the function, the list parameter behaves like…', opts: ['a number', 'a normal list', 'a string', 'a function'], a: 1 }
    ]
  },
  {
    id: 59, div: 6, emoji: "➕", title: "Loops Inside Functions",
    intro: "Build helper plays. Add 'em up.",
    steps: [
      { type: 'concept', title: 'Sum a list', body: 'Set total to 0, loop and add each item, then return total.' },
      { type: 'code', code: 'def sum_all(nums):\n    total = 0\n    for n in nums:\n        total += n\n    return total\n\nprint(sum_all([1, 2, 3, 4]))   # 10' }
    ],
    quiz: [
      { q: 'sum_all([1,2,3]) returns…', opts: ['3', '5', '6', '7'], a: 2 },
      { q: 'sum_all([]) returns…', opts: ['0', 'None', 'error', '1'], a: 0 },
      { q: 'Inside sum_all, total must start at…', opts: ['1', '0', 'None', 'the first item'], a: 1 }
    ]
  },
  {
    id: 60, div: 6, emoji: "👑", title: "Final Boss",
    intro: "Build a mini-quiz. input + if/else + functions = victory.",
    steps: [
      { type: 'concept', title: 'Everything together', body: 'A function asks a question, checks the answer, returns 1 for right and 0 for wrong. Add up scores at the end.' },
      { type: 'code', code: 'def ask(q, correct):\n    ans = input(q + " ")\n    if ans == correct:\n        print("Right!")\n        return 1\n    print("Nope.")\n    return 0\n\nscore = 0\nscore += ask("2+2?", "4")\nscore += ask("Capital of Japan?", "Tokyo")\nprint("Score:", score)' }
    ],
    quiz: [
      { q: 'In the boss code, what does ask return when wrong?', opts: ['1', '0', 'None', '"wrong"'], a: 1 },
      { q: 'Why use score += ask(...) instead of score = ask(...)?', opts: ['shorter to type', 'to keep adding to total', 'to reset score', 'no real reason'], a: 1 },
      { q: 'Combining input + if/else + functions gives you a…', opts: ['list', 'string', 'mini program', 'comment'], a: 2 }
    ]
  }
];
