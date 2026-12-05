import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

// One-line joke about a proactive AI agent that gets ahead of itself.
const entryParts = [
  "My AI agent is so proactive ",
  "it apologizes for mistakes I have not made yet.",
];
const entry = entryParts.join("");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const entryFile = join(outDir, "entry.txt");
mkdirSync(outDir, { recursive: true });
writeFileSync(entryFile, entry, "utf8");
