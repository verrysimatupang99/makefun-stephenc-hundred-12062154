import type { PitchDraft } from "./pitch.ts";

export function composeEntry(draft: PitchDraft): string {
  return `${[
    `Name: ${draft.name}`,
    `Hook: ${draft.hook}`,
    `Core loop: ${draft.coreLoop}`,
    `Why replay: ${draft.whyReplay}`,
  ].join("\n")}\n`;
}
