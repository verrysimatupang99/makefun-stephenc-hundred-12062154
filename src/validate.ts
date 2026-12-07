export interface EntryReport {
  readonly ok: boolean;
  readonly problems: readonly string[];
  readonly bytes: number;
  readonly words: number;
  readonly lines: number;
}

const labels = ["Name:", "Hook:", "Core loop:", "Why replay:"] as const;

function visibleLines(text: string): readonly string[] {
  return text.replace(/\n$/u, "").split("\n");
}

export function inspectEntry(text: string): EntryReport {
  const lines = visibleLines(text);
  const bytes = Buffer.byteLength(text, "utf8");
  const words = text.trim().length === 0 ? 0 : text.trim().split(/\s+/u).length;
  const problems: string[] = [];

  if (text.trim().length === 0) problems.push("must contain non-whitespace text");
  if (bytes > 800) problems.push(`must be at most 800 UTF-8 bytes, not ${bytes}`);
  if (words > 120) problems.push(`must be at most 120 words, not ${words}`);
  if (lines.length !== 4) problems.push(`must have exactly 4 lines, not ${lines.length}`);
  if (!text.endsWith("\n") || text.endsWith("\n\n")) problems.push("must end with exactly one newline");
  if (/[\r\t]/u.test(text)) problems.push("must use Unix newlines and spaces");
  if (lines.some((line) => line.trim() !== line)) problems.push("lines may not carry edge whitespace");

  labels.forEach((label, index) => {
    const line = lines[index] ?? "";
    if (!line.startsWith(label)) {
      problems.push(`line ${index + 1} must begin with ${label}`);
    } else if (line.length === label.length) {
      problems.push(`line ${index + 1} is empty after ${label}`);
    }
  });

  const hook = lines[1]?.slice(labels[1].length).trim() ?? "";
  const endings = hook.match(/[.!?](?=\s|$)/gu) ?? [];
  if (endings.length !== 1) problems.push("hook must read as one sentence");

  if (!lines[2]?.includes("first 30 seconds")) {
    problems.push("core loop must explicitly show the first 30 seconds");
  }

  return { ok: problems.length === 0, problems, bytes, words, lines: lines.length };
}
