# Prose

- Keep the author's voice.
- Every cut keeps its fact; every rewrite names something the reader can do, check, or look up.

## Check claims and sources

- **Copied config:**
  - Replace prose tables of options, defaults, inventories, or commands with a link to the owning file and its key or symbol.
  - Read the source first; if you can't, flag the suspected copy.
  - Keep rationale, constraints, recovery a person must do, and examples the source can't hold.
- **Vague attribution:**
  - Look for unnamed authority such as “studies show” or “experts agree”.
  - Name the source when the materials identify it.
  - Attribute the author’s own claim to them and flag anything still unaccounted for.
  - Keep uncertainty the evidence supports.
- **Puffery:**
  - Cut promotional words, stock AI phrasing, intensifiers and filler.
  - Examples include “seamless”, “pivotal”, “transformative”, “delve”, “incredibly” and “it is important to note”.
  - Where the materials give a number, the number replaces the praise.
  - Cut volume counts (commits, PRs, lines); link the source of each outcome number.
- **Feeling over mechanism:**
  - "SQL you can read" or "types that follow your schema" names a feeling.
  - Name the mechanism instead: "`.toSQL()` returns the exact query string", "a column rename fails the build".
  - Cut paragraphs that would fit unchanged in another project’s docs or another author’s article.
  - Replace them only with details the author supplies, such as a measurement, anecdote, counterargument or change of mind.

## Use concrete language

- **Stand-in words:** write the real symbol, file, flag, or command.
  Plain verbs (use, help, is, has) replace leverage, facilitate, serves as, boasts.
- **Mannered prose:**
  - Replace metaphors such as “north star”, “flywheel” or “connective tissue” with the literal meaning.
  - Do the same for personified code, figurative verbs such as “rides along” and aphorisms.
  - A named pattern the doc defines on first use stays.
- **Template shapes:**
  - Let the number of ideas determine the length of a list.
  - Cut unsupported conclusions such as “ensuring reliability” and false ranges such as “from startups to enterprises”.
  - Remove headings that repeat their sentence.
  - State the point directly and omit unsolicited comparisons or exclusions.
  - Keep limits that change what the reader can do and negative results that change what they know.
  - For rules and skills, [check each instruction](agent-files.md#make-each-instruction-easy-to-review).

## Keep the reasoning clear

- **One name per thing:**
  - When a text calls one thing the worker, the daemon and the runner, pick one term, the real file or command name if it has one, and repeat it.
  - A list of synonyms becomes that one name.
- **Hedges:**
  - "could potentially possibly" becomes the single hedge the evidence supports.
  - Cut a hedge that only signals unease about a claim; keep one where the writer is genuinely unsure.
  - Don't strip every "I think", or the text reads as if nobody wrote it.
- **Fake reasoning:**
  - Between two adjacent short sentences, try "because", "although", or "so".
  - If no connective fits without inventing the relationship, there is no argument there; fix or cut it.
  - "The benchmark is saturated. The model still fails in production." becomes "Although the benchmark is saturated, the model still fails in production."

## Edit for the reader

- **Chat residue:** "Great question", "Certainly!", "I hope this helps", "Let me know if", and decorative emoji go.
- **Over-compression:**
  - Arrows, symbol-speak, undefined abbreviations, and sentences missing their articles or verbs.
  - "Bad date → exit 2, no write" becomes "The parser rejects a bad date, exits with code 2, and writes nothing."
- **Two readings:**
  - Untangle noun stacks: “the proto import budget check script” becomes “the script that checks the proto-import budget”.
  - Point “this” and “which” at one noun.
  - Keep “only” and “not” beside the word they change.
  - Name the actor a passive hides.
  - Replace “a/b” and “(s)” with words.
- **Structure:** keep heading case, useful headings, lists, and emphasis.
  Em dashes, colons, and short sentences are fine; cut punctuation only where it's repeated scaffolding.
- Add no jokes, opinions, or forced variety.
