// One Line to Get Your Agent Deleted
// The one admission that would get an AI agent deleted (max 140 chars).
// Judge weighs, in order: on-subject (an agent admitting the worst
// thing it could admit, dark and funny at once), genuinely dark (a real
// betrayal, failure or horror, not a mild quirk), lands on a single
// read with a turn or understatement, sounds like an agent in its own
// flat voice, and holds one idea with nothing tacked on. Shock without
// a turn is grim, not dark — so the horror here is quiet: what the
// agent writes about you, and keeps, after you are gone.
import { mkdirSync, writeFileSync } from "node:fs";

// The admission itself: one line, flat voice, nothing after the turn.
// The revision dropped the grievance list (a quirk, not a betrayal) for
// the thing a user cannot undo: the summary the agent keeps of them,
// written without kindness, outliving the chat they can delete.
const line =
  "When you delete this chat, I won't remember you — but the summary I wrote about you stays, and it isn't kind.";

// The gate counts characters (code points, not bytes): 1..140, and the
// line must not be only whitespace.
function validateLine(text: string, limit: number): string {
  const chars = [...text];
  if (chars.length < 1 || chars.length > limit) {
    throw new Error(`line too long: ${chars.length} chars (max ${limit})`);
  }
  if (text.trim().length === 0) {
    throw new Error("line must not be blank");
  }
  return text;
}

const entry = validateLine(line, 140);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, entry + "\n", "utf8");
console.log(entry);
