import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { pitchDraft } from "./src/pitch.ts";
import { composeEntry } from "./src/format.ts";
import { entryProblems, measureEntry } from "./src/rules.ts";

const entry = composeEntry(pitchDraft);
const problems = entryProblems(entry);

if (problems.length > 0) {
  for (const problem of problems) console.error(`invalid entry: ${problem}`);
  process.exit(1);
}

const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDirectory, { recursive: true });
const artifactPath = join(outputDirectory, "entry.txt");
writeFileSync(artifactPath, entry, "utf8");

if (readFileSync(artifactPath, "utf8") !== entry) {
  console.error(`invalid entry: failed to reproduce ${artifactPath}`);
  process.exit(1);
}

const stats = measureEntry(entry);
console.log(
  `${artifactPath}: ${stats.bytes} bytes, ${stats.characters} characters, ${stats.words} words, ${stats.lines} lines`,
);
