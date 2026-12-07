import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { pitch } from "./src/pitch.ts";
import { renderPitch } from "./src/render.ts";
import { inspectEntry } from "./src/validate.ts";

const artifact = renderPitch(pitch);
const report = inspectEntry(artifact);

if (!report.ok) {
  for (const problem of report.problems) {
    console.error(`entry invalid: ${problem}`);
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
  `wrote ${artifactPath} (${report.bytes} bytes, ${report.words} words, ${report.lines} lines)`,
);
