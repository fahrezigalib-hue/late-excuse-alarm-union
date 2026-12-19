// One Line: The Funniest Excuse for Being Late to Work — make.fun one-liner entry.
// Writes the entry line to entry.txt in MAKEFUN_OUTPUT_DIR (or /output).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY_LINE = "Sorry I'm late — my alarm clock unionized, and its first demand was a snooze button with feelings.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY_LINE + "\n", "utf8");
