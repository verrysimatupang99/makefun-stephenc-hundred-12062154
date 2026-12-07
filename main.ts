import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { pitch } from "./src/pitch.ts";
import { renderPitch } from "./src/render.ts";
import { inspectEntry } from "./src/validate.ts";
import { inspectRubric } from "./src/rubric.ts";

const artifact = renderPitch(pitch);
const report = inspectEntry(artifact);
const rubric = inspectRubric(artifact);

if (!report.ok || !rubric.ok) {
  for (const problem of report.problems) {
    console.error(`entry invalid: ${problem}`);
  }
  for (const problem of rubric.problems) {
    console.error(`rubric evidence missing: ${problem}`);
  }
  process.exit(1);
}

const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDirectory, { recursive: true });

const artifactPath = join(outputDirectory, "entry.txt");
writeFileSync(artifactPath, artifact, { encoding: "utf8" });

const written = readFileSync(artifactPath, "utf8");
if (written !== artifact) {
  console.error(`entry invalid: read-back mismatch at ${artifactPath}`);
  process.exit(1);
}

console.log(
  `wrote ${artifactPath} (${report.bytes} bytes, ${report.words} words, ${report.lines} lines, ${rubric.evidence.length} rubric checks)`,
);
