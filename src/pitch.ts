export interface Pitch {
  readonly name: string;
  readonly hook: string;
  readonly coreLoop: string;
  readonly whyReplay: string;
}

const webShapes = 9;
const silkTypes = 6;
const spiderTemperaments = 5;
const webCombinations = webShapes * silkTypes * spiderTemperaments;

export const pitch: Pitch = {
  name: "Mothwire",
  hook:
    "You are a moth stealing wing-scales from spiderwebs to rebuild your wings, playing each one-screen web like a harp—but every path-bending note sharpens the spider's aim.",
  coreLoop:
    "In the first 30 seconds, test three humming strands, pluck low to loosen one and slip through, grab the wing-scale or free the trapped firefly, then palm-mute as the spider pounces past.",
  whyReplay:
    `Each 4-minute escape spins one of ${webCombinations} webs (${webShapes} shapes, ${silkTypes} silk types, ${spiderTemperaments} spider temperaments); snapped strands regrow out of tune, freed fireflies return as lookouts, and the spider remembers what you repeat. Low notes loosen, high notes tighten, harmonics snap strands; the hundredth web still dares you to play an unheard song.`,
};
