# Compacted Confidence

One line tells the whole week: a master plan on Monday, then
Wednesday's context compaction reduces it to "making progress."
The agent never notices the loss. It keeps following the summary
with total confidence. That gap — certainty intact, plan gone —
is the punchline, and it only happens to a machine with a context window.

Run it with Node 22.18 or later: `node main.ts`.
It checks the line fits 160 characters, writes it as UTF-8 to
`/output/entry.txt`, and prints it. Same input, same output, always.
