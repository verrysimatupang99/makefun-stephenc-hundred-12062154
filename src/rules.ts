export interface EntryStats {
  readonly bytes: number;
  readonly characters: number;
  readonly words: number;
  readonly lines: number;
}

const expectedLabels = ["Name:", "Hook:", "Core loop:", "Why replay:"] as const;

export function measureEntry(entry: string): EntryStats {
  const contentLines = entry.endsWith("\n") ? entry.slice(0, -1).split("\n") : entry.split("\n");
  return {
    bytes: Buffer.byteLength(entry, "utf8"),
    characters: Array.from(entry).length,
    words: entry.trim().split(/\s+/u).filter(Boolean).length,
    lines: contentLines.length,
  };
}

export function entryProblems(entry: string): readonly string[] {
  const problems: string[] = [];
  const stats = measureEntry(entry);
  const contentLines = entry.endsWith("\n") ? entry.slice(0, -1).split("\n") : entry.split("\n");

  if (entry.trim().length === 0) problems.push("artifact is empty or whitespace");
  if (stats.bytes > 800) problems.push(`artifact is ${stats.bytes} UTF-8 bytes; maximum is 800`);
  if (stats.characters > 800) problems.push(`artifact is ${stats.characters} characters; maximum is 800`);
  if (stats.words > 120) problems.push(`artifact is ${stats.words} words; maximum is 120`);
  if (stats.lines !== 4) problems.push(`artifact has ${stats.lines} lines; exactly 4 are required`);
  if (!entry.endsWith("\n")) problems.push("artifact must end with one newline");
  if (entry.endsWith("\n\n")) problems.push("artifact must not end with a blank line");
  if (/[\t\r]/u.test(entry)) problems.push("artifact must use spaces and Unix newlines only");
  if (contentLines.some((line) => line !== line.trim())) problems.push("no line may have leading or trailing whitespace");

  for (const [index, label] of expectedLabels.entries()) {
    const line = contentLines[index] ?? "";
    if (!line.startsWith(label)) {
      problems.push(`line ${index + 1} must start with ${label}`);
    } else if (line.slice(label.length).trim().length === 0) {
      problems.push(`line ${index + 1} needs content after ${label}`);
    }
  }

  const hookText = contentLines[1]?.replace(/^Hook:\s*/u, "") ?? "";
  const sentenceEndings = hookText.match(/[.!?](?=\s|$)/gu) ?? [];
  if (sentenceEndings.length !== 1) {
    problems.push(`hook must be one sentence; found ${sentenceEndings.length} terminal marks`);
  }

  if (!contentLines[2]?.includes("first 30 seconds")) {
    problems.push("core loop must visibly stage the first 30 seconds");
  }

  return problems;
}
