export interface RubricReport {
  readonly ok: boolean;
  readonly problems: readonly string[];
  readonly evidence: readonly string[];
}

interface EvidenceCheck {
  readonly key: string;
  readonly requirement: string;
  readonly pattern: RegExp;
}

const replayEvidence: readonly EvidenceCheck[] = [
  {
    key: "run length",
    requirement: "replayability should make the run length concrete",
    pattern: /\b\d+-minute\b/iu,
  },
  {
    key: "quantified variety",
    requirement: "replayability should quantify what changes between runs",
    pattern: /\b\d+\s+[\p{L}-]+(?:\s*\([^)]*\d+[^)]*\))?/iu,
  },
  {
    key: "persistent consequences",
    requirement: "replayability should show consequences that persist beyond one attempt",
    pattern: /\b(?:regrow|scar|persist|return|returns|rewrite|reshapes?)\w*\b/iu,
  },
  {
    key: "adaptive opposition",
    requirement: "replayability should name opposition that adapts to player habits",
    pattern: /\b(?:remembers?|learns?|adapts?|evolves?)\b/iu,
  },
  {
    key: "hundred-play pull",
    requirement: "replayability should make the hundredth attempt feel meaningfully different",
    pattern: /\b(?:hundredth|mastery|master|dares?|perfect)\b/iu,
  },
];

export function inspectRubric(entry: string): RubricReport {
  const lines = entry.replace(/\n$/u, "").split("\n");
  const hook = lines[1] ?? "";
  const coreLoop = lines[2] ?? "";
  const whyReplay = lines[3] ?? "";
  const problems: string[] = [];
  const evidence: string[] = [];

  if (/\bone-screen\b/iu.test(hook)) {
    evidence.push("buildable scope: one-screen playfield");
  } else {
    problems.push("hook should establish the small one-screen scope");
  }

  if (/\b(?:first 30 seconds|first thirty seconds)\b/iu.test(coreLoop)) {
    evidence.push("clarity: first 30 seconds explicitly staged");
  } else {
    problems.push("core loop should explicitly stage the first 30 seconds");
  }

  for (const check of replayEvidence) {
    if (check.pattern.test(whyReplay)) {
      evidence.push(`replay evidence: ${check.key}`);
    } else {
      problems.push(check.requirement);
    }
  }

  return { ok: problems.length === 0, problems, evidence };
}
