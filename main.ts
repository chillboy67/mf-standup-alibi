import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Standup Alibi Sprint: a one-line excuse for missing the morning
// standup, with a twist nobody sees coming, under 180 characters.
// The cat does not just cause the absence — she gets promoted.
const entry =
  "Missed standup: my cat sat on my laptop during the join call and has now been promoted to scrum master. She says the sprint is fine. I believe her.";

// No trailing newline: the gate counts every character, and the
// excuse has to fit in one line with nothing extra attached.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(`Wrote entry (${entry.length} chars) to ${join(outDir, "entry.txt")}`);
