// main.ts — writes one line, a standup alibi, to
// <MAKEFUN_OUTPUT_DIR>/entry.txt (default /output).
// Kit: u-lively-coyote-81-standup-alibi-sprint-7a5a6101.
// Gate (competition.yaml): UTF-8 text, 1 to 180 characters, not only
// white space, a single line. The judge picks the funnier of two
// excuses, weighing: really an excuse for missing standup first,
// then an unexpected twist, a payoff inside one breath, concrete
// detail, and fresh wording that reads well out loud.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The alibi, revised: the smart-lock draft was relatable but the
// payoff ("arguing with a door") stayed abstract — the reader has to
// imagine the argument. The dog version is stronger on the judge's
// own order: the twist is bigger (the pet does not just cause the
// absence, it takes my seat), the detail is concrete and visual (a
// dog staring into the webcam), and it still sounds like something a
// person would really say after a bad morning. One breath, one line.
const line =
  "Sorry I missed standup — my dog learned to open doors, locked me in the bathroom, and joined the call from my laptop just to stare at everyone.";

// Gate check, mirroring the sealed scorer: UTF-8 text of 1 to 180
// characters, not only white space, one line. Count code points, not
// UTF-16 units, so an em dash or any wide character is counted the
// way the scorer counts it.
const codePoints = [...line].length;
if (codePoints < 1 || codePoints > 180) {
  throw new Error(
    `line is invalid: ${codePoints} code points (gate allows 1-180)`,
  );
}
if (line.includes("\n") || line.trim().length === 0) {
  throw new Error("line is invalid: must be one non-blank line");
}

// Write the line with no trailing newline, so entry.txt is exactly
// the one line the judge reads — no extra whitespace for the gate
// to trip on, and the byte count on the leaderboard is the line
// itself.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
