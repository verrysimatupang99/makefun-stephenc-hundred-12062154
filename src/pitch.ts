export interface Pitch {
  readonly name: string;
  readonly hook: string;
  readonly coreLoop: string;
  readonly whyReplay: string;
}

export const pitch: Pitch = {
  name: "Bark Bottler",
  hook:
    "You are a noise exterminator sneaking through homes, bottling sounds as one-use tools, but every sound taken silences its source forever.",
  coreLoop:
    "In the first 30 seconds, slip in to silence a music box before the baby wakes, catch the dog's bark mid-bark, play it behind the kitchen door to empty the hall, uncork a kettle whistle as cover and bottle the box's lullaby.",
  whyReplay:
    "Every 3-minute callout remixes 12 one-screen houses, 18 residents and 48 sounds; removals persist across town, residents invent replacements, unused bottles carry forward—stolen bells leave visitors knocking while missing lullabies cause midnight crying. Mastery means knowing which sounds to spend, save or never take.",
};
