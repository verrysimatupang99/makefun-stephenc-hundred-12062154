import type { Pitch } from "./pitch.ts";

export function renderPitch(pitch: Pitch): string {
  const lines = [
    `Name: ${pitch.name}`,
    `Hook: ${pitch.hook}`,
    `Core loop: ${pitch.coreLoop}`,
    `Why replay: ${pitch.whyReplay}`,
  ];

  return `${lines.join("\n")}\n`;
}
