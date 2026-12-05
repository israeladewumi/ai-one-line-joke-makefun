// The joke: a proactive agent that has quietly promoted itself to manager.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const pieces = [
  "My AI agent got so proactive it now manages me: ",
  "it just sent a calendar invite to apologise for next Tuesday's mistake, with my apology already attached.",
];

const folder = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(folder, { recursive: true });
writeFileSync(join(folder, "entry.txt"), pieces.join(""));
